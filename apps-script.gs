// Dolce Vita 阿福家 訂單接收（Google Apps Script）
// 用法：script.google.com 建新專案，貼上此檔，部署為網頁應用程式
// （執行身分：我；存取權：所有人），把部署網址填入 index.html 的 ORDER_ENDPOINT。
const SHEET_ID = '1T5MuIgz1GfnrqY0h1fUUjvyAbF1BTiOwAmgZoGIzdgs'; // Dolce Vita 阿福家 訂單

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const sh = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
    sh.appendRow([new Date(), d.name || '', d.phone || '', d.item || '',
      Number(d.qty) || 1, d.date || '', d.method || '', d.note || '', '待確認']);
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// 每日統計：在試算表「統計」分頁用公式即可，例如
// 某日總數量 =SUMIF(工作表1!F:F, DATE(2026,12,25), 工作表1!E:E)
// 各品項數量 =SUMIF(工作表1!D:D, "品項名", 工作表1!E:E)
