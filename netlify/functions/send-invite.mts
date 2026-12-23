// One-off account invite to sign-ups that never confirmed (22 Dec 2026). Runs every 5 minutes and does nothing outside its window.
// Netlify drops a scheduled call after 15 seconds and starts it again, so each run stops itself after 9 and the next one carries on.
// Every person is claimed first (inv/ and invr/ keys, atomic), so overlapping runs can never email anyone twice.
// LIVE = false: only logs how many people are in each group. Nothing is sent until it is set to true.
// GROUP "recent": signed up in the 14 days before the send. "all": everyone still unconfirmed.
// Each person gets it once, between 10:00 and 21:00 their own time, and no automatic reminders after it.
// Emergency stop without a deploy: environment variable INVITE_OFF=1. Delete this file once the send is finished.
import type { Config, Context } from "@netlify/functions";
import { subscribers, tokKey, newToken, mailConfig, sendMail, renderInviteEmail, renderInviteReminderEmail, asLang, planDiet, localParts, type Subscriber } from "../lib/core.mts";

export const LIVE: boolean = true;
export const GROUP: "recent" | "all" = "all";
// The one reminder, to people who got the invite and still haven't confirmed.
export const REMIND_LIVE: boolean = true;
const REMIND_DATE = "2026-12-23", REMIND_GAP = 15 * 36e5;
const DATES = ["2026-12-22"]; // local date
const RECENT_FROM = Date.parse("2026-12-09T00:00:00Z");
const FROM_HOUR = 10, TO_HOUR = 21;
const QUIET = 48 * 36e5;    // nobody who had a confirmation or reminder email in the last 48 hours
const TIME_BUDGET_MS = 9_000;

type Store = ReturnType<typeof subscribers>;
// True for the first caller only.
async function claim(store: Store, key: string) { return (await store.set(key, new Date().toISOString(), { onlyIfNew: true })).modified; }
async function readAll(store: Store) {
  const { blobs } = await store.list({ prefix: "sub/" });
  const queue = blobs.map((b) => b.key), out: { key: string; sub: Subscriber }[] = [];
  await Promise.all(Array.from({ length: 20 }, async () => {
    while (queue.length) { const key = queue.shift()!; const sub = (await store.get(key, { type: "json" })) as Subscriber | null; if (sub) out.push({ key, sub }); }
  }));
  return out;
}

export const isRecent = (sub: Subscriber) => Date.parse(sub.createdAt) >= RECENT_FROM;
export function eligible(sub: Subscriber | null, now: number): boolean {
  if (!sub || sub.status !== "pending" || sub.confirmedAt || sub.inviteAt || !(sub.intake > 0)) return false;
  const last = Math.max(Date.parse(sub.createdAt) || 0, Date.parse(sub.lastConfirmMailAt || "") || 0, Date.parse(sub.lastReminderAt || "") || 0);
  return now - last >= QUIET;
}

export const remindable = (sub: Subscriber | null, now: number) => !!sub && sub.status === "pending" && !sub.confirmedAt && !!sub.inviteAt && !sub.inviteRemindedAt && now - Date.parse(sub.inviteAt) >= REMIND_GAP;

export async function remind(o: { live: boolean; now: Date; siteUrl: string }) {
  const started = Date.now(), t = o.now.getTime(), store = subscribers(), cfg = o.live ? mailConfig() : null;
  const waiting = (await readAll(store)).filter((x) => remindable(x.sub, t));
  const c = { waiting: waiting.length, sent: 0, failed: 0 };
  for (const { key } of waiting) {
    if (!cfg || Date.now() - started > TIME_BUDGET_MS || c.failed >= 5) break;
    const s = (await store.get(key, { type: "json" })) as Subscriber | null; // read again: they may have confirmed a moment ago
    if (!remindable(s, t) || !s!.confirmToken) continue;
    const hash = key.slice("sub/".length), lang = asLang(s!.lang), local = localParts(o.now, s!.tz, lang), l = lang !== "en" ? "&l=" + lang : "";
    if (local.date !== REMIND_DATE || local.hour < FROM_HOUR || local.hour >= TO_HOUR) continue;
    if (!(await claim(store, `invr/${hash}`))) continue;
    try {
      const unsubUrl = `${o.siteUrl}/api/unsubscribe?u=${s!.unsubToken}${l}`;
      await sendMail(cfg, { to: s!.email, ...renderInviteReminderEmail({ siteUrl: o.siteUrl, confirmUrl: `${o.siteUrl}/api/confirm?t=${s!.confirmToken}${l}&v=invite`, unsubUrl, lang }), unsubUrl, tag: "account-invite-reminder", firstName: s!.profile?.firstName, lang });
      c.sent++;
    } catch (err) { c.failed++; console.error("invite reminder failed", key, err); await store.delete(`invr/${hash}`); continue; }
    await patch(store, key, { inviteRemindedAt: o.now.toISOString() });
  }
  return c;
}

// Changes a few fields on the record as it is now (someone may have confirmed or left while the email was going out).
async function patch(store: Store, key: string, fields: Partial<Subscriber>) {
  const cur = (await store.get(key, { type: "json" })) as Subscriber | null;
  if (cur && cur.status === "pending") await store.setJSON(key, { ...cur, ...fields });
}

export async function run(o: { live: boolean; group: "recent" | "all"; now: Date; siteUrl: string }) {
  const started = Date.now(), t = o.now.getTime();
  const store = subscribers();
  const all = await readAll(store);
  const c = { total: all.length, active: 0, pending: 0, recent: 0, older: 0, hadLastReminder: 0, tooSoon: 0, invited: 0, due: 0, sent: 0, failed: 0 };
  const due: string[] = [];
  for (const { key, sub } of all) {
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
  c.due = due.length;

  const cfg = o.live ? mailConfig() : null;
  if (cfg) for (const key of due) {
    if (Date.now() - started > TIME_BUDGET_MS) break;
    const sub = (await store.get(key, { type: "json" })) as Subscriber | null; // read again: they may have confirmed a moment ago
    if (!eligible(sub, t)) continue;
    const s = sub!, hash = key.slice("sub/".length), lang = asLang(s.lang), l = lang !== "en" ? "&l=" + lang : "";
    if (!(await claim(store, `inv/${hash}`))) continue;
    let token = s.confirmToken;
    if (!token) { token = newToken(); await store.set(tokKey(token), hash); }
    const confirmUrl = `${o.siteUrl}/api/confirm?t=${token}${l}&v=invite`, unsubUrl = `${o.siteUrl}/api/unsubscribe?u=${s.unsubToken}${l}`;
    // reminders: 2 switches the automatic reminders off for them.
    await store.setJSON(key, { ...s, confirmToken: token, inviteAt: o.now.toISOString(), reminders: 2 });
    try {
      await sendMail(cfg, { to: s.email, ...renderInviteEmail({ siteUrl: o.siteUrl, confirmUrl, unsubUrl, dayIndex: localParts(o.now, s.tz, lang).dayIndex, intake: s.intake, prot: s.prot, lang, diet: planDiet(s) }), unsubUrl, tag: "account-invite", firstName: s.profile?.firstName, lang });
      c.sent++;
    } catch (err) {
      c.failed++;
      console.error("invite failed", key, err);
      await patch(store, key, { inviteAt: undefined, reminders: s.reminders });
      await store.delete(`inv/${hash}`); // tried again in the next run
      if (c.failed >= 5) break; // something is wrong with sending: stop this run
    }
  }
  return c;
}

export default async (req: Request, context: Context) => {
  if (Netlify.env.get("INVITE_OFF") === "1") { console.log("send-invite: switched off"); return; }
  const siteUrl = Netlify.env.get("URL") || context.site.url || "https://fitmeplan.com";
  // Reminder day: only the reminder runs (or its dry count), so the two never share a run's time.
  if (Date.now() >= Date.parse("2026-12-24T12:00:00Z")) return;
  if (Date.now() >= Date.parse("2026-12-23T09:00:00Z")) {
    const r = await remind({ live: REMIND_LIVE, now: new Date(), siteUrl });
    console.log(`send-invite reminder (${REMIND_LIVE ? "live" : "counting only"}): ${r.sent} sent, ${r.failed} failed, ${r.waiting} seen waiting.`);
    return;
  }
  if (!DATES.includes(new Date().toISOString().slice(0, 10))) return;
  const c = await run({ live: LIVE, group: GROUP, now: new Date(), siteUrl });
  console.log(`send-invite (${LIVE ? "live" : "counting only"}, ${GROUP}): ${c.sent} sent, ${c.failed} failed, ${Math.max(0, c.due - c.sent)} still due now. Can get it: ${c.recent} recent + ${c.older} older (${c.hadLastReminder} already had the last reminder), ${c.tooSoon} emailed in the last 48h. Already invited ${c.invited}. All: ${c.pending} unconfirmed, ${c.active} active, ${c.total} records.`);
};

export const config: Config = { schedule: "*/5 * * * *" };
