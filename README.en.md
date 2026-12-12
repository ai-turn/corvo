<div align="center">

<picture>
<source media="(prefers-color-scheme: dark) and (max-width: 600px)" srcset="assets/banner-mobile-dark.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
<source media="(max-width: 600px)" srcset="assets/banner-mobile.svg">
<img src="assets/banner.svg" alt="Vulnerability Briefing: Check newly disclosed security vulnerabilities, every day." width="100%">
</picture>

**[Get it by email](https://ai-turn.github.io/security-news/en/#subscribe)** · [Site](https://ai-turn.github.io/security-news/en/) · [Daily lists](#daily-lists) · [한국어](README.md)

<!-- badges:start -->
[![Today 7](https://img.shields.io/badge/Today-7-60646c)](news/2026-12-13.en.md) [![Exploited 0](https://img.shields.io/badge/Exploited-0-60646c)](news/2026-12-13.en.md) [![Total 152](https://img.shields.io/badge/Total-152-60646c)](news/) [![Updated 12-13 08:30 KST](https://img.shields.io/badge/Updated-12--13%2008%3A30%20KST-60646c)](https://github.com/ai-turn/security-news/commits/main)
<!-- badges:end -->

</div>

New vulnerabilities from KISA, CISA, GitHub Advisory and JVN are listed by date every day. Actively exploited and high-risk ones go out by email each morning, in Korean.

<!-- mail:start -->
<p align="center"><a href="https://ai-turn.github.io/security-news/en/#mail"><img src="assets/mail-2026-12-13.png" width="600" alt="The top of the Korean email sent on Dec 13"></a><br>
<em>The email sent on Dec 13. Emails are in Korean.</em></p>
<!-- mail:end -->

<!-- title:start -->
## Vulnerabilities for Dec 13
<!-- title:end -->

Actively exploited vulnerabilities (CISA KEV) come first, the rest by CVSS score.

<!-- top:start -->
Of the 7 new vulnerabilities on Dec 13, these come first: 1 Critical, 3 High and 1 with no score. The full list is in the [daily list](news/2026-12-13.en.md).

- <img src="https://img.shields.io/badge/9.3-ce2c31" alt="9.3 Critical"> **@convex-dev/auth**<br>In some configurations, repeatedly guessing email or phone verification codes can let an attacker sign in to another user's account.<br><sub>[GHSA-hmvv-g278-4x95](https://github.com/advisories/GHSA-hmvv-g278-4x95) · Fixed in: 0.0.98</sub>

- 8.7 **convex**<br>A website visited while the development server runs in anonymous mode can read admin keys and run code on the developer's computer.<br><sub>[GHSA-p8mc-r577-q897](https://github.com/advisories/GHSA-p8mc-r577-q897) · Fixed in: 1.41.0</sub>

- 8.5 **snipe/snipe-it**<br>With default settings, a user who belongs to no company can access another company's items, delete checkout acceptances, or send reminder emails.<br><sub>[CVE-2026-130175](https://nvd.nist.gov/vuln/detail/CVE-2026-130175) · Fixed in: 8.8.0</sub>

- 8.1 **Microsoft.NETCore.App.Runtime.win-arm64**<br>On Windows, a QUIC connection path update can reference memory that has already been freed, allowing code execution over the network.<br><sub>[GHSA-g8h8-gjm6-rcx9](https://github.com/advisories/GHSA-g8h8-gjm6-rcx9) · Fixed in: 10.0.16, 11.0.1</sub>

- No score **텔레그램 Mini App**<br>Entering a Telegram login code on a fake Mini App page gives attackers control of the account and spreads the same phishing message to other chats.<br><sub>No CVE</sub>
<!-- top:end -->

## Daily lists

<!-- news:start -->
### December 2026

- [Dec 13](news/2026-12-13.en.md): @convex-dev/auth and 6 more, including 1 Critical and 5 High
- [Dec 12](news/2026-12-12.en.md): Vite and 34 more, including 9 Critical and 25 High
- [Dec 11](news/2026-12-11.en.md): Fortinet FortiAnalyzer and FortiManager and 25 more, including 4 Critical and 16 High
- [Dec 10](news/2026-12-10.en.md): Microsoft .NET Framework and 41 more, including 11 Critical and 24 High
- [Dec 9](news/2026-12-09.en.md): gogs.io/gogs and 24 more, including 4 Critical and 16 High
- [Dec 8](news/2026-12-08.en.md): Microsoft Exchange Server and 15 more, including 3 Critical and 11 High
- [Dec 7](news/2026-12-07.en.md): No new vulnerabilities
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
<tr><td nowrap><a href="https://github.com/advisories"><b>GitHub Advisory</b></a></td><td nowrap>Open source</td><td>High severity and above</td><td align="center" nowrap>6</td></tr>
<tr><td nowrap><a href="https://jvndb.jvn.jp/index.html"><b>JVN iPedia</b></a></td><td nowrap>Japan</td><td>Mostly Japanese products</td><td align="center" nowrap>0</td></tr>
</table>
<!-- sources:end -->

</details>

## Note

Collected and summarized automatically, so details may be wrong or missing. Always check the original advisory before you act.
