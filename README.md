# 정찬서 · Game Client Programmer

한국어 중심의 GitHub Pages용 정적 포트폴리오입니다. 새 작업 폴더에서 제작했으며 기존 Notion·게임 저장소는 수정하지 않았습니다. GitHub 저장소 생성·커밋·push·배포는 하지 않았습니다.

## 최신 반영 내용

- Notion에서 확정한 프로젝트 분류, 개발 기간, 담당 역할 및 내부 검토용 문구 정리를 웹·PDF에 반영했습니다.
- `portfolio.pdf`는 실제 A4 12페이지 제출용 PDF입니다. 메인 및 인쇄 페이지에서 다운로드할 수 있습니다.
- 기존 정적 사이트 구조, 이미지, GIF 재생, 기술 구조도, 원본 스냅샷 및 코드 주석은 유지했습니다.

## 바로 확인하기

`index.html`을 더블 클릭하면 브라우저에서 열립니다. 인터넷 연결이나 패키지 설치 없이 상세 페이지·GIF 재생이 동작합니다.

로컬 웹 서버가 필요하면 이 폴더에서 실행합니다. Node.js가 필요합니다.

```powershell
node scripts/serve.mjs
```

브라우저에서 `http://127.0.0.1:4173`을 엽니다. 종료는 터미널에서 Ctrl+C를 누릅니다.

## 구성

- `index.html`: 자기소개, 메인 프로젝트 1개, 서브 팀 프로젝트 5개, 개인 프로젝트 2개, 기술 역량, 교육 이력, 연락처
- `projects/*.html`: 프로젝트 상세 8개, 개인 기여·팀 범위, 원본 기술 설명, 근거 링크, 기술 구조도
- `print.html`: A4 출력 전용 12페이지와 인쇄/PDF 저장 버튼
- `portfolio.pdf`: 현재 콘텐츠와 동기화된 제출용 PDF
- `assets/media/`: 실제 게임 이미지 4개, GIF 4개, GIF 원본에서 추출한 정지 이미지 4개, 기존 SVG 기술 구조도 7개. Parrycing 플레이 이미지는 제공 PDF 4쪽에서 추출
- `content/projects.mjs`: 웹·PDF용 요약, 개인/팀 기여 구분 및 기술 설명
- `content/fuel-article.mjs`: 사용자 확인을 반영한 연료가 부족해의 전체 게임 기획 설명
- `content/article-copy.mjs`: 원본 기술 설명의 문장 다듬기. Notion 원본 스냅샷은 보존
- `content/notion-source.json`: 작업 시 확보한 Notion 원본 텍스트 스냅샷. 임시 서명 URL은 포함하지 않음
- `scripts/build.mjs`: 저장된 콘텐츠로 정적 HTML 재생성. 네트워크·Notion 접근 없음
- `scripts/check.mjs`: 내부 링크, 앵커, 이미지 대체 텍스트 및 페이지 수 검증
- `ASSET_MANIFEST.md`: 실제 파일과 누락 자료 목록
- `TEST_RESULTS.md`: 실제 실행한 검증 결과

학력과 보안 업무 경력은 포함하지 않았습니다. 크래프톤 정글 게임랩 5기(2026.03 ~ 2026.08)는 유지했습니다. 기존 게임 소스코드를 재분석하지 않았고 기존 코드와 주석을 변경하지 않았습니다.

## 콘텐츠 수정

일반 요약은 `content/projects.mjs`에서 수정합니다. 원본 기술 설명은 `content/notion-source.json`의 해당 페이지 `<content>` 영역을 사용합니다. 수정 뒤 다음을 실행합니다.

```powershell
node scripts/build.mjs
node scripts/check.mjs
```

HTML은 이미 생성되어 있습니다. GitHub Pages에서 별도 빌드, npm 설치, 런타임 서버가 필요하지 않습니다. HTML을 직접 수정한 후 빌드를 실행하면 덮어쓰므로 콘텐츠 파일에서 수정하는 방식을 권장합니다.

## PDF 저장

`print.html`에서 **인쇄 / PDF 저장**을 누릅니다.

- 용지: A4 세로
- 배율: 100%
- 여백: 없음
- 머리글/바닥글: 끄기
- 배경 그래픽: 켜기

제공 PDF는 Chromium에서 같은 HTML과 인쇄 CSS로 생성했습니다. 현재 환경의 로컬 URL 탐색 제한 때문에 렌더링 검사는 로컬 CSS·JS·이미지를 브라우저에 직접 로드하는 방식으로 수행했습니다. 다른 브라우저/설치 폰트에서는 줄바꿈이 달라질 수 있으므로 제출 전에 미리보기를 확인합니다. 파일을 수정한 경우 HTML 인쇄를 통해 PDF를 다시 저장하고 `portfolio.pdf`를 교체해야 합니다. `build.mjs`는 HTML만 갱신합니다. GIF는 실제 GIF의 정지 프레임으로 출력합니다.

## GitHub Pages 배포 준비 — 사용자 검토 후 진행

공개 배포는 실행하지 않았습니다. 자동 배포 workflow도 추가하지 않았습니다. 검토 후 사용자가 배포를 요청하면 다음 순서로 진행할 수 있습니다.

1. 포트폴리오 전용 새 저장소를 생성합니다. 게임 저장소를 재사용하지 않습니다.
2. 공개 저장소에는 `index.html`, `print.html`, `404.html`, `portfolio.pdf`, `projects/`, `assets/`, `.nojekyll`만 넣습니다. 원본 Notion 스냅샷(`content/`)과 작업 기록은 로컬 개발용으로 보관합니다.
3. GitHub 저장소 Settings → Pages에서 `Deploy from a branch`, `main`, `/ (root)`를 선택합니다.
4. 게시된 주소에서 메인·상세·이미지·PDF 인쇄 화면을 확인합니다.

모든 내부 자산 경로는 상대 경로이므로 `https://사용자명.github.io/저장소명/` 형태의 프로젝트 Pages와 루트 도메인에서 사용할 수 있습니다. 제출용 `portfolio.pdf`를 함께 제공하며 메인 페이지와 인쇄용 페이지에서 다운로드할 수 있습니다.

## 원본과 확인할 사항

원본: https://app.notion.com/p/427798c3650b800abb10d5ae4cb0cf25

기존 ChatGPT 대화의 최종 요구사항과 위 Notion의 프로젝트 8개를 사용했습니다. 성능 수치를 새로 주장하지 않았으며, 연료가 부족해의 초기 기획과 최종 구현 범위도 구분했습니다. 코드 근거 링크는 원본에서 가져온 기록입니다. 저장소 열람 권한, 외부 링크의 접근 가능 여부, 게임 출시 상태는 별도로 새로 검증하지 않았습니다. 일부 GitHub 및 Notion 링크는 비공개일 수 있습니다.
