# Euiyun Pages

[pages.euiyun.com](https://pages.euiyun.com/) 허브 페이지. `geniuskey/*` 저장소의 GitHub Pages 프로젝트들을 한곳에 모아 보여줍니다.

## Projects

| 프로젝트 | 경로 | 설명 |
| --- | --- | --- |
| klayout-draw-mcp | [/klayout-draw-mcp](https://pages.euiyun.com/klayout-draw-mcp/) | AI 에이전트가 KLayout으로 GDS를 그리게 해주는 MCP 서버 |
| PLAYPICK | [/lottery](https://pages.euiyun.com/lottery/) | 24가지 추첨 게임 |
| Geniuskey Arcade | [/arcade](https://pages.euiyun.com/arcade/) | 설치 없이 즐기는 22개 브라우저 게임 |
| trofeo-lcd | [/trofeo-lcd](https://pages.euiyun.com/trofeo-lcd/) | Thermalright Trofeo Vision 9.16" LCD용 PC 상태 + Claude/Codex 사용량 대시보드 |
| Ulanzi Lite | [/ulanzi-d200x](https://pages.euiyun.com/ulanzi-d200x/) | Ulanzi D200X용 포터블 Windows 컨트롤러 (단축키, 오디오, AI 사용량) |
| Glossary | [/glossary](https://pages.euiyun.com/glossary/) | 한/영 조직용 셀프호스팅 용어집 관리 플랫폼 |
| Korea Privacy Dev Guide | [/privacy-guide](https://pages.euiyun.com/privacy-guide/) | 개발자를 위한 개인정보 보호·정보보안 실무 가이드 |
| Mac 가격 비교 | [/mac-prices](https://pages.euiyun.com/mac-prices/) | M1 이후 Mac 전 모델 한국 정가 비교 |
| AI-Ready Data | [/AI-Ready-Data](https://pages.euiyun.com/AI-Ready-Data/) | Data Ready + Knowledge Ready 준비도 진단과 90일 로드맵 |
| BPMN Flow | [/bpmn-flow](https://pages.euiyun.com/bpmn-flow/) | 브라우저 기반 BPMN 2.0 에디터 및 프로세스 분석기 |
| Agent Tycoon | [/agent-tycoon](https://pages.euiyun.com/agent-tycoon/) | 가상 조직의 AI 전환을 단계별로 체험하는 시뮬레이터 |
| Herdr Tycoon | [/herdr-tycoon](https://pages.euiyun.com/herdr-tycoon/) | 여러 코딩 에이전트를 쉬지 않게 돌리는 관리 게임 |
| FolderAI | [/folderai](https://pages.euiyun.com/folderai/) | 폴더 용량 선버스트와 로컬 AI를 갖춘 Windows 11 파일 탐색기 |
| DashWall | [/dashwall](https://pages.euiyun.com/dashwall/) | 웹 페이지(사내 대시보드 등)를 Windows 바탕화면 배경으로 |
| GALLERY Screensavers | [/screensavers](https://pages.euiyun.com/screensavers/) | GALLERY 계산 예술 60점을 Windows 화면 보호기로 |
| Turing Smart Screen | [/turing-smart-screen](https://pages.euiyun.com/turing-smart-screen/) | Turing 3.5" USB-C 디스플레이용 Mac 상태 + AI 계정 사용량 대시보드 (Swift) |
| Cheatsheets | [cheatsheets.euiyun.com](https://cheatsheets.euiyun.com/) | 그림 보고 이름을 찾는 바이브코더용 시각 사전 — UI/UX, 개발 도구, 웹·서비스, AI, 데이터 (`/ui-ux-cheatsheet/`는 새 주소로 넘기는 연결 페이지) |
| idle-terminal | [/idle-terminal](https://pages.euiyun.com/idle-terminal/) | AI 에이전트가 끝없이 개발하는 척하는 터미널 (Go, 브라우저에서도 실행) |
| 행복해지기 | [/be-happy](https://pages.euiyun.com/be-happy/) | 구름 위에 버튼 하나. 누르면 빛 속으로 날아올라 euiyun.com에 닿는 페이지 (WebGL 2) |

## 구조

- `index.html` — 허브 페이지 (단일 파일, 빌드 없음)
- `assets/img/` — 프로젝트 썸네일(1200x630 webp), OG 이미지
- `sitemap.xml` — 사이트맵 색인. 허브 페이지 목록(`sitemap-hub.xml`)과 프로젝트별 사이트맵을 담는다
- `robots.txt` — `Sitemap: https://pages.euiyun.com/sitemap.xml` 한 줄
- `CNAME` — `pages.euiyun.com`

## 프로젝트 추가

1. `assets/img/<slug>.webp` 썸네일 추가 (1200x630)
2. `index.html`의 `#projects` 그리드에 카드 추가, JSON-LD `hasPart`와 meta description, 프로젝트 수 갱신
3. `sitemap-hub.xml`에 프로젝트 홈 URL 추가. 프로젝트 자체 사이트맵이 있으면 `sitemap.xml` 색인에 추가 (robots.txt에는 넣지 않는다. 색인 파일은 다른 색인을 담을 수 없으므로 Astro 프로젝트는 `sitemap-0.xml`을 직접 넣는다)
