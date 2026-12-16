# JUJU1105 Portfolio

순수 HTML, CSS, JavaScript로 만든 반응형 웹 개발자 포트폴리오입니다. 웹의 기본인 시맨틱 마크업, 반응형 레이아웃, DOM 이벤트, 비동기 데이터 처리부터 실제 문의 폼 전송까지 직접 구현했습니다.

- **배포 사이트:** <https://juju1105.github.io/>
- **GitHub 저장소:** <https://github.com/juju1105/juju1105.github.io>
- **문의:** <ojuhyeon121@gmail.com>

## 목차

1. [프로젝트 소개](#1-프로젝트-소개)
2. [페이지 구조와 반응형 디자인](#2-페이지-구조와-반응형-디자인)
3. [테마와 인터랙션](#3-테마와-인터랙션)
4. [GitHub API 프로젝트와 언어 필터](#4-github-api-프로젝트와-언어-필터)
5. [Contact 폼과 이메일 전송](#5-contact-폼과-이메일-전송)
6. [보너스 과제](#6-보너스-과제)
7. [사용 기술](#7-사용-기술)
8. [프로젝트 구조](#8-프로젝트-구조)
9. [로컬 실행 방법](#9-로컬-실행-방법)
10. [배포](#10-배포)
11. [스크린샷 캡처 가이드](#11-스크린샷-캡처-가이드)

## 1. 프로젝트 소개

방문자가 자기소개와 기술 스택을 확인하고, GitHub 프로젝트를 둘러본 뒤 연락할 수 있는 포트폴리오입니다. 데스크톱부터 모바일까지 읽기 편하도록 구성했고, 파랑·검정·흰색과 차분한 메탈 톤을 사용했습니다.

![Hero 데스크톱 화면](screenshots/01-hero-desktop.png)

*Hero 인사말, 타이핑 문구, 주요 이동 버튼을 담은 데스크톱 첫 화면입니다.*

## 2. 페이지 구조와 반응형 디자인

문서 구조는 `header`, `nav`, `main`, `section`, `article`, `footer`로 나눴습니다. 의미가 있는 태그를 사용해 콘텐츠의 역할을 드러내고, 내비게이션과 카드처럼 목적이 다른 영역에 적합한 레이아웃을 적용했습니다.

내비게이션은 항목을 한 줄로 배치하고 정렬하기 쉬운 Flexbox를 사용했습니다. Skills와 Projects 카드는 화면 폭에 따라 열 수가 바뀌도록 CSS Grid를 적용했습니다. 768px와 1024px 기준으로 레이아웃을 조정하고 작은 화면에서는 햄버거 메뉴를 표시합니다.

![데스크톱 페이지 레이아웃](screenshots/02-desktop-layout.png)

*데스크톱에서 About, Skills, Projects, Contact 영역이 배치된 모습입니다.*

![모바일 페이지 레이아웃](screenshots/03-mobile-layout.png)

*모바일 화면에서 본문과 카드가 화면 폭에 맞게 재배치된 모습입니다.*

## 3. 테마와 인터랙션

다크 모드 버튼, 모바일 햄버거 메뉴, 부드러운 섹션 이동, 스크롤 상단 버튼, 섹션 진입 애니메이션을 구현했습니다. 다크 모드 설정은 Local Storage에 저장해 새로고침 후에도 유지합니다. 저장된 설정이 없으면 운영체제의 색상 테마를 따릅니다.

![다크 모드 화면](screenshots/04-dark-mode.png)

*다크 모드의 색상과 카드 스타일을 확인할 수 있는 화면입니다.*

![열린 모바일 메뉴](screenshots/05-mobile-menu.png)

*모바일 햄버거 버튼을 눌러 내비게이션 메뉴를 연 상태입니다.*

## 4. GitHub API 프로젝트와 언어 필터

`fetch`와 `async/await`로 GitHub 사용자 `juju1105`의 공개 저장소를 가져옵니다. 요청 중에는 로딩 메시지를, 성공하면 저장소 카드와 언어 필터를 표시합니다. 요청이 실패하면 재시도 버튼을 제공하고, 표시할 저장소가 없을 때는 빈 상태 메시지를 보여줍니다.

언어 필터를 선택하면 `filter()`로 해당 언어의 저장소만 골라 다시 렌더링합니다. 포트폴리오 저장소와 사용자가 표시하지 않기로 한 저장소, 포크 및 보관된 저장소는 목록에서 제외합니다.

![GitHub API 프로젝트와 언어 필터](screenshots/06-projects-api.png)

*GitHub에서 불러온 프로젝트 카드와 언어별 필터 버튼입니다.*

## 5. Contact 폼과 이메일 전송

이름, 이메일, 메시지를 입력받습니다. 필수 항목과 이메일 형식을 검사하고, 유효하지 않은 필드 가까이에 오류 문구를 표시합니다. 모든 항목이 유효하면 FormSubmit AJAX 엔드포인트로 요청을 전송합니다. 전송 중, 성공, 실패 상태는 폼 아래에서 확인할 수 있습니다.

![Contact 폼 유효성 검사](screenshots/07-form-validation.png)

*잘못된 입력을 제출했을 때 각 입력란 아래에 오류 메시지를 표시하는 화면입니다.*

![Contact 폼 전송 성공](screenshots/09-form-success.png)

*문의가 정상 접수된 뒤 완료 메시지를 표시하는 화면입니다.*

FormSubmit을 처음 연결한 경우 서비스가 보내는 확인 이메일에서 활성화 링크를 눌러야 이메일 수신이 시작됩니다. [FormSubmit 문서](https://formsubmit.co/documentation)를 참고하세요.

## 6. 보너스 과제

### 언어별 프로젝트 필터

GitHub 저장소의 언어를 기준으로 필터 버튼을 만들었습니다. 버튼을 클릭하면 선택된 언어 상태를 변경하고, `filter()` 결과를 프로젝트 카드로 다시 표시합니다.

### Hero 타이핑 효과

Hero의 직무 소개 문구가 한 글자씩 나타나고 지워지며 여러 문구를 순환합니다. 사용자가 운영체제에서 동작 줄이기를 설정한 경우 애니메이션을 실행하지 않습니다.

![Hero 타이핑 효과](screenshots/08-typing-effect.png)

*Hero 문구가 입력되는 중간 프레임입니다.*

### 실제 이메일 전송

Contact 폼을 FormSubmit AJAX와 연결해 메일 앱을 열지 않고 문의를 보냅니다. 전송 성공·실패 응답에 따라 화면 상태를 업데이트합니다. 첫 사용 시 수신 이메일 확인 절차가 필요합니다.

## 7. 사용 기술

| 기술 | 적용 내용 |
|---|---|
| HTML5 | 시맨틱 문서 구조, 이미지 대체 텍스트, 레이블 연결 폼 |
| CSS3 | 색상·간격 변수, 라이트/다크 테마, Flexbox, Grid, 반응형 미디어 쿼리 |
| JavaScript ES6+ | DOM 선택·조작, 이벤트 처리, 템플릿 리터럴, 구조분해 할당, `map`·`filter`·`forEach` |
| Fetch API | GitHub 저장소와 FormSubmit 비동기 요청 |
| GitHub REST API | 공개 저장소 및 언어 데이터 조회 |
| Local Storage | 테마 설정 저장 |
| Intersection Observer | 스크롤에 따른 섹션 표시 애니메이션 |
| FormSubmit AJAX | Contact 문의 이메일 전송 |
| Content Security Policy | 문서가 연결할 스크립트, 스타일, 이미지, API 출처 제한 |
| GitHub Pages / Actions | 정적 웹사이트 호스팅과 자동 배포 |

외부 JavaScript 라이브러리나 빌드 도구는 사용하지 않았습니다. GitHub 공개 저장소 조회에는 API 토큰이 필요하지 않습니다.

## 8. 프로젝트 구조

```text
.
├── .github/workflows/pages.yml
├── css/
│   └── style.css
├── images/
│   └── profile.svg
├── js/
│   └── main.js
├── screenshots/
│   ├── 01-hero-desktop.png
│   ├── 02-desktop-layout.png
│   ├── 03-mobile-layout.png
│   ├── 04-dark-mode.png
│   ├── 05-mobile-menu.png
│   ├── 06-projects-api.png
│   ├── 07-form-validation.png
│   ├── 08-typing-effect.png
│   └── 09-form-success.png
├── index.html
└── README.md
```

## 9. 로컬 실행 방법

1. 저장소를 복제하거나 내려받습니다.
2. VS Code에서 저장소 폴더를 엽니다.
3. Live Server 확장 기능으로 `index.html`을 실행합니다.

별도의 패키지 설치나 빌드 단계는 없습니다. GitHub 프로젝트 목록과 문의 전송 기능은 인터넷 연결이 필요합니다.

## 10. 배포

GitHub Pages 배포 주소는 아래와 같습니다. `main` 브랜치에 변경 사항이 올라오면 `.github/workflows/pages.yml`이 사이트를 배포합니다.

**사이트:** <https://juju1105.github.io/>

## 11. 스크린샷 캡처 가이드

아래 9개 이미지를 `screenshots/` 폴더에 저장하면 위 챕터에서 각각 표시됩니다. 파일명은 README의 경로와 동일하게 맞춰주세요.

| 파일명 | 캡처할 화면 | 권장 크기 |
|---|---|---|
| `01-hero-desktop.png` | Hero 인사말과 CTA가 보이는 첫 화면 | 1440×900 |
| `02-desktop-layout.png` | About, Skills, Projects, Contact의 데스크톱 배치 | 1440px 너비 |
| `03-mobile-layout.png` | 모바일에서 카드와 본문이 재배치된 화면 | 390×844 |
| `04-dark-mode.png` | 다크 모드가 적용된 섹션과 카드 | 1440×900 |
| `05-mobile-menu.png` | 햄버거 메뉴를 눌러 내비게이션을 연 화면 | 390×844 |
| `06-projects-api.png` | API 로딩이 끝난 뒤 프로젝트 카드와 필터가 표시된 화면 | 1440×900 |
| `07-form-validation.png` | 필수값 또는 이메일 오류 메시지가 보이는 폼 | 1440×900 또는 390×844 |
| `08-typing-effect.png` | Hero 문구가 타이핑되는 중간 화면 | 1440×900 |
| `09-form-success.png` | 테스트 제출 후 전송 성공 메시지가 표시된 폼 | 1440×900 또는 390×844 |

### 캡처 순서와 정리

1. 로컬 Live Server 또는 배포 사이트를 열고 브라우저 확대율을 100%로 둡니다.
2. 데스크톱 캡처는 약 1440×900, 모바일 캡처는 약 390×844로 설정합니다. 크롬 개발자 도구의 기기 모드에서 모바일 크기를 맞출 수 있습니다.
3. API 프로젝트 화면은 카드와 언어 버튼이 모두 표시될 때까지 기다립니다.
4. 유효성 검사 화면은 필드를 비우거나 잘못된 이메일을 입력해 오류를 표시합니다. 이 단계에서는 폼을 정상 제출하지 않습니다.
5. 성공 화면을 캡처하려면 FormSubmit 수신 이메일 활성화 후 개인정보가 없는 테스트 내용을 제출합니다.
6. 타이핑 효과는 문구가 바뀌는 중간 순간에 캡처합니다. OS의 동작 줄이기가 켜져 있다면 효과가 정지하므로 해당 설정을 확인합니다.
7. 각 이미지를 표에 적힌 이름으로 `screenshots/`에 저장합니다. 브라우저 주소창보다 페이지 내용이 중심이 되게 자르고, 비밀번호·토큰·개인 메시지가 노출되지 않았는지 확인합니다.
