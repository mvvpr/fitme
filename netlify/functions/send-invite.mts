// One-off account invite to sign-ups that never confirmed (22 Dec 2026). Runs hourly at :45 UTC and does nothing outside its window.
// LIVE = false: only logs how many people are in each group. Nothing is sent until it is set to true.
// GROUP "recent": signed up in the 14 days before the send. "all": everyone still unconfirmed.
// Each person gets it once, between 10:00 and 21:00 their own time, and no automatic reminders after it.
// Emergency stop without a deploy: environment variable INVITE_OFF=1. Delete this file once the send is finished.
import type { Config, Context } from "@netlify/functions";
import { subscribers, tokKey, newToken, mailConfig, sendMail, renderInviteEmail, renderInviteReminderEmail, asLang, planDiet, localParts, type Subscriber } from "../lib/core.mts";

export const LIVE: boolean = true;
export const GROUP: "recent" | "all" = "all";
// The one reminder, to people who got the invite and still haven't confirmed.
export const REMIND_LIVE: boolean = false;
const REMIND_DATE = "2026-12-23", REMIND_GAP = 15 * 36e5;
const DATES = ["2026-12-22"]; // local date
const RECENT_FROM = Date.parse("2026-12-09T00:00:00Z");
const FROM_HOUR = 10, TO_HOUR = 21;
const QUIET = 48 * 36e5;    // nobody who had a confirmation or reminder email in the last 48 hours
const MAX_PER_RUN = 50;     // small batches, so a problem can be stopped early
const TIME_BUDGET_MS = 22_000;

export const isRecent = (sub: Subscriber) => Date.parse(sub.createdAt) >= RECENT_FROM;
export function eligible(sub: Subscriber | null, now: number): boolean {
  if (!sub || sub.status !== "pending" || sub.confirmedAt || sub.inviteAt || !(sub.intake > 0)) return false;
  const last = Math.max(Date.parse(sub.createdAt) || 0, Date.parse(sub.lastConfirmMailAt || "") || 0, Date.parse(sub.lastReminderAt || "") || 0);
  return now - last >= QUIET;
}

export const remindable = (sub: Subscriber | null, now: number) => !!sub && sub.status === "pending" && !sub.confirmedAt && !!sub.inviteAt && !sub.inviteRemindedAt && now - Date.parse(sub.inviteAt) >= REMIND_GAP;

export async function remind(o: { live: boolean; now: Date; siteUrl: string }) {
  const started = Date.now(), t = o.now.getTime(), store = subscribers(), cfg = o.live ? mailConfig() : null;
  const { blobs } = await store.list({ prefix: "sub/" });
  const c = { waiting: 0, sent: 0, failed: 0 };
  for (const { key } of blobs) {
    if (Date.now() - started > TIME_BUDGET_MS || c.sent >= MAX_PER_RUN || c.failed >= 5) break;
    const s = (await store.get(key, { type: "json" })) as Subscriber | null;
    if (!remindable(s, t)) continue;
    c.waiting++;
    const lang = asLang(s!.lang), local = localParts(o.now, s!.tz, lang), l = lang !== "en" ? "&l=" + lang : "";
    if (!cfg || local.date !== REMIND_DATE || local.hour < FROM_HOUR || local.hour >= TO_HOUR || !s!.confirmToken) continue;
    await store.setJSON(key, { ...s, inviteRemindedAt: o.now.toISOString() }); // mark first: never twice
    try {
      const unsubUrl = `${o.siteUrl}/api/unsubscribe?u=${s!.unsubToken}${l}`;
      await sendMail(cfg, { to: s!.email, ...renderInviteReminderEmail({ siteUrl: o.siteUrl, confirmUrl: `${o.siteUrl}/api/confirm?t=${s!.confirmToken}${l}&v=invite`, unsubUrl, lang }), unsubUrl, tag: "account-invite-reminder", firstName: s!.profile?.firstName, lang });
      c.sent++;
    } catch (err) { c.failed++; console.error("invite reminder failed", key, err); await store.setJSON(key, s); }
  }
  return c;
}

export async function run(o: { live: boolean; group: "recent" | "all"; now: Date; siteUrl: string }) {
  const started = Date.now(), t = o.now.getTime();
  const store = subscribers();
  const { blobs } = await store.list({ prefix: "sub/" });
  const c = { total: blobs.length, active: 0, pending: 0, recent: 0, older: 0, hadLastReminder: 0, tooSoon: 0, invited: 0, sent: 0, failed: 0 };
  const due: string[] = [];
  const queue = [...blobs];
  await Promise.all(Array.from({ length: 8 }, async () => {
    while (queue.length && Date.now() - started < TIME_BUDGET_MS) {
      const { key } = queue.shift()!;
      const sub = (await store.get(key, { type: "json" })) as Subscriber | null;
      if (!sub) continue;
      if (sub.inviteAt) c.invited++;
      if (sub.status === "active") { c.active++; continue; }
      c.pending++;
      if (!eligible(sub, t)) { if (!sub.inviteAt) c.tooSoon++; continue; }
      if (isRecent(sub)) c.recent++; else c.older++;
      if ((sub.reminders || 0) >= 2) c.hadLastReminder++;
      if (o.group === "recent" && !isRecent(sub)) continue;
      const local = localParts(o.now, sub.tz, asLang(sub.lang));
      if (DATES.includes(local.date) && local.hour >= FROM_HOUR && local.hour < TO_HOUR) due.push(key);
    }
  }));

  const cfg = o.live ? mailConfig() : null;
  if (cfg) for (const key of due.slice(0, MAX_PER_RUN)) {
    if (Date.now() - started > TIME_BUDGET_MS) break;
    const sub = (await store.get(key, { type: "json" })) as Subscriber | null; // read again: they may have confirmed a moment ago
    if (!eligible(sub, t)) continue;
    const s = sub!, hash = key.slice("sub/".length), lang = asLang(s.lang), l = lang !== "en" ? "&l=" + lang : "";
    let token = s.confirmToken;
    if (!token) { token = newToken(); await store.set(tokKey(token), hash); }
    const confirmUrl = `${o.siteUrl}/api/confirm?t=${token}${l}&v=invite`, unsubUrl = `${o.siteUrl}/api/unsubscribe?u=${s.unsubToken}${l}`;
    // Mark first, then send, so nobody can get it twice. reminders: 2 switches the automatic reminders off for them.
    await store.setJSON(key, { ...s, confirmToken: token, inviteAt: o.now.toISOString(), reminders: 2 });
    try {
      await sendMail(cfg, { to: s.email, ...renderInviteEmail({ siteUrl: o.siteUrl, confirmUrl, unsubUrl, dayIndex: localParts(o.now, s.tz, lang).dayIndex, intake: s.intake, prot: s.prot, lang, diet: planDiet(s) }), unsubUrl, tag: "account-invite", firstName: s.profile?.firstName, lang });
      c.sent++;
    } catch (err) {
      c.failed++;
      console.error("invite failed", key, err);
      await store.setJSON(key, { ...s, confirmToken: token }); // undo the mark so it's tried again next hour
      if (c.failed >= 5) break; // something is wrong with sending: stop this run
    }
  }
  return c;
}

export default async (req: Request, context: Context) => {
  if (Netlify.env.get("INVITE_OFF") === "1") { console.log("send-invite: switched off"); return; }
  const siteUrl = Netlify.env.get("URL") || context.site.url || "https://fitmeplan.com";
  // Reminder day: only the reminder runs (or its dry count), so the two never share a run's time.
  if (Date.now() >= Date.parse("2026-12-23T09:00:00Z")) {
    const r = await remind({ live: REMIND_LIVE, now: new Date(), siteUrl });
    console.log(`send-invite reminder (${REMIND_LIVE ? "live" : "counting only"}): ${r.sent} sent, ${r.failed} failed, ${r.waiting} seen waiting.`);
    return;
  }
  const c = await run({ live: LIVE, group: GROUP, now: new Date(), siteUrl });
  console.log(`send-invite (${LIVE ? "live" : "counting only"}, ${GROUP}): ${c.sent} sent, ${c.failed} failed. Can get it: ${c.recent} recent + ${c.older} older (${c.hadLastReminder} already had the last reminder), ${c.tooSoon} emailed in the last 48h. Already invited ${c.invited}. All: ${c.pending} unconfirmed, ${c.active} active, ${c.total} records.`);
};

export const config: Config = { schedule: "45 * * * *" };
