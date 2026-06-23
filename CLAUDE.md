# CLAUDE.md

이 저장소에서 작업하는 Claude Code를 위한 가이드입니다.

## 프로젝트 개요

Google Apps Script(GAS) 프로젝트를 **clasp**로 로컬 개발하는 저장소입니다.
- 코드 위치: `src/` (clasp 의 `rootDir`)
- 클라우드 동기화: `clasp push`(업로드) / `clasp pull`(다운로드)
- 버전 관리: Git + GitHub

## 코드 규칙

- 소스는 `src/` 안의 `.js` 파일로 작성합니다. (클라우드에서는 `.gs` 로 변환됨)
- 런타임은 **V8** 입니다. 최신 JS 문법(`const`/`let`, 화살표 함수, 템플릿 리터럴 등) 사용 가능.
- `import`/`require` 같은 모듈 시스템은 **사용 불가**. GAS는 전역 스코프에서
  모든 `.js`/`.gs` 파일의 함수를 공유합니다. 파일 분리는 가능하지만 네임스페이스는 전역입니다.
- GAS 전용 서비스 사용: `SpreadsheetApp`, `DriveApp`, `UrlFetchApp`, `Logger`,
  `PropertiesService` 등.
- 매니페스트는 `src/appsscript.json`. 권한 스코프·시간대·라이브러리 의존성을 여기서 관리.

## 비밀 정보

- API 키/토큰을 코드에 하드코딩하지 말 것.
  `PropertiesService.getScriptProperties().getProperty('KEY')` 로 읽기.
- `~/.clasprc.json`(clasp 인증)과 `.clasp.json`(scriptId)은 커밋하지 말 것
  (`.gitignore` 에 포함됨).

## 작업 후 반영

- 코드를 수정해도 **`clasp push` 전까지는 클라우드에 반영되지 않습니다.**
- 사용자가 요청하면 다음 순서로 진행:
  1. (필요 시) `clasp pull` 로 원격 변경분 먼저 반영
  2. 파일 편집
  3. `clasp push`
  4. `git add` / `git commit` / `git push`

## 주의

- 웹 편집기와 로컬을 동시에 수정하면 충돌. 로컬을 단일 출처로 가정하고 작업.
