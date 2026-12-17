<div align="center">

<picture>
<source media="(max-width: 600px)" srcset="assets/banner-mobile.svg">
<img src="assets/banner.svg" alt="코르보: 매일, 공개되는 보안 취약점을 확인합니다." width="100%">
</picture>

**[메일로 받기](https://ai-turn.github.io/corvo/#subscribe)** · [사이트](https://ai-turn.github.io/corvo/) · [날짜별 목록](#날짜별-목록) · [English](README.en.md)

<!-- badges:start -->
[![오늘 20건](https://img.shields.io/badge/%EC%98%A4%EB%8A%98-20%EA%B1%B4-424242)](news/2026-12-18.md) [![실제 악용 3건](https://img.shields.io/badge/%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9-3%EA%B1%B4-a52b26)](news/2026-12-18.md) [![누적 416건](https://img.shields.io/badge/%EB%88%84%EC%A0%81-416%EA%B1%B4-424242)](news/) [![갱신 12-18 08:32 KST](https://img.shields.io/badge/%EA%B0%B1%EC%8B%A0-12--18%2008%3A32%20KST-424242)](https://github.com/ai-turn/corvo/commits/main)
<!-- badges:end -->

</div>

KISA, CISA, GitHub Advisory, JVN에 새로 올라온 취약점을 매일 날짜별로 정리합니다. 실제 공격에 쓰이는 취약점과 위험도가 높은 취약점은 아침마다 메일로 보냅니다.

<!-- mail:start -->
<p align="center"><a href="https://ai-turn.github.io/corvo/#mail"><img src="assets/mail-2026-12-18.png" width="600" alt="12월 18일 취약점으로 만든 메일 미리보기의 윗부분"></a><br>
<em>12월 18일 취약점으로 만든 메일 미리보기</em></p>
<!-- mail:end -->

<!-- title:start -->
## 12월 18일 취약점 목록
<!-- title:end -->

실제 악용이 확인된 취약점(CISA KEV)이 먼저 나오고, 나머지는 CVSS 점수가 높은 순서로 나옵니다.

<!-- top:start -->
12월 18일 새 취약점 20건 가운데 실제 악용 3건, Critical 7건, 점수가 없는 5건을 먼저 보여 줍니다. [전체 목록 보기](news/2026-12-18.md)

- 9.5 **Ping Identity PingAM** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>자체 운영하는 기본 설정에서 최상위 영역에 셀프서비스 가입을 열어두면 예약된 계정과 같은 이름을 등록해 일시적으로 높은 권한을 얻을 수 있습니다.<br><sub>[CVE-2026-133146](https://nvd.nist.gov/vuln/detail/CVE-2026-133146)</sub>

- 9.2 **Barracuda Networks Email Security…** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>웹 관리 화면에 접근할 수 있는 사람에게 로그인 없이 운영체제 명령을 실행하고 최고 관리자 권한을 얻을 수 있는 길이 열립니다.<br><sub>[CVE-2026-151754](https://nvd.nist.gov/vuln/detail/CVE-2026-151754)</sub>

- 5.3 **Drupal Core** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>JSON:API가 일부 데이터의 접근 권한을 제대로 확인하지 않아 로그인하지 않은 사람에게도 제한된 정보가 노출됩니다.<br><sub>[CVE-2026-154269](https://nvd.nist.gov/vuln/detail/CVE-2026-154269)</sub>

- 10.0 **Cisco**<br>Cisco가 Secure Firewall ASA와 Secure Firewall FTD의 취약점 2건을 고쳤습니다. 정해진 메모리 범위 밖에 데이터를 쓰는 취약점이 포함되어 있습니다.<br><sub>[CVE-2026-131524](https://nvd.nist.gov/vuln/detail/CVE-2026-131524) · 수정 버전: ASA 9.16.4.103, 9.18.4.94, 9.20.4.49 [외 10개](https://www.boho.or.kr/kr/bbs/view.do?searchCnd=&bbsId=B0000133&searchWrd=&menuNo=205020&pageIndex=1&categoryCode=&nttId=73331)</sub>

- 9.8 **Apache**<br>Apache가 Tomcat의 취약점 여러 건을 고쳤습니다. 인증을 우회하는 취약점이 포함되어 있습니다.<br><sub>[CVE-2026-133325](https://nvd.nist.gov/vuln/detail/CVE-2026-133325)</sub>

- 9.4 **Tozed Kangwei ZLT X300 / X300A 5G CPE…**<br>가짜 LTE 기지국이 통신사 설정 서버를 사칭하면 라우터에 임의 명령을 주입해 실행할 수 있습니다.<br><sub>[CVE-2026-147761](https://nvd.nist.gov/vuln/detail/CVE-2026-147761)</sub>

- 9.3 **Crebri Technologies ERP**<br>로그인하지 않은 사람에게도 비밀번호 재설정에 쓰이는 값이 노출되어 다른 사용자의 비밀번호를 바꾸고 계정을 탈취할 수 있습니다.<br><sub>[CVE-2026-147536](https://nvd.nist.gov/vuln/detail/CVE-2026-147536)</sub>

- 9.3 **LPD-MAX LPD-503**<br>웹 관리 화면이 보호되지 않아 장비의 네트워크와 Modbus 설정이 로그인하지 않은 사람에게도 노출되고 변경될 수 있습니다.<br><sub>[CVE-2026-123793](https://nvd.nist.gov/vuln/detail/CVE-2026-123793)</sub>

- 점수 없음 **Inductive Automation Ignition**<br>일부 데이터베이스 작업에서 권한을 제대로 확인하지 않아 로그인한 Vision 사용자에게 허가되지 않은 데이터 변경이 허용됩니다.<br><sub>[CVE-2026-146833](https://nvd.nist.gov/vuln/detail/CVE-2026-146833) · 수정 버전: 8.3.11</sub>

- 점수 없음 **DPS Telecom NetGuardian832-G5**<br>DPS Telecom이 NetGuardian832-G5의 취약점 12건을 공개했습니다. 장비를 완전히 장악할 수 있는 취약점이 포함되어 있습니다.<br><sub>[CVE-2026-134590](https://nvd.nist.gov/vuln/detail/CVE-2026-134590)</sub>

- 점수 없음 **Tenda Technology Co. HG15**<br>Tenda가 HG15의 취약점 2건을 공개했습니다. 장비에 고정된 관리자 계정 정보를 이용해 관리자 권한을 얻는 취약점이 포함되어 있습니다.<br><sub>[CVE-2026-134905](https://nvd.nist.gov/vuln/detail/CVE-2026-134905)</sub>

- 점수 없음 **Tycon Systems TPDIN-SC48-20**<br>Tycon Systems가 TPDIN-SC48-20의 취약점 5건을 공개했습니다. 로그인 없이 장비의 릴레이를 제어하고 저장된 계정 정보를 읽는 취약점이 포함되어 있습니다.<br><sub>[CVE-2026-149932](https://nvd.nist.gov/vuln/detail/CVE-2026-149932)</sub>

- 점수 없음 **Netis Systems MW5360**<br>웹 관리 화면에 숨겨진 기능이 있어 로그인하지 않은 사람에게도 장비의 관리자 권한을 얻거나 임의 명령을 실행할 길이 열립니다.<br><sub>[CVE-2026-144285](https://nvd.nist.gov/vuln/detail/CVE-2026-144285)</sub>
<!-- top:end -->

## 날짜별 목록

<!-- news:start -->
### 2026년 12월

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
<tr><td nowrap><a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog"><b>CISA KEV</b></a></td><td nowrap>미국</td><td>실제 악용 확인</td><td align="center" nowrap>3건</td></tr>
<tr><td nowrap><a href="https://www.cisa.gov/news-events/cybersecurity-advisories"><b>CISA 보안 권고</b></a></td><td nowrap>미국</td><td>산업제어시스템, 의료기기 포함</td><td align="center" nowrap>11건</td></tr>
<tr><td nowrap><a href="https://github.com/advisories"><b>GitHub Advisory</b></a></td><td nowrap>오픈소스</td><td>심각도 High 이상</td><td align="center" nowrap>2건</td></tr>
<tr><td nowrap><a href="https://jvndb.jvn.jp/index.html"><b>JVN iPedia</b></a></td><td nowrap>일본</td><td>일본 제품 중심</td><td align="center" nowrap>2건</td></tr>
</table>
<!-- sources:end -->

</details>

## 참고

자동으로 수집하고 요약하므로 틀리거나 빠진 내용이 있을 수 있습니다. 조치할 때는 원문 권고를 꼭 확인해 주세요.
