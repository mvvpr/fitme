// GET /api/stats?key=STATS_KEY[&days=30] — counts only, no emails:
// sign-ups by country and ad campaign (pending vs confirmed), confirmation reminders sent and what they brought, cookie-banner outcomes per country,
// and email link clicks (first-party, via /api/go) across all current subscribers.
import type { Config } from "@netlify/functions";
import { subscribers, actKey, clickTotals, type Subscriber, type Activity } from "../lib/core.mts";

export default async (req: Request) => {
  const want = Netlify.env.get("STATS_KEY");
  const url = new URL(req.url);
  if (!want || url.searchParams.get("key") !== want) return new Response("Not found", { status: 404 });
  const days = Math.min(90, Math.max(1, Number(url.searchParams.get("days")) || 30));
  const since = new Date(Date.now() - days * 864e5).toISOString();
  const store = subscribers();

  type Row = { country: string; page: string; source: string; campaign: string; adset: string; ad: string; signups: number; confirmed: number };
  const rows = new Map<string, Row>();
  // Confirmation reminders: how many got each one, and which email the confirmed sign-ups clicked.
  const profiles = { filledIn: 0, withPhone: 0, interestedInCoach: 0, interestedInPersonalPlan: 0 };
  const reminders = { pending: 0, sentReminder1: 0, sentReminder2: 0, confirmedFromFirstEmail: 0, confirmedWithGoogle: 0, sentInvite: 0, confirmedFromInvite: 0, confirmedFromReminder1: 0, confirmedFromReminder2: 0 };
  const { blobs } = await store.list({ prefix: "sub/" });
  for (const b of blobs) {
    const s = (await store.get(b.key, { type: "json" })) as Subscriber | null;
    if (!s || s.createdAt < since) continue;
    const r = {
      country: s.country || "?", page: s.src?.page || "(not recorded)", source: s.src?.source || (s.src?.ref ? "organic: " + s.src.ref : "(none)"), campaign: s.src?.campaign || "(none)",
      adset: s.src?.term || "", ad: s.src?.content || "",
    };
    const k = [r.country, r.page, r.source, r.campaign, r.adset, r.ad].join("|");
    const row = rows.get(k) || { ...r, signups: 0, confirmed: 0 };
    row.signups++;
    if (s.status === "active") row.confirmed++;
    if (s.profile) { profiles.filledIn++; if (s.profile.phone) profiles.withPhone++; if (s.profile.coach) profiles.interestedInCoach++; if (s.profile.plan) profiles.interestedInPersonalPlan++; }
    if (s.inviteAt) reminders.sentInvite++;
    if ((s.reminders || 0) >= 1 && !s.inviteAt) reminders.sentReminder1++;
    if ((s.reminders || 0) >= 2 && !s.inviteAt) reminders.sentReminder2++;
    if (s.status === "pending") reminders.pending++;
    else if (s.confirmedVia === "r1") reminders.confirmedFromReminder1++;
    else if (s.confirmedVia === "r2") reminders.confirmedFromReminder2++;
    else if (s.confirmedVia === "email") reminders.confirmedFromFirstEmail++;
    else if (s.confirmedVia === "google") reminders.confirmedWithGoogle++;
    else if (s.confirmedVia === "invite") reminders.confirmedFromInvite++;
    rows.set(k, row);
  }

  // Email link clicks from /api/go, for every current subscriber (not limited to sign-ups in the window). Click history covers the last 120 days.
  const clicks = { activeSubscribers: 0, clickedLast120Days: 0, clickedLast30Days: 0, clickedLast7Days: 0, clicksLast30Days: 0, clicksLast7Days: 0, byLinkLast30Days: {} as Record<string, number> };
  const d7 = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10), d30 = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
  for (const b of blobs) {
    const s = (await store.get(b.key, { type: "json" })) as Subscriber | null;
    if (!s || s.status !== "active") continue;
    clicks.activeSubscribers++;
    const a = (await store.get(actKey(b.key.slice(4)), { type: "json" })) as Activity | null;
    const all = clickTotals(a), m = clickTotals(a, d30), w = clickTotals(a, d7);
    if (all.clicks) clicks.clickedLast120Days++;
    if (m.clicks) clicks.clickedLast30Days++;
    if (w.clicks) clicks.clickedLast7Days++;
    clicks.clicksLast30Days += m.clicks;
    clicks.clicksLast7Days += w.clicks;
    for (const [k, n] of Object.entries(m.byKind)) clicks.byLinkLast30Days[k] = (clicks.byLinkLast30Days[k] || 0) + n;
  }

  const consent: Record<string, Record<string, number>> = {};
  for (let i = 0; i < days; i++) {
    const d = new Date(Date.now() - i * 864e5).toISOString().slice(0, 10);
    const day = (await store.get(`stats/cc/${d}`, { type: "json" })) as Record<string, Record<string, number>> | null;
    if (!day) continue;
    for (const [c, v] of Object.entries(day)) {
      const t = (consent[c] ||= { shown: 0, granted: 0, denied: 0, form: 0 });
      for (const [k, n] of Object.entries(v)) t[k] = (t[k] || 0) + n;
    }
  }

  const signups = [...rows.values()].sort((a, b) => b.signups - a.signups);
  if (url.searchParams.get("format") === "csv") {
    const csv = ["country,source,campaign,adset,ad,signups,confirmed",
      ...signups.map((r) => [r.country, r.source, r.campaign, r.adset, r.ad, r.signups, r.confirmed].map((x) => `"${String(x).replace(/"/g, '""')}"`).join(","))].join("\n");
    return new Response(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Cache-Control": "no-store" } });
  }
  return Response.json({ days, since, signups, reminders, profiles, clicks, consent }, { headers: { "Cache-Control": "no-store" } });
};

export const config: Config = { path: "/api/stats", method: "GET" };
