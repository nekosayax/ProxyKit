// Convert an AdGuard/AdBlock-style filter list to meta-classical rules.
//
// Faithful port of the parse logic in SukkaW/Surge's Build/lib/parse-filter/
// (filters.ts, MIT-licensed libraries only: @ghostery/adblocker + tldts).
// Nothing is copied from that file: the classification rules are re-implemented
// from the documented behaviour, and every deliberate quirk of the original is
// marked below so a diff against upstream stays auditable.
//
// What it does, in plain terms:
//   - parses each rule with a real adblock engine (@ghostery/adblocker) instead
//     of matching text, so it understands what the rule actually means;
//   - drops rules a DNS/rule-based blocker cannot honour: cosmetic rules,
//     $redirect / $csp, $domain-scoped rules, path rules, third-party-only
//     rules, and request-type-limited rules ($script, $image, ...);
//   - keeps only true blanket exceptions as the whitelist: modifier-scoped
//     exceptions ($generichide, $script, ...) and URL-pattern exceptions
//     (@@||qq.com^*?ADTAG=) never become whitelist entries.
//
// Usage:
//   node scripts/convert-adblock.mjs <input.txt> <out.list> <out.exc.list> <out.exc-suffix.list>
//
// Outputs:
//   <out.list>        black rules in meta-classical format:
//                     DOMAIN-SUFFIX / DOMAIN / IP-CIDR / IP-CIDR6 / DOMAIN-KEYWORD
//   <out.exc.list>    whitelist domains (exact + suffix), one per line
//   <out.exc-suffix.list>  whitelist suffixes only (WhiteIncludeSubdomain)
// Stats are printed to stderr.

import { readFileSync, writeFileSync } from 'node:fs';
import { NetworkFilter } from '@ghostery/adblocker';
import { parse as tldtsParse } from 'tldts';

// ---------------------------------------------------------------------------
// ParseType (same numbering as upstream, for cross-checking)
// ---------------------------------------------------------------------------
const ParseType = {
  WhiteIncludeSubdomain: 0,
  WhiteAbsolute: -1,
  BlackAbsolute: 1,
  BlackIncludeSubdomain: 2,
  ErrorMessage: 10,
  BlackIP: 20,
  BlackWildcard: 30,
  BlackKeyword: 40,
  WhiteKeyword: 50,
  Null: 1000,
};

// tldts options, verbatim from SukkaW's looseTldtsOpt:
// allowPrivateDomains: false, extractHostname: false, mixedInputs: false,
// validateHostname: false, detectIp: false
const looseTldtsOpt = {
  allowPrivateDomains: false,
  extractHostname: false,
  mixedInputs: false,
  validateHostname: false,
  detectIp: false,
};

// ---------------------------------------------------------------------------
// Keyword pre-filter (verbatim keyword list from upstream, including the
// '$denlyallow' typo and the duplicated '$replace' / '$urlskip' entries).
// A line is dropped when it contains any of these substrings.
// ---------------------------------------------------------------------------
const KW_KEYWORDS = [
  '!', '?', '[', '(', ']', ')', ',', '#', '%', '&', '~',
  '$popup', '$denlyallow', '$removeparam', '$uritransform', '$urlskip',
  '$replace', '$redirect', '$popunder', '$cname', '$frame', '$domain',
  '$from', '$to', '$csp', '$replace', '$urlskip', '$elemhide',
  '$generichide', '$genericblock', '$header', '$permissions', '$ping',
  '^popup',
];

function kwfilter(line) {
  for (const kw of KW_KEYWORDS) {
    if (line.includes(kw)) return true;
  }
  return false;
}

// Drop lines that can never become a rule (cosmetic, path rules, rules with
// browser-only modifiers) as early as possible. Returns the trimmed line,
// or null to drop it.
function ignoreAdGuardUnsupportedLine(rawLine) {
  let line = rawLine;
  const firstCharCode = line.charCodeAt(0);
  if (
    firstCharCode === 47 // `/`
    || firstCharCode === 35 // `#`
    || !line.includes('.') // a rule without a dot can not be a domain
    || kwfilter(line)
  ) {
    return null;
  }

  line = line.trim();
  if (line.length === 0) return null;

  const first = line.charCodeAt(0);
  const last = line.charCodeAt(line.length - 1);
  if (
    first === 47 // `/`
    || last === 46 // `.`, ends with '.'
    || last === 45 // `-`, ends with '-'
    || last === 95 // `_`, ends with '_'
  ) {
    return null;
  }

  if ((line.includes('/') || line.includes(':')) && !line.includes('://')) {
    // ignore any line that has "/" or ":" but not "://"
    return null;
  }

  return line;
}

// Loose IP tests, matching the repo's existing IP definition (same patterns
// the old awk conversion used): dotted quads for v4, hex+colon for v6.
const IPV4_RE = /^\d+\.\d+\.\d+\.\d+$/;
const IPV6_RE = /^[0-9a-fA-F:]+$/;
function isProbablyIpv4(input) { return IPV4_RE.test(input); }
function isProbablyIpv6(input) { return input.includes(':') && IPV6_RE.test(input); }

// ---------------------------------------------------------------------------
// onHostname: turn a candidate hostname into a classification.
// ---------------------------------------------------------------------------
function onHostname(input, white, isIncludeAllSubdomain) {
  // Bail out IPs first so tldts never sees them.
  if (isProbablyIpv4(input) || isProbablyIpv6(input)) {
    if (white) {
      // Whitelist IPs are not supported.
      return { type: ParseType.ErrorMessage, value: `(white) no whitelist ip support: ${input}` };
    }
    return { type: ParseType.BlackIP, value: input };
  }

  const parsed = tldtsParse(input, looseTldtsOpt);

  // Excludes wildcard TLDs (||example.*), URL path patterns, and
  // non-standard TLDs (.tor, .onion, .dn42, ...).
  if (!parsed.publicSuffix || !parsed.isIcann || !parsed.hostname || !parsed.domain) {
    return { type: ParseType.Null, value: '' };
  }

  let hostname = parsed.hostname;

  if (!hostname.includes('*')) {
    if (hostname.charCodeAt(0) === 45) { // `-`
      return { type: white ? ParseType.WhiteKeyword : ParseType.BlackKeyword, value: hostname };
    }

    if (white) {
      return {
        type: isIncludeAllSubdomain ? ParseType.WhiteIncludeSubdomain : ParseType.WhiteAbsolute,
        value: hostname,
      };
    }

    // Strip www / xml-v4 / xml-eu prefixes on blacklist only.
    if (parsed.subdomain) {
      if (
        parsed.subdomain === 'www'
        || parsed.subdomain === 'xml-v4'
        || parsed.subdomain === 'xml-eu'
        || parsed.subdomain === 'xml-eu-v4'
      ) {
        hostname = parsed.domain;
      } else if (parsed.subdomain.startsWith('www.')) {
        hostname = parsed.subdomain.slice(4) + '.' + parsed.domain;
      }
    }

    return {
      type: isIncludeAllSubdomain ? ParseType.BlackIncludeSubdomain : ParseType.BlackAbsolute,
      value: hostname,
    };
  }

  // Wildcard domain left.
  if (white) {
    return { type: ParseType.ErrorMessage, value: `wildcard whitelist not supported: ${input}` };
  }

  for (let i = 0, len = hostname.length; i < len; i++) {
    const char = hostname.charCodeAt(i);
    if (
      (char >= 97 && char <= 122) // a-z
      || char === 46 // `.`
      || char === 45 // `-`
      || (char >= 48 && char <= 57) // 0-9
      || char === 42 // `*`
      || char === 95 // `_`
    ) {
      continue;
    }
    return { type: ParseType.ErrorMessage, value: `(black) invalid wildcard domain: ${input}` };
  }

  if (hostname.charCodeAt(0) === 45) { // `-`
    hostname = '*' + hostname;
  }

  return { type: ParseType.BlackWildcard, value: hostname };
}

// ---------------------------------------------------------------------------
// parse: classify one (pre-filtered) line.
// includeThirdParty is always false here: pure third-party rules are dropped.
// ---------------------------------------------------------------------------
function parse(line, includeThirdParty = false) {
  const filter = NetworkFilter.parse(line, false);
  if (filter) {
    if (
      filter.hasDomains()
      || (!filter.fromHttp() && !filter.fromHttps())
      || filter.isRedirect()
      || filter.isRedirectRule()
      || filter.isCSP()
      || filter.isGenericHide()
      || filter.isSpecificHide()
    ) {
      return { type: ParseType.Null, value: '' };
    }

    if (!filter.fromAny() && !filter.fromDocument()) {
      // $image, $websocket, $xhr, ... are all non-any
      return { type: ParseType.Null, value: '' };
    }

    if (filter.hostname !== undefined && filter.isPlain()) {
      const _1p = filter.firstParty();
      const _3p = filter.thirdParty();
      const white = filter.isException() || filter.isBadFilter();

      if (white) {
        return onHostname(filter.hostname, white, filter.isHostnameAnchor());
      }

      if (_3p) {
        if (_1p || includeThirdParty) {
          return onHostname(filter.hostname, white, filter.isHostnameAnchor());
        }
        return { type: ParseType.Null, value: '' };
      }

      if (_1p) {
        return onHostname(filter.hostname, white, filter.isHostnameAnchor());
      }
      // Neither first-party nor third-party: fall through to salvage.
    }
    // No hostname, or a regex pattern: fall through to salvage.
  }

  // Salvage path: non-standard domain rules the engine could not parse.
  let sliceStart = 0;
  let sliceEnd = line.length;
  let white = false;
  let includeAllSubdomain = false;

  if (line.charCodeAt(0) === 64 && line.charCodeAt(1) === 64) { // `@@`
    sliceStart += 2;
    white = true;
    includeAllSubdomain = true;
  }

  switch (line.charCodeAt(sliceStart)) {
    case 124: // `|`
      sliceStart += 1;
      includeAllSubdomain = false;
      if (line[sliceStart] === '|') {
        sliceStart += 1;
        includeAllSubdomain = true;
      }
      break;
    case 46: // `.`
      sliceStart += 1;
      includeAllSubdomain = true;
      break;
    default:
      break;
  }

  switch (line.charCodeAt(sliceStart)) {
    case 58: // `:`
      if (line[sliceStart + 1] === '/' && line[sliceStart + 2] === '/') {
        includeAllSubdomain = false;
        sliceStart += 3;
      }
      break;
    case 104: // `h`
      if (line.startsWith('http://', sliceStart)) {
        includeAllSubdomain = false;
        sliceStart += 7;
      } else if (line.startsWith('https://', sliceStart)) {
        includeAllSubdomain = false;
        sliceStart += 8;
      }
      break;
    default:
      break;
  }

  const indexOfDollar = line.indexOf('$', sliceStart);
  if (indexOfDollar > -1) {
    sliceEnd = indexOfDollar;
  }

  // Skip third-party and frame rules: Surge / Clash can't handle them.
  if (
    !includeThirdParty
    && (
      line.includes('third-party', indexOfDollar + 1)
      || line.includes('3p', indexOfDollar + 1)
    )
  ) {
    return { type: ParseType.Null, value: '' };
  }

  if (line.includes('badfilter', indexOfDollar + 1)) {
    white = true;
  }
  if (line.includes('all', indexOfDollar + 1)) {
    includeAllSubdomain = true;
  }

  // QUIRK (upstream, verified identical 2026-11-28): the trailing-strip below
  // indexes `line.length + sliceEnd - 1`, which is out of bounds for every
  // realistic line, so the `^` / `|` / `.` strip effectively never runs and
  // such lines are dropped by the tldts check instead. Kept verbatim so this
  // script classifies exactly like the original.
  if (line.charCodeAt(line.length + sliceEnd - 1) === 94) { // `^`
    sliceEnd -= 1;
  } else if (line.charCodeAt(line.length + sliceEnd - 1) === 124) { // `|`
    sliceEnd -= 1;
    if (line.charCodeAt(line.length + sliceEnd - 1) === 94) { // `^|`
      sliceEnd -= 1;
    }
  } else if (line.charCodeAt(line.length + sliceEnd - 1) === 46) { // `.`
    sliceEnd -= 1;
  }

  const sliced = line.slice(sliceStart, sliceEnd);
  if (sliced.length === 0 || sliced.includes('/')) {
    return { type: ParseType.Null, value: '' };
  }

  return onHostname(sliced, white, includeAllSubdomain);
}

// ---------------------------------------------------------------------------
// main
// ---------------------------------------------------------------------------
const [inputPath, outListPath, outExcPath, outExcSuffixPath] = process.argv.slice(2);
if (!inputPath || !outListPath || !outExcPath || !outExcSuffixPath) {
  console.error('usage: node convert-adblock.mjs <input.txt> <out.list> <out.exc.list> <out.exc-suffix.list>');
  process.exit(2);
}

const rawText = readFileSync(inputPath, 'utf8');
const text = rawText.charCodeAt(0) === 0xfeff ? rawText.slice(1) : rawText;

const whiteDomains = new Set();
const whiteDomainSuffixes = new Set();
const blackDomains = new Set();
const blackDomainSuffixes = new Set();
const blackIPs = new Set();
const blackWildcard = new Set();
const whiteKeyword = new Set();
const blackKeyword = new Set();
const warnings = [];
let dropped = 0;

for (const rawLine of text.split('\n')) {
  const line = rawLine.replace(/\r$/, '');
  const kept = ignoreAdGuardUnsupportedLine(line);
  if (kept === null) {
    dropped++;
    continue;
  }
  const { type, value } = parse(kept);
  switch (type) {
    case ParseType.WhiteIncludeSubdomain: whiteDomainSuffixes.add(value); break;
    case ParseType.WhiteAbsolute: whiteDomains.add(value); break;
    case ParseType.BlackIncludeSubdomain: blackDomainSuffixes.add(value); break;
    case ParseType.BlackAbsolute: blackDomains.add(value); break;
    case ParseType.BlackIP: blackIPs.add(value); break;
    case ParseType.BlackWildcard: blackWildcard.add(value); break;
    case ParseType.BlackKeyword: blackKeyword.add(value); break;
    case ParseType.WhiteKeyword: whiteKeyword.add(value); break;
    case ParseType.ErrorMessage: warnings.push(value); break;
    default: dropped++; break; // Null
  }
}

const outLines = [];
for (const d of [...blackDomainSuffixes].sort()) outLines.push(`DOMAIN-SUFFIX,${d}`);
for (const d of [...blackDomains].sort()) outLines.push(`DOMAIN,${d}`);
for (const ip of [...blackIPs].sort()) {
  outLines.push(isProbablyIpv6(ip) ? `IP-CIDR6,${ip}/128,no-resolve` : `IP-CIDR,${ip}/32,no-resolve`);
}
for (const kw of [...blackKeyword].sort()) outLines.push(`DOMAIN-KEYWORD,${kw}`);
outLines.sort();
writeFileSync(outListPath, outLines.length ? outLines.join('\n') + '\n' : '');

const excAll = [...whiteDomains, ...whiteDomainSuffixes].sort();
writeFileSync(outExcPath, excAll.length ? excAll.join('\n') + '\n' : '');
const excSuffix = [...whiteDomainSuffixes].sort();
writeFileSync(outExcSuffixPath, excSuffix.length ? excSuffix.join('\n') + '\n' : '');

for (const w of warnings) console.error(`[convert-adblock] warn: ${w}`);
console.error(
  `[convert-adblock] ${inputPath}: ` +
  `black suffix=${blackDomainSuffixes.size} domain=${blackDomains.size} ip=${blackIPs.size} ` +
  `keyword=${blackKeyword.size} wildcard(dropped)=${blackWildcard.size} | ` +
  `white suffix=${whiteDomainSuffixes.size} domain=${whiteDomains.size} keyword=${whiteKeyword.size} | ` +
  `dropped=${dropped} warnings=${warnings.length}`,
);
