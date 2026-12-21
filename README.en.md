<div align="center">

<picture>
<source media="(max-width: 600px)" srcset="assets/banner-mobile-en.svg">
<img src="assets/banner-en.svg" alt="Corvo: Check newly disclosed security vulnerabilities, every day." width="100%">
</picture>

**[Get it by email](https://ai-turn.github.io/corvo/en/#subscribe)** · [Site](https://ai-turn.github.io/corvo/en/) · [Daily lists](#daily-lists) · [한국어](README.md)

<!-- badges:start -->
[![Today 9](https://img.shields.io/badge/Today-9-424242)](news/2026-12-22.en.md) [![Exploited 0](https://img.shields.io/badge/Exploited-0-424242)](news/2026-12-22.en.md) [![Total 282](https://img.shields.io/badge/Total-282-424242)](news/) [![Updated 12-22 08:30 KST](https://img.shields.io/badge/Updated-12--22%2008%3A30%20KST-424242)](https://github.com/ai-turn/corvo/commits/main)
<!-- badges:end -->

</div>

New vulnerabilities from KISA, CISA, GitHub Advisory and JVN are listed by date every day. Actively exploited and high-risk ones go out by email each morning, in Korean.

<!-- mail:start -->
<p align="center"><a href="https://ai-turn.github.io/corvo/en/#mail"><img src="assets/mail-2026-12-22.png" width="600" alt="The top of a Korean email preview using Dec 22 vulnerabilities"></a><br>
<em>Email preview using Dec 22 vulnerabilities. Emails are in Korean.</em></p>
<!-- mail:end -->

<!-- title:start -->
## Vulnerabilities for Dec 22
<!-- title:end -->

Actively exploited vulnerabilities (CISA KEV) come first, the rest by CVSS score.

<!-- top:start -->
Of the 9 new vulnerabilities on Dec 22, these come first: 2 Critical and 3 High. [See full list](news/2026-12-22.en.md)

- 9.8 **Ascensio System**<br>Ascensio System fixed three flaws in ONLYOFFICE Workspace. One involves an encryption key hard-coded into the product.<br><sub>[CVE-2026-142118](https://nvd.nist.gov/vuln/detail/CVE-2026-142118) · Fixed in: 12.9.0</sub>

- 9.1 **Hitachi Disk Array Systems**<br>The SMI-S provider has a flaw involving XML external entities, but details are not public.<br><sub>[CVE-2023-37364](https://nvd.nist.gov/vuln/detail/CVE-2023-37364)</sub>

- 8.8 **numcodecs**<br>Reading a crafted array can make numcodecs run arbitrary code during decoding.<br><sub>[CVE-2026-149205](https://nvd.nist.gov/vuln/detail/CVE-2026-149205) · Fixed in: 0.15.2, 0.16.6, 0.17.1</sub>

- 8.7 **com.vaadin:vaadin-server**<br>Repeated requests with a nonnumeric v-uiId exhaust Vaadin Framework's worker threads and bring the application down.<br><sub>[CVE-2026-110803](https://nvd.nist.gov/vuln/detail/CVE-2026-110803) · Fixed in: 8.32.2</sub>

- 7.6 **moby/moby/v2**<br>A crafted DNS response can make Docker Engine skip registry certificate checks and allow unencrypted connections, exposing credentials or allowing images to be replaced.<br><sub>[CVE-2026-92543](https://nvd.nist.gov/vuln/detail/CVE-2026-92543) · Fixed in: Docker Engine v29.8.2, github.com/moby/moby/v2 2.0.0-beta.25</sub>
<!-- top:end -->

## Daily lists

<!-- news:start -->
### December 2026

- [Dec 22](news/2026-12-22.en.md): Ascensio System and 8 more, including 2 Critical and 5 High
- [Dec 21](news/2026-12-21.en.md): No vulnerabilities found
- [Dec 20](news/2026-12-20.en.md): No vulnerabilities found
- [Dec 19](news/2026-12-19.en.md): Mitel MiCollab and MiVoice and 18 more, including 5 Critical and 11 High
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
<tr><td nowrap><a href="https://www.boho.or.kr/kr/bbs/list.do?menuNo=205020&amp;bbsId=B0000133"><b>KISA KrCERT/CC</b></a></td><td nowrap>Korea</td><td>Security update notices</td><td align="center" nowrap>1</td></tr>
<tr><td nowrap><a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog"><b>CISA KEV</b></a></td><td nowrap>US</td><td>Actively exploited</td><td align="center" nowrap>0</td></tr>
<tr><td nowrap><a href="https://www.cisa.gov/news-events/cybersecurity-advisories"><b>CISA advisories</b></a></td><td nowrap>US</td><td>Industrial control systems and medical devices included</td><td align="center" nowrap>0</td></tr>
<tr><td nowrap><a href="https://github.com/advisories"><b>GitHub Advisory</b></a></td><td nowrap>Open source</td><td>High severity and above</td><td align="center" nowrap>5</td></tr>
<tr><td nowrap><a href="https://jvndb.jvn.jp/index.html"><b>JVN iPedia</b></a></td><td nowrap>Japan</td><td>Mostly Japanese products</td><td align="center" nowrap>3</td></tr>
</table>
<!-- sources:end -->

</details>

## Note

Collected and summarized automatically, so details may be wrong or missing. Always check the original advisory before you act.
