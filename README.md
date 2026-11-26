# rule-set

> [!CAUTION]
>
> **禁止任何形式转载或发布至中国大陆地区**

## 项目简介

[![GitHub last commit (branch)](https://img.shields.io/github/last-commit/nekosayax/rule-set/ruleset?label=%E6%9C%80%E6%96%B0%E6%9E%84%E5%BB%BA)](https://github.com/nekosayax/rule-set/tree/ruleset)
[![jsdelivr stats](https://data.jsdelivr.com/v1/package/gh/nekosayax/rule-set/badge?style=rounded)](https://www.jsdelivr.com/package/gh/nekosayax/rule-set)


每天早上 7:30（北京时间 UTC+8）自动构建，保持规则最新

收集于互联网，面向 mihomo/clash.meta、Surge、Loon、QuantumultX 和 Egern 多个代理工具的定制 [规则集](https://github.com/nekosayax/rule-set/tree/ruleset)

- **[规则说明](#规则说明)**
- **[Surge、Loon、QuantumultX、Egern 和 mihomo/clash.meta 完整规则集目录](#surgeloonquantumultxegern-和-mihomoclashmeta-完整规则集目录)**
- **[mihomo/clash.meta 类型拆分规则集目录](#mihomoclashmeta-类型拆分规则集目录)**

## 项目背景

mihomo/clash.meta 对 domain 和 ipcidr 类型的规则集优化更加出色，尤其对于性能受限的设备 (硬路由) 使用 clash 系软件代理时，应避免使用 classical 类型规则集

mihomo/clash.meta 独有的 mrs 二进制格式，能够减少启动内核时的硬件资源占用，也能减少一半以上规则文件大小，对于性能受限的设备十分友好

surge，loon 等支持 DOMAIN-SET 的 iOS 端代理工具，目前在使用 RULE-SET 和 DOMAIN-SET 时，性能和内存占用已没有明显区别，因此细分规则不再必要，转而使用 RULE-SET 可以更方便地管理规则集

### 文件结构

在 mihomo/clash.meta 的 classical 目录中，是排除了 domain 和 ipcidr 类型后的其余规则，非必要不创建

```
Meta/
   ├── ADs.list
   ├── domain/
   │      ├──ADs.mrs
   │      └──ADs.list
   ├── ipcidr/
   │      ├──ADs.mrs
   │      └──ADs.list
   └── classical/
          └──ADs.list


Surge/
   └── ADs.list

Loon/
   └── ADs.list

QuantumultX/
   └── ADs.list

Egern/
   └── ADs.yaml
```

## 规则说明

对支持 `no-resolve` 参数的代理工具规则，默认会携带 `no-resolve` 参数，而文件名以 '-resolve' 结尾的规则集会去掉 `no-resolve` 参数

<table>
  <thead>
    <tr>
      <th>规则名称</th>
      <th>规则描述</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>ADs</code></td>
      <td>广告屏蔽规则
      <br> 规则源:
      <a href="https://github.com/TG-Twilight/AWAvenue-Ads-Rule">@TG-Twilight/AWAvenue-Ads-Rule</a>
      <a href="https://github.com/uselibrary/PCDN">@uselibrary/PCDN</a>
      <a href="https://github.com/AdguardTeam/AdguardFilters">@AdguardTeam/AdguardFilters</a>
      <a href="https://github.com/Cats-Team/AdRules">@Cats-Team/AdRules</a>
      </td>
    </tr>
    <tr>
      <td><code>AI</code></td>
      <td> AI 规则集合 <br> 包含 OpenAI， Gemini，Copilot，Claude，Apple Intelligence，Groq，Perplexity，xAI，Cursor 等
      <br> 规则源:
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      <a href="https://github.com/SukkaW/Surge">@SukkaW/Surge</a>
      <a href="https://github.com/ConnersHua/RuleGo">@ConnersHua/RuleGo</a>
      <a href="https://github.com/ACL4SSR/ACL4SSR">@ACL4SSR/ACL4SSR</a>
      </td>
    </tr>
    <tr>
      <td><code>APNs</code></td>
      <td>Apple Push Notification Service 苹果推送服务
      <br> 规则源:
      <a href="https://github.com/nekosayax/rule-set/">手动维护</a>
      </td>
    </tr>
    <tr>
      <td><code>Apple</code></td>
      <td>Apple 服务
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>AppleCN</code></td>
      <td>Apple 在中国大陆备案的规则列表
      <br> 规则源:
      <a href="https://github.com/felixonmars/dnsmasq-china-list">@felixonmars/dnsmasq-china-list</a>
      <a href="https://github.com/SukkaW/Surge">@SukkaW/Surge</a>
      </td>
    </tr>
    <tr>
      <td><code>AppleProxy</code></td>
      <td>Apple 在中国大陆需要代理的规则列表
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/Elysian-Realme/FuGfConfig">@Elysian-Realme/FuGfConfig</a>
      </td>
    </tr>
    <tr>
      <td><code>AppleTV</code></td>
      <td>Apple TV 流媒体平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>BiliBili</code></td>
      <td>哔哩哔哩动漫
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>CN</code></td>
      <td>中国大陆域名
      <br> 不包含跨国网络服务提供商(如 Microsoft Apple 等)在中国大陆可直连的域名
      <br> 规则源:
      <a href="https://github.com/felixonmars/dnsmasq-china-list">@felixonmars/dnsmasq-china-list</a>
      <a href="https://magicrule.pages.dev">@MagicRule</a>
      </td>
    </tr>
    <tr>
      <td><code>CNIPs-noresolve</code></td>
      <td>中国大陆 IP 地址
      <br> 规则源:
      <a href="https://github.com/NobyDa/geoip">@NobyDa/geoip</a>
      </td>
    </tr>
    <tr>
      <td><code>CNIPs</code></td>
      <td>中国大陆 IP 地址去除 no-resolve 参数
      <br> 规则源:
      <a href="https://github.com/NobyDa/geoip">@NobyDa/geoip</a>
      </td>
    </tr>
    <tr>
      <td><code>Discord</code></td>
      <td>Discord 社区聊天平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>Disney</code></td>
      <td>迪士尼 视频流媒体平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>DouYin</code></td>
      <td>抖音短视频平台
      <br> 规则源:
      <a href="https://github.com/LM-Firefly/Rules">@LM-Firefly/Rules</a>
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      </td>
    </tr>
        <tr>
      <td><code>Facebook</code></td>
      <td>Facebook 社交平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>Forum</code></td>
      <td>国外常见论坛平台
      <br> 包括 Reddit，V2EX，Quora，PTT，4chan 等
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>Games</code></td>
      <td>游戏平台、游戏下载规则列表
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      <a href="https://github.com/LM-Firefly/Rules">@LM-Firefly/Rules</a>
      </td>
    </tr>
    <tr>
      <td><code>GamesCN</code></td>
      <td>游戏平台、游戏下载在中国大陆可直连的规则列表
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>GFW</code></td>
      <td>被 GFW 屏蔽的域名列表
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>GitHub</code></td>
      <td>Git仓库规则集合 <br> 包含 GitHub，GitLab，Gitee，GitBook
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>Google</code></td>
      <td> Google 谷歌服务
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>GoogleFCM</code></td>
      <td>Google Firebase Cloud Messaging 谷歌推送服务
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>HTTPDNS</code></td>
      <td>需要屏蔽的 HTTPDNS 列表
      <br> 规则源:
      <a href="https://github.com/VirgilClyne/GetSomeFries">@VirgilClyne/GetSomeFries</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>Instagram</code></td>
      <td>Instagram 照片分享社交平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>Line</code></td>
      <td>Line 即时通讯软件
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>Netflix</code></td>
      <td>Netflix 视频流媒体平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>OneDrive</code></td>
      <td>OneDrive 网盘
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>PayPal</code></td>
      <td>PayPal 在线支付与转账平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>PrimeVideo</code></td>
      <td>PrimeVideo 视频流媒体平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>Private</code></td>
      <td>私有网络地址
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>Proxy</code></td>
      <td>国外需要代理的域名
      <br> 规则源:
      <a href="https://github.com/SukkaW/Surge">@SukkaW/Surge</a>
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/Loyalsoldier/v2ray-rules-dat">@Loyalsoldier/v2ray-rules-dat</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      <a href="https://github.com/ACL4SSR/ACL4SSR">@ACL4SSR/ACL4SSR</a>
      </td>
    </tr>
    <tr>
      <td><code>Spotify</code></td>
      <td>Spotify 音乐流媒体平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>Telegram</code></td>
      <td>Telegram 即时通讯软件
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>Threads</code></td>
      <td>Threads 社交平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>TikTok</code></td>
      <td>TikTok 短视频平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      <a href="https://github.com/jmdugan/blocklists">@jmdugan/blocklists</a>
      </td>
    </tr>
    <tr>
      <td><code>Twitch</code></td>
      <td>Twitch 直播平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>Twitter</code></td>
      <td>Twitter 社交平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>WhatsApp</code></td>
      <td>WhatsApp 即时通讯软件
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>YouTube</code></td>
      <td>YouTube 视频网站
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
  </tbody>
</table>


## 规则目录

### Surge、Loon、QuantumultX、Egern 和 mihomo/clash.meta 完整规则集目录

<table>
    <tr>
        <th>Surge</th>
        <th>Loon</th>
        <th>QuantumultX</th>
        <th>Egern</th>
        <th>Meta</th>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/ADs.list">[Surge] ADs</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/ADs.list">[Loon] ADs</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/ADs.list">[QuantumultX] ADs</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/ADs.yaml">[Egern] ADs</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ADs.list">[Meta] ADs</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/AI.list">[Surge] AI</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/AI.list">[Loon] AI</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/AI.list">[QuantumultX] AI</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/AI.yaml">[Egern] AI</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/AI.list">[Meta] AI</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/APNs.list">[Surge] APNs</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/APNs.list">[Loon] APNs</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/APNs.list">[QuantumultX] APNs</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/APNs.yaml">[Egern] APNs</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/APNs.list">[Meta] APNs</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/Apple.list">[Surge] Apple</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/Apple.list">[Loon] Apple</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/Apple.list">[QuantumultX] Apple</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/Apple.yaml">[Egern] Apple</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/Apple.list">[Meta] Apple</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/AppleCN.list">[Surge] AppleCN</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/AppleCN.list">[Loon] AppleCN</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/AppleCN.list">[QuantumultX] AppleCN</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/AppleCN.yaml">[Egern] AppleCN</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/AppleCN.list">[Meta] AppleCN</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/AppleProxy.list">[Surge] AppleProxy</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/AppleProxy.list">[Loon] AppleProxy</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/AppleProxy.list">[QuantumultX] AppleProxy</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/AppleProxy.yaml">[Egern] AppleProxy</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/AppleProxy.list">[Meta] AppleProxy</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/AppleTV.list">[Surge] AppleTV</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/AppleTV.list">[Loon] AppleTV</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/AppleTV.list">[QuantumultX] AppleTV</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/AppleTV.yaml">[Egern] AppleTV</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/AppleTV.list">[Meta] AppleTV</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/BiliBili.list">[Surge] BiliBili</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/BiliBili.list">[Loon] BiliBili</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/BiliBili.list">[QuantumultX] BiliBili</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/BiliBili.yaml">[Egern] BiliBili</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/BiliBili.list">[Meta] BiliBili</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/CN.list">[Surge] CN</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/CN.list">[Loon] CN</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/CN.list">[QuantumultX] CN</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/CN.yaml">[Egern] CN</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/CN.list">[Meta] CN</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/CNIPs-noresolve.list">[Surge] CNIPs-noresolve</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/CNIPs-noresolve.list">[Loon] CNIPs-noresolve</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/CNIPs-noresolve.list">[QuantumultX] CNIPs-noresolve</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/CNIPs-noresolve.yaml">[Egern] CNIPs-noresolve</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/CNIPs-noresolve.list">[Meta] CNIPs-noresolve</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/CNIPs.list">[Surge] CNIPs</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/CNIPs.list">[Loon] CNIPs</a></td>
        <td></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/CNIPs.yaml">[Egern] CNIPs</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/CNIPs.list">[Meta] CNIPs</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/Discord.list">[Surge] Discord</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/Discord.list">[Loon] Discord</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/Discord.list">[QuantumultX] Discord</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/Discord.yaml">[Egern] Discord</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/Discord.list">[Meta] Discord</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/Disney.list">[Surge] Disney</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/Disney.list">[Loon] Disney</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/Disney.list">[QuantumultX] Disney</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/Disney.yaml">[Egern] Disney</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/Disney.list">[Meta] Disney</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/DouYin.list">[Surge] DouYin</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/DouYin.list">[Loon] DouYin</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/DouYin.list">[QuantumultX] DouYin</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/DouYin.yaml">[Egern] DouYin</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/DouYin.list">[Meta] DouYin</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/Facebook.list">[Surge] Facebook</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/Facebook.list">[Loon] Facebook</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/Facebook.list">[QuantumultX] Facebook</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/Facebook.yaml">[Egern] Facebook</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/Facebook.list">[Meta] Facebook</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/Forum.list">[Surge] Forum</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/Forum.list">[Loon] Forum</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/Forum.list">[QuantumultX] Forum</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/Forum.yaml">[Egern] Forum</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/Forum.list">[Meta] Forum</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/Games.list">[Surge] Games</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/Games.list">[Loon] Games</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/Games.list">[QuantumultX] Games</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/Games.yaml">[Egern] Games</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/Games.list">[Meta] Games</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/GamesCN.list">[Surge] GamesCN</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/GamesCN.list">[Loon] GamesCN</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/GamesCN.list">[QuantumultX] GamesCN</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/GamesCN.yaml">[Egern] GamesCN</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/GamesCN.list">[Meta] GamesCN</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/GFW.list">[Surge] GFW</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/GFW.list">[Loon] GFW</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/GFW.list">[QuantumultX] GFW</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/GFW.yaml">[Egern] GFW</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/GFW.list">[Meta] GFW</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/GitHub.list">[Surge] GitHub</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/GitHub.list">[Loon] GitHub</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/GitHub.list">[QuantumultX] GitHub</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/GitHub.yaml">[Egern] GitHub</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/GitHub.list">[Meta] GitHub</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/Google.list">[Surge] Google</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/Google.list">[Loon] Google</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/Google.list">[QuantumultX] Google</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/Google.yaml">[Egern] Google</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/Google.list">[Meta] Google</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/GoogleFCM.list">[Surge] GoogleFCM</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/GoogleFCM.list">[Loon] GoogleFCM</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/GoogleFCM.list">[QuantumultX] GoogleFCM</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/GoogleFCM.yaml">[Egern] GoogleFCM</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/GoogleFCM.list">[Meta] GoogleFCM</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/HTTPDNS.list">[Surge] HTTPDNS</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/HTTPDNS.list">[Loon] HTTPDNS</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/HTTPDNS.list">[QuantumultX] HTTPDNS</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/HTTPDNS.yaml">[Egern] HTTPDNS</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/HTTPDNS.list">[Meta] HTTPDNS</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/Instagram.list">[Surge] Instagram</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/Instagram.list">[Loon] Instagram</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/Instagram.list">[QuantumultX] Instagram</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/Instagram.yaml">[Egern] Instagram</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/Instagram.list">[Meta] Instagram</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/Line.list">[Surge] Line</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/Line.list">[Loon] Line</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/Line.list">[QuantumultX] Line</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/Line.yaml">[Egern] Line</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/Line.list">[Meta] Line</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/Netflix.list">[Surge] Netflix</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/Netflix.list">[Loon] Netflix</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/Netflix.list">[QuantumultX] Netflix</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/Netflix.yaml">[Egern] Netflix</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/Netflix.list">[Meta] Netflix</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/OneDrive.list">[Surge] OneDrive</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/OneDrive.list">[Loon] OneDrive</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/OneDrive.list">[QuantumultX] OneDrive</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/OneDrive.yaml">[Egern] OneDrive</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/OneDrive.list">[Meta] OneDrive</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/PayPal.list">[Surge] PayPal</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/PayPal.list">[Loon] PayPal</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/PayPal.list">[QuantumultX] PayPal</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/PayPal.yaml">[Egern] PayPal</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/PayPal.list">[Meta] PayPal</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/PrimeVideo.list">[Surge] PrimeVideo</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/PrimeVideo.list">[Loon] PrimeVideo</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/PrimeVideo.list">[QuantumultX] PrimeVideo</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/PrimeVideo.yaml">[Egern] PrimeVideo</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/PrimeVideo.list">[Meta] PrimeVideo</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/Private.list">[Surge] Private</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/Private.list">[Loon] Private</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/Private.list">[QuantumultX] Private</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/Private.yaml">[Egern] Private</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/Private.list">[Meta] Private</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/Proxy.list">[Surge] Proxy</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/Proxy.list">[Loon] Proxy</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/Proxy.list">[QuantumultX] Proxy</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/Proxy.yaml">[Egern] Proxy</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/Proxy.list">[Meta] Proxy</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/Spotify.list">[Surge] Spotify</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/Spotify.list">[Loon] Spotify</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/Spotify.list">[QuantumultX] Spotify</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/Spotify.yaml">[Egern] Spotify</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/Spotify.list">[Meta] Spotify</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/Telegram.list">[Surge] Telegram</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/Telegram.list">[Loon] Telegram</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/Telegram.list">[QuantumultX] Telegram</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/Telegram.yaml">[Egern] Telegram</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/Telegram.list">[Meta] Telegram</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/Threads.list">[Surge] Threads</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/Threads.list">[Loon] Threads</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/Threads.list">[QuantumultX] Threads</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/Threads.yaml">[Egern] Threads</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/Threads.list">[Meta] Threads</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/TikTok.list">[Surge] TikTok</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/TikTok.list">[Loon] TikTok</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/TikTok.list">[QuantumultX] TikTok</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/TikTok.yaml">[Egern] TikTok</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/TikTok.list">[Meta] TikTok</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/Twitch.list">[Surge] Twitch</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/Twitch.list">[Loon] Twitch</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/Twitch.list">[QuantumultX] Twitch</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/Twitch.yaml">[Egern] Twitch</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/Twitch.list">[Meta] Twitch</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/Twitter.list">[Surge] Twitter</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/Twitter.list">[Loon] Twitter</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/Twitter.list">[QuantumultX] Twitter</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/Twitter.yaml">[Egern] Twitter</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/Twitter.list">[Meta] Twitter</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/WhatsApp.list">[Surge] WhatsApp</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/WhatsApp.list">[Loon] WhatsApp</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/WhatsApp.list">[QuantumultX] WhatsApp</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/WhatsApp.yaml">[Egern] WhatsApp</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/WhatsApp.list">[Meta] WhatsApp</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Surge/YouTube.list">[Surge] YouTube</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Loon/YouTube.list">[Loon] YouTube</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/QuantumultX/YouTube.list">[QuantumultX] YouTube</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Egern/YouTube.yaml">[Egern] YouTube</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/YouTube.list">[Meta] YouTube</a></td>
    </tr>
</table>

### mihomo/clash.meta 类型拆分规则集目录

<table>
    <tr>
        <th>Meta/domain</th>
        <th>Meta/ipcidr</th>
        <th>Meta/classical</th>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/ADs.mrs">[Meta/domain] ADs(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/ADs.list">[Meta/domain] ADs(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/ADs.mrs">[Meta/ipcidr] ADs(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/ADs.list">[Meta/ipcidr] ADs(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/classical/ADs.list">[Meta/classical] ADs(text)</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/AI.mrs">[Meta/domain] AI(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/AI.list">[Meta/domain] AI(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/APNs.mrs">[Meta/domain] APNs(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/APNs.list">[Meta/domain] APNs(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/APNs.mrs">[Meta/ipcidr] APNs(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/APNs.list">[Meta/ipcidr] APNs(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Apple.mrs">[Meta/domain] Apple(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Apple.list">[Meta/domain] Apple(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Apple.mrs">[Meta/ipcidr] Apple(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Apple.list">[Meta/ipcidr] Apple(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/AppleCN.mrs">[Meta/domain] AppleCN(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/AppleCN.list">[Meta/domain] AppleCN(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/AppleProxy.mrs">[Meta/domain] AppleProxy(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/AppleProxy.list">[Meta/domain] AppleProxy(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/AppleTV.mrs">[Meta/domain] AppleTV(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/AppleTV.list">[Meta/domain] AppleTV(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/BiliBili.mrs">[Meta/domain] BiliBili(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/BiliBili.list">[Meta/domain] BiliBili(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/BiliBili.mrs">[Meta/ipcidr] BiliBili(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/BiliBili.list">[Meta/ipcidr] BiliBili(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/CN.mrs">[Meta/domain] CN(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/CN.list">[Meta/domain] CN(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/CN.mrs">[Meta/ipcidr] CN(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/CN.list">[Meta/ipcidr] CN(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Discord.mrs">[Meta/domain] Discord(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Discord.list">[Meta/domain] Discord(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Disney.mrs">[Meta/domain] Disney(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Disney.list">[Meta/domain] Disney(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/DouYin.mrs">[Meta/domain] DouYin(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/DouYin.list">[Meta/domain] DouYin(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Facebook.mrs">[Meta/domain] Facebook(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Facebook.list">[Meta/domain] Facebook(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Facebook.mrs">[Meta/ipcidr] Facebook(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Facebook.list">[Meta/ipcidr] Facebook(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Forum.mrs">[Meta/domain] Forum(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Forum.list">[Meta/domain] Forum(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Games.mrs">[Meta/domain] Games(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Games.list">[Meta/domain] Games(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Games.mrs">[Meta/ipcidr] Games(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Games.list">[Meta/ipcidr] Games(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/GamesCN.mrs">[Meta/domain] GamesCN(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/GamesCN.list">[Meta/domain] GamesCN(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/GFW.mrs">[Meta/domain] GFW(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/GFW.list">[Meta/domain] GFW(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/GFW.mrs">[Meta/ipcidr] GFW(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/GFW.list">[Meta/ipcidr] GFW(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/GitHub.mrs">[Meta/domain] GitHub(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/GitHub.list">[Meta/domain] GitHub(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Google.mrs">[Meta/domain] Google(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Google.list">[Meta/domain] Google(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Google.mrs">[Meta/ipcidr] Google(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Google.list">[Meta/ipcidr] Google(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/GoogleFCM.mrs">[Meta/domain] GoogleFCM(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/GoogleFCM.list">[Meta/domain] GoogleFCM(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/GoogleFCM.mrs">[Meta/ipcidr] GoogleFCM(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/GoogleFCM.list">[Meta/ipcidr] GoogleFCM(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/HTTPDNS.mrs">[Meta/domain] HTTPDNS(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/HTTPDNS.list">[Meta/domain] HTTPDNS(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/HTTPDNS.mrs">[Meta/ipcidr] HTTPDNS(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/HTTPDNS.list">[Meta/ipcidr] HTTPDNS(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Instagram.mrs">[Meta/domain] Instagram(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Instagram.list">[Meta/domain] Instagram(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Line.mrs">[Meta/domain] Line(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Line.list">[Meta/domain] Line(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Line.mrs">[Meta/ipcidr] Line(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Line.list">[Meta/ipcidr] Line(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Netflix.mrs">[Meta/domain] Netflix(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Netflix.list">[Meta/domain] Netflix(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Netflix.mrs">[Meta/ipcidr] Netflix(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Netflix.list">[Meta/ipcidr] Netflix(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/OneDrive.mrs">[Meta/domain] OneDrive(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/OneDrive.list">[Meta/domain] OneDrive(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/PayPal.mrs">[Meta/domain] PayPal(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/PayPal.list">[Meta/domain] PayPal(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/PrimeVideo.mrs">[Meta/domain] PrimeVideo(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/PrimeVideo.list">[Meta/domain] PrimeVideo(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Private.mrs">[Meta/domain] Private(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Private.list">[Meta/domain] Private(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Private.mrs">[Meta/ipcidr] Private(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Private.list">[Meta/ipcidr] Private(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Proxy.mrs">[Meta/domain] Proxy(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Proxy.list">[Meta/domain] Proxy(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Proxy.mrs">[Meta/ipcidr] Proxy(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Proxy.list">[Meta/ipcidr] Proxy(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Spotify.mrs">[Meta/domain] Spotify(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Spotify.list">[Meta/domain] Spotify(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Spotify.mrs">[Meta/ipcidr] Spotify(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Spotify.list">[Meta/ipcidr] Spotify(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Telegram.mrs">[Meta/domain] Telegram(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Telegram.list">[Meta/domain] Telegram(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Telegram.mrs">[Meta/ipcidr] Telegram(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Telegram.list">[Meta/ipcidr] Telegram(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Threads.mrs">[Meta/domain] Threads(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Threads.list">[Meta/domain] Threads(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/TikTok.mrs">[Meta/domain] TikTok(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/TikTok.list">[Meta/domain] TikTok(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Twitch.mrs">[Meta/domain] Twitch(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Twitch.list">[Meta/domain] Twitch(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Twitch.mrs">[Meta/ipcidr] Twitch(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Twitch.list">[Meta/ipcidr] Twitch(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Twitter.mrs">[Meta/domain] Twitter(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/Twitter.list">[Meta/domain] Twitter(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Twitter.mrs">[Meta/ipcidr] Twitter(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/Twitter.list">[Meta/ipcidr] Twitter(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/WhatsApp.mrs">[Meta/domain] WhatsApp(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/WhatsApp.list">[Meta/domain] WhatsApp(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/WhatsApp.mrs">[Meta/ipcidr] WhatsApp(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/WhatsApp.list">[Meta/ipcidr] WhatsApp(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/YouTube.mrs">[Meta/domain] YouTube(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/domain/YouTube.list">[Meta/domain] YouTube(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/YouTube.mrs">[Meta/ipcidr] YouTube(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/Meta/ipcidr/YouTube.list">[Meta/ipcidr] YouTube(text)</a></td>
        <td></td>
    </tr>
</table>

## 致谢

**向提供数据来源的作者们表示真诚的感谢**

- [@blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script)
- [@MetaCubeX/meta-rules-dat](https://github.com/MetaCubeX/meta-rules-dat)
- [@felixonmars/dnsmasq-china-list](https://github.com/felixonmars/dnsmasq-china-list)
- [@Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules)
- [@Loyalsoldier/v2ray-rules-dat](https://github.com/Loyalsoldier/v2ray-rules-dat)
- [@Loyalsoldier/geoip](https://github.com/Loyalsoldier/geoip)
- [@NobyDa/geoip](https://github.com/NobyDa/geoip)
- [@SukkaW/Surge](https://github.com/SukkaW/Surge)
- [@LM-Firefly/Rules](https://github.com/LM-Firefly/Rules)
- [@ACL4SSR/ACL4SSR](https://github.com/ACL4SSR/ACL4SSR)
- [@TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule)
- [@VirgilClyne/GetSomeFries](https://github.com/VirgilClyne/GetSomeFries)
- [@Elysian-Realme/FuGfConfig](https://github.com/Elysian-Realme/FuGfConfig)
- [@juewuy/ShellCrash](https://github.com/juewuy/ShellCrash)
- [@vernesong/OpenClash](https://github.com/vernesong/OpenClash)
- [@XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection)
- [@ngosang/trackerslist](https://github.com/ngosang/trackerslist)
- [@uselibrary/PCDN](https://github.com/uselibrary/PCDN)
- [@AdguardTeam/AdguardFilters](https://github.com/AdguardTeam/AdguardFilters)
- [@Cats-Team/AdRules](https://github.com/Cats-Team/AdRules)
- [@ConnersHua/RuleGo](https://github.com/ConnersHua/RuleGo)
- [@jmdugan/blocklists](https://github.com/jmdugan/blocklists)

## 项目 Star 数增长趋势

[![Stargazers over time](https://starchart.cc/nekosayax/rule-set.svg?variant=adaptive)](https://starchart.cc/nekosayax/rule-set)