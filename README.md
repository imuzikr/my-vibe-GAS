# my-vibe-GAS

Google Apps Script(GAS)를 **로컬에서 clasp로 개발**하고, **GitHub로 버전 관리**하며,
**Claude Code로 AI 코딩(바이브 코딩)** 하기 위한 저장소입니다.

```
┌─────────────┐   clasp push/pull   ┌──────────────────┐
│  로컬 (src/) │ ◄─────────────────► │ Google Apps Script│
│  .js 파일    │                     │ (클라우드 / 드라이브)│
└──────┬──────┘                     └──────────────────┘
       │ 편집
       ▼
┌─────────────┐   git push/pull     ┌──────────────────┐
│ Claude Code │ ◄─────────────────► │   GitHub 저장소   │
└─────────────┘                     └──────────────────┘
```

- **clasp** = GAS 코드 ↔ 로컬 파일 동기화
- **Git/GitHub** = 코드 버전 관리 + 협업
- **Claude Code** = 로컬 `.js` 파일을 읽고 수정

---

## 📁 디렉토리 구조

```
my-vibe-GAS/
├── src/
│   ├── appsscript.json   # GAS 프로젝트 매니페스트 (시간대, 런타임 등)
│   └── Code.js           # 샘플 코드 (clasp가 클라우드의 .gs 로 변환)
├── .clasp.json.example   # clasp 설정 템플릿 (복사해서 .clasp.json 생성)
├── .clasp.json           # (git 미추적) 실제 scriptId 가 담긴 로컬 설정
├── .clasprc.json         # (git 미추적, 홈 디렉토리) clasp 인증 토큰 ⚠️
├── .claspignore          # push 시 제외할 파일 규칙
├── .gitignore
├── CLAUDE.md             # Claude Code 세션용 프로젝트 가이드
└── README.md
```

---

## 🚀 최초 1회 설정

### 1. 사전 준비 (완료한 항목은 건너뛰기)

```powershell
# Node.js 설치 확인 (없으면 https://nodejs.org 에서 LTS 설치)
node -v

# clasp 전역 설치
npm install -g @google/clasp

# 설치 확인
clasp --version
```

- Apps Script API 활성화: <https://script.google.com/home/usersettings> → **사용(On)** ✅

### 2. 로그인

```powershell
clasp login
```

브라우저에서 구글 계정 인증 → `You are logged in!` 메시지 확인.
> 인증 토큰은 `~/.clasprc.json` 에 저장됩니다. **절대 커밋하지 마세요.**

### 3. GAS 프로젝트 연결 — 두 가지 경우

#### (A) 이미 만들어 둔 GAS 스크립트가 있는 경우 → `clone`

1. Apps Script 편집기에서 해당 프로젝트 열기
2. **프로젝트 설정(⚙️)** → **스크립트 ID** 복사
   (또는 URL `script.google.com/.../projects/`**`스크립트ID`**`/edit` 에서 확인)
3. 로컬에서 클론:

```powershell
clasp clone "여기에_스크립트_ID" --rootDir src
```

> 이미 이 저장소에 `src/` 파일이 있으므로, 충돌을 피하려면
> 빈 폴더에서 clone 후 코드를 옮기거나, `.clasp.json` 만 직접 만들고
> `clasp pull` 하는 방식을 권장합니다 (아래 (C) 참고).

#### (B) 새 GAS 프로젝트를 만드는 경우 → `create`

```powershell
clasp create --title "my-vibe-GAS" --type standalone --rootDir src
```

- `--type` 종류: `standalone`(독립형), `sheets`, `docs`, `forms`, `webapp` 등
- 실행하면 `.clasp.json` 이 자동 생성되고, 새 프로젝트가 드라이브에 만들어집니다.

#### (C) scriptId 만 알고 직접 연결하는 경우

`.clasp.json.example` 을 복사해서 `.clasp.json` 을 만들고 scriptId 를 채웁니다:

```powershell
Copy-Item .clasp.json.example .clasp.json
# .clasp.json 을 열어 "scriptId" 값을 실제 ID로 수정
clasp pull   # 클라우드 코드를 src/ 로 내려받기
```

---

## 🔄 평소 개발 워크플로우

```powershell
# 1) 클라우드 최신 코드를 로컬로 (다른 사람이 웹에서 고쳤을 수 있으니)
clasp pull

# 2) Claude Code / VS Code 로 src/*.js 편집

# 3) 변경분을 클라우드로 업로드
clasp push

# 4) 편집기에서 바로 열어 실행/디버그
clasp open

# 5) Git 커밋 & 푸시
git add .
git commit -m "기능 설명"
git push
```

### 자주 쓰는 clasp 명령

| 명령 | 설명 |
|------|------|
| `clasp pull` | 클라우드 → 로컬 다운로드 |
| `clasp push` | 로컬 → 클라우드 업로드 |
| `clasp push --watch` | 파일 저장 시 자동 push |
| `clasp open` | 브라우저 편집기 열기 |
| `clasp deploy` | 웹앱/라이브러리 버전 배포 |
| `clasp logs` | 실행 로그 보기 |
| `clasp --help` | 전체 명령 목록 |

---

## 🤖 Claude Code 와 함께 쓰기

- Claude Code는 `src/*.js` 파일을 직접 읽고 수정합니다.
- **AI가 코드를 고친 뒤에는 사람이 `clasp push` 로 올려야** 클라우드에 반영됩니다.
  (Claude Code에게 "push 까지 해줘"라고 하면 터미널 명령으로 실행해 줄 수도 있습니다.)
- 프로젝트 규칙·관례는 `CLAUDE.md` 에 적어두면, Claude Code가 매 세션 참고합니다.

### 권장 순서 (충돌 방지)
1. 작업 시작 전 `clasp pull` (웹 편집기 변경분 반영)
2. Claude Code로 작업
3. `clasp push`
4. `git commit` + `git push`

> ⚠️ **웹 편집기와 로컬을 동시에 고치면 충돌**이 납니다. 한쪽을 정해서 작업하세요.
> 가능하면 로컬(이 저장소)을 단일 출처(source of truth)로 삼는 것을 권장합니다.

---

## ⚠️ 보안 체크리스트

- `~/.clasprc.json` (인증 토큰) → **절대 커밋 금지** (`.gitignore` 에 포함됨)
- API 키·비밀번호는 코드에 하드코딩하지 말고 **Script Properties** 사용:
  - 편집기: 프로젝트 설정 → 스크립트 속성
  - 코드: `PropertiesService.getScriptProperties().getProperty('KEY')`
