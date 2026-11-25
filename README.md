# rule-set

> [!CAUTION]
>
> **禁止任何形式转载或发布至中国大陆地区**

## 项目简介

[![GitHub last commit (branch)](https://img.shields.io/github/last-commit/nekosayax/rule-set/ruleset?label=%E6%9C%80%E6%96%B0%E6%9E%84%E5%BB%BA)](https://github.com/nekosayax/rule-set/tree/ruleset)
[![jsdelivr stats](https://data.jsdelivr.com/v1/package/gh/nekosayax/rule-set/badge?style=rounded)](https://www.jsdelivr.com/package/gh/nekosayax/rule-set)


每天早上 7:30（北京时间 UTC+8）自动构建，保持规则最新

收集于互联网，面向 mihomo/clash.meta、surge、loon、quantumultx 和 egern 多个代理工具的定制 [规则集](https://github.com/nekosayax/rule-set/tree/ruleset)

- **[规则说明](#规则说明)**
- **[surge、loon、quantumultx、egern 和 mihomo/clash.meta 完整规则集目录](#surgeloonquantumultxegern-和-mihomoclashmeta-完整规则集目录)**
- **[mihomo/clash.meta 类型拆分规则集目录](#mihomoclashmeta-类型拆分规则集目录)**

## 项目背景

mihomo/clash.meta 对 domain 和 ipcidr 类型的规则集优化更加出色，尤其对于性能受限的设备 (硬路由) 使用 clash 系软件代理时，应避免使用 classical 类型规则集

mihomo/clash.meta 独有的 mrs 二进制格式，能够减少启动内核时的硬件资源占用，也能减少一半以上规则文件大小，对于性能受限的设备十分友好

surge，loon 等支持 DOMAIN-SET 的 iOS 端代理工具，目前在使用 RULE-SET 和 DOMAIN-SET 时，性能和内存占用已没有明显区别，因此细分规则不再必要，转而使用 RULE-SET 可以更方便地管理规则集

### 文件结构

在 mihomo/clash.meta 的 classical 目录中，是排除了 domain 和 ipcidr 类型后的其余规则，非必要不创建

```
meta/
   ├── adrules.list
   ├── domain/
   │      ├──adrules.mrs
   │      └──adrules.list
   ├── ipcidr/
   │      ├──adrules.mrs
   │      └──adrules.list
   └── classical/
          └──adrules.list


surge/
   └── adrules.list

loon/
   └── adrules.list

quantumultx/
   └── adrules.list

egern/
   └── adrules.yaml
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
      <td><code>adrules</code></td>
      <td>广告屏蔽规则 + <code>httpdns</code>
      <br> 规则源:
      <a href="https://github.com/TG-Twilight/AWAvenue-Ads-Rule">@TG-Twilight/AWAvenue-Ads-Rule</a>
      <a href="https://github.com/uselibrary/PCDN">@uselibrary/PCDN</a>
      <br> <code>httpdns</code>规则源:
      <a href="https://github.com/VirgilClyne/GetSomeFries">@VirgilClyne/GetSomeFries</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      <a href="https://github.com/SunsetMkt/anti-ip-attribution">@SunsetMkt/anti-ip-attribution</a>
      </td>
    </tr>
    <tr>
      <td><code>ai</code></td>
      <td> AI 规则集合 <br> 包含 OpenAI， Gemini，Copilot，Claude，Apple Intelligence，Groq，Perplexity，xAI，Cursor 等
      <br> 规则源:
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      <a href="https://github.com/SukkaW/Surge">@SukkaW/Surge</a>
      <a href="https://github.com/ConnersHua/RuleGo">@ConnersHua/RuleGo</a>
      <a href="https://github.com/ACL4SSR/ACL4SSR">@ACL4SSR/ACL4SSR</a>
      </td>
    </tr>
    <tr>
      <td><code>apns</code></td>
      <td>Apple Push Notification Service 苹果推送服务
      <br> 规则源:
      <a href="https://github.com/nekosayax/rule-set/">手动维护</a>
      </td>
    </tr>
    <tr>
      <td><code>apple</code></td>
      <td>Apple 服务
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>apple-cn</code></td>
      <td>Apple 在中国大陆备案的规则列表
      <br> 规则源:
      <a href="https://github.com/felixonmars/dnsmasq-china-list">@felixonmars/dnsmasq-china-list</a>
      <a href="https://github.com/SukkaW/Surge">@SukkaW/Surge</a>
      </td>
    </tr>
    <tr>
      <td><code>apple-proxy</code></td>
      <td>Apple 在中国大陆需要代理的规则列表
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/Elysian-Realme/FuGfConfig">@Elysian-Realme/FuGfConfig</a>
      </td>
    </tr>
    <tr>
      <td><code>apple-tv</code></td>
      <td>Apple TV 流媒体平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>bilibili</code></td>
      <td>哔哩哔哩动漫
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>cn</code></td>
      <td>中国大陆域名
      <br> 不包含跨国网络服务提供商(如 Microsoft Apple 等)在中国大陆可直连的域名
      <br> 规则源:
      <a href="https://github.com/felixonmars/dnsmasq-china-list">@felixonmars/dnsmasq-china-list</a>
      <a href="https://magicrule.pages.dev">@MagicRule</a>
      </td>
    </tr>
    <tr>
      <td><code>cncidr</code></td>
      <td>中国大陆 IP 地址
      <br> 规则源:
      <a href="https://github.com/NobyDa/geoip">@NobyDa/geoip</a>
      </td>
    </tr>
    <tr>
      <td><code>cncidr-resolve</code></td>
      <td>中国大陆 IP 地址去除 no-resolve 参数
      <br> 规则源:
      <a href="https://github.com/NobyDa/geoip">@NobyDa/geoip</a>
      </td>
    </tr>
    <tr>
      <td><code>discord</code></td>
      <td>Discord 社区聊天平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>disney</code></td>
      <td>迪士尼 视频流媒体平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>douyin</code></td>
      <td>抖音短视频平台
      <br> 规则源:
      <a href="https://github.com/LM-Firefly/Rules">@LM-Firefly/Rules</a>
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      </td>
    </tr>
        <tr>
      <td><code>facebook</code></td>
      <td>Facebook 社交平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>fake-ip-filter</code></td>
      <td>fake-ip 过滤黑名单
      <br> 规则源:
      <a href="https://github.com/juewuy/ShellCrash">@juewuy/ShellCrash</a>
      <a href="https://github.com/vernesong/OpenClash">@vernesong/OpenClash</a>
      </td>
    </tr>
    <tr>
      <td><code>forum</code></td>
      <td>国外常见论坛平台
      <br> 包括 Reddit，V2EX，Quora，PTT，4chan 等
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>games</code></td>
      <td>游戏平台、游戏下载规则列表
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      <a href="https://github.com/LM-Firefly/Rules">@LM-Firefly/Rules</a>
      </td>
    </tr>
    <tr>
      <td><code>games-cn</code></td>
      <td>游戏平台、游戏下载在中国大陆可直连的规则列表
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>gfw</code></td>
      <td>被 GFW 屏蔽的域名列表
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>gits</code></td>
      <td>Git仓库规则集合 <br> 包含 GitHub，GitLab，Gitee，GitBook
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>google</code></td>
      <td> Google 谷歌服务
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>googlefcm</code></td>
      <td>Google Firebase Cloud Messaging 谷歌推送服务
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>httpdns</code></td>
      <td>需要屏蔽的 HTTPDNS 列表
      <br> 规则源:
      <a href="https://github.com/VirgilClyne/GetSomeFries">@VirgilClyne/GetSomeFries</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      <a href="https://github.com/SunsetMkt/anti-ip-attribution">@SunsetMkt/anti-ip-attribution</a>
      </td>
    </tr>
    <tr>
      <td><code>instagram</code></td>
      <td>Instagram 照片分享社交平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>line</code></td>
      <td>Line 即时通讯软件
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>netflix</code></td>
      <td>Netflix 视频流媒体平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>onedrive</code></td>
      <td>OneDrive 网盘
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>paypal</code></td>
      <td>PayPal 在线支付与转账平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>primevideo</code></td>
      <td>PrimeVideo 视频流媒体平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>private</code></td>
      <td>私有网络地址
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>proxy</code></td>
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
      <td><code>spotify</code></td>
      <td>Spotify 音乐流媒体平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>telegram</code></td>
      <td>Telegram 即时通讯软件
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>threads</code></td>
      <td>Threads 社交平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>tiktok</code></td>
      <td>TikTok 短视频平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      <a href="https://github.com/jmdugan/blocklists">@jmdugan/blocklists</a>
      </td>
    </tr>
    <tr>
      <td><code>twitch</code></td>
      <td>Twitch 直播平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>twitter</code></td>
      <td>Twitter 社交平台
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>whatsapp</code></td>
      <td>WhatsApp 即时通讯软件
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
    <tr>
      <td><code>youtube</code></td>
      <td>YouTube 视频网站
      <br> 规则源:
      <a href="https://github.com/blackmatrix7/ios_rule_script">@blackmatrix7/ios_rule_script</a>
      <a href="https://github.com/MetaCubeX/meta-rules-dat">@MetaCubeX/meta-rules-dat</a>
      </td>
    </tr>
  </tbody>
</table>


## 规则目录

### surge、loon、quantumultx、egern 和 mihomo/clash.meta 完整规则集目录

<table>
    <tr>
        <th>Surge</th>
        <th>Loon</th>
        <th>QuantumultX</th>
        <th>Egern</th>
        <th>Meta</th>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/adrules.list">[surge] adrules</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/adrules.list">[Loon] adrules</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/adrules.list">[QuantumultX] adrules</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/adrules.yaml">[Egern] adrules</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/adrules.list">[Meta] adrules</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/ai.list">[surge] ai</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/ai.list">[Loon] ai</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/ai.list">[QuantumultX] ai</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/ai.yaml">[Egern] ai</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ai.list">[Meta] ai</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/apns.list">[surge] apns</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/apns.list">[Loon] apns</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/apns.list">[QuantumultX] apns</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/apns.yaml">[Egern] apns</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/apns.list">[Meta] apns</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/apple.list">[surge] apple</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/apple.list">[Loon] apple</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/apple.list">[QuantumultX] apple</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/apple.yaml">[Egern] apple</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/apple.list">[Meta] apple</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/apple-cn.list">[surge] apple-cn</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/apple-cn.list">[Loon] apple-cn</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/apple-cn.list">[QuantumultX] apple-cn</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/apple-cn.yaml">[Egern] apple-cn</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/apple-cn.list">[Meta] apple-cn</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/apple-proxy.list">[surge] apple-proxy</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/apple-proxy.list">[Loon] apple-proxy</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/apple-proxy.list">[QuantumultX] apple-proxy</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/apple-proxy.yaml">[Egern] apple-proxy</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/apple-proxy.list">[Meta] apple-proxy</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/apple-tv.list">[surge] apple-tv</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/apple-tv.list">[Loon] apple-tv</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/apple-tv.list">[QuantumultX] apple-tv</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/apple-tv.yaml">[Egern] apple-tv</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/apple-tv.list">[Meta] apple-tv</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/bilibili.list">[surge] bilibili</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/bilibili.list">[Loon] bilibili</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/bilibili.list">[QuantumultX] bilibili</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/bilibili.yaml">[Egern] bilibili</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/bilibili.list">[Meta] bilibili</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/cn.list">[surge] cn</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/cn.list">[Loon] cn</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/cn.list">[QuantumultX] cn</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/cn.yaml">[Egern] cn</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/cn.list">[Meta] cn</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/cncidr.list">[surge] cncidr</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/cncidr.list">[Loon] cncidr</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/cncidr.list">[QuantumultX] cncidr</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/cncidr.yaml">[Egern] cncidr</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/cncidr.list">[Meta] cncidr</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/cncidr-resolve.list">[surge] cncidr-resolve</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/cncidr-resolve.list">[Loon] cncidr-resolve</a></td>
        <td></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/cncidr-resolve.yaml">[Egern] cncidr-resolve</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/cncidr-resolve.list">[Meta] cncidr-resolve</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/discord.list">[surge] discord</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/discord.list">[Loon] discord</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/discord.list">[QuantumultX] discord</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/discord.yaml">[Egern] discord</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/discord.list">[Meta] discord</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/disney.list">[surge] disney</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/disney.list">[Loon] disney</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/disney.list">[QuantumultX] disney</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/disney.yaml">[Egern] disney</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/disney.list">[Meta] disney</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/douyin.list">[surge] douyin</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/douyin.list">[Loon] douyin</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/douyin.list">[QuantumultX] douyin</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/douyin.yaml">[Egern] douyin</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/douyin.list">[Meta] douyin</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/facebook.list">[surge] facebook</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/facebook.list">[Loon] facebook</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/facebook.list">[QuantumultX] facebook</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/facebook.yaml">[Egern] facebook</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/facebook.list">[Meta] facebook</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/forum.list">[surge] forum</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/forum.list">[Loon] forum</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/forum.list">[QuantumultX] forum</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/forum.yaml">[Egern] forum</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/forum.list">[Meta] forum</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/games.list">[surge] games</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/games.list">[Loon] games</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/games.list">[QuantumultX] games</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/games.yaml">[Egern] games</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/games.list">[Meta] games</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/games-cn.list">[surge] games-cn</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/games-cn.list">[Loon] games-cn</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/games-cn.list">[QuantumultX] games-cn</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/games-cn.yaml">[Egern] games-cn</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/games-cn.list">[Meta] games-cn</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/gfw.list">[surge] gfw</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/gfw.list">[Loon] gfw</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/gfw.list">[QuantumultX] gfw</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/gfw.yaml">[Egern] gfw</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/gfw.list">[Meta] gfw</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/gits.list">[surge] gits</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/gits.list">[Loon] gits</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/gits.list">[QuantumultX] gits</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/gits.yaml">[Egern] gits</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/gits.list">[Meta] gits</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/google.list">[surge] google</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/google.list">[Loon] google</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/google.list">[QuantumultX] google</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/google.yaml">[Egern] google</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/google.list">[Meta] google</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/googlefcm.list">[surge] googlefcm</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/googlefcm.list">[Loon] googlefcm</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/googlefcm.list">[QuantumultX] googlefcm</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/googlefcm.yaml">[Egern] googlefcm</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/googlefcm.list">[Meta] googlefcm</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/httpdns.list">[surge] httpdns</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/httpdns.list">[Loon] httpdns</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/httpdns.list">[QuantumultX] httpdns</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/httpdns.yaml">[Egern] httpdns</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/httpdns.list">[Meta] httpdns</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/instagram.list">[surge] instagram</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/instagram.list">[Loon] instagram</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/instagram.list">[QuantumultX] instagram</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/instagram.yaml">[Egern] instagram</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/instagram.list">[Meta] instagram</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/line.list">[surge] line</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/line.list">[Loon] line</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/line.list">[QuantumultX] line</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/line.yaml">[Egern] line</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/line.list">[Meta] line</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/netflix.list">[surge] netflix</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/netflix.list">[Loon] netflix</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/netflix.list">[QuantumultX] netflix</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/netflix.yaml">[Egern] netflix</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/netflix.list">[Meta] netflix</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/onedrive.list">[surge] onedrive</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/onedrive.list">[Loon] onedrive</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/onedrive.list">[QuantumultX] onedrive</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/onedrive.yaml">[Egern] onedrive</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/onedrive.list">[Meta] onedrive</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/paypal.list">[surge] paypal</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/paypal.list">[Loon] paypal</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/paypal.list">[QuantumultX] paypal</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/paypal.yaml">[Egern] paypal</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/paypal.list">[Meta] paypal</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/primevideo.list">[surge] primevideo</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/primevideo.list">[Loon] primevideo</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/primevideo.list">[QuantumultX] primevideo</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/primevideo.yaml">[Egern] primevideo</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/primevideo.list">[Meta] primevideo</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/private.list">[surge] private</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/private.list">[Loon] private</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/private.list">[QuantumultX] private</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/private.yaml">[Egern] private</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/private.list">[Meta] private</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/proxy.list">[surge] proxy</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/proxy.list">[Loon] proxy</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/proxy.list">[QuantumultX] proxy</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/proxy.yaml">[Egern] proxy</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/proxy.list">[Meta] proxy</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/spotify.list">[surge] spotify</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/spotify.list">[Loon] spotify</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/spotify.list">[QuantumultX] spotify</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/spotify.yaml">[Egern] spotify</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/spotify.list">[Meta] spotify</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/telegram.list">[surge] telegram</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/telegram.list">[Loon] telegram</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/telegram.list">[QuantumultX] telegram</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/telegram.yaml">[Egern] telegram</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/telegram.list">[Meta] telegram</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/threads.list">[surge] threads</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/threads.list">[Loon] threads</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/threads.list">[QuantumultX] threads</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/threads.yaml">[Egern] threads</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/threads.list">[Meta] threads</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/tiktok.list">[surge] tiktok</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/tiktok.list">[Loon] tiktok</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/tiktok.list">[QuantumultX] tiktok</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/tiktok.yaml">[Egern] tiktok</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/tiktok.list">[Meta] tiktok</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/twitch.list">[surge] twitch</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/twitch.list">[Loon] twitch</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/twitch.list">[QuantumultX] twitch</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/twitch.yaml">[Egern] twitch</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/twitch.list">[Meta] twitch</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/twitter.list">[surge] twitter</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/twitter.list">[Loon] twitter</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/twitter.list">[QuantumultX] twitter</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/twitter.yaml">[Egern] twitter</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/twitter.list">[Meta] twitter</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/whatsapp.list">[surge] whatsapp</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/whatsapp.list">[Loon] whatsapp</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/whatsapp.list">[QuantumultX] whatsapp</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/whatsapp.yaml">[Egern] whatsapp</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/whatsapp.list">[Meta] whatsapp</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/surge/youtube.list">[surge] youtube</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/loon/youtube.list">[Loon] youtube</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/quantumultx/youtube.list">[QuantumultX] youtube</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/egern/youtube.yaml">[Egern] youtube</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/youtube.list">[Meta] youtube</a></td>
    </tr>
</table>

### mihomo/clash.meta 类型拆分规则集目录

<table>
    <tr>
        <th>meta/domain</th>
        <th>meta/ipcidr</th>
        <th>meta/classical</th>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/adrules.mrs">[meta/domain] adrules(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/adrules.list">[meta/domain] adrules(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/adrules.mrs">[meta/ipcidr] adrules(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/adrules.list">[meta/ipcidr] adrules(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/classical/adrules.list">[meta/classical] adrules(text)</a></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/ai.mrs">[meta/domain] ai(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/ai.list">[meta/domain] ai(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/apns.mrs">[meta/domain] apns(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/apns.list">[meta/domain] apns(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/apns.mrs">[meta/ipcidr] apns(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/apns.list">[meta/ipcidr] apns(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/apple.mrs">[meta/domain] apple(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/apple.list">[meta/domain] apple(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/apple.mrs">[meta/ipcidr] apple(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/apple.list">[meta/ipcidr] apple(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/apple-cn.mrs">[meta/domain] apple-cn(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/apple-cn.list">[meta/domain] apple-cn(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/apple-proxy.mrs">[meta/domain] apple-proxy(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/apple-proxy.list">[meta/domain] apple-proxy(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/apple-tv.mrs">[meta/domain] apple-tv(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/apple-tv.list">[meta/domain] apple-tv(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/bilibili.mrs">[meta/domain] bilibili(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/bilibili.list">[meta/domain] bilibili(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/bilibili.mrs">[meta/ipcidr] bilibili(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/bilibili.list">[meta/ipcidr] bilibili(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/cn.mrs">[meta/domain] cn(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/cn.list">[meta/domain] cn(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/cn.mrs">[meta/ipcidr] cn(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/cn.list">[meta/ipcidr] cn(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/discord.mrs">[meta/domain] discord(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/discord.list">[meta/domain] discord(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/disney.mrs">[meta/domain] disney(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/disney.list">[meta/domain] disney(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/douyin.mrs">[meta/domain] douyin(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/douyin.list">[meta/domain] douyin(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/facebook.mrs">[meta/domain] facebook(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/facebook.list">[meta/domain] facebook(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/facebook.mrs">[meta/ipcidr] facebook(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/facebook.list">[meta/ipcidr] facebook(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/fake-ip-filter.mrs">[meta/domain] fake-ip-filter(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/fake-ip-filter.list">[meta/domain] fake-ip-filter(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/forum.mrs">[meta/domain] forum(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/forum.list">[meta/domain] forum(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/games.mrs">[meta/domain] games(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/games.list">[meta/domain] games(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/games.mrs">[meta/ipcidr] games(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/games.list">[meta/ipcidr] games(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/games-cn.mrs">[meta/domain] games-cn(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/games-cn.list">[meta/domain] games-cn(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/gfw.mrs">[meta/domain] gfw(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/gfw.list">[meta/domain] gfw(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/gfw.mrs">[meta/ipcidr] gfw(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/gfw.list">[meta/ipcidr] gfw(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/gits.mrs">[meta/domain] gits(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/gits.list">[meta/domain] gits(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/google.mrs">[meta/domain] google(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/google.list">[meta/domain] google(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/google.mrs">[meta/ipcidr] google(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/google.list">[meta/ipcidr] google(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/googlefcm.mrs">[meta/domain] googlefcm(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/googlefcm.list">[meta/domain] googlefcm(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/googlefcm.mrs">[meta/ipcidr] googlefcm(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/googlefcm.list">[meta/ipcidr] googlefcm(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/httpdns.mrs">[meta/domain] httpdns(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/httpdns.list">[meta/domain] httpdns(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/httpdns.mrs">[meta/ipcidr] httpdns(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/httpdns.list">[meta/ipcidr] httpdns(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/instagram.mrs">[meta/domain] instagram(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/instagram.list">[meta/domain] instagram(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/line.mrs">[meta/domain] line(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/line.list">[meta/domain] line(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/line.mrs">[meta/ipcidr] line(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/line.list">[meta/ipcidr] line(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/netflix.mrs">[meta/domain] netflix(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/netflix.list">[meta/domain] netflix(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/netflix.mrs">[meta/ipcidr] netflix(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/netflix.list">[meta/ipcidr] netflix(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/onedrive.mrs">[meta/domain] onedrive(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/onedrive.list">[meta/domain] onedrive(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/paypal.mrs">[meta/domain] paypal(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/paypal.list">[meta/domain] paypal(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/primevideo.mrs">[meta/domain] primevideo(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/primevideo.list">[meta/domain] primevideo(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/private.mrs">[meta/domain] private(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/private.list">[meta/domain] private(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/private.mrs">[meta/ipcidr] private(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/private.list">[meta/ipcidr] private(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/proxy.mrs">[meta/domain] proxy(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/proxy.list">[meta/domain] proxy(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/proxy.mrs">[meta/ipcidr] proxy(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/proxy.list">[meta/ipcidr] proxy(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/spotify.mrs">[meta/domain] spotify(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/spotify.list">[meta/domain] spotify(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/spotify.mrs">[meta/ipcidr] spotify(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/spotify.list">[meta/ipcidr] spotify(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/telegram.mrs">[meta/domain] telegram(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/telegram.list">[meta/domain] telegram(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/telegram.mrs">[meta/ipcidr] telegram(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/telegram.list">[meta/ipcidr] telegram(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/threads.mrs">[meta/domain] threads(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/threads.list">[meta/domain] threads(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/tiktok.mrs">[meta/domain] tiktok(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/tiktok.list">[meta/domain] tiktok(text)</a></td>
        <td></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/twitch.mrs">[meta/domain] twitch(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/twitch.list">[meta/domain] twitch(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/twitch.mrs">[meta/ipcidr] twitch(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/twitch.list">[meta/ipcidr] twitch(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/twitter.mrs">[meta/domain] twitter(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/twitter.list">[meta/domain] twitter(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/twitter.mrs">[meta/ipcidr] twitter(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/twitter.list">[meta/ipcidr] twitter(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/whatsapp.mrs">[meta/domain] whatsapp(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/whatsapp.list">[meta/domain] whatsapp(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/whatsapp.mrs">[meta/ipcidr] whatsapp(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/whatsapp.list">[meta/ipcidr] whatsapp(text)</a></td>
        <td></td>
    </tr>
    <tr>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/youtube.mrs">[meta/domain] youtube(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/domain/youtube.list">[meta/domain] youtube(text)</a></td>
        <td><a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/youtube.mrs">[meta/ipcidr] youtube(mrs)</a><br><br>
        <a href="https://github.com/nekosayax/rule-set/raw/refs/heads/ruleset/meta/ipcidr/youtube.list">[meta/ipcidr] youtube(text)</a></td>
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
- [@SunsetMkt/anti-ip-attribution](https://github.com/SunsetMkt/anti-ip-attribution)
- [@TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule)
- [@VirgilClyne/GetSomeFries](https://github.com/VirgilClyne/GetSomeFries)
- [@Elysian-Realme/FuGfConfig](https://github.com/Elysian-Realme/FuGfConfig)
- [@juewuy/ShellCrash](https://github.com/juewuy/ShellCrash)
- [@vernesong/OpenClash](https://github.com/vernesong/OpenClash)
- [@XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection)
- [@ngosang/trackerslist](https://github.com/ngosang/trackerslist)
- [@uselibrary/PCDN](https://github.com/uselibrary/PCDN)
- [@ConnersHua/RuleGo](https://github.com/ConnersHua/RuleGo)
- [@jmdugan/blocklists](https://github.com/jmdugan/blocklists)

## 项目 Star 数增长趋势

[![Stargazers over time](https://starchart.cc/nekosayax/rule-set.svg?variant=adaptive)](https://starchart.cc/nekosayax/rule-set)