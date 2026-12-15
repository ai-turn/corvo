<div align="center">

<picture>
<source media="(prefers-color-scheme: dark) and (max-width: 600px)" srcset="assets/banner-mobile-dark.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
<source media="(max-width: 600px)" srcset="assets/banner-mobile.svg">
<img src="assets/banner.svg" alt="코르보: 매일, 공개되는 보안 취약점을 확인합니다." width="100%">
</picture>

**[메일로 받기](https://ai-turn.github.io/corvo/#subscribe)** · [사이트](https://ai-turn.github.io/corvo/) · [날짜별 목록](#날짜별-목록) · [English](README.en.md)

<!-- badges:start -->
[![오늘 25건](https://img.shields.io/badge/%EC%98%A4%EB%8A%98-25%EA%B1%B4-60646c)](news/2026-12-16.md) [![실제 악용 2건](https://img.shields.io/badge/%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9-2%EA%B1%B4-ce2c31)](news/2026-12-16.md) [![누적 352건](https://img.shields.io/badge/%EB%88%84%EC%A0%81-352%EA%B1%B4-60646c)](news/) [![갱신 12-16 08:31 KST](https://img.shields.io/badge/%EA%B0%B1%EC%8B%A0-12--16%2008%3A31%20KST-60646c)](https://github.com/ai-turn/corvo/commits/main)
<!-- badges:end -->

</div>

KISA, CISA, GitHub Advisory, JVN에 새로 올라온 취약점을 매일 날짜별로 정리합니다. 실제 공격에 쓰이는 취약점과 위험도가 높은 취약점은 아침마다 메일로 보냅니다.

<!-- mail:start -->
<p align="center"><a href="https://ai-turn.github.io/corvo/#mail"><img src="assets/mail-2026-12-16.png" width="600" alt="12월 16일 취약점으로 만든 메일 미리보기의 윗부분"></a><br>
<em>12월 16일 취약점으로 만든 메일 미리보기</em></p>
<!-- mail:end -->

<!-- title:start -->
## 12월 16일 취약점 목록
<!-- title:end -->

실제 악용이 확인된 취약점(CISA KEV)이 먼저 나오고, 나머지는 CVSS 점수가 높은 순서로 나옵니다.

<!-- top:start -->
12월 16일 새 취약점 25건 가운데 실제 악용 2건, Critical 8건을 먼저 보여 줍니다. [전체 목록 보기](news/2026-12-16.md)

- <img src="https://img.shields.io/badge/9.8-ce2c31" alt="9.8 Critical"> **ONLYOFFICE Workspace** · 실제 악용 확인<br>Mono를 쓰는 Linux 환경에서 인증 페이지가 ViewState 데이터의 변조 여부를 확인하지 않아 로그인하지 않은 사람도 서비스 계정 권한으로 임의 명령을 실행할 수 있습니다.<br><sub>[CVE-2026-142119](https://nvd.nist.gov/vuln/detail/CVE-2026-142119)</sub>

- <img src="https://img.shields.io/badge/9.8-ce2c31" alt="9.8 Critical"> **Broadcom VMware vCenter Server** · 실제 악용 확인<br>VMware Directory Service가 네트워크에서 접근하는 사용자의 인증을 제대로 확인하지 않아 관리자 계정 생성과 중요한 로그인 정보 접근이 가능해집니다.<br><sub>[CVE-2026-123903](https://nvd.nist.gov/vuln/detail/CVE-2026-123903)</sub>

- <img src="https://img.shields.io/badge/9.8-ce2c31" alt="9.8 Critical"> **Siemens SENTRON 7KT PAC1261 Data Manager**<br>Linux 커널이 TCP 연결에 쓰던 메모리를 해제한 뒤 다시 참조해 서비스가 멈추거나 임의 코드가 실행될 수 있습니다.<br><sub>[CVE-2026-98432](https://nvd.nist.gov/vuln/detail/CVE-2026-98432)</sub>

- <img src="https://img.shields.io/badge/9.3-ce2c31" alt="9.3 Critical"> **Schneider Electric Modicon, PacDrive…**<br>CODESYS Control이 정해진 메모리 범위 밖에 데이터를 쓰는 취약점이 있어 로그인하지 않은 사람이 원격으로 임의 코드를 실행할 수 있습니다.<br><sub>[CVE-2026-127148](https://nvd.nist.gov/vuln/detail/CVE-2026-127148)</sub>

- <img src="https://img.shields.io/badge/9.3-ce2c31" alt="9.3 Critical"> **Siemens SICAM FCM Configurator**<br>파일 경로를 조작하면 로컬 파일을 덮어쓰고 임의 코드를 실행할 수 있습니다.<br><sub>[CVE-2026-121879](https://nvd.nist.gov/vuln/detail/CVE-2026-121879)</sub>

- <img src="https://img.shields.io/badge/9.3-ce2c31" alt="9.3 Critical"> **Mitsubishi Electric GX Works3**<br>로컬 사용자가 프로젝트 파일에서 제어 프로그램 정보를 직접 열면 Block Password 인증을 건너뛰고 보호된 정보를 보거나 바꾸고 지울 수 있습니다.<br><sub>[CVE-2026-128787](https://nvd.nist.gov/vuln/detail/CVE-2026-128787)</sub>

- <img src="https://img.shields.io/badge/9.2-ce2c31" alt="9.2 Critical"> **Schneider Electric Google Brotli Decoder**<br>Google Brotli 압축 해제 라이브러리의 취약점을 악용하면 서비스가 멈추거나 중요한 정보가 노출되고 임의 코드가 실행될 수 있습니다.<br><sub>[CVE-2026-111497](https://nvd.nist.gov/vuln/detail/CVE-2026-111497)</sub>

- <img src="https://img.shields.io/badge/9.2-ce2c31" alt="9.2 Critical"> **CISA Malcolm**<br>CISA가 Malcolm의 취약점 10건을 공개했습니다. 허가되지 않은 정보를 보거나 인증 정보를 얻고 서비스를 멈출 수 있는 취약점이 포함되어 있습니다.<br><sub>[CVE-2026-140311](https://nvd.nist.gov/vuln/detail/CVE-2026-140311)</sub>
<!-- top:end -->

## 날짜별 목록

<!-- news:start -->
### 2026년 12월

- [12월 16일](news/2026-12-16.md): ONLYOFFICE Workspace 등 25건, 그중 Critical 8건과 High 13건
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
<tr><td nowrap><a href="https://www.boho.or.kr/kr/bbs/list.do?menuNo=205020&amp;bbsId=B0000133"><b>KISA 보호나라</b></a></td><td nowrap>한국</td><td>보안 업데이트 권고</td><td align="center" nowrap>0건</td></tr>
<tr><td nowrap><a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog"><b>CISA KEV</b></a></td><td nowrap>미국</td><td>실제 악용 확인</td><td align="center" nowrap>2건</td></tr>
<tr><td nowrap><a href="https://www.cisa.gov/news-events/cybersecurity-advisories"><b>CISA 보안 권고</b></a></td><td nowrap>미국</td><td>산업제어시스템, 의료기기 포함</td><td align="center" nowrap>18건</td></tr>
<tr><td nowrap><a href="https://github.com/advisories"><b>GitHub Advisory</b></a></td><td nowrap>오픈소스</td><td>심각도 High 이상</td><td align="center" nowrap>5건</td></tr>
<tr><td nowrap><a href="https://jvndb.jvn.jp/index.html"><b>JVN iPedia</b></a></td><td nowrap>일본</td><td>일본 제품 중심</td><td align="center" nowrap>0건</td></tr>
</table>
<!-- sources:end -->

</details>

## 참고

자동으로 수집하고 요약하므로 틀리거나 빠진 내용이 있을 수 있습니다. 조치할 때는 원문 권고를 꼭 확인해 주세요.
