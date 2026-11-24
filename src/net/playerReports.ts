import { deviceInfo, sendBugReport } from './bugReports';
import { getSupabase } from './supabase';

/**
 * Reports about another player (separate from bug reports). Each report goes two ways so
 * it's seen fast and kept safe:
 *  1. To the owner straight away: the Apps Script (tools/bug-report-script.gs) adds it to the
 *     "Player reports" tab of the Underdog doc and emails the owner. Works for guests too.
 *  2. Into the `player_reports` table (supabase/migrations/0006…) when the reporter is
 *     logged in, with both account ids, so the owner can look the player up and ban them
 *     (open_reports() in the Commands tab).
 */

export const REPORT_CATEGORIES = ['cheating', 'harassment', 'hate', 'sexual', 'name', 'underage', 'other'] as const;
export type ReportCategory = (typeof REPORT_CATEGORIES)[number];

export interface PlayerReport {
  category: ReportCategory;
  details: string;
  reported: { name: string; accountId?: string };
  reporter: { name: string; accountId?: string };
  roomCode?: string;
  /** Screen, phase and round when it was sent. */
  context: string;
}

/** True once the report reached the owner (or is saved on the phone to be sent soon). */
export async function sendPlayerReport(r: PlayerReport): Promise<boolean> {
  if (r.reporter.accountId) {
    await getSupabase()
      ?.rpc('report_player', {
        reported: r.reported.accountId ?? null,
        reported_name: r.reported.name,
        category: r.category,
        details: r.details,
        room_code: r.roomCode ?? null,
      })
      .then(
        () => undefined,
        () => undefined,
      );
  }
  const who = (p: { name: string; accountId?: string }) => `${p.name} (${p.accountId ? `account ${p.accountId}` : 'guest, no account'})`;
  const text = [
    `[PLAYER REPORT] ${r.category.toUpperCase()}`,
    `Reported: ${who(r.reported)}`,
    `By: ${who(r.reporter)}`,
    r.roomCode ? `Room: ${r.roomCode}` : '',
    `Details: ${r.details.trim() || '(none)'}`,
  ]
    .filter(Boolean)
    .join('\n');
  await sendBugReport({
    kind: 'report',
    text,
    context: r.context,
    name: r.reporter.name,
    at: new Date().toISOString(),
    device: deviceInfo(),
  });
  return true;
}
