<div align="center">

<picture>
<source media="(max-width: 600px)" srcset="assets/banner-mobile-en.svg">
<img src="assets/banner-en.svg" alt="Corvo: Check newly disclosed security vulnerabilities, every day." width="100%">
</picture>

**[Get it by email](https://ai-turn.github.io/corvo/en/#subscribe)** · [Site](https://ai-turn.github.io/corvo/en/) · [Daily lists](#daily-lists) · [한국어](README.md)

<!-- badges:start -->
[![Today 5](https://img.shields.io/badge/Today-5-424242)](news/2026-12-24.en.md) [![Exploited 4](https://img.shields.io/badge/Exploited-4-a52b26)](news/2026-12-24.en.md) [![Total 326](https://img.shields.io/badge/Total-326-424242)](news/) [![Updated 12-24 08:30 KST](https://img.shields.io/badge/Updated-12--24%2008%3A30%20KST-424242)](https://github.com/ai-turn/corvo/commits/main)
<!-- badges:end -->

</div>

New vulnerabilities from KISA, CISA, GitHub Advisory and JVN are listed by date every day. Actively exploited and high-risk ones go out by email each morning, in Korean.

<!-- mail:start -->
<p align="center"><a href="https://ai-turn.github.io/corvo/en/#mail"><img src="assets/mail-2026-12-24.png" width="600" alt="The top of a Korean email preview using Dec 24 vulnerabilities"></a><br>
<em>Email preview using Dec 24 vulnerabilities. Emails are in Korean.</em></p>
<!-- mail:end -->

<!-- title:start -->
## Vulnerabilities for Dec 24
<!-- title:end -->

Actively exploited vulnerabilities (CISA KEV) come first, the rest by CVSS score.

<!-- top:start -->
Of the 5 new vulnerabilities on Dec 24, these come first: 2 actively exploited, 2 Critical and 1 High. [See full list](news/2026-12-24.en.md)

- 9.3 **Six Apart Movable Type** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>A crafted request to mt-wizard.cgi lets anyone run operating system commands without logging in.<br><sub>[CVE-2026-125615](https://nvd.nist.gov/vuln/detail/CVE-2026-125615)</sub>

- 9.1 **Quantum CatDV** · ![(!) Actively exploited](https://img.shields.io/badge/%28%21%29%20Actively%20exploited-a52b26)<br>CatDV Server does not require authentication to create accounts, so anyone can create an administrator account and use it to sign in.<br><sub>[CVE-2026-156441](https://nvd.nist.gov/vuln/detail/CVE-2026-156441)</sub>

- 7.4 **wsgidav**<br>If a shared folder contains a directory symlink pointing outside it, a WebDAV user can read, write, or delete files outside the share according to their permissions.<br><sub>[CVE-2026-55560](https://nvd.nist.gov/vuln/detail/CVE-2026-55560) · Fixed in: 4.3.5</sub>
<!-- top:end -->

## Daily lists

<!-- news:start -->
### December 2026

- [Dec 24](news/2026-12-24.en.md): Six Apart Movable Type and 4 more, including 2 Critical and 3 High
- [Dec 23](news/2026-12-23.en.md): ServiceNow AI Platform and 38 more, including 10 Critical and 27 High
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
<tr><td nowrap><a href="https://www.boho.or.kr/kr/bbs/list.do?menuNo=205020&amp;bbsId=B0000133"><b>KISA KrCERT/CC</b></a></td><td nowrap>Korea</td><td>Security update notices</td><td align="center" nowrap>0</td></tr>
<tr><td nowrap><a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog"><b>CISA KEV</b></a></td><td nowrap>US</td><td>Actively exploited</td><td align="center" nowrap>4</td></tr>
<tr><td nowrap><a href="https://www.cisa.gov/news-events/cybersecurity-advisories"><b>CISA advisories</b></a></td><td nowrap>US</td><td>Industrial control systems and medical devices included</td><td align="center" nowrap>0</td></tr>
<tr><td nowrap><a href="https://github.com/advisories"><b>GitHub Advisory</b></a></td><td nowrap>Open source</td><td>High severity and above</td><td align="center" nowrap>1</td></tr>
<tr><td nowrap><a href="https://jvndb.jvn.jp/index.html"><b>JVN iPedia</b></a></td><td nowrap>Japan</td><td>Mostly Japanese products</td><td align="center" nowrap>0</td></tr>
</table>
<!-- sources:end -->

</details>

## Note

Collected and summarized automatically, so details may be wrong or missing. Always check the original advisory before you act.
