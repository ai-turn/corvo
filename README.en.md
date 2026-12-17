<div align="center">

<picture>
<source media="(max-width: 600px)" srcset="assets/banner-mobile-en.svg">
<img src="assets/banner-en.svg" alt="Corvo: Check newly disclosed security vulnerabilities, every day." width="100%">
</picture>

**[Get it by email](https://ai-turn.github.io/corvo/en/#subscribe)** · [Site](https://ai-turn.github.io/corvo/en/) · [Daily lists](#daily-lists) · [한국어](README.md)

<!-- badges:start -->
[![Today 20](https://img.shields.io/badge/Today-20-424242)](news/2026-12-18.en.md) [![Exploited 3](https://img.shields.io/badge/Exploited-3-a52b26)](news/2026-12-18.en.md) [![Total 254](https://img.shields.io/badge/Total-254-424242)](news/) [![Updated 12-18 08:32 KST](https://img.shields.io/badge/Updated-12--18%2008%3A32%20KST-424242)](https://github.com/ai-turn/corvo/commits/main)
<!-- badges:end -->

</div>

New vulnerabilities from KISA, CISA, GitHub Advisory and JVN are listed by date every day. Actively exploited and high-risk ones go out by email each morning, in Korean.

<!-- mail:start -->
<p align="center"><a href="https://ai-turn.github.io/corvo/en/#mail"><img src="assets/mail-2026-12-18.png" width="600" alt="The top of a Korean email preview using Dec 18 vulnerabilities"></a><br>
<em>Email preview using Dec 18 vulnerabilities. Emails are in Korean.</em></p>
<!-- mail:end -->

<!-- title:start -->
## Vulnerabilities for Dec 18
<!-- title:end -->

Actively exploited vulnerabilities (CISA KEV) come first, the rest by CVSS score.

<!-- top:start -->
Of the 20 new vulnerabilities on Dec 18, these come first: 3 actively exploited, 7 Critical and 5 with no score. [See full list](news/2026-12-18.en.md)

- 9.5 **Ping Identity PingAM** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>In default self-hosted deployments with self-service registration enabled in the top-level realm, someone can register a reserved username and gain temporary elevated access.<br><sub>[CVE-2026-133146](https://nvd.nist.gov/vuln/detail/CVE-2026-133146)</sub>

- 9.2 **Barracuda Networks Email Security…** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>Anyone who can reach the web interface can run operating system commands without logging in and gain root access.<br><sub>[CVE-2026-151754](https://nvd.nist.gov/vuln/detail/CVE-2026-151754)</sub>

- 5.3 **Drupal Core** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>JSON:API does not adequately check access to some data, so people can read restricted information without logging in.<br><sub>[CVE-2026-154269](https://nvd.nist.gov/vuln/detail/CVE-2026-154269)</sub>

- 10.0 **Cisco**<br>Cisco fixed two flaws in Secure Firewall ASA and Secure Firewall FTD. One writes data past the end of a memory buffer.<br><sub>[CVE-2026-131524](https://nvd.nist.gov/vuln/detail/CVE-2026-131524) · Fixed in: ASA 9.16.4.103, 9.18.4.94, 9.20.4.49 [and 10 more](https://www.boho.or.kr/kr/bbs/view.do?searchCnd=&bbsId=B0000133&searchWrd=&menuNo=205020&pageIndex=1&categoryCode=&nttId=73331)</sub>

- 9.8 **Apache**<br>Apache fixed multiple flaws in Tomcat. One allows authentication to be bypassed.<br><sub>[CVE-2026-133325](https://nvd.nist.gov/vuln/detail/CVE-2026-133325)</sub>

- 9.4 **Tozed Kangwei ZLT X300 / X300A 5G CPE…**<br>A rogue LTE base station can impersonate the carrier's configuration server and inject commands for the router to run.<br><sub>[CVE-2026-147761](https://nvd.nist.gov/vuln/detail/CVE-2026-147761)</sub>

- 9.3 **Crebri Technologies ERP**<br>Anyone can access another user's password reset token without logging in and use it to take over the account.<br><sub>[CVE-2026-147536](https://nvd.nist.gov/vuln/detail/CVE-2026-147536)</sub>

- 9.3 **LPD-MAX LPD-503**<br>Unprotected web interfaces let anyone view and change the device's network and Modbus settings without logging in.<br><sub>[CVE-2026-123793](https://nvd.nist.gov/vuln/detail/CVE-2026-123793)</sub>

- No score **Inductive Automation Ignition**<br>Some database operations do not enforce client permissions, allowing a logged-in Vision user to change records without authorization.<br><sub>[CVE-2026-146833](https://nvd.nist.gov/vuln/detail/CVE-2026-146833) · Fixed in: 8.3.11</sub>

- No score **DPS Telecom NetGuardian832-G5**<br>DPS Telecom disclosed 12 flaws in NetGuardian832-G5. These include flaws that can allow an attacker to take full control of the device.<br><sub>[CVE-2026-134590](https://nvd.nist.gov/vuln/detail/CVE-2026-134590)</sub>

- No score **Tenda Technology Co. HG15**<br>Tenda disclosed two flaws in HG15. An attacker can use built-in administrator credentials to gain full access to the device.<br><sub>[CVE-2026-134905](https://nvd.nist.gov/vuln/detail/CVE-2026-134905)</sub>

- No score **Tycon Systems TPDIN-SC48-20**<br>Tycon Systems disclosed five flaws in TPDIN-SC48-20. One lets people control relays and read stored credentials without logging in.<br><sub>[CVE-2026-149932](https://nvd.nist.gov/vuln/detail/CVE-2026-149932)</sub>

- No score **Netis Systems MW5360**<br>A hidden function in the web interface lets people gain administrative control or run commands without logging in.<br><sub>[CVE-2026-144285](https://nvd.nist.gov/vuln/detail/CVE-2026-144285)</sub>
<!-- top:end -->

## Daily lists

<!-- news:start -->
### December 2026

- [Dec 18](news/2026-12-18.en.md): Ping Identity PingAM and 19 more, including 7 Critical and 7 High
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
<tr><td nowrap><a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog"><b>CISA KEV</b></a></td><td nowrap>US</td><td>Actively exploited</td><td align="center" nowrap>3</td></tr>
<tr><td nowrap><a href="https://www.cisa.gov/news-events/cybersecurity-advisories"><b>CISA advisories</b></a></td><td nowrap>US</td><td>Industrial control systems and medical devices included</td><td align="center" nowrap>11</td></tr>
<tr><td nowrap><a href="https://github.com/advisories"><b>GitHub Advisory</b></a></td><td nowrap>Open source</td><td>High severity and above</td><td align="center" nowrap>2</td></tr>
<tr><td nowrap><a href="https://jvndb.jvn.jp/index.html"><b>JVN iPedia</b></a></td><td nowrap>Japan</td><td>Mostly Japanese products</td><td align="center" nowrap>2</td></tr>
</table>
<!-- sources:end -->

</details>

## Note

Collected and summarized automatically, so details may be wrong or missing. Always check the original advisory before you act.
