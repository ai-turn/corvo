<div align="center">

<picture>
<source media="(max-width: 600px)" srcset="assets/banner-mobile.svg">
<img src="assets/banner.svg" alt="코르보: 매일, 공개되는 보안 취약점을 확인합니다." width="100%">
</picture>

**[메일로 받기](https://ai-turn.github.io/corvo/#subscribe)** · [사이트](https://ai-turn.github.io/corvo/) · [날짜별 목록](#날짜별-목록) · [English](README.en.md)

<!-- badges:start -->
[![오늘 23건](https://img.shields.io/badge/%EC%98%A4%EB%8A%98-23%EA%B1%B4-424242)](news/2026-12-30.md) [![실제 악용 4건](https://img.shields.io/badge/%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9-4%EA%B1%B4-a52b26)](news/2026-12-30.md) [![누적 540건](https://img.shields.io/badge/%EB%88%84%EC%A0%81-540%EA%B1%B4-424242)](news/) [![갱신 12-30 08:31 KST](https://img.shields.io/badge/%EA%B0%B1%EC%8B%A0-12--30%2008%3A31%20KST-424242)](https://github.com/ai-turn/corvo/commits/main)
<!-- badges:end -->

</div>

KISA, CISA, GitHub Advisory, JVN에 새로 올라온 취약점을 매일 날짜별로 정리합니다. 실제 공격에 쓰이는 취약점과 위험도가 높은 취약점은 아침마다 메일로 보냅니다.

<!-- mail:start -->
<p align="center"><a href="https://ai-turn.github.io/corvo/#mail"><img src="assets/mail-2026-12-30.png" width="600" alt="12월 30일 취약점으로 만든 메일 미리보기의 윗부분"></a><br>
<em>12월 30일 취약점으로 만든 메일 미리보기</em></p>
<!-- mail:end -->

<!-- title:start -->
## 12월 30일 취약점 목록
<!-- title:end -->

실제 악용이 확인된 취약점(CISA KEV)이 먼저 나오고, 나머지는 CVSS 점수가 높은 순서로 나옵니다.

<!-- top:start -->
12월 30일 새 취약점 23건 가운데 실제 악용 4건, Critical 4건, High 2건, 점수가 없는 3건을 먼저 보여 줍니다. [전체 목록 보기](news/2026-12-30.md)

- 9.8 **Validator Nu.Validator** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>검사 웹 서비스에 악성 스키마를 보내면 로그인하지 않고도 서비스 실행 권한으로 임의 명령을 실행할 수 있습니다.<br><sub>[CVE-2026-161211](https://nvd.nist.gov/vuln/detail/CVE-2026-161211)</sub>

- 8.9 **pluginsGLPI GenericObject** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>객체 유형을 수정할 권한이 있는 사용자가 이름에 PHP 코드를 삽입하면 웹 서버 권한으로 임의 코드가 실행됩니다.<br><sub>[CVE-2026-52728](https://nvd.nist.gov/vuln/detail/CVE-2026-52728)</sub>

- 7.4 **GLPI Project / Teclib GLPI** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>로그인하지 않은 사람이 조작한 값을 보내 파일 디렉터리를 보호하는 설정 파일을 삭제하면 로그와 사용자 세션이 노출될 수 있습니다.<br><sub>[CVE-2020-15175](https://nvd.nist.gov/vuln/detail/CVE-2020-15175)</sub>

- 점수 없음 **CAREL boss Supervisors** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>웹 관리 화면에 접근할 수 있는 사람은 예측하기 쉬운 내장 관리자 계정 정보로 로그인해 데이터를 읽고 설정을 바꿀 수 있습니다.<br><sub>[CVE-2026-149358](https://nvd.nist.gov/vuln/detail/CVE-2026-149358)</sub>

- 9.3 **Webmin**<br>Webmin이 사용자를 제대로 인증하지 않는 취약점이 있지만 세부 내용은 공개되지 않았습니다.<br><sub>[CVE-2026-156569](https://nvd.nist.gov/vuln/detail/CVE-2026-156569) · 수정 버전: 2.690</sub>

- 9.3 **MongoDB**<br>Ops Manager가 대소문자를 제대로 구분하지 않는 취약점이 있지만 세부 내용은 공개되지 않았습니다.<br><sub>[CVE-2026-155101](https://nvd.nist.gov/vuln/detail/CVE-2026-155101) · 수정 버전: 8.0.29, 9.0.3</sub>

- 9.2 **com.aayushatharva.brotli4j:brotli4j**<br>조작한 압축 데이터를 풀면 정해진 메모리 범위 밖에 데이터를 써서 메모리가 손상됩니다.<br><sub>[GHSA-x524-jrqf-vwq6](https://github.com/advisories/GHSA-x524-jrqf-vwq6) · 수정 버전: 1.24.0</sub>

- 점수 없음 **brotlic-sys**<br>조작한 Brotli 데이터를 풀면 정해진 메모리 범위 밖에 데이터를 써서 프로그램이 멈추거나 코드가 실행될 수 있습니다.<br><sub>[GHSA-764j-84wf-2r33](https://github.com/advisories/GHSA-764j-84wf-2r33) · 수정 버전: 0.2.3</sub>

- 점수 없음 **bun**<br>신뢰할 수 없는 Brotli 데이터를 풀면 정해진 메모리 범위 밖에 데이터를 써서 원격 코드 실행으로 이어질 수 있습니다.<br><sub>[GHSA-663w-cv8g-jj2p](https://github.com/advisories/GHSA-663w-cv8g-jj2p) · 수정 버전: 1.4.4</sub>
<!-- top:end -->

## 날짜별 목록

<!-- news:start -->
### 2026년 12월

- [12월 30일](news/2026-12-30.md): Validator Nu.Validator 등 23건, 그중 Critical 4건과 High 16건
- [12월 29일](news/2026-12-29.md): SonicWall SMA1000 Appliances 등 11건, 그중 Critical 3건과 High 6건
- [12월 28일](news/2026-12-28.md): 발견된 취약점 없음
- [12월 27일](news/2026-12-27.md): 발견된 취약점 없음
- [12월 26일](news/2026-12-26.md): Cosminexus 등 14건, 그중 Critical 3건과 High 7건
- [12월 25일](news/2026-12-25.md): ServiceNow 등 4건, 그중 Critical 1건
- [12월 24일](news/2026-12-24.md): Six Apart Movable Type 등 5건, 그중 Critical 2건과 High 3건
- [12월 23일](news/2026-12-23.md): ServiceNow AI Platform 등 39건, 그중 Critical 10건과 High 27건
- [12월 22일](news/2026-12-22.md): Ascensio System 등 9건, 그중 Critical 2건과 High 5건
- [12월 21일](news/2026-12-21.md): 발견된 취약점 없음
- [12월 20일](news/2026-12-20.md): 발견된 취약점 없음
- [12월 19일](news/2026-12-19.md): Mitel MiCollab and MiVoice 등 19건, 그중 Critical 5건과 High 11건
- [12월 18일](news/2026-12-18.md): Ping Identity PingAM 등 20건, 그중 Critical 7건과 High 7건
- [12월 17일](news/2026-12-17.md): SAP NetWeaver AS ABAP and ABAP Platform 등 44건, 그중 Critical 19건과 High 17건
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
<tr><td nowrap><a href="https://www.boho.or.kr/kr/bbs/list.do?menuNo=205020&amp;bbsId=B0000133"><b>KISA 보호나라</b></a></td><td nowrap>한국</td><td>보안 업데이트 권고</td><td align="center" nowrap>2건</td></tr>
<tr><td nowrap><a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog"><b>CISA KEV</b></a></td><td nowrap>미국</td><td>실제 악용 확인</td><td align="center" nowrap>4건</td></tr>
<tr><td nowrap><a href="https://www.cisa.gov/news-events/cybersecurity-advisories"><b>CISA 보안 권고</b></a></td><td nowrap>미국</td><td>산업제어시스템, 의료기기 포함</td><td align="center" nowrap>0건</td></tr>
<tr><td nowrap><a href="https://github.com/advisories"><b>GitHub Advisory</b></a></td><td nowrap>오픈소스</td><td>심각도 High 이상</td><td align="center" nowrap>17건</td></tr>
<tr><td nowrap><a href="https://jvndb.jvn.jp/index.html"><b>JVN iPedia</b></a></td><td nowrap>일본</td><td>일본 제품 중심</td><td align="center" nowrap>0건</td></tr>
</table>
<!-- sources:end -->

</details>

## 참고

자동으로 수집하고 요약하므로 틀리거나 빠진 내용이 있을 수 있습니다. 조치할 때는 원문 권고를 꼭 확인해 주세요.
