<div align="center">

<picture>
<source media="(max-width: 600px)" srcset="assets/banner-mobile.svg">
<img src="assets/banner.svg" alt="코르보: 매일, 공개되는 보안 취약점을 확인합니다." width="100%">
</picture>

**[메일로 받기](https://ai-turn.github.io/corvo/#subscribe)** · [사이트](https://ai-turn.github.io/corvo/) · [날짜별 목록](#날짜별-목록) · [English](README.en.md)

<!-- badges:start -->
[![오늘 28건](https://img.shields.io/badge/%EC%98%A4%EB%8A%98-28%EA%B1%B4-424242)](news/2026-12-31.md) [![실제 악용 8건](https://img.shields.io/badge/%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9-8%EA%B1%B4-a52b26)](news/2026-12-31.md) [![누적 568건](https://img.shields.io/badge/%EB%88%84%EC%A0%81-568%EA%B1%B4-424242)](news/) [![갱신 12-31 08:31 KST](https://img.shields.io/badge/%EA%B0%B1%EC%8B%A0-12--31%2008%3A31%20KST-424242)](https://github.com/ai-turn/corvo/commits/main)
<!-- badges:end -->

</div>

KISA, CISA, GitHub Advisory, JVN에 새로 올라온 취약점을 매일 날짜별로 정리합니다. 실제 공격에 쓰이는 취약점과 위험도가 높은 취약점은 아침마다 메일로 보냅니다.

<!-- mail:start -->
<p align="center"><a href="https://ai-turn.github.io/corvo/#mail"><img src="assets/mail-2026-12-31.png" width="600" alt="12월 31일 취약점으로 만든 메일 미리보기의 윗부분"></a><br>
<em>12월 31일 취약점으로 만든 메일 미리보기</em></p>
<!-- mail:end -->

<!-- title:start -->
## 12월 31일 취약점 목록
<!-- title:end -->

실제 악용이 확인된 취약점(CISA KEV)이 먼저 나오고, 나머지는 CVSS 점수가 높은 순서로 나옵니다.

<!-- top:start -->
12월 31일 새 취약점 28건 가운데 실제 악용 4건, Critical 7건, High 1건을 먼저 보여 줍니다. [전체 목록 보기](news/2026-12-31.md)

- 10.0 **Trellix HX Console** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>인증 없이 접근할 수 있는 PDF 생성 주소에 조작한 값을 보내면 서버가 요청을 보내며 임의 명령 실행도 허용합니다.<br><sub>[CVE-2026-13403](https://nvd.nist.gov/vuln/detail/CVE-2026-13403)</sub>

- 9.3 **PaperCut NG/MF** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>Release Station의 XML-RPC 기능은 로그인하지 않은 사용자에게도 유효한 인증 토큰을 발급하고 보호된 기능에 접근을 허용합니다.<br><sub>[CVE-2026-94182](https://nvd.nist.gov/vuln/detail/CVE-2026-94182)</sub>

- 9.2 **PaperCut MF** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>특정 위치에 조작한 파일을 놓을 수 있는 사용자는 Application Server 권한으로 임의 코드를 실행할 수 있습니다.<br><sub>[CVE-2026-160619](https://nvd.nist.gov/vuln/detail/CVE-2026-160619)</sub>

- 7.2 **Broadcom VMware vCenter** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>관리자 권한으로 로그인하고 네트워크에 접근할 수 있는 사용자가 sendmail 기능에서 vCenter에 임의 명령을 실행할 수 있습니다.<br><sub>[CVE-2026-149566](https://nvd.nist.gov/vuln/detail/CVE-2026-149566)</sub>

- 9.9 **PgBouncer**<br>PostgreSQL 재단이 PgBouncer의 취약점 8건을 고쳤습니다. 인증을 우회할 수 있는 취약점이 포함되어 있습니다.<br><sub>[CVE-2026-145683](https://nvd.nist.gov/vuln/detail/CVE-2026-145683) · 수정 버전: 1.26.2</sub>

- 9.3 **wwbn/avideo**<br>명령 실행 함수가 입력값을 다시 감싸는 방식 때문에 조작한 값이 들어가면 임의 명령이 실행됩니다.<br><sub>[CVE-2026-64625](https://nvd.nist.gov/vuln/detail/CVE-2026-64625) · 수정 버전: 29.1.0</sub>

- 9.2 **debug**<br>원격 디버거가 일부 클라이언트의 접속 쿠키를 검사하지 않아서 접속할 수 있는 사용자가 쿠키 없이 임의 Ruby 코드를 실행할 수 있습니다.<br><sub>[CVE-2026-162279](https://nvd.nist.gov/vuln/detail/CVE-2026-162279) · 수정 버전: 1.11.2</sub>

- 9.1 **sglang**<br>기본 설정에서 모델 가중치 전송 주소에 인증이 필요하지 않아서 서버에 접속할 수 있는 사람에게 가중치 읽기와 변경을 허용합니다.<br><sub>[CVE-2026-15978](https://nvd.nist.gov/vuln/detail/CVE-2026-15978) · 수정 버전: 1.0.0</sub>
<!-- top:end -->

## 날짜별 목록

<!-- news:start -->
### 2026년 12월

- [12월 31일](news/2026-12-31.md): Trellix HX Console 등 28건, 그중 Critical 10건과 High 17건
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
<tr><td nowrap><a href="https://www.boho.or.kr/kr/bbs/list.do?menuNo=205020&amp;bbsId=B0000133"><b>KISA 보호나라</b></a></td><td nowrap>한국</td><td>보안 업데이트 권고</td><td align="center" nowrap>1건</td></tr>
<tr><td nowrap><a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog"><b>CISA KEV</b></a></td><td nowrap>미국</td><td>실제 악용 확인</td><td align="center" nowrap>8건</td></tr>
<tr><td nowrap><a href="https://www.cisa.gov/news-events/cybersecurity-advisories"><b>CISA 보안 권고</b></a></td><td nowrap>미국</td><td>산업제어시스템, 의료기기 포함</td><td align="center" nowrap>0건</td></tr>
<tr><td nowrap><a href="https://github.com/advisories"><b>GitHub Advisory</b></a></td><td nowrap>오픈소스</td><td>심각도 High 이상</td><td align="center" nowrap>19건</td></tr>
<tr><td nowrap><a href="https://jvndb.jvn.jp/index.html"><b>JVN iPedia</b></a></td><td nowrap>일본</td><td>일본 제품 중심</td><td align="center" nowrap>0건</td></tr>
</table>
<!-- sources:end -->

</details>

## 참고

자동으로 수집하고 요약하므로 틀리거나 빠진 내용이 있을 수 있습니다. 조치할 때는 원문 권고를 꼭 확인해 주세요.
