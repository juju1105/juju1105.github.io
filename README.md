# 웹 개발자 포트폴리오

HTML, CSS, 바닐라 JavaScript만으로 만든 반응형 포트폴리오입니다. 모바일 메뉴, 테마 저장, 스크롤 효과, 입력 검증, GitHub 저장소 API와 언어 필터를 포함합니다.

## 시작하기

1. `index.html`에서 소개 문구를 본인 정보에 맞게 수정합니다.
2. VS Code에서 이 폴더를 열고 Live Server로 `index.html`을 실행합니다. GitHub API 요청은 인터넷 연결이 필요합니다.

GitHub API는 `juju1105`의 공개 저장소를 최신 업데이트 순으로 가져옵니다. fork, archived 저장소, 포트폴리오 저장소, `halfway-web`, `HalfWay-Project`, `AImiddleex`는 프로젝트 카드에서 제외합니다. 비어 있는 설명은 기본 문구로 표시됩니다. 문의 폼은 유효성 검사 후 기본 메일 앱에 수신 주소, 제목, 작성한 메시지와 회신 이메일을 채워 엽니다. 사용자가 메일 앱에서 최종 확인 후 직접 보내야 합니다.

## 구성

```text
outputs/
├── index.html
├── css/style.css
├── js/main.js
├── images/profile.svg
└── README.md
```

## 구현 내용

- 시맨틱 HTML 구조와 레이블이 연결된 Contact 폼
- 모바일 우선 레이아웃, 768px 및 1024px 브레이크포인트, Flexbox 내비게이션, Grid 프로젝트 카드
- 네이비·블루·화이트와 실버 메탈 계열을 사용한 차분한 UI 팔레트
- CSS 변수 기반 라이트/다크 테마와 로컬스토리지 저장 (첫 방문은 시스템 테마 사용)
- 모바일 햄버거 메뉴, 앵커 부드러운 스크롤, 스크롤 상단 버튼
- 헤더 배경 변경 기준: 60px, 상단 이동 버튼 표시 기준: 300px
- Intersection Observer 애니메이션 임계값: 0.2
- GitHub API `fetch`/`async`/`await` 로딩·성공·오류·빈 상태 및 재시도
- 프로젝트 언어 필터, 이름/이메일/메시지 입력 검사
- 외부 폰트 요청 제거, CSP 메타 정책, API 데이터의 안전한 DOM 렌더링과 HTTPS 링크 검사

## 배포 (GitHub Pages)

이 폴더를 GitHub 저장소 루트에 올리면 `.github/workflows/pages.yml`이 Pages 배포를 수행합니다. 저장소의 **Settings → Pages → Build and deployment**에서 Source를 **GitHub Actions**로 지정해야 합니다. 사이트가 게시되면 URL은 보통 `https://<사용자명>.github.io/<저장소명>/` 형식입니다.

배포 URL: <https://juju1105.github.io/>

## 스크린샷

배포 사이트의 실제 스크린샷은 아래 경로에 추가할 수 있습니다.

`screenshots/portfolio.png`
