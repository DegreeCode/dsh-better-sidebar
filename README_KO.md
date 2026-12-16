# dsh-better-sidebar

[한국어](./README_KO.md) · [English](./README.md) · [中文](./README_ZH.md)

[DegreeCode 한국어 포크](https://github.com/DegreeCode/dsh-better-sidebar)는 [업스트림 v0.35.1](https://github.com/omdsh-dev/DSH-better-sidebar/releases/tag/v0.35.1)의 변경 이력을 유지하며 한국어 UI와 플러그인 상세 설명을 제공합니다. 오른쪽 사이드바에서 파일과 Git, 작업을 관리하고 하단 패널에서 터미널을 사용할 수 있습니다.

## 설치와 업데이트

**DeepSeek Harness 0.3.0-rc.1 이상, 0.4.0 미만**에서 사용하세요. 기존 프로필에 업스트림 패키지가 있으면 같은 패키지 이름으로 교체됩니다. npm의 `dsh-better-sidebar`는 업스트림 배포본입니다. 한국어 포크는 [GitHub 릴리스](https://github.com/DegreeCode/dsh-better-sidebar/releases/tag/v0.35.1)에서 설치하세요.

```sh
dsh plugin --profile web add https://github.com/DegreeCode/dsh-locale-ko/releases/download/v1.2.0/dsh-language-pack-ko-1.2.0.tgz
dsh plugin --profile web add https://github.com/DegreeCode/dsh-better-sidebar/releases/download/v0.35.1/dsh-better-sidebar-0.35.1.tgz
```

1. `web`을 사용하는 프로필 이름으로 바꾸세요. [한국어 언어 팩](https://github.com/DegreeCode/dsh-locale-ko)이 이미 최신이면 두 번째 명령만 실행하세요.
2. 설치 후 브라우저를 강력 새로고침하세요(`Ctrl/Cmd + Shift + R`). 앱에서 재시작 안내가 나오면 DSH를 다시 시작하세요.
3. **설정 → 일반 → 언어 → 한국어**를 선택하세요. 사이드바는 DSH 언어를 따릅니다. **설정 → 사이드 카드**에서 시작 페이지, 탭, 단서 출처와 모양을 설정할 수 있습니다.

DSH 0.2.1-rc.1~rc.5에서는 [기존 한국어 포크 v0.28.2](https://github.com/DegreeCode/dsh-better-sidebar/releases/tag/v0.28.2)를 사용하세요. 다른 구버전은 [업스트림 버전 대응표](./README.md#-installation)를 확인하세요.

## 주요 기능

![오른쪽 사이드바와 작업 그래프](./docs/screenshots/v034/hero-overview.png)

- **파일과 편집기**에서 파일 트리를 펼쳐 파일을 열고, Markdown과 Mermaid를 미리 보고, 여러 파일을 ZIP으로 내려받습니다. 선택 영역 메뉴로 번역하거나 다시 쓸 수 있습니다.
- **Git**에서 파일을 스테이징하고 커밋 메시지를 작성합니다. 커밋 그래프에서 브랜치와 변경 내역을 확인할 수 있습니다.
- **단서**에서 로컬 파일, Feishu, GitHub 자료를 묶고 `@`로 초안에 삽입합니다. `.cluepack`을 내보내 다른 세션이나 기기에서 쓸 수 있습니다.
- **작업과 타임라인**에서 서브에이전트와 백그라운드 작업을 확인합니다. 공식 타임라인 플러그인을 켜면 작업 계획, 진행률과 토론도 볼 수 있습니다.
- **사이드 채팅**에서 공식 플러그인을 이용해 현재 대화에서 별도의 대화를 시작합니다. 필요한 문답을 기본 대화로 가져올 수 있습니다.
- **하단 패널**에 여러 터미널 탭을 열어 두고 화면을 분할합니다. 열린 탭과 편집 중인 초안은 대화별로 구분됩니다.

[플러그인 상세 설명](./detail/DETAIL.ko.md) · [전체 변경 기록](./CHANGELOG_EN.md) · [플러그인 연동 가이드](./docs/external-plugin-guide.md)

## 한국어 지원

이 버전은 사이드바의 1,267개 문구를 번역합니다. 한국어를 선택하면 지연 로딩된 사전을 사이드바와 DSH 언어 서비스에 함께 등록합니다. 플러그인을 다시 불러올 때도 호스트가 표시하는 탭과 설정 이름이 한국어로 갱신됩니다.

## 🔌 플러그인 생태계

`ctx.betterSidebar`는 모든 플러그인에 두 가지 확장 지점을 제공합니다 — `registerTab` / `registerFileViewer`. 내장된 탭 6개와 뷰어 4개도 똑같은 API를 사용합니다. GitHub 토픽 [`dsh-better-sidebar`](https://github.com/topics/dsh-better-sidebar)에는 이미 **30개 이상의 생태계 플러그인**이 있으며, 전체 연동 가이드는 **[docs/external-plugin-guide.md](./docs/external-plugin-guide.md)**에 있습니다.

```ts
import type {} from 'dsh-better-sidebar'  // ctx.betterSidebar 타입 병합을 트리거
export const inject = ['betterSidebar']
export function apply(ctx: Context) {
  ctx.effect(() => ctx.betterSidebar.registerTab({
    id: 'my-plugin:db', title: 'Database', component: ({ scope }) => <DbView sessionId={scope.sessionId} />,
  }))
}
```

<details>
<summary><b>생태계 목록 (탭 플러그인 28개 · 뷰어 플러그인 4개 · 확장 4개)</b></summary>

### 📑 탭 플러그인 (사이드바 페이지)

| 플러그인 | ⭐ | 설명 |
|---|---|---|
| [ChenRuoT/dsh-sidebar-qa](https://github.com/ChenRuoT/dsh-sidebar-qa) | <img alt="stars" src="https://img.shields.io/github/stars/ChenRuoT/dsh-sidebar-qa?style=flat&color=4d6bfe" /> | 선택해서 질문하는 사이드 페이지: Codex 스타일 사이드 질문 / Claude Code `/btw` |
| [fuhefei/dsh-sentinel](https://github.com/fuhefei/dsh-sentinel) | <img alt="stars" src="https://img.shields.io/github/stars/fuhefei/dsh-sentinel?style=flat&color=4d6bfe" /> | 조건 기반 웨이크업 시스템: 파일 / 명령 / HTTP / 프로세스 / webhook 감시자가 에이전트를 깨움. 독 + 사이드바 분기 + 전역 대시보드 |
| [Fisfzy/ego-browser](https://github.com/Fisfzy/ego-browser) | <img alt="stars" src="https://img.shields.io/github/stars/Fisfzy/ego-browser?style=flat&color=4d6bfe" /> | 에이전트 브라우저: i18n을 지원하는 로컬 브라우저 탭 (better-sidebar가 있으면 사이드바 페이지를 자동 등록, 없으면 떠 있는 관찰 창으로 대체) |
| [jiuge2467/dsh-studio](https://github.com/jiuge2467/dsh-studio) | <img alt="stars" src="https://img.shields.io/github/stars/jiuge2467/dsh-studio?style=flat&color=4d6bfe" /> | 풀스택 워크벤치: 다중 소스 MCP 시각 디버깅 허브, 시각적 사고 엔진 |
| [Iwctwbh/dsh-flowglass](https://github.com/Iwctwbh/dsh-flowglass) | <img alt="stars" src="https://img.shields.io/github/stars/Iwctwbh/dsh-flowglass?style=flat&color=4d6bfe" /> | Flowglass: 실시간 세션 흐름 시각화 (메시지 / 도구 그룹 / 서브 에이전트 분기) |
| [FeatherHunter/dsh-mattpocock-skills-deck](https://github.com/FeatherHunter/dsh-mattpocock-skills-deck) | <img alt="stars" src="https://img.shields.io/github/stars/FeatherHunter/dsh-mattpocock-skills-deck?style=flat&color=4d6bfe" /> | 게임화된 mattpocock/skills 작업 시스템: 전장의 안개 지도, 작업 바 진행도 |
| [GULI-lab/DSH-element-source](https://github.com/GULI-lab/DSH-element-source) | <img alt="stars" src="https://img.shields.io/github/stars/GULI-lab/DSH-element-source?style=flat&color=4d6bfe" /> | UI 요소를 클릭하면 Vue / React / Svelte / Angular 소스로 이동하고 세션에 전달 |
| [Lzh3070/dsh-file-review-tab](https://github.com/Lzh3070/dsh-file-review-tab) | <img alt="stars" src="https://img.shields.io/github/stars/Lzh3070/dsh-file-review-tab?style=flat&color=4d6bfe" /> | 파일 리뷰 페이지: 줄 단위 빨강/초록 diff + 되돌리기 + 채팅 줄로 가는 딥 링크 |
| [yq04/dsh-git-remotes](https://github.com/yq04/dsh-git-remotes) | <img alt="stars" src="https://img.shields.io/github/stars/yq04/dsh-git-remotes?style=flat&color=4d6bfe" /> | Git 원격 페이지: 브랜치 / 업스트림 / ahead-behind, prune 포함 fetch, ff-only pull, 확인 후 push |
| [ztyhehe/dsh-better-sidebar-svn](https://github.com/ztyhehe/dsh-better-sidebar-svn) | <img alt="stars" src="https://img.shields.io/github/stars/ztyhehe/dsh-better-sidebar-svn?style=flat&color=4d6bfe" /> | SVN 소스 제어 페이지: status / diff / log / commit / update / revert / 충돌 해결, 내장 Git 패널과 대칭 |
| [Melody-max114/dsh-excel-panel](https://github.com/Melody-max114/dsh-excel-panel) | <img alt="stars" src="https://img.shields.io/github/stars/Melody-max114/dsh-excel-panel?style=flat&color=4d6bfe" /> | Excel 편집 페이지: xlsx 미리보기 / 편집, 실시간 수식 계산, 병합 셀, 원본 파일로 저장 |
| [v587d/dsh-anysearch-refs](https://github.com/v587d/dsh-anysearch-refs) | <img alt="stars" src="https://img.shields.io/github/stars/v587d/dsh-anysearch-refs?style=flat&color=4d6bfe" /> | AnySearch 결과 참조 카드: 검색어, 출처 요약, 키워드 강조 |
| [Lukeknow0/dsh-markdown-link-preview](https://github.com/Lukeknow0/dsh-markdown-link-preview) | <img alt="stars" src="https://img.shields.io/github/stars/Lukeknow0/dsh-markdown-link-preview?style=flat&color=4d6bfe" /> | Markdown 산출물 링크 미리보기: 채팅의 동일 출처 `.md` 결과를 클릭해 사이드바에서 읽기 |
| [mlosun/dsh-docs-panel](https://github.com/mlosun/dsh-docs-panel) | <img alt="stars" src="https://img.shields.io/github/stars/mlosun/dsh-docs-panel?style=flat&color=4d6bfe" /> | 전역 문서 패널: 어느 워크스페이스에서나 읽을 수 있는 이식 가능한 Markdown 노트 |
| [tylina/dsh-tylina](https://github.com/tylina/dsh-tylina) | <img alt="stars" src="https://img.shields.io/github/stars/tylina/dsh-tylina?style=flat&color=4d6bfe" /> | Typst 문서 도구: 논문, 보고서, 시험지, 이력서, 차트, 포스터, 악보, PPTX로 내보내는 슬라이드를 위한 WYSIWYG 조판 |
| [lnyuqian/dsh-skill-sidebar](https://github.com/lnyuqian/dsh-skill-sidebar) | <img alt="stars" src="https://img.shields.io/github/stars/lnyuqian/dsh-skill-sidebar?style=flat&color=4d6bfe" /> | 스킬 패널: 로컬 스킬 디렉터리 스캔, 짧은 동작 문구 + 원클릭 복사 + 고정 |
| [g-yixuan/dsh-sidenote](https://github.com/g-yixuan/dsh-sidenote) | <img alt="stars" src="https://img.shields.io/github/stars/g-yixuan/dsh-sidenote?style=flat&color=4d6bfe" /> | Codex 스타일 사이드 채팅 + 선택 영역에 고정되는 주석 (가벼운 소비자 플러그인) |
| [OMSociety/dsh-ssh-tunnel](https://github.com/OMSociety/dsh-ssh-tunnel) | <img alt="stars" src="https://img.shields.io/github/stars/OMSociety/dsh-ssh-tunnel?style=flat&color=4d6bfe" /> | 다중 호스트 SSH 터널 + SSH 관리 페이지 |
| [OMSociety/dsh-git-forge](https://github.com/OMSociety/dsh-git-forge) | <img alt="stars" src="https://img.shields.io/github/stars/OMSociety/dsh-git-forge?style=flat&color=4d6bfe" /> | GitHub / Gitea 계정, 프로젝트 권한, push 정책 |
| [YesSanSan/dsh-conversation-outline](https://github.com/YesSanSan/dsh-conversation-outline) | <img alt="stars" src="https://img.shields.io/github/stars/YesSanSan/dsh-conversation-outline?style=flat&color=4d6bfe" /> | 대화 개요 페이지: 턴 단위 구조 보기, 원클릭 이동, LLM 한 줄 제목 |
| [Wulabalabo/dsh-sidebar-Explorer-Plus](https://github.com/Wulabalabo/dsh-sidebar-Explorer-Plus) | <img alt="stars" src="https://img.shields.io/github/stars/Wulabalabo/dsh-sidebar-Explorer-Plus?style=flat&color=4d6bfe" /> | 파일 관리 페이지: 업로드 / 이동 / 삭제 / 이름 바꾸기 / 새 폴더 (쓰기 작업) |
| [yq04/dsh-turn-review](https://github.com/yq04/dsh-turn-review) | <img alt="stars" src="https://img.shields.io/github/stars/yq04/dsh-turn-review?style=flat&color=4d6bfe" /> | 턴 리뷰: 에이전트 변경을 턴 단위로 검토 |
| [Ghz114514/dsh-refpics](https://github.com/Ghz114514/dsh-refpics) | <img alt="stars" src="https://img.shields.io/github/stars/Ghz114514/dsh-refpics?style=flat&color=4d6bfe" /> | Pinterest 스타일 참고 이미지 검색: 메이슨리 흐름, 사이드바 보드, 다운로드 & Eagle 즐겨찾기 |
| [yzlin499/dsh-yzlin499-easy-plugins](https://github.com/yzlin499/dsh-yzlin499-easy-plugins) | <img alt="stars" src="https://img.shields.io/github/stars/yzlin499/dsh-yzlin499-easy-plugins?style=flat&color=4d6bfe" /> | 간편 유틸리티 모음 (기본 DSH에도 친화적) |
| [dong-victor/dsh-better-sidebar-starter](https://github.com/dong-victor/dsh-better-sidebar-starter) | <img alt="stars" src="https://img.shields.io/github/stars/dong-victor/dsh-better-sidebar-starter?style=flat&color=4d6bfe" /> | 실행 구성 페이지: IDEA 스타일 Run/Debug 구성 — 원클릭 시작, 기록, WebSocket 실시간 로그, 병렬 인스턴스 |
| [baosfeng/my-dsh-plugins](https://github.com/baosfeng/my-dsh-plugins) | <img alt="stars" src="https://img.shields.io/github/stars/baosfeng/my-dsh-plugins?style=flat&color=4d6bfe" /> | 개인 플러그인 모음 (`dsh-file-activity`): 사이드바 파일 활동 페이지 — 읽기 / 생성 / 수정 기록과 통계 |
| [Hoemr/dsh-better-overleaf](https://github.com/Hoemr/dsh-better-overleaf) | <img alt="stars" src="https://img.shields.io/github/stars/Hoemr/dsh-better-overleaf?style=flat&color=4d6bfe" /> | Overleaf 탭: CDP 브라우저 로그인, 프로젝트 전환, 양방향 동기화되는 로컬 git 미러 |
| [Andor-Z/dsh-turn-outline](https://github.com/Andor-Z/dsh-turn-outline) | <img alt="stars" src="https://img.shields.io/github/stars/Andor-Z/dsh-turn-outline?style=flat&color=4d6bfe" /> | 턴 추적 페이지: 사용자 턴 단위로 세션을 접고, 단계를 클릭하면 채팅 위치로 이동. LLM 미사용, 읽기 전용 |

### 🖼️ 뷰어 플러그인 (파일 뷰어)

| 플러그인 | ⭐ | 설명 |
|---|---|---|
| [HuanLinOTO/dsh-plugin-better-sidebar-plugin-office](https://github.com/HuanLinOTO/dsh-plugin-better-sidebar-plugin-office) | <img alt="stars" src="https://img.shields.io/github/stars/HuanLinOTO/dsh-plugin-better-sidebar-plugin-office?style=flat&color=4d6bfe" /> | Office 3종 미리보기 (.docx / .xlsx / .pptx), 별도의 가벼운 번들로 제공 |
| [HuanLinOTO/dsh-plugin-better-sidebar-plugin-audio](https://github.com/HuanLinOTO/dsh-plugin-better-sidebar-plugin-audio) | <img alt="stars" src="https://img.shields.io/github/stars/HuanLinOTO/dsh-plugin-better-sidebar-plugin-audio?style=flat&color=4d6bfe" /> | 오디오 미리보기: 확대 가능한 파형 플레이어 + 실시간 스펙트럼, HTTP Range 스트리밍 라우트, 크기와 관계없이 탐색 가능 |
| [zemul/dsh-video-preview](https://github.com/zemul/dsh-video-preview) | <img alt="stars" src="https://img.shields.io/github/stars/zemul/dsh-video-preview?style=flat&color=4d6bfe" /> | 인라인 동영상 미리보기: .mp4 / .webm / .mov / .mkv / .avi, HTTP Range 탐색 |
| [dong-victor/dsh-better-sidebar-jupyter](https://github.com/dong-victor/dsh-better-sidebar-jupyter) | <img alt="stars" src="https://img.shields.io/github/stars/dong-victor/dsh-better-sidebar-jupyter?style=flat&color=4d6bfe" /> | 실행 가능한 `.ipynb` 노트북 보기: 지연 로딩 Python 커널, 스트리밍 출력, 원본 저장 |

### 🧰 확장 & 도구

| 플러그인 | ⭐ | 설명 |
|---|---|---|
| [eg-bole/dsh-better-sidebar-icons](https://github.com/eg-bole/dsh-better-sidebar-icons) | <img alt="stars" src="https://img.shields.io/github/stars/eg-bole/dsh-better-sidebar-icons?style=flat&color=4d6bfe" /> | VSCode 스타일 파일 / 폴더 아이콘 테마 (vscode-icons 이식, 순수 DOM 오버레이, 비침투적) |
| [dong-victor/dsh-better-sidebar-terminal-plus](https://github.com/dong-victor/dsh-better-sidebar-terminal-plus) | <img alt="stars" src="https://img.shields.io/github/stars/dong-victor/dsh-better-sidebar-terminal-plus?style=flat&color=4d6bfe" /> | 터미널 확장: Nerd Font 아이콘 내장, xterm 아이콘 렌더링 수정, 안정적인 터미널 cwd |
| [Max-Null/dsh-sidebar-preview-select](https://github.com/Max-Null/dsh-sidebar-preview-select) | <img alt="stars" src="https://img.shields.io/github/stars/Max-Null/dsh-sidebar-preview-select?style=flat&color=4d6bfe" /> | 미리보기 선택 강화: 사이드바 미리보기에서 텍스트 선택 → 떠 있는 "세션으로 보내기" |
| [Hoemr/dsh-quicklook](https://github.com/Hoemr/dsh-quicklook) | <img alt="stars" src="https://img.shields.io/github/stars/Hoemr/dsh-quicklook?style=flat&color=4d6bfe" /> | QuickLook 스타일 Space 미리보기: 활성 파일 탭에서 Space를 누르면 이미지 / PDF / 텍스트를 원본 크기로 |

</details>

> 📣 **플러그인 등록하기**: 저장소에 `dsh-better-sidebar` 토픽을 달면 [토픽 페이지](https://github.com/topics/dsh-better-sidebar)에 나타납니다. 앱 내 추천 목록에 들어가려면 [`src/client/plugins-tabs.ts`](./src/client/plugins-tabs.ts) / [`plugins-viewers.ts`](./src/client/plugins-viewers.ts)에 `PluginEntry`를 추가하는 PR을 보내세요.

<details>
<summary><b>⌨️ 키보드 단축키</b></summary>

| 동작 | 키 |
|---|---|
| 에디터 저장 | `Ctrl/Cmd + S` |
| 파일 내 찾기 / 바꾸기 | `Ctrl/Cmd + F` |
| 다음 / 이전 찾기 | `Ctrl/Cmd + G` / `Shift + Ctrl/Cmd + G` |
| 다음 일치 항목 선택 | `Ctrl/Cmd + D` |
| Git 커밋 | `Ctrl + Enter` |
| 탭 닫기 | 가운데 클릭 |
| 창 분할 / 합치기 | 탭을 창 가장자리 / 가운데로 드래그 |
| 입력란에서 파일 참조 | 행에 마우스 올리기 → `@file` 버튼 |

</details>

<details>
<summary><b>🔐 보안 & ⚠️ 알려진 제한</b></summary>

- 라우트는 Host 헤더 신뢰 울타리 뒤에 있습니다(`/api`와 동일). `fs.write`는 원자적이며, git은 CLI로만 호출하고 신원(identity)을 설정하지 않습니다
- ⚠️ **v0.23.0부터 fs 라우트는 워크스페이스 범위 검사를 하지 않습니다**: 호스트 사용자가 접근할 수 있는 모든 경로를 읽고 쓸 수 있으므로(OS 권한만 적용) 호출자는 이 라우트를 격리된 것으로 취급하면 안 됩니다
- HTML 미리보기는 **불투명 출처 샌드박스 iframe**에서 렌더링됩니다. 설정에서 기능별로 샌드박스를 끌 수 있습니다(기본값 꺼짐, 경고 표시)
- Git 네트워크 작업은 패널의 **Push** / **Pull**(`git pull --ff-only`) 버튼뿐이며 누를 때만 실행됩니다. 백그라운드 fetch는 없습니다. 파일 트리는 **펼쳐진** 디렉터리만 감시합니다. Markdown 미리보기는 저장된 파일을 렌더링합니다
- 읽기 전용 형식(스프레드시트 / PDF / 이미지 / Office)은 DSH 자체 문서 미리보기로 렌더링되며 호스트 버전을 따릅니다. 브라우저 보기는 desktop 프로필에만 있습니다
- 저장하지 않은 초안은 로컬에 백업하고 같은 파일을 다시 열 때 복원을 제안합니다. 확인 가능한 파일 전환·삭제·새로 고침 경로에는 기존 경고를 유지하며, 외부에서 수정된 파일을 저장할 때는 덮어쓰기를 거부합니다
- 모바일(<768px)에는 하단 패널이 없으며, 해당 탭은 오른쪽 사이드바의 전체 폭 서랍에 합쳐집니다

</details>

<details>
<summary><b>🛠️ 개발 & 빌드</b></summary>

```sh
pnpm install      # @deepseek-ai/* devDependencies는 게시되어 있어 바로 설치됨
pnpm typecheck && pnpm lint && pnpm build && pnpm test
make check        # 통합 게이트 (CI와 동일)
make mount        # 실제 마운트 스모크: build + pack → pnpm test:mount
```

호스트와 클라이언트 코드는 각각 `src/host/`와 `src/client/`에 있고 공통 코드는 `src/shared/`에 있습니다. 한국어 사전은 `src/client/locales/ko.ts`입니다. 변경 후 `pnpm pack`으로 설치용 압축 파일을 만드세요.

</details>

## 💬 커뮤니티

QQ 그룹: 577011007

<div align="center">
  <img width="220" alt="WeChat group QR" src="https://github.com/user-attachments/assets/e9c77c37-83f5-4c3a-911e-6afeaf815615" />
  <img width="220" alt="QQ group QR" src="https://github.com/user-attachments/assets/9be34629-26ef-4537-aad4-1393c147f81c" />
</div>

## 🤝 기여하기

- **코드 변경은 PR로**: `feat/*` / `fix/*` 브랜치에서 개발 → `gh pr create`. 제출 전에 `pnpm typecheck && pnpm build && pnpm test`(또는 `make check`)를 실행하세요
- **생태계 플러그인 등록**: 저장소에 `dsh-better-sidebar` 토픽을 달고 [`src/client/plugins-tabs.ts`](./src/client/plugins-tabs.ts) / [`plugins-viewers.ts`](./src/client/plugins-viewers.ts)에 항목을 추가하는 PR을 보내세요
- 저장소 규칙: [`AGENTS.md`](./AGENTS.md)

## 👥 기여자

<a href="https://github.com/omdsh-dev/DSH-better-sidebar/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=omdsh-dev/DSH-better-sidebar" alt="Contributors" />
</a>

## 🔗 관련 프로젝트

- [dsh-tianshu-tui](https://github.com/huiliyi37/dsh-tianshu-tui): TDD와 증거 게이트 워크플로를 갖춘 DeepSeek Harness용 대화형 터미널 UI 플러그인
- [dsh-TUI](https://github.com/ccch1mneyyy/dsh-TUI): Claude Code 스타일 전체 화면 터미널 플러그인 — 픽셀 고래 헤더, 스트리밍 생각, 컨텍스트 진행 바 + TPS 게이지
- [dshfind 플러그인 스토어](https://dshfind.com/zh/plugins): 서드파티 플러그인 마켓 — `dsh-plugin` 토픽의 공개 저장소를 매일 동기화
- [DeepSeek Harness Desktop Tauri](https://github.com/hairyf/deepseek-harness-desktop): Tauri 데스크톱 빌드 — 5MB 설치 파일, 설정 불필요, 플러그인 사전 설치
- [DeepSeek Harness Desktop](https://github.com/anywhere-labs/deepseek-harness-desktop): 최신 데스크톱 앱 — Node.js 설정 없이 로컬 Harness 서비스를 시작하고 관리. [웹사이트](https://www.dshdesktop.cn)

---

<div align="center">
  <sub>MIT License · <a href="https://github.com/deepseek-ai/deepseek-harness">DeepSeek Harness</a> 생태계를 위해 제작 · <a href="https://github.com/topics/dsh-better-sidebar">topic dsh-better-sidebar</a>에서 더 많은 플러그인을 찾아보세요</sub>
</div>
