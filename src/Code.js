/**
 * my-vibe-GAS - 샘플 진입점
 *
 * clasp push 로 이 파일이 Google Apps Script(클라우드)로 업로드됩니다.
 * 로컬에서는 .js 로 작성하고, 클라우드에서는 .gs 로 변환되어 저장됩니다.
 */

/**
 * 가장 기본적인 함수. Apps Script 편집기에서 실행하면
 * 실행 로그(Logger)에 메시지가 출력됩니다.
 */
function myFunction() {
  Logger.log('Hello, GAS + clasp + Claude Code!');
}

/**
 * 스프레드시트 등에서 호출할 수 있는 간단한 예시 함수.
 * @param {number} a 첫 번째 값
 * @param {number} b 두 번째 값
 * @return {number} 두 값의 합
 */
function add(a, b) {
  return a + b;
}
