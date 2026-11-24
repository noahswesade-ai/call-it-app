/**
 * Underdog bug reports and feedback → "Reported bugs" tab of the Underdog Google Doc.
 * Player reports → "Player reports" tab (newest at the top) AND an email to you straight away.
 *
 * Setup (once):
 *  1. Open the Underdog doc → Extensions → Apps Script. Delete the sample code, paste this file, save.
 *  2. Deploy → New deployment → gear icon → "Web app".
 *     Execute as: Me.   Who has access: Anyone.   → Deploy → allow access when Google asks.
 *  3. Copy the Web app URL (https://script.google.com/macros/s/…/exec) and send it to Claude
 *     (it goes in tools/bug-report-url.txt in the app project).
 * Updating the code later: Deploy → Manage deployments → pencil icon → Version: "New version"
 * → Deploy. That keeps the same URL. (The first time after player reports were added, Google
 * asks you to allow "Send email as you": allow it, that's how report emails reach you.)
 */
const DOC_ID = '1Jp7BAglrJHX1XS7xHtp6_roxnE7AO0Ayq_CuN1O4qN8';
const TAB_ID = 't.iviy3t3fjeir'; // "Reported bugs"
const REPORTS_TAB_ID = 't.liqzsv5weajj'; // "Player reports"

function clip(s, n) {
  s = String(s == null ? '' : s);
  return s.length > n ? s.slice(0, n) + '…' : s;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const r = JSON.parse(e.postData.contents || '{}');
    if (!r.text || String(r.text).trim().length < 2) return ContentService.createTextOutput('empty');
    if (r.kind === 'report') return playerReport(r);
    const body = DocumentApp.openById(DOC_ID).getTab(TAB_ID).asDocumentTab().getBody();
    const when = Utilities.formatDate(new Date(r.at || Date.now()), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm');
    // Styled with plain text formatting (bold, size, color): setHeading() fails on paragraphs
    // added to a document tab, so headings aren't used here.
    const head = body.appendParagraph(when + ' · ' + clip(r.name || 'Someone', 40));
    head.editAsText().setBold(true).setItalic(false).setFontSize(12).setForegroundColor('#5B2A9E');
    const text = body.appendParagraph(clip(r.text, 1000));
    text.editAsText().setBold(false).setItalic(false).setFontSize(11).setForegroundColor('#000000');
    const where = body.appendParagraph('Where: ' + clip(r.context, 300) + ' · Device: ' + clip(r.device, 200));
    where.editAsText().setBold(false).setItalic(true).setFontSize(9).setForegroundColor('#777777');
    body.appendParagraph('');
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

/** Player reports: top of the "Player reports" tab, plus an email to the owner right away. */
function playerReport(r) {
  const when = Utilities.formatDate(new Date(r.at || Date.now()), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm');
  const body = DocumentApp.openById(DOC_ID).getTab(REPORTS_TAB_ID).asDocumentTab().getBody();
  // Newest first: right under the tab's two intro lines.
  let i = Math.min(2, body.getNumChildren());
  const lines = String(r.text).split('\n');
  const head = body.insertParagraph(i++, '🚩 ' + when + ' · ' + clip(lines[0], 80));
  head.editAsText().setBold(true).setItalic(false).setFontSize(12).setForegroundColor('#C62828');
  const text = body.insertParagraph(i++, clip(lines.slice(1).join('\n'), 1500));
  text.editAsText().setBold(false).setItalic(false).setFontSize(11).setForegroundColor('#000000');
  const where = body.insertParagraph(i++, 'Where: ' + clip(r.context, 300) + ' · Device: ' + clip(r.device, 200));
  where.editAsText().setBold(false).setItalic(true).setFontSize(9).setForegroundColor('#777777');
  body.insertParagraph(i++, '');
  const owner = Session.getEffectiveUser().getEmail();
  if (owner) {
    MailApp.sendEmail(owner, '🚩 Underdog player report: ' + clip(lines[0].replace('[PLAYER REPORT] ', ''), 60),
      clip(r.text, 2000) + '\n\nWhen: ' + when + '\nWhere: ' + clip(r.context, 300) +
      '\n\nAll reports: https://docs.google.com/document/d/' + DOC_ID + '/edit?tab=' + REPORTS_TAB_ID +
      '\nIn Supabase: select * from open_reports();  ·  ban: select ban_player(\'email\', \'reason\');');
  }
  return ContentService.createTextOutput('ok');
}

/** Run this once from the editor (▶ Run) to check it works: it adds a test entry. */
function testReport() {
  doPost({ postData: { contents: JSON.stringify({ text: 'Test report from the Apps Script editor', name: 'Setup test', context: 'editor', device: 'Apps Script', at: new Date().toISOString() }) } });
}

/** Run once from the editor to check player reports (adds a test entry and emails you). */
function testPlayerReport() {
  doPost({ postData: { contents: JSON.stringify({ kind: 'report', text: '[PLAYER REPORT] TEST\nReported: Test player (guest, no account)\nBy: Setup test\nDetails: test from the Apps Script editor', name: 'Setup test', context: 'editor', device: 'Apps Script', at: new Date().toISOString() }) } });
}
