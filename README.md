# JUJU1105 Portfolio

순수 HTML, CSS, JavaScript로 만든 반응형 웹 개발자 포트폴리오입니다. 시맨틱 마크업, DOM 이벤트, GitHub API 비동기 처리, 폼 검증처럼 웹 개발의 기본 흐름을 직접 구현했습니다.

- **배포 사이트:** <https://juju1105.github.io/>
- **GitHub 저장소:** <https://github.com/juju1105/juju1105.github.io>

## 1. 프로젝트 소개

데스크톱과 모바일에서 모두 읽기 편한 개인 포트폴리오를 목표로 만들었습니다. 방문자는 자기소개와 기술 목록을 확인하고, GitHub 프로젝트를 살펴본 뒤 이메일로 연락할 수 있습니다.

![포트폴리오 Hero 화면](screenshots/01-hero-desktop.png)

*데스크톱 첫 화면의 Hero 영역과 주요 이동 버튼입니다.*

## 2. 페이지 구조와 반응형 레이아웃

페이지는 `header`, `nav`, `main`, `section`, `article`, `footer`로 의미를 나눴습니다. 내비게이션에는 Flexbox를, 기술 및 프로젝트 카드에는 CSS Grid를 사용했습니다. 화면 폭이 좁아지면 메뉴와 카드 배치가 모바일에 맞게 바뀝니다.

![데스크톱 전체 레이아웃](screenshots/02-desktop-layout.png)

*데스크톱에서 About, Skills, Projects, Contact 영역이 배치된 모습입니다.*

![모바일 레이아웃](screenshots/03-mobile-layout.png)

*모바일 화면의 콘텐츠와 카드 배치입니다.*

## 3. 인터랙션과 테마

햄버거 메뉴, 다크 모드, 부드러운 앵커 이동, 스크롤 상단 버튼, 섹션 진입 애니메이션, Hero 타이핑 효과를 구현했습니다. 타이핑 효과는 운영체제에서 동작 줄이기를 요청한 경우 자동으로 정지합니다. 테마 선택은 로컬스토리지에 저장되고, 처음 방문하면 시스템 테마를 사용합니다.

![다크 모드 화면](screenshots/04-dark-mode.png)

*다크 테마가 적용된 화면입니다.*

![모바일 메뉴 화면](screenshots/05-mobile-menu.png)

*햄버거 버튼을 눌러 모바일 메뉴를 연 상태입니다.*

![Hero 타이핑 효과](screenshots/08-typing-effect.png)

*Hero의 직무 소개 문구가 바뀌며 입력되는 모습입니다.*

## 4. GitHub API 프로젝트 목록

`fetch`와 `async/await`로 `juju1105`의 공개 저장소를 가져옵니다. 요청 중에는 로딩 안내를 표시하고, 성공하면 프로젝트 카드와 언어 필터를 렌더링합니다. 실패하면 재시도 버튼을 보여줍니다. 지정된 일부 저장소와 포트폴리오 저장소는 카드 목록에서 제외합니다.

![GitHub 프로젝트 카드와 언어 필터](screenshots/06-projects-api.png)

*GitHub API 응답이 카드로 표시되고 언어 필터가 보이는 상태입니다.*

## 5. Contact 폼과 입력 검증

이름, 이메일, 메시지를 검사합니다. 필수 항목이 비어 있거나 이메일 형식이 맞지 않으면 해당 입력란 가까이에 오류를 표시합니다.

![Contact 폼 유효성 검사](screenshots/07-form-validation.png)

*폼을 잘못 입력했을 때 오류 메시지가 표시되는 모습입니다.*

유효한 입력은 FormSubmit AJAX 엔드포인트로 전송되고, 성공·실패·전송 중 상태를 폼 아래에 표시합니다. FormSubmit을 처음 사용할 때는 서비스가 보내는 확인 메일의 활성화 링크를 눌러야 수신이 시작됩니다.

![Contact 전송 완료](screenshots/09-form-success.png)

*폼 제출이 성공한 뒤 완료 안내가 표시된 모습입니다.*

## 6. 사용 기술

| 기술 | 사용한 기능 |
|---|---|
| HTML5 | 시맨틱 문서 구조, 내비게이션, 이미지 대체 텍스트, 폼 레이블 |
| CSS3 | 색상 변수, 라이트·다크 테마, Flexbox, Grid, 반응형 미디어 쿼리 |
| JavaScript ES6+ | DOM 선택과 조작, 이벤트 처리, 배열 메서드, 비동기 API, 폼 검증 |
| GitHub REST API | 공개 저장소 목록 불러오기 |
| Local Storage | 다크 모드 설정 저장 |
| Intersection Observer | 스크롤에 따른 요소 표시 애니메이션 |
| FormSubmit AJAX | Contact 문의 이메일 전송 |
| Content Security Policy | 허용하는 스크립트, 스타일, API 출처 제한 |
| GitHub Pages / Actions | 정적 사이트 호스팅과 자동 배포 |

외부 JavaScript 라이브러리는 사용하지 않았습니다. GitHub API에는 비밀 키 없이 공개 저장소 정보만 요청합니다.

## 7. 프로젝트 구조

```text
.
├── .github/workflows/pages.yml
├── css/style.css
├── images/profile.svg
├── js/main.js
├── screenshots/
├── index.html
└── README.md
```

## 8. 실행 방법

1. 저장소를 내려받거나 복제합니다.
2. VS Code에서 프로젝트 폴더를 엽니다.
3. Live Server로 `index.html`을 실행합니다.

GitHub API 프로젝트 목록을 보려면 인터넷 연결이 필요합니다. 빌드 도구나 패키지 설치 없이 실행할 수 있습니다.

## 9. 배포

GitHub Pages는 `main` 브랜치에 변경 사항이 올라오면 `.github/workflows/pages.yml`을 통해 자동 배포됩니다.

**사이트 주소:** <https://juju1105.github.io/>

## 스크린샷 캡처 가이드

각 챕터의 캡처를 위 파일명으로 `screenshots/` 폴더에 저장하면 README에서 바로 표시됩니다.

- 데스크톱은 약 1440×900, 모바일은 약 390×844 크기로 캡처합니다.
- API 프로젝트는 로딩이 끝나 카드와 필터가 표시된 뒤 캡처합니다.
- 유효성 검사 캡처는 오류 상태를 보여주며 이메일을 전송하지 않습니다.
- 폼 성공 화면은 FormSubmit 주소 활성화 후 테스트 메시지를 제출해 성공 안내가 표시된 상태를 캡처합니다. 개인정보가 포함된 내용은 캡처에 남기지 마세요.
- 타이핑 효과는 문구가 바뀌는 순간을 캡처합니다.
- 화면에 API 키, 비밀번호, 개인 메시지 등 공개하면 안 되는 정보가 없는지 확인합니다.
- 캡처 파일에는 브라우저 주소창보다 사이트 콘텐츠가 중심으로 보이도록 잘라 넣습니다.
