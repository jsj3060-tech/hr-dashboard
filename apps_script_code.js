/**
 * Google Apps Script 예시 코드
 * 목적: 웹 입력폼에서 전달된 직원 데이터를 Google Sheets의 전직원_종합 시트에 저장
 * 사용 전 SPREADSHEET_ID를 본인 구글시트 ID로 변경하세요.
 */
const SPREADSHEET_ID = '여기에_구글시트_ID_입력';
const SHEET_NAME = '전직원_종합';

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ss.getSheetByName(SHEET_NAME);
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const row = headers.map(h => payload[h] || '');
    sheet.appendRow(row);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, message: 'HR API is running' }))
    .setMimeType(ContentService.MimeType.JSON);
}
