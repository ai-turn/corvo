<div align="center">

<picture>
<source media="(max-width: 600px)" srcset="assets/banner-mobile.svg">
<img src="assets/banner.svg" alt="코르보: 매일, 공개되는 보안 취약점을 확인합니다." width="100%">
</picture>

**[메일로 받기](https://ai-turn.github.io/corvo/#subscribe)** · [사이트](https://ai-turn.github.io/corvo/) · [날짜별 목록](#날짜별-목록) · [English](README.en.md)

<!-- badges:start -->
[![오늘 44건](https://img.shields.io/badge/%EC%98%A4%EB%8A%98-44%EA%B1%B4-424242)](news/2026-12-17.md) [![실제 악용 22건](https://img.shields.io/badge/%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9-22%EA%B1%B4-a52b26)](news/2026-12-17.md) [![누적 396건](https://img.shields.io/badge/%EB%88%84%EC%A0%81-396%EA%B1%B4-424242)](news/) [![갱신 12-17 08:33 KST](https://img.shields.io/badge/%EA%B0%B1%EC%8B%A0-12--17%2008%3A33%20KST-424242)](https://github.com/ai-turn/corvo/commits/main)
<!-- badges:end -->

</div>

KISA, CISA, GitHub Advisory, JVN에 새로 올라온 취약점을 매일 날짜별로 정리합니다. 실제 공격에 쓰이는 취약점과 위험도가 높은 취약점은 아침마다 메일로 보냅니다.

<!-- mail:start -->
<p align="center"><a href="https://ai-turn.github.io/corvo/#mail"><img src="assets/mail-2026-12-17.png" width="600" alt="12월 17일 취약점으로 만든 메일 미리보기의 윗부분"></a><br>
<em>12월 17일 취약점으로 만든 메일 미리보기</em></p>
<!-- mail:end -->

<!-- title:start -->
## 12월 17일 취약점 목록
<!-- title:end -->

실제 악용이 확인된 취약점(CISA KEV)이 먼저 나오고, 나머지는 CVSS 점수가 높은 순서로 나옵니다.

<!-- top:start -->
12월 17일 새 취약점 44건 가운데 실제 악용 18건, Critical 15건, High 6건, 점수가 없는 1건을 먼저 보여 줍니다. [전체 목록 보기](news/2026-12-17.md)

- 10.0 **SAP NetWeaver AS ABAP and ABAP Platform** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>특정 설정에서 암호 서명을 제대로 확인하지 않아 로그인하지 않은 사람이 관리자 계정을 포함한 다른 사용자를 사칭할 수 있습니다.<br><sub>[CVE-2026-120017](https://nvd.nist.gov/vuln/detail/CVE-2026-120017)</sub>

- 10.0 **ADOdb** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>PostgreSQL에 연결한 애플리케이션이 사용자 입력을 pg\_insert\_id()에 넘기면 공격자가 원하는 SQL 문을 실행할 수 있습니다.<br><sub>[CVE-2025-46337](https://nvd.nist.gov/vuln/detail/CVE-2025-46337)</sub>

- 10.0 **Cisco Secure Firewall Adaptive Security…** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>정해진 메모리 범위 밖에 데이터를 쓰는 취약점이 있어 로그인하지 않은 원격 공격자가 장치에서 임의 코드를 실행할 수 있습니다.<br><sub>[CVE-2026-131524](https://nvd.nist.gov/vuln/detail/CVE-2026-131524)</sub>

- 9.8 **Zyxel Multiple Firewalls** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>방화벽의 CGI 프로그램이 접근을 제대로 제한하지 않아 로그인하지 않은 원격 공격자가 웹 인증을 우회하고 관리자 권한을 얻을 수 있습니다.<br><sub>[CVE-2022-0342](https://nvd.nist.gov/vuln/detail/CVE-2022-0342)</sub>

- 9.8 **Fortinet FortiWeb** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>관리 화면에서 파일 경로를 조작해 로그인하지 않은 원격 공격자가 인증을 우회하고 관리자 권한으로 요청을 실행할 수 있습니다.<br><sub>[CVE-2026-142383](https://nvd.nist.gov/vuln/detail/CVE-2026-142383)</sub>

- 9.5 **Veeam Service Provider Console** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>로그인하지 않은 사람이 관리 대상 에이전트를 사칭해 그 에이전트의 인증 정보를 얻을 수 있습니다.<br><sub>[CVE-2026-58073](https://nvd.nist.gov/vuln/detail/CVE-2026-58073)</sub>

- 9.1 **Vercel Next.js** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>애플리케이션이 Next.js 미들웨어로 접근 권한을 검사하면 공격자가 검사를 우회해 보호된 자원에 접근할 수 있습니다.<br><sub>[CVE-2025-29927](https://nvd.nist.gov/vuln/detail/CVE-2025-29927)</sub>

- 9.1 **Claris FileMaker Server** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>확장 권한 헤더가 포함된 요청은 Custom Web Publishing with XML을 꺼두어도 XML Web Publishing 인터페이스에 접근할 수 있습니다.<br><sub>[CVE-2026-86934](https://nvd.nist.gov/vuln/detail/CVE-2026-86934)</sub>

- 8.6 **F5 BIG-IP** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>Manager 이상의 권한으로 로그인한 사용자가 iControl REST에서 설정 객체를 만들어 임의 명령을 실행할 수 있습니다.<br><sub>[CVE-2026-41225](https://nvd.nist.gov/vuln/detail/CVE-2026-41225)</sub>

- 8.4 **Apple Multiple Products** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>악성 애플리케이션이 IOSurfaceAccelerator의 메모리 손상 취약점을 이용해 운영체제의 핵심 권한으로 임의 코드를 실행할 수 있습니다.<br><sub>[CVE-2022-26771](https://nvd.nist.gov/vuln/detail/CVE-2022-26771)</sub>

- 8.3 **Google Chromium** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>GPU 프로세스를 장악한 공격자가 특정 화면 조작으로 Compositing의 메모리 쓰기 취약점을 이용해 격리 영역을 벗어날 수 있습니다.<br><sub>[CVE-2024-3157](https://nvd.nist.gov/vuln/detail/CVE-2024-3157)</sub>

- 8.1 **Apache HTTP Server** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>서버의 주소 변환 규칙과 설정에 따라 공격자가 URL로 직접 접근할 수 없는 스크립트를 실행하거나 CGI 스크립트의 소스 코드를 읽을 수 있습니다.<br><sub>[CVE-2024-38474](https://nvd.nist.gov/vuln/detail/CVE-2024-38474)</sub>

- 7.6 **Grafana** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>사용자를 악성 플러그인이 있는 사이트로 보내 브라우저에서 임의 JavaScript를 실행할 수 있고, Grafana Image Renderer가 설치되어 있으면 서버의 자원도 무단으로 읽을 수 있습니다.<br><sub>[CVE-2025-4123](https://nvd.nist.gov/vuln/detail/CVE-2025-4123)</sub>

- 7.5 **Microsoft Windows** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>조작한 HTTP 요청을 보내면 HTTP.sys가 정해진 범위 밖의 메모리를 읽어 민감한 정보가 노출됩니다.<br><sub>[CVE-2026-145705](https://nvd.nist.gov/vuln/detail/CVE-2026-145705)</sub>

- 6.9 **Liferay Portal and DXP** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>블로그 글의 표지 이미지 설명에 JavaScript를 삽입하면 사용자 브라우저에서 코드가 실행될 수 있습니다.<br><sub>[CVE-2025-4576](https://nvd.nist.gov/vuln/detail/CVE-2025-4576)</sub>

- 6.5 **Adobe Experience Manager** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>낮은 권한을 가진 사용자가 서버 요청을 조작해 보안 검사를 우회하고 권한 없이 정보를 읽을 수 있습니다.<br><sub>[CVE-2025-54249](https://nvd.nist.gov/vuln/detail/CVE-2025-54249)</sub>

- 5.3 **Argo Project Argo CD** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>/api/v1/settings에 로그인 없이 접근할 수 있어 passwordPattern 설정이 노출됩니다.<br><sub>[CVE-2024-37152](https://nvd.nist.gov/vuln/detail/CVE-2024-37152)</sub>

- 5.3 **Apache Tomcat** · ![(!) 실제 악용 확인](https://img.shields.io/badge/%28%21%29%20%EC%8B%A4%EC%A0%9C%20%EC%95%85%EC%9A%A9%20%ED%99%95%EC%9D%B8-a52b26)<br>조작한 HTTP 트레일러 헤더를 보내면 Tomcat이 요청 하나를 여러 개로 인식해 역방향 프록시 뒤에서 다른 요청을 끼워 넣는 공격이 가능해집니다.<br><sub>[CVE-2023-45648](https://nvd.nist.gov/vuln/detail/CVE-2023-45648)</sub>

- 10.0 **JP1/IT Desktop Management 2**<br>JP1/IT Desktop Management 2에서 취약점 10건이 발견됐습니다. 취약점의 종류와 영향은 공개되지 않았습니다.<br><sub>[CVE-2026-129558](https://nvd.nist.gov/vuln/detail/CVE-2026-129558)</sub>

- 9.8 **Oracle**<br>접근 권한을 제대로 제한하지 않는 취약점이 있지만 세부 내용은 공개되지 않았습니다.<br><sub>[CVE-2026-127507](https://nvd.nist.gov/vuln/detail/CVE-2026-127507)</sub>

- 9.8 **Hitachi Disk Array Systems**<br>Hitachi Disk Array Systems에 관한 보안 정보에 취약점 10건 이상이 나열됐습니다. 원격으로 코드를 실행할 수 있는 취약점이 포함되어 있습니다.<br><sub>[CVE-2026-100202](https://nvd.nist.gov/vuln/detail/CVE-2026-100202)</sub>

- 9.8 **JP1/File Transmission Server/FTP**<br>JP1/File Transmission Server/FTP에 취약점이 있지만 종류와 영향은 공개되지 않았습니다.<br><sub>[CVE-2026-110388](https://nvd.nist.gov/vuln/detail/CVE-2026-110388)</sub>

- 9.8 **JP1/Integrated Management**<br>JP1/Integrated Management 3 - Manager와 JP1/Integrated Management 2 - Manager, JP1/Integrated Management에서 취약점 3건이 발견됐습니다. 취약점의 종류와 영향은 공개되지 않았습니다.<br><sub>[CVE-2026-107438](https://nvd.nist.gov/vuln/detail/CVE-2026-107438)</sub>

- 9.8 **JP1/SNMP System Observer**<br>JP1/SNMP System Observer에 발견된 취약점의 종류와 영향은 공개되지 않았습니다.<br><sub>[CVE-2026-110389](https://nvd.nist.gov/vuln/detail/CVE-2026-110389)</sub>

- 9.3 **monailabel**<br>기본 설정에서 로그인 없이 이미지나 라벨의 경로를 조작해 서버가 쓸 수 있는 위치에 임의 파일을 저장할 수 있습니다.<br><sub>[CVE-2026-133968](https://nvd.nist.gov/vuln/detail/CVE-2026-133968) · 수정 버전: 0.8.6</sub>

- 점수 없음 **IIS NET 취약점 보안점검 권고**<br>KISA가 IIS NET 취약점 보안 점검을 권고했습니다.<br><sub>CVE 없음</sub>
<!-- top:end -->

## 날짜별 목록

<!-- news:start -->
### 2026년 12월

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
<tr><td nowrap><a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog"><b>CISA KEV</b></a></td><td nowrap>미국</td><td>실제 악용 확인</td><td align="center" nowrap>22건</td></tr>
<tr><td nowrap><a href="https://www.cisa.gov/news-events/cybersecurity-advisories"><b>CISA 보안 권고</b></a></td><td nowrap>미국</td><td>산업제어시스템, 의료기기 포함</td><td align="center" nowrap>0건</td></tr>
<tr><td nowrap><a href="https://github.com/advisories"><b>GitHub Advisory</b></a></td><td nowrap>오픈소스</td><td>심각도 High 이상</td><td align="center" nowrap>3건</td></tr>
<tr><td nowrap><a href="https://jvndb.jvn.jp/index.html"><b>JVN iPedia</b></a></td><td nowrap>일본</td><td>일본 제품 중심</td><td align="center" nowrap>17건</td></tr>
</table>
<!-- sources:end -->

</details>

## 참고

자동으로 수집하고 요약하므로 틀리거나 빠진 내용이 있을 수 있습니다. 조치할 때는 원문 권고를 꼭 확인해 주세요.
