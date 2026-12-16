<div align="center">

<picture>
<source media="(max-width: 600px)" srcset="assets/banner-mobile-en.svg">
<img src="assets/banner-en.svg" alt="Corvo: Check newly disclosed security vulnerabilities, every day." width="100%">
</picture>

**[Get it by email](https://ai-turn.github.io/corvo/en/#subscribe)** · [Site](https://ai-turn.github.io/corvo/en/) · [Daily lists](#daily-lists) · [한국어](README.md)

<!-- badges:start -->
[![Today 44](https://img.shields.io/badge/Today-44-424242)](news/2026-12-17.en.md) [![Exploited 22](https://img.shields.io/badge/Exploited-22-a52b26)](news/2026-12-17.en.md) [![Total 234](https://img.shields.io/badge/Total-234-424242)](news/) [![Updated 12-17 08:33 KST](https://img.shields.io/badge/Updated-12--17%2008%3A33%20KST-424242)](https://github.com/ai-turn/corvo/commits/main)
<!-- badges:end -->

</div>

New vulnerabilities from KISA, CISA, GitHub Advisory and JVN are listed by date every day. Actively exploited and high-risk ones go out by email each morning, in Korean.

<!-- mail:start -->
<p align="center"><a href="https://ai-turn.github.io/corvo/en/#mail"><img src="assets/mail-2026-12-17.png" width="600" alt="The top of a Korean email preview using Dec 17 vulnerabilities"></a><br>
<em>Email preview using Dec 17 vulnerabilities. Emails are in Korean.</em></p>
<!-- mail:end -->

<!-- title:start -->
## Vulnerabilities for Dec 17
<!-- title:end -->

Actively exploited vulnerabilities (CISA KEV) come first, the rest by CVSS score.

<!-- top:start -->
Of the 44 new vulnerabilities on Dec 17, these come first: 18 actively exploited, 15 Critical, 6 High and 1 with no score. [See full list](news/2026-12-17.en.md)

- 10.0 **SAP NetWeaver AS ABAP and ABAP Platform** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>With certain configurations, faulty signature checks let someone bypass login and impersonate users, including administrators.<br><sub>[CVE-2026-120017](https://nvd.nist.gov/vuln/detail/CVE-2026-120017)</sub>

- 10.0 **ADOdb** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>When an application connects to PostgreSQL and passes user input to pg\_insert\_id(), an attacker can run arbitrary SQL statements.<br><sub>[CVE-2025-46337](https://nvd.nist.gov/vuln/detail/CVE-2025-46337)</sub>

- 10.0 **Cisco Secure Firewall Adaptive Security…** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>A memory overflow can let a remote attacker run arbitrary code on the device without logging in.<br><sub>[CVE-2026-131524](https://nvd.nist.gov/vuln/detail/CVE-2026-131524)</sub>

- 9.8 **Zyxel Multiple Firewalls** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>The firewall's CGI program lacks proper access controls, allowing a remote attacker to bypass web login and gain administrator access.<br><sub>[CVE-2022-0342](https://nvd.nist.gov/vuln/detail/CVE-2022-0342)</sub>

- 9.8 **Fortinet FortiWeb** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>A remote attacker can manipulate paths in the management interface to bypass login and execute requests as an administrator.<br><sub>[CVE-2026-142383](https://nvd.nist.gov/vuln/detail/CVE-2026-142383)</sub>

- 9.5 **Veeam Service Provider Console** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>An attacker can impersonate a managed agent and obtain its credentials without logging in.<br><sub>[CVE-2026-58073](https://nvd.nist.gov/vuln/detail/CVE-2026-58073)</sub>

- 9.1 **Vercel Next.js** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>When an application relies on Next.js middleware for access checks, an attacker can bypass them and reach protected resources.<br><sub>[CVE-2025-29927](https://nvd.nist.gov/vuln/detail/CVE-2025-29927)</sub>

- 9.1 **Claris FileMaker Server** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>A request with an extended privilege header can access the XML Web Publishing interface even when Custom Web Publishing with XML is disabled.<br><sub>[CVE-2026-86934](https://nvd.nist.gov/vuln/detail/CVE-2026-86934)</sub>

- 8.6 **F5 BIG-IP** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>A logged-in user with at least the Manager role can use iControl REST to create configuration objects that run arbitrary commands.<br><sub>[CVE-2026-41225](https://nvd.nist.gov/vuln/detail/CVE-2026-41225)</sub>

- 8.4 **Apple Multiple Products** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>A malicious app can exploit memory corruption in IOSurfaceAccelerator to run arbitrary code with kernel privileges.<br><sub>[CVE-2022-26771](https://nvd.nist.gov/vuln/detail/CVE-2022-26771)</sub>

- 8.3 **Google Chromium** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>An attacker who has compromised the GPU process can use specific interface gestures to exploit a memory write flaw and escape the sandbox.<br><sub>[CVE-2024-3157](https://nvd.nist.gov/vuln/detail/CVE-2024-3157)</sub>

- 8.1 **Apache HTTP Server** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>Depending on the server's rewrite rules and configuration, an attacker can run scripts not directly reachable by URL or read CGI script source code.<br><sub>[CVE-2024-38474](https://nvd.nist.gov/vuln/detail/CVE-2024-38474)</sub>

- 7.6 **Grafana** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>An attacker can redirect users to a malicious plugin that runs JavaScript in their browsers, and can also read server resources without permission if Grafana Image Renderer is installed.<br><sub>[CVE-2025-4123](https://nvd.nist.gov/vuln/detail/CVE-2025-4123)</sub>

- 7.5 **Microsoft Windows** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>A crafted HTTP request makes HTTP.sys read outside the intended memory range and disclose sensitive data.<br><sub>[CVE-2026-145705](https://nvd.nist.gov/vuln/detail/CVE-2026-145705)</sub>

- 6.9 **Liferay Portal and DXP** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>JavaScript injected into a blog entry's cover image caption can run in a user's browser.<br><sub>[CVE-2025-4576](https://nvd.nist.gov/vuln/detail/CVE-2025-4576)</sub>

- 6.5 **Adobe Experience Manager** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>A low-privileged user can manipulate server requests to bypass security controls and read information without permission.<br><sub>[CVE-2025-54249](https://nvd.nist.gov/vuln/detail/CVE-2025-54249)</sub>

- 5.3 **Argo Project Argo CD** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>Anyone can access /api/v1/settings without logging in and see the passwordPattern setting.<br><sub>[CVE-2024-37152](https://nvd.nist.gov/vuln/detail/CVE-2024-37152)</sub>

- 5.3 **Apache Tomcat** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>A crafted HTTP trailer header can make Tomcat treat one request as several, allowing request smuggling when it runs behind a reverse proxy.<br><sub>[CVE-2023-45648](https://nvd.nist.gov/vuln/detail/CVE-2023-45648)</sub>

- 10.0 **JP1/IT Desktop Management 2**<br>Ten flaws were found in JP1/IT Desktop Management 2. Their types and effects are not public.<br><sub>[CVE-2026-129558](https://nvd.nist.gov/vuln/detail/CVE-2026-129558)</sub>

- 9.8 **Oracle**<br>The server has an access control flaw, but details are not public.<br><sub>[CVE-2026-127507](https://nvd.nist.gov/vuln/detail/CVE-2026-127507)</sub>

- 9.8 **Hitachi Disk Array Systems**<br>Security information for Hitachi Disk Array Systems lists at least ten flaws. These include flaws that allow remote code execution.<br><sub>[CVE-2026-100202](https://nvd.nist.gov/vuln/detail/CVE-2026-100202)</sub>

- 9.8 **JP1/File Transmission Server/FTP**<br>JP1/File Transmission Server/FTP has a flaw, but its type and effects are not public.<br><sub>[CVE-2026-110388](https://nvd.nist.gov/vuln/detail/CVE-2026-110388)</sub>

- 9.8 **JP1/Integrated Management**<br>Three flaws were found in JP1/Integrated Management 3 - Manager, JP1/Integrated Management 2 - Manager, and JP1/Integrated Management. Their types and effects are not public.<br><sub>[CVE-2026-107438](https://nvd.nist.gov/vuln/detail/CVE-2026-107438)</sub>

- 9.8 **JP1/SNMP System Observer**<br>The type and effects of a flaw found in JP1/SNMP System Observer are not public.<br><sub>[CVE-2026-110389](https://nvd.nist.gov/vuln/detail/CVE-2026-110389)</sub>

- 9.3 **monailabel**<br>With default settings, anyone who can reach the server can manipulate image or label paths to write files wherever the server has permission.<br><sub>[CVE-2026-133968](https://nvd.nist.gov/vuln/detail/CVE-2026-133968) · Fixed in: 0.8.6</sub>

- No score **IIS NET 취약점 보안점검 권고**<br>KISA advised checking IIS NET for vulnerabilities.<br><sub>No CVE</sub>
<!-- top:end -->

## Daily lists

<!-- news:start -->
### December 2026

- [Dec 17](news/2026-12-17.en.md): SAP NetWeaver AS ABAP and ABAP Platform and 43 more, including 19 Critical and 17 High
- [Dec 16](news/2026-12-16.en.md): ONLYOFFICE Workspace and 24 more, including 8 Critical and 13 High
- [Dec 15](news/2026-12-15.en.md): SolarWinds and 12 more, including 4 Critical and 5 High
- [Dec 14](news/2026-12-14.en.md): No vulnerabilities found
- [Dec 13](news/2026-12-13.en.md): @convex-dev/auth and 6 more, including 1 Critical and 5 High
- [Dec 12](news/2026-12-12.en.md): Vite and 34 more, including 9 Critical and 25 High
- [Dec 11](news/2026-12-11.en.md): Fortinet FortiAnalyzer and FortiManager and 25 more, including 4 Critical and 16 High
- [Dec 10](news/2026-12-10.en.md): Microsoft .NET Framework and 41 more, including 11 Critical and 24 High
- [Dec 9](news/2026-12-09.en.md): gogs.io/gogs and 24 more, including 4 Critical and 16 High
- [Dec 8](news/2026-12-08.en.md): Microsoft Exchange Server and 15 more, including 3 Critical and 11 High
- [Dec 7](news/2026-12-07.en.md): No vulnerabilities found
- [Dec 6](news/2026-12-06.en.md): tar, 1 vulnerability (High)

Lists before Dec 6 are in Korean: [Korean archive](README.md#날짜별-목록).
<!-- news:end -->

All daily lists are in the [news folder](news/).

## Sources

<details>
<summary>Show the 5 sources</summary>

<!-- sources:start -->
<table>
<tr><th nowrap>Source</th><th nowrap>Region</th><th>Scope</th><th nowrap>Today</th></tr>
<tr><td nowrap><a href="https://www.boho.or.kr/kr/bbs/list.do?menuNo=205020&amp;bbsId=B0000133"><b>KISA KrCERT/CC</b></a></td><td nowrap>Korea</td><td>Security update notices</td><td align="center" nowrap>2</td></tr>
<tr><td nowrap><a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog"><b>CISA KEV</b></a></td><td nowrap>US</td><td>Actively exploited</td><td align="center" nowrap>22</td></tr>
<tr><td nowrap><a href="https://www.cisa.gov/news-events/cybersecurity-advisories"><b>CISA advisories</b></a></td><td nowrap>US</td><td>Industrial control systems and medical devices included</td><td align="center" nowrap>0</td></tr>
<tr><td nowrap><a href="https://github.com/advisories"><b>GitHub Advisory</b></a></td><td nowrap>Open source</td><td>High severity and above</td><td align="center" nowrap>3</td></tr>
<tr><td nowrap><a href="https://jvndb.jvn.jp/index.html"><b>JVN iPedia</b></a></td><td nowrap>Japan</td><td>Mostly Japanese products</td><td align="center" nowrap>17</td></tr>
</table>
<!-- sources:end -->

</details>

## Note

Collected and summarized automatically, so details may be wrong or missing. Always check the original advisory before you act.
