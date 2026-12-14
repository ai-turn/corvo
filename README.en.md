<div align="center">

<picture>
<source media="(prefers-color-scheme: dark) and (max-width: 600px)" srcset="assets/banner-mobile-dark-en.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark-en.svg">
<source media="(max-width: 600px)" srcset="assets/banner-mobile-en.svg">
<img src="assets/banner-en.svg" alt="Corvo: Check newly disclosed security vulnerabilities, every day." width="100%">
</picture>

**[Get it by email](https://ai-turn.github.io/security-news/en/#subscribe)** · [Site](https://ai-turn.github.io/security-news/en/) · [Daily lists](#daily-lists) · [한국어](README.md)

<!-- badges:start -->
[![Today 13](https://img.shields.io/badge/Today-13-60646c)](news/2026-12-15.en.md) [![Exploited 0](https://img.shields.io/badge/Exploited-0-60646c)](news/2026-12-15.en.md) [![Total 165](https://img.shields.io/badge/Total-165-60646c)](news/) [![Updated 12-15 08:30 KST](https://img.shields.io/badge/Updated-12--15%2008%3A30%20KST-60646c)](https://github.com/ai-turn/security-news/commits/main)
<!-- badges:end -->

</div>

New vulnerabilities from KISA, CISA, GitHub Advisory and JVN are listed by date every day. Actively exploited and high-risk ones go out by email each morning, in Korean.

<!-- mail:start -->
<p align="center"><a href="https://ai-turn.github.io/security-news/en/#mail"><img src="assets/mail-2026-12-15.png" width="600" alt="The top of a Korean email preview using Dec 15 vulnerabilities"></a><br>
<em>Email preview using Dec 15 vulnerabilities. Emails are in Korean.</em></p>
<!-- mail:end -->

<!-- title:start -->
## Vulnerabilities for Dec 15
<!-- title:end -->

Actively exploited vulnerabilities (CISA KEV) come first, the rest by CVSS score.

<!-- top:start -->
Of the 13 new vulnerabilities on Dec 15, these come first: 3 Critical and 2 with no score. [See full list](news/2026-12-15.en.md)

- <img src="https://img.shields.io/badge/9.9-ce2c31" alt="9.9 Critical"> **SolarWinds**<br>SolarWinds fixed three flaws in Web Help Desk. They include a flaw that allows code injection.<br><sub>[CVE-2026-28333](https://nvd.nist.gov/vuln/detail/CVE-2026-28333) · Fixed in: 2026.4</sub>

- <img src="https://img.shields.io/badge/9.8-ce2c31" alt="9.8 Critical"> **Apache**<br>Apache fixed four flaws in HTTP Server. They include a flaw involving the reuse of freed memory.<br><sub>[CVE-2026-130807](https://nvd.nist.gov/vuln/detail/CVE-2026-130807) · Fixed in: 2.4.72</sub>

- <img src="https://img.shields.io/badge/9.3-ce2c31" alt="9.3 Critical"> **@convex-dev/auth**<br>In apps that use phone sign-in, someone without an account can take over another user's account.<br><sub>[GHSA-v5f6-vr9p-5pr6](https://github.com/advisories/GHSA-v5f6-vr9p-5pr6) · Fixed in: 0.0.99</sub>

- No score **최근 침해사고 급증에 따른 기업 보안점검 권고**<br>KISA recommended security checks for businesses following a recent rise in cyber incidents.<br><sub>No CVE</sub>

- No score **G7 Cybersecurity Working Group…**<br>CISA and the G7 Cybersecurity Working Group highlighted resources and support for improving cybersecurity at small and medium-sized businesses.<br><sub>No CVE</sub>
<!-- top:end -->

## Daily lists

<!-- news:start -->
### December 2026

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
<tr><td nowrap><a href="https://www.boho.or.kr/kr/bbs/list.do?menuNo=205020&amp;bbsId=B0000133"><b>KISA KrCERT/CC</b></a></td><td nowrap>Korea</td><td>Security update notices</td><td align="center" nowrap>3</td></tr>
<tr><td nowrap><a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog"><b>CISA KEV</b></a></td><td nowrap>US</td><td>Actively exploited</td><td align="center" nowrap>0</td></tr>
<tr><td nowrap><a href="https://www.cisa.gov/news-events/cybersecurity-advisories"><b>CISA advisories</b></a></td><td nowrap>US</td><td>Industrial control systems and medical devices included</td><td align="center" nowrap>1</td></tr>
<tr><td nowrap><a href="https://github.com/advisories"><b>GitHub Advisory</b></a></td><td nowrap>Open source</td><td>High severity and above</td><td align="center" nowrap>6</td></tr>
<tr><td nowrap><a href="https://jvndb.jvn.jp/index.html"><b>JVN iPedia</b></a></td><td nowrap>Japan</td><td>Mostly Japanese products</td><td align="center" nowrap>3</td></tr>
</table>
<!-- sources:end -->

</details>

## Note

Collected and summarized automatically, so details may be wrong or missing. Always check the original advisory before you act.
