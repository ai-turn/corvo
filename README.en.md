<div align="center">

<picture>
<source media="(prefers-color-scheme: dark) and (max-width: 600px)" srcset="assets/banner-mobile-dark-en.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark-en.svg">
<source media="(max-width: 600px)" srcset="assets/banner-mobile-en.svg">
<img src="assets/banner-en.svg" alt="Corvo: Check newly disclosed security vulnerabilities, every day." width="100%">
</picture>

**[Get it by email](https://ai-turn.github.io/corvo/en/#subscribe)** · [Site](https://ai-turn.github.io/corvo/en/) · [Daily lists](#daily-lists) · [한국어](README.md)

<!-- badges:start -->
[![Today 25](https://img.shields.io/badge/Today-25-60646c)](news/2026-12-16.en.md) [![Exploited 2](https://img.shields.io/badge/Exploited-2-ce2c31)](news/2026-12-16.en.md) [![Total 190](https://img.shields.io/badge/Total-190-60646c)](news/) [![Updated 12-16 08:31 KST](https://img.shields.io/badge/Updated-12--16%2008%3A31%20KST-60646c)](https://github.com/ai-turn/corvo/commits/main)
<!-- badges:end -->

</div>

New vulnerabilities from KISA, CISA, GitHub Advisory and JVN are listed by date every day. Actively exploited and high-risk ones go out by email each morning, in Korean.

<!-- mail:start -->
<p align="center"><a href="https://ai-turn.github.io/corvo/en/#mail"><img src="assets/mail-2026-12-16.png" width="600" alt="The top of a Korean email preview using Dec 16 vulnerabilities"></a><br>
<em>Email preview using Dec 16 vulnerabilities. Emails are in Korean.</em></p>
<!-- mail:end -->

<!-- title:start -->
## Vulnerabilities for Dec 16
<!-- title:end -->

Actively exploited vulnerabilities (CISA KEV) come first, the rest by CVSS score.

<!-- top:start -->
Of the 25 new vulnerabilities on Dec 16, these come first: 2 actively exploited and 8 Critical. [See full list](news/2026-12-16.en.md)

- <img src="https://img.shields.io/badge/9.8-ce2c31" alt="9.8 Critical"> **ONLYOFFICE Workspace** · Actively exploited<br>On Linux deployments running Mono, the login page does not check whether ViewState data has been altered, allowing anyone to run commands with the service account's privileges.<br><sub>[CVE-2026-142119](https://nvd.nist.gov/vuln/detail/CVE-2026-142119)</sub>

- <img src="https://img.shields.io/badge/9.8-ce2c31" alt="9.8 Critical"> **Broadcom VMware vCenter Server** · Actively exploited<br>Anyone with network access to VMware Directory Service can bypass login and potentially create an administrator account or access sensitive sign-on information.<br><sub>[CVE-2026-123903](https://nvd.nist.gov/vuln/detail/CVE-2026-123903)</sub>

- <img src="https://img.shields.io/badge/9.8-ce2c31" alt="9.8 Critical"> **Siemens SENTRON 7KT PAC1261 Data Manager**<br>The Linux kernel can reuse freed memory while handling TCP connections, potentially stopping the service or allowing code execution.<br><sub>[CVE-2026-98432](https://nvd.nist.gov/vuln/detail/CVE-2026-98432)</sub>

- <img src="https://img.shields.io/badge/9.3-ce2c31" alt="9.3 Critical"> **Schneider Electric Modicon, PacDrive…**<br>A flaw in CODESYS Control writes beyond the intended memory range and may let someone run code remotely without logging in.<br><sub>[CVE-2026-127148](https://nvd.nist.gov/vuln/detail/CVE-2026-127148)</sub>

- <img src="https://img.shields.io/badge/9.3-ce2c31" alt="9.3 Critical"> **Siemens SICAM FCM Configurator**<br>An attacker can manipulate file paths to overwrite local files and potentially run code.<br><sub>[CVE-2026-121879](https://nvd.nist.gov/vuln/detail/CVE-2026-121879)</sub>

- <img src="https://img.shields.io/badge/9.3-ce2c31" alt="9.3 Critical"> **Mitsubishi Electric GX Works3**<br>A local user can open control program data directly from project files, bypassing Block Password authentication to view, change, or delete protected information.<br><sub>[CVE-2026-128787](https://nvd.nist.gov/vuln/detail/CVE-2026-128787)</sub>

- <img src="https://img.shields.io/badge/9.2-ce2c31" alt="9.2 Critical"> **Schneider Electric Google Brotli Decoder**<br>A flaw in the Google Brotli decompression library can allow attackers to stop a service, expose sensitive information, or potentially run code.<br><sub>[CVE-2026-111497](https://nvd.nist.gov/vuln/detail/CVE-2026-111497)</sub>

- <img src="https://img.shields.io/badge/9.2-ce2c31" alt="9.2 Critical"> **CISA Malcolm**<br>CISA disclosed 10 flaws in Malcolm. They include flaws that can expose restricted information and credentials or stop the service.<br><sub>[CVE-2026-140311](https://nvd.nist.gov/vuln/detail/CVE-2026-140311)</sub>
<!-- top:end -->

## Daily lists

<!-- news:start -->
### December 2026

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
<tr><td nowrap><a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog"><b>CISA KEV</b></a></td><td nowrap>US</td><td>Actively exploited</td><td align="center" nowrap>2</td></tr>
<tr><td nowrap><a href="https://www.cisa.gov/news-events/cybersecurity-advisories"><b>CISA advisories</b></a></td><td nowrap>US</td><td>Industrial control systems and medical devices included</td><td align="center" nowrap>18</td></tr>
<tr><td nowrap><a href="https://github.com/advisories"><b>GitHub Advisory</b></a></td><td nowrap>Open source</td><td>High severity and above</td><td align="center" nowrap>5</td></tr>
<tr><td nowrap><a href="https://jvndb.jvn.jp/index.html"><b>JVN iPedia</b></a></td><td nowrap>Japan</td><td>Mostly Japanese products</td><td align="center" nowrap>0</td></tr>
</table>
<!-- sources:end -->

</details>

## Note

Collected and summarized automatically, so details may be wrong or missing. Always check the original advisory before you act.
