/**
 * Underdog bug reports and feedback → "Reported bugs" tab of the Underdog Google Doc.
 * Player reports → "Player reports" tab (newest at the top) AND an email to you straight away.
 * Creator applications (website) → "Creator applications" tab (newest at the top) AND an email.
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
const CREATORS_TAB_ID = 't.8w29pggxnkqp'; // "Creator applications" (website form)

function clip(s, n) {
  s = String(s == null ? '' : s);
  return s.length > n ? s.slice(0, n) + '…' : s;
}

/**
 * The address is public (the app and website send to it), so cap how much it accepts: anyone
 * trying to flood the doc or your inbox stops at this many an hour.
 */
const MAX_PER_HOUR = { bug: 60, report: 30, creator: 20 };
function tooMany(kind) {
  const cache = CacheService.getScriptCache();
  const key = kind + ':' + Math.floor(Date.now() / 3600000);
  const n = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(n), 3700);
  return n > MAX_PER_HOUR[kind];
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    if (!e || !e.postData || e.postData.contents.length > 20000) return ContentService.createTextOutput('too long');
    const r = JSON.parse(e.postData.contents || '{}');
    if (!r.text || String(r.text).trim().length < 2) return ContentService.createTextOutput('empty');
    if (tooMany(r.kind === 'report' || r.kind === 'creator' ? r.kind : 'bug')) return ContentService.createTextOutput('busy');
    if (r.kind === 'report') return playerReport(r);
    if (r.kind === 'creator') return creatorApplication(r);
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

/** Creator applications from the website: top of the "Creator applications" tab, plus an email. */
function creatorApplication(r) {
  const f = r.fields || {};
  const when = Utilities.formatDate(new Date(r.at || Date.now()), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm');
  const body = DocumentApp.openById(DOC_ID).getTab(CREATORS_TAB_ID).asDocumentTab().getBody();
  let i = Math.min(2, body.getNumChildren());
  const head = body.insertParagraph(i++, '🎬 ' + when + ' · ' + clip(f.name, 60) + ' · ' + clip(f.platform, 20) + ' ' + clip(f.handle, 60) + ' · ' + clip(f.followers, 30) + ' followers');
  head.editAsText().setBold(true).setItalic(false).setFontSize(12).setForegroundColor('#5B2A9E');
  const lines = String(r.text).split('\n').slice(1);
  const text = body.insertParagraph(i++, clip(lines.join('\n'), 3000));
  text.editAsText().setBold(false).setItalic(false).setFontSize(11).setForegroundColor('#000000');
  body.insertParagraph(i++, '');
  const owner = Session.getEffectiveUser().getEmail();
  if (owner) {
    MailApp.sendEmail({
      to: owner,
      replyTo: /^[^\s@,;<>]+@[^\s@,;<>]+$/.test(String(f.email || '')) ? String(f.email) : owner,
      subject: '🎬 Underdog creator application: ' + clip(f.handle, 40) + ' (' + clip(f.platform, 20) + ', ' + clip(f.followers, 30) + ')',
      body: clip(r.text, 4000) + '\n\nReceived: ' + when + '\nAll applications: https://docs.google.com/document/d/' + DOC_ID + '/edit?tab=' + CREATORS_TAB_ID + '\n(Reply to this email to answer the applicant.)',
    });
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

/** Run once from the editor to check creator applications (adds a test entry and emails you). */
function testCreatorApplication() {
  doPost({ postData: { contents: JSON.stringify({ kind: 'creator', text: '[CREATOR APPLICATION] TikTok @test\nName: Setup test · Email: test@example.com · Country: Test', fields: { name: 'Setup test', platform: 'TikTok', handle: '@test', followers: 'Under 1,000', email: 'test@example.com' }, at: new Date().toISOString() }) } });
}
