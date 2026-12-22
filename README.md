<div align="center">

<picture>
<source media="(max-width: 600px)" srcset="assets/banner-mobile.svg">
<img src="assets/banner.svg" alt="코르보: 매일, 공개되는 보안 취약점을 확인합니다." width="100%">
</picture>

**[메일로 받기](https://ai-turn.github.io/corvo/#subscribe)** · [사이트](https://ai-turn.github.io/corvo/) · [날짜별 목록](#날짜별-목록) · [English](README.en.md)

<!-- badges:start -->
[![오늘 39건](https://img.shields.io/badge/%EC%98%A4%EB%8A%98-39%EA%B1%B4-424242)](news/2026-12-23.md) [![실제 악용 2건](https://img.shields.io/badge/%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9-2%EA%B1%B4-a52b26)](news/2026-12-23.md) [![누적 483건](https://img.shields.io/badge/%EB%88%84%EC%A0%81-483%EA%B1%B4-424242)](news/) [![갱신 12-23 08:32 KST](https://img.shields.io/badge/%EA%B0%B1%EC%8B%A0-12--23%2008%3A32%20KST-424242)](https://github.com/ai-turn/corvo/commits/main)
<!-- badges:end -->

</div>

KISA, CISA, GitHub Advisory, JVN에 새로 올라온 취약점을 매일 날짜별로 정리합니다. 실제 공격에 쓰이는 취약점과 위험도가 높은 취약점은 아침마다 메일로 보냅니다.

<!-- mail:start -->
<p align="center"><a href="https://ai-turn.github.io/corvo/#mail"><img src="assets/mail-2026-12-23.png" width="600" alt="12월 23일 취약점으로 만든 메일 미리보기의 윗부분"></a><br>
<em>12월 23일 취약점으로 만든 메일 미리보기</em></p>
<!-- mail:end -->

<!-- title:start -->
## 12월 23일 취약점 목록
<!-- title:end -->

실제 악용이 확인된 취약점(CISA KEV)이 먼저 나오고, 나머지는 CVSS 점수가 높은 순서로 나옵니다.

<!-- top:start -->
12월 23일 새 취약점 39건 가운데 실제 악용 2건, Critical 9건, High 1건을 먼저 보여 줍니다. [전체 목록 보기](news/2026-12-23.md)

- 9.3 **ServiceNow AI Platform** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>외부 입력으로 실행할 코드를 선택하는 방식에 문제가 있어 로그인하지 않은 사람도 스크립트 실행 제한을 벗어나 임의 코드를 실행할 수 있습니다.<br><sub>[CVE-2026-138442](https://nvd.nist.gov/vuln/detail/CVE-2026-138442)</sub>

- 7.0 **Apple iOS and iPadOS** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>백업 중 조작된 SQLite 데이터베이스를 읽으면 SQL 주입으로 임의 코드가 실행될 수 있습니다.<br><sub>[CVE-2026-145459](https://nvd.nist.gov/vuln/detail/CVE-2026-145459)</sub>

- 10.0 **pnpm**<br>전역 저장소를 사용하는 설정에서 버전 경로를 조작한 의존성을 새로 설치하면 저장소 밖에 파일을 쓰거나 기존 파일을 덮어씁니다.<br><sub>[CVE-2026-145650](https://nvd.nist.gov/vuln/detail/CVE-2026-145650) · 수정 버전: 12.10.0</sub>

- 10.0 **vm2**<br>호스트가 제한된 실행 환경에 제공한 Promise를 조작하면 실행 제한을 벗어나 호스트에서 코드를 실행할 수 있습니다.<br><sub>[CVE-2026-93606](https://nvd.nist.gov/vuln/detail/CVE-2026-93606) · 수정 버전: 3.12.1</sub>

- 9.9 **org.openidentityplatform.openam:openam-s…**<br>스크립트를 만들거나 검증할 권한이 있는 사용자가 조작한 Groovy 스크립트를 제출하면 실행 제한이 적용되기 전에 서버에서 명령을 실행할 수 있습니다.<br><sub>[CVE-2026-62261](https://nvd.nist.gov/vuln/detail/CVE-2026-62261) · 수정 버전: 16.1.2</sub>

- 9.8 **Movable Type**<br>Six Apart가 Movable Type의 취약점 4건을 공개했습니다. 코드를 주입할 수 있는 취약점이 포함되어 있습니다.<br><sub>[CVE-2026-139968](https://nvd.nist.gov/vuln/detail/CVE-2026-139968)</sub>

- 9.6 **Keycloak**<br>Red Hat이 Keycloak, Red Hat build of Keycloak과 Red Hat Single Sign-On의 취약점 2건을 고쳤습니다. 인증을 제대로 확인하지 않는 취약점이 포함되어 있습니다.<br><sub>[CVE-2026-127227](https://nvd.nist.gov/vuln/detail/CVE-2026-127227) · 수정 버전: Keycloak 26.8.3, Red Hat build of Keycloak 26.4.19, 26.6.10 [외 1개](https://www.boho.or.kr/kr/bbs/view.do?searchCnd=&bbsId=B0000133&searchWrd=&menuNo=205020&pageIndex=1&categoryCode=&nttId=73342)</sub>

- 9.3 **VMware**<br>Broadcom이 VMware ESX, VMware Workstation, VMware Fusion, VMware Cloud Foundation, VMware Telco Cloud Platform, VMware vCenter, VMware Telco Cloud Infrastructure와 VMware Remote Console의 취약점 11건을 고쳤습니다. 운영체제 명령을 주입할 수 있는 취약점이 포함되어 있습니다.<br><sub>[CVE-2026-149556](https://nvd.nist.gov/vuln/detail/CVE-2026-149556)</sub>

- 9.2 **AbstractIntegratedModule**<br>P2P 메시지를 서명 확인 전에 읽기 때문에 소켓에 접근할 수 있는 사람이 조작한 메시지로 임의 코드를 실행할 수 있습니다.<br><sub>[CVE-2026-97386](https://nvd.nist.gov/vuln/detail/CVE-2026-97386) · 수정 버전: 0.8.2</sub>

- 9.1 **org.openidentityplatform.openam:openam-e…**<br>관리자가 조작한 XACML 정책을 가져오면 OpenAM이 검증 전에 지정된 코드를 실행할 수 있습니다.<br><sub>[CVE-2026-63468](https://nvd.nist.gov/vuln/detail/CVE-2026-63468) · 수정 버전: 16.1.2</sub>
<!-- top:end -->

## 날짜별 목록

<!-- news:start -->
### 2026년 12월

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
<tr><td nowrap><a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog"><b>CISA KEV</b></a></td><td nowrap>미국</td><td>실제 악용 확인</td><td align="center" nowrap>2건</td></tr>
<tr><td nowrap><a href="https://www.cisa.gov/news-events/cybersecurity-advisories"><b>CISA 보안 권고</b></a></td><td nowrap>미국</td><td>산업제어시스템, 의료기기 포함</td><td align="center" nowrap>0건</td></tr>
<tr><td nowrap><a href="https://github.com/advisories"><b>GitHub Advisory</b></a></td><td nowrap>오픈소스</td><td>심각도 High 이상</td><td align="center" nowrap>31건</td></tr>
<tr><td nowrap><a href="https://jvndb.jvn.jp/index.html"><b>JVN iPedia</b></a></td><td nowrap>일본</td><td>일본 제품 중심</td><td align="center" nowrap>4건</td></tr>
</table>
<!-- sources:end -->

</details>

## 참고

자동으로 수집하고 요약하므로 틀리거나 빠진 내용이 있을 수 있습니다. 조치할 때는 원문 권고를 꼭 확인해 주세요.
