<div align="center">

<picture>
<source media="(prefers-color-scheme: dark) and (max-width: 600px)" srcset="assets/banner-mobile-dark.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
<source media="(max-width: 600px)" srcset="assets/banner-mobile.svg">
<img src="assets/banner.svg" alt="코르보: 매일, 공개되는 보안 취약점을 확인합니다." width="100%">
</picture>

**[메일로 받기](https://ai-turn.github.io/security-news/#subscribe)** · [사이트](https://ai-turn.github.io/security-news/) · [날짜별 목록](#날짜별-목록) · [English](README.en.md)

<!-- badges:start -->
[![오늘 13건](https://img.shields.io/badge/%EC%98%A4%EB%8A%98-13%EA%B1%B4-60646c)](news/2026-12-15.md) [![실제 악용 0건](https://img.shields.io/badge/%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9-0%EA%B1%B4-60646c)](news/2026-12-15.md) [![누적 327건](https://img.shields.io/badge/%EB%88%84%EC%A0%81-327%EA%B1%B4-60646c)](news/) [![갱신 12-15 08:30 KST](https://img.shields.io/badge/%EA%B0%B1%EC%8B%A0-12--15%2008%3A30%20KST-60646c)](https://github.com/ai-turn/security-news/commits/main)
<!-- badges:end -->

</div>

KISA, CISA, GitHub Advisory, JVN에 새로 올라온 취약점을 매일 날짜별로 정리합니다. 실제 공격에 쓰이는 취약점과 위험도가 높은 취약점은 아침마다 메일로 보냅니다.

<!-- mail:start -->
<p align="center"><a href="https://ai-turn.github.io/security-news/#mail"><img src="assets/mail-2026-12-15.png" width="600" alt="12월 15일 취약점으로 만든 메일 미리보기의 윗부분"></a><br>
<em>12월 15일 취약점으로 만든 메일 미리보기</em></p>
<!-- mail:end -->

<!-- title:start -->
## 12월 15일 취약점 목록
<!-- title:end -->

실제 악용이 확인된 취약점(CISA KEV)이 먼저 나오고, 나머지는 CVSS 점수가 높은 순서로 나옵니다.

<!-- top:start -->
12월 15일 새 취약점 13건 가운데 Critical 3건, 점수가 없는 2건을 먼저 보여 줍니다. [전체 목록 보기](news/2026-12-15.md)

- <img src="https://img.shields.io/badge/9.9-ce2c31" alt="9.9 Critical"> **SolarWinds**<br>SolarWinds가 Web Help Desk의 취약점 3건을 고쳤습니다. 외부에서 코드를 넣을 수 있는 취약점이 포함되어 있습니다.<br><sub>[CVE-2026-28333](https://nvd.nist.gov/vuln/detail/CVE-2026-28333) · 수정 버전: 2026.4</sub>

- <img src="https://img.shields.io/badge/9.8-ce2c31" alt="9.8 Critical"> **Apache**<br>Apache가 HTTP Server의 취약점 4건을 고쳤습니다. 이미 해제한 메모리를 다시 사용하는 취약점이 포함되어 있습니다.<br><sub>[CVE-2026-130807](https://nvd.nist.gov/vuln/detail/CVE-2026-130807) · 수정 버전: 2.4.72</sub>

- <img src="https://img.shields.io/badge/9.3-ce2c31" alt="9.3 Critical"> **@convex-dev/auth**<br>전화번호 로그인을 사용하는 앱에서 로그인하지 않은 사람도 다른 사용자 계정을 가로챌 수 있습니다.<br><sub>[GHSA-v5f6-vr9p-5pr6](https://github.com/advisories/GHSA-v5f6-vr9p-5pr6) · 수정 버전: 0.0.99</sub>

- 점수 없음 **최근 침해사고 급증에 따른 기업 보안점검 권고**<br>KISA가 최근 침해사고 증가에 따라 기업에 보안 점검을 권고했습니다.<br><sub>CVE 없음</sub>

- 점수 없음 **G7 Cybersecurity Working Group…**<br>CISA와 G7 사이버보안 실무그룹이 중소기업의 보안 역량을 높이는 데 도움이 되는 자료와 지원 방안을 소개했습니다.<br><sub>CVE 없음</sub>
<!-- top:end -->

## 날짜별 목록

<!-- news:start -->
### 2026년 12월

- [12월 15일](news/2026-12-15.md): SolarWinds 등 13건, 그중 Critical 4건과 High 5건
- [12월 14일](news/2026-12-14.md): 발견된 취약점 없음
- [12월 13일](news/2026-12-13.md): @convex-dev/auth 등 7건, 그중 Critical 1건과 High 5건
- [12월 12일](news/2026-12-12.md): Vite 등 35건, 그중 Critical 9건과 High 25건
- [12월 11일](news/2026-12-11.md): Fortinet FortiAnalyzer and FortiManager 등 26건, 그중 Critical 4건과 High 16건
- [12월 10일](news/2026-12-10.md): Microsoft .NET Framework 등 42건, 그중 Critical 11건과 High 24건
- [12월 9일](news/2026-12-09.md): gogs.io/gogs 등 25건, 그중 Critical 4건과 High 16건
- [12월 8일](news/2026-12-08.md): Microsoft Exchange Server 등 16건, 그중 Critical 3건과 High 11건
- [12월 7일](news/2026-12-07.md): 발견된 취약점 없음
- [12월 6일](news/2026-12-06.md): tar 1건(High)
- [12월 5일](news/2026-12-05.md): Microsoft Azure API Management (APIM) 등 25건, 그중 Critical 4건과 High 13건
- [12월 4일](news/2026-12-04.md): Acronis Backup 등 22건, 그중 Critical 4건과 High 13건
- [12월 3일](news/2026-12-03.md): Spring 등 39건, 그중 Critical 2건과 High 12건
- [12월 2일](news/2026-12-02.md): HPE 등 52건, 그중 Critical 6건과 High 16건
- [12월 1일](news/2026-12-01.md): TYPO3 CMS 등 24건
<!-- news:end -->

모든 날짜별 목록은 [news 폴더](news/)에 있습니다.

## 수집 출처

<details>
<summary>수집 출처 5곳 보기</summary>

<!-- sources:start -->
<table>
<tr><th nowrap>출처</th><th nowrap>지역</th><th>수집 범위</th><th nowrap>오늘</th></tr>
<tr><td nowrap><a href="https://www.boho.or.kr/kr/bbs/list.do?menuNo=205020&amp;bbsId=B0000133"><b>KISA 보호나라</b></a></td><td nowrap>한국</td><td>보안 업데이트 권고</td><td align="center" nowrap>3건</td></tr>
<tr><td nowrap><a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog"><b>CISA KEV</b></a></td><td nowrap>미국</td><td>실제 악용 확인</td><td align="center" nowrap>0건</td></tr>
<tr><td nowrap><a href="https://www.cisa.gov/news-events/cybersecurity-advisories"><b>CISA 보안 권고</b></a></td><td nowrap>미국</td><td>산업제어시스템, 의료기기 포함</td><td align="center" nowrap>1건</td></tr>
<tr><td nowrap><a href="https://github.com/advisories"><b>GitHub Advisory</b></a></td><td nowrap>오픈소스</td><td>심각도 High 이상</td><td align="center" nowrap>6건</td></tr>
<tr><td nowrap><a href="https://jvndb.jvn.jp/index.html"><b>JVN iPedia</b></a></td><td nowrap>일본</td><td>일본 제품 중심</td><td align="center" nowrap>3건</td></tr>
</table>
<!-- sources:end -->

</details>

## 참고

자동으로 수집하고 요약하므로 틀리거나 빠진 내용이 있을 수 있습니다. 조치할 때는 원문 권고를 꼭 확인해 주세요.
