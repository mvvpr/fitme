// Shared backend helpers: subscriber storage (Netlify Blobs, EU region), Mailgun sending, email rendering.
import { getStore } from "@netlify/blobs";
import "../../public/meals.js";
import "../../public/meals.pt.js";
import "../../public/meals.br.js";

export const M: any = (globalThis as any).FITME_MEALS;

// ---------- Storage ----------
// Site-wide store kept in the EU. The region must be passed on every call or reads silently miss.
export function subscribers() {
  return getStore({ name: "fitme-subscribers", region: "eu-central-1", consistency: "strong" });
}

export type Subscriber = {
  email: string;
  status: "pending" | "active";
  tz: string;
  intake: number;
  prot: number;
  units: "metric" | "imperial";
  lang?: "en" | "pt" | "br";
  diet?: "all" | "veg";
  // Protein picks from the site (2 or more of M.PROTEINS); shape the lunches and dinners. Older records only have diet.
  prots?: string[];
  pending?: { tz: string; intake: number; prot: number; units: "metric" | "imperial"; lang?: "en" | "pt" | "br"; diet?: "all" | "veg"; prots?: string[] } | null;
  confirmToken: string | null;
  usedToken?: string; // the link they confirmed with, so tapping it again opens the account
  usedAt?: string;
  unsubToken: string;
  createdAt: string;
  consentAt: string;
  consentText: string;
  confirmedAt?: string;
  lastConfirmMailAt?: string;
  // Confirmation reminders to sign-ups that haven't confirmed (send-reminders): how many went out and when the last one did.
  reminders?: number;
  lastReminderAt?: string;
  // How the address was confirmed: a click in "email" (the first one), "r1" or "r2" (reminders), or signing up with "google".
  confirmedVia?: "email" | "r1" | "r2" | "google" | "invite";
  // When the one-off account invite went out (send-invite); nobody gets it twice.
  inviteAt?: string;
  inviteRemindedAt?: string; // the one reminder after it
  lastSentDate?: string;
  lastShopDate?: string;
  // Random code in the tracked links of the daily and Saturday emails (/api/go?c=…); maps back via clk/<token>.
  clickToken?: string;
  // Random code in the Saturday email's "Open my list" link: opens only this person's shopping list (lst/<token>), no log-in.
  listToken?: string;
  // Set only when the visitor accepted Meta cookies at sign-up; removed once CompleteRegistration is sent.
  // epik = Pinterest click id (_epik cookie), same consent.
  meta?: { fbp?: string; fbc?: string; epik?: string; url?: string } | null;
  // Which ad link brought them (utm_* labels from the URL at first sign-up) and their country then. First-party only.
  src?: { source?: string; medium?: string; campaign?: string; content?: string; term?: string; page?: string; ref?: string } | null;
  country?: string;
  // When a logged-in user last changed their plan without a confirmation email (account page or recalculating).
  planUpdatedAt?: string;
  // Optional account profile, filled in by the user on /account/.
  profile?: Profile | null;
};

export type Profile = {
  firstName?: string;
  lastName?: string;
  phone?: string;   // mobile, international format (+ and digits)
  social?: string;  // link to a social profile (http/https)
  coach?: boolean;  // interested in guidance from a Fitness Coach
  plan?: boolean;   // interested in a personalised plan
  interestText?: string; // wording shown when an interest was ticked
  interestAt?: string;
  updatedAt?: string;
};

// Proteins edited on the account page (calories and protein come from the calculator). Returns { plan } or { error }.
export function cleanPlan(v: any): { plan?: Pick<Subscriber, "prots" | "diet">; error?: string } {
  if (!v || typeof v !== "object") return { error: "bad_request" };
  const prots = cleanProts(v.prots);
  if (!prots) return { error: "prots" };
  return { plan: { prots, diet: prots.some((x) => ["chicken", "beef", "pork", "fish"].includes(x)) ? "all" : "veg" } };
}

const PLAN_NOTICE = {
  en: { subject: "Your FitMePlan was updated", title: "Your meal plan was updated",
    lead: (k: string, p: string) => `It's now ${k} and ${p} of protein a day. Your next email uses the new portions.`,
    notYou: (u: string) => `Wasn't you? <a href="${u}" style="color:#ffffff;">Log in</a> to check your plan, or recalculate on FitMePlan to change it back.`, notYouText: "Wasn't you? Log in to check your plan" },
  pt: { subject: "O teu FitMePlan foi atualizado", title: "O teu plano de refeições foi atualizado",
    lead: (k: string, p: string) => `Tem agora ${k} e ${p} de proteína por dia. O próximo email já usa as novas porções.`,
    notYou: (u: string) => `Não foste tu? <a href="${u}" style="color:#ffffff;">Entra na tua conta</a> para veres o teu plano, ou recalcula no FitMePlan para o voltares a mudar.`, notYouText: "Não foste tu? Entra na tua conta para veres o teu plano" },
  br: { subject: "Seu FitMePlan foi atualizado", title: "Seu plano de refeições foi atualizado",
    lead: (k: string, p: string) => `Agora são ${k} e ${p} de proteína por dia. O próximo e-mail já usa as novas porções.`,
    notYou: (u: string) => `Não foi você? <a href="${u}" style="color:#ffffff;">Entre na sua conta</a> para ver seu plano, ou recalcule no FitMePlan para mudar de volta.`, notYouText: "Não foi você? Entre na sua conta para ver seu plano" },
};

export function renderPlanUpdatedEmail(siteUrl: string, st: { intake: number; prot: number; lang?: Lang }) {
  const lang = asLang(st.lang), t = PLAN_NOTICE[lang], loc = T[lang].locale;
  const k = kcalL(st.intake, loc), p = `${st.prot.toLocaleString(loc)} g`;
  const login = `${siteUrl}${lang === "en" ? "" : "/" + lang}/login/`;
  const inner = hero(siteUrl, lang, { title: t.title, lead: t.lead(k, p), note: t.notYou(esc(login)) });
  return { subject: t.subject, html: shell(inner, T[lang].confirmFooter, lang, t.lead(k, p)), text: `${t.title}\n\n${t.lead(k, p)}\n\n${t.notYouText}: ${login}` };
}

export const INTEREST_TEXT = "Tick if you're interested and FitMe may email you about it. You can untick at any time.";

// Clean the profile sent from the account page. Returns { profile } or { error } naming the bad field.
export function cleanProfile(v: any, prev: Profile | null | undefined): { profile?: Profile; error?: string } {
  if (!v || typeof v !== "object") return { error: "bad_request" };
  const str = (x: unknown, max: number) => (typeof x === "string" ? x.trim().replace(/\s+/g, " ").slice(0, max) : "");
  const firstName = str(v.firstName, 60), lastName = str(v.lastName, 60);
  if (/[<>]/.test(firstName + lastName)) return { error: "name" };
  let phone = str(v.phone, 30).replace(/[\s().-]/g, "");
  if (phone.startsWith("00")) phone = "+" + phone.slice(2);
  if (phone && !/^\+[1-9]\d{7,14}$/.test(phone)) return { error: "phone" };
  let social = str(v.social, 200);
  if (social && !/^https?:\/\//i.test(social)) social = "https://" + social;
  if (social) { try { const u = new URL(social); if (!/^https?:$/.test(u.protocol) || !u.hostname.includes(".")) throw 0; social = u.toString(); } catch { return { error: "social" }; } }
  const coach = v.coach === true, plan = v.plan === true;
  const now = new Date().toISOString();
  const interestChanged = coach !== !!prev?.coach || plan !== !!prev?.plan;
  const p: Profile = { updatedAt: now };
  if (firstName) p.firstName = firstName;
  if (lastName) p.lastName = lastName;
  if (phone) p.phone = phone;
  if (social) p.social = social;
  if (coach) p.coach = true;
  if (plan) p.plan = true;
  if (coach || plan) { p.interestText = interestChanged ? INTEREST_TEXT : prev?.interestText || INTEREST_TEXT; p.interestAt = interestChanged ? now : prev?.interestAt || now; }
  return { profile: p };
}

// utm_* labels from the sign-up form: short plain strings only.
export function cleanSrc(v: unknown): Subscriber["src"] {
  if (!v || typeof v !== "object") return null;
  const out: Record<string, string> = {};
  for (const k of ["source", "medium", "campaign", "content", "term", "page", "ref"]) {
    const x = (v as any)[k];
    if (typeof x === "string" && x.trim()) out[k] = x.trim().slice(0, 100);
  }
  return Object.keys(out).length ? out : null;
}
export const countryOf = (context: any): string | undefined => {
  const c = context?.geo?.country?.code;
  return typeof c === "string" && /^[A-Z]{2}$/.test(c) ? c : undefined;
};

// Protein picks sent by the site: known proteins only, no duplicates, at least 2 (as the picker requires); otherwise undefined.
export function cleanProts(v: unknown): string[] | undefined {
  if (!Array.isArray(v)) return undefined;
  const out = [...new Set(v.filter((x) => typeof x === "string" && M.PROTEINS.includes(x)))] as string[];
  return out.length >= 2 ? out : undefined;
}
// What the meal-plan logic takes as "diet": the protein picks when we have them, else the older all/veg choice.
export const planDiet = (s: { prots?: string[]; diet?: "all" | "veg" }) => (s.prots && s.prots.length ? s.prots : s.diet === "veg" ? "veg" : "all");

export async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export const subKey = (hash: string) => `sub/${hash}`;
export const tokKey = (token: string) => `tok/${token}`;
export const unsKey = (token: string) => `uns/${token}`;
export const clkKey = (token: string) => `clk/${token}`;
export const actKey = (hash: string) => `act/${hash}`;
export const swpKey = (hash: string) => `swp/${hash}`;

// ---------- Email click tracking (first-party) ----------
// Links in the daily and Saturday emails go through /api/go on our own domain (HTTPS), which records the click on the
// subscriber's activity record (act/<hash>) and redirects to the page. Mailgun's own click tracking stays off.
// Never wrap one-time links (confirm, log in) or the unsubscribe link.
// swap = the daily email's "swap today's menu" link was opened; swapped = a swap was made on that page (counted by /api/swap).
export const CLICK_KINDS = ["week", "shop", "account", "recalc", "list", "swap", "swapped"] as const;
export type ClickKind = (typeof CLICK_KINDS)[number];
export const ACT_KEEP_DAYS = 120;
// Kept apart from the subscriber record so a click never races with send-daily writing that record.
// Only clicks per day and link kind, for the last ACT_KEEP_DAYS days (privacy policy); older days are dropped.
export type Activity = { last: string; days: Record<string, Partial<Record<ClickKind, number>>> };

// Where /api/go may send people: a path on this site only (no other hosts, no protocol-relative "//", no backslashes).
export function safeTarget(to: string | null): string {
  if (!to || to.length > 300 || !/^\/(?![\/\\])[^\s\\]*$/.test(to)) return "/";
  return to;
}

// Link checkers in mail systems (Outlook Safe Links, Proofpoint, Mimecast…) and crawlers open links nobody clicked.
const BOT_UA = /bot|crawl|spider|slurp|preview|scanner|safelinks|proofpoint|mimecast|barracuda|forcepoint|symantec|trendmicro|headless|python|curl|wget|go-http|java\/|okhttp|axios|node-fetch|httpclient|facebookexternalhit|whatsapp|telegram|skype/i;
export function isBotClick(req: Request): boolean {
  if (req.method !== "GET") return true;
  const ua = req.headers.get("user-agent") || "";
  return !ua || BOT_UA.test(ua);
}

// Turns a link to this site into its tracked /api/go form. Without a click token (or for another site) the link is left as is.
export function trackedLink(siteUrl: string, clickToken: string | undefined, kind: ClickKind, url: string): string {
  if (!clickToken) return url;
  let u: URL, base: URL;
  try { u = new URL(url); base = new URL(siteUrl); } catch { return url; }
  if (u.origin !== base.origin) return url;
  const to = u.pathname + u.search + u.hash;
  return `${base.origin}/api/go?c=${clickToken}&k=${kind}&to=${encodeURIComponent(to)}`;
}

// ---------- Shopping list (/account/list/) ----------
// The week's list is built from the plan (M.shoppingList). Ticks are kept per shopping week (Saturday to Friday, in the
// subscriber's time zone) in ltk/<hash>/<saturday>, for LIST_KEEP_DAYS; items the user adds themselves in lown/<hash>.
// Opening the list works with the log-in session, or with the list token from the Saturday email (list only: ticking,
// not adding or removing items, which need a log-in).
export const lstKey = (token: string) => `lst/${token}`;
export const ownKey = (hash: string) => `lown/${hash}`;
export const tickPrefix = (hash: string) => `ltk/${hash}/`;
export const tickKey = (hash: string, week: string) => `ltk/${hash}/${week}`;
export const LIST_KEEP_DAYS = 14;
export const OWN_MAX = 40, TICK_MAX = 300;
export type OwnItem = { id: string; n: string };
export const OWN_ID_RE = /^o:[a-z0-9]{6,16}$/;

// The Saturday that starts this shopping week, in the given time zone (YYYY-MM-DD).
export function listWeek(tz: string, now = new Date()): string {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", weekday: "short" })
    .formatToParts(now).map((x) => [x.type, x.value]));
  const back = ({ Sat: 0, Sun: 1, Mon: 2, Tue: 3, Wed: 4, Thu: 5, Fri: 6 } as Record<string, number>)[p.weekday] ?? 0;
  return new Date(Date.UTC(+p.year, +p.month - 1, +p.day - back)).toISOString().slice(0, 10);
}

export const listPagePath = (lang: Lang) => `${lang === "en" ? "" : "/" + lang}/account/list/`;

// Everything the list page shows, in the page's language.
export function listContent(sub: Subscriber, lang: Lang) {
  const list = M.shoppingList(sub.intake, sub.prot, lang, sub.units === "imperial", planDiet(sub));
  return {
    groups: list.groups.map((g: any) => ({ aisle: g.aisle, items: g.items.map((it: any) => ({ id: String(it.id), n: it.n, q: it.q })) })),
    extras: (list.extrasList as string[]).map((n) => ({ id: "x:" + n.toLowerCase().replace(/[^\p{L}\p{N} '-]+/gu, "-").slice(0, 60), n })),
  };
}

export async function ensureListToken(store: ReturnType<typeof subscribers>, key: string, sub: Subscriber): Promise<Subscriber> {
  if (sub.listToken) return sub;
  const token = newToken();
  await store.set(lstKey(token), key.replace(/^sub\//, ""));
  const updated = { ...sub, listToken: token };
  await store.setJSON(key, updated);
  return updated;
}

// Deletes all shopping-list data for a subscriber (on unsubscribe).
export async function deleteListData(store: ReturnType<typeof subscribers>, hash: string, sub: Subscriber | null) {
  if (sub?.listToken) await store.delete(lstKey(sub.listToken));
  await store.delete(ownKey(hash));
  const { blobs } = await store.list({ prefix: tickPrefix(hash) });
  for (const b of blobs) await store.delete(b.key);
}

// Gives a subscriber a click token (and its clk/ lookup) the first time they're sent a tracked email.
export async function ensureClickToken(store: ReturnType<typeof subscribers>, key: string, sub: Subscriber): Promise<Subscriber> {
  if (sub.clickToken) return sub;
  const token = newToken();
  await store.set(clkKey(token), key.replace(/^sub\//, ""));
  const updated = { ...sub, clickToken: token };
  await store.setJSON(key, updated);
  return updated;
}

// Drops days older than ACT_KEEP_DAYS. Returns null when nothing is left (the record should then be deleted).
export function pruneActivity(a: Activity | null, now = new Date()): Activity | null {
  if (!a || !a.days) return null;
  const cutoff = new Date(now.getTime() - ACT_KEEP_DAYS * 864e5).toISOString().slice(0, 10);
  const days = Object.fromEntries(Object.entries(a.days).filter(([d]) => d >= cutoff));
  return Object.keys(days).length ? { last: a.last, days } : null;
}

// Adds one click (on the given link kind) to the subscriber's activity.
export function addClick(prev: Activity | null, kind: ClickKind, now = new Date()): Activity {
  const iso = now.toISOString(), day = iso.slice(0, 10);
  const a = pruneActivity(prev, now) || { last: iso, days: {} };
  const d = { ...(a.days[day] || {}) };
  d[kind] = (d[kind] || 0) + 1;
  return { last: iso, days: { ...a.days, [day]: d } };
}

// Totals over the days kept, optionally only from a given day (YYYY-MM-DD) on.
export function clickTotals(a: Activity | null, fromDay = "") {
  const out = { clicks: 0, activeDays: 0, byKind: {} as Record<string, number> };
  for (const [d, kinds] of Object.entries(a?.days || {})) {
    if (d < fromDay) continue;
    let n = 0;
    for (const [k, v] of Object.entries(kinds)) { n += v || 0; out.byKind[k] = (out.byKind[k] || 0) + (v || 0); }
    if (n) { out.clicks += n; out.activeDays++; }
  }
  return out;
}

export function newToken() {
  return crypto.randomUUID().replace(/-/g, "") + crypto.randomUUID().replace(/-/g, "").slice(0, 16);
}

export function validTimeZone(tz: unknown): tz is string {
  if (typeof tz !== "string" || tz.length > 64) return false;
  try { new Intl.DateTimeFormat("en", { timeZone: tz }); return true; } catch { return false; }
}

// ---------- Mailgun ----------
export function mailConfig() {
  const apiKey = Netlify.env.get("MAILGUN_API_KEY");
  const domain = Netlify.env.get("MAILGUN_DOMAIN");
  const region = (Netlify.env.get("MAILGUN_REGION") || "eu").toLowerCase();
  if (!apiKey || !domain) return null;
  return {
    apiKey,
    domain,
    base: region === "us" ? "https://api.mailgun.net" : "https://api.eu.mailgun.net",
    from: (Netlify.env.get("MAIL_FROM") || `FitMePlan <plan@${domain}>`).replace(/^\s*"?FitMe"?\s*</, "FitMePlan <"), // the setting may still hold the old name
  };
}

// firstName: from the account profile; when set, the email opens with "Hi <name>," in the subscriber's language.
type Mail = { to: string; subject: string; html: string; text: string; unsubUrl?: string; tag: string; trackClicks?: boolean; firstName?: string; lang?: Lang; replyTo?: string };

const GREET = { en: "Hi", pt: "Olá", br: "Oi" };
function addGreeting(mail: Mail) {
  const name = (mail.firstName || "").trim();
  if (!name) return { html: mail.html.replace("<!--greet-->", ""), text: mail.text };
  const hi = `${GREET[asLang(mail.lang)]} ${name},`;
  const row = `<p style="margin:0 0 6px;font-size:17px;line-height:1.4;color:#dcebe2;">${esc(hi)}</p>`;
  return { html: mail.html.replace("<!--greet-->", row), text: `${hi}\n\n${mail.text}` };
}

export async function sendMail(cfg: NonNullable<ReturnType<typeof mailConfig>>, mail: Mail) {
  const body = new URLSearchParams();
  body.set("from", cfg.from);
  body.set("to", mail.to);
  body.set("subject", mail.subject);
  const g = addGreeting(mail);
  body.set("html", g.html);
  body.set("text", g.text);
  body.set("o:tag", mail.tag);
  if (mail.replyTo) body.set("h:Reply-To", mail.replyTo);
  // Open tracking stays on. Click tracking is OFF: Mailgun rewrites links through email.mg.fitmeplan.com, which serves
  // plain http, so Chrome warns "This site doesn't support a secure connection" before confirm/log-in links open.
  // Links with one-time tokens (confirm, log in) should never go through a tracker anyway. Once HTTPS tracking is on
  // in Mailgun (Domain settings → Tracking), a mail can opt back in with trackClicks: true (meant for the daily emails).
  body.set("o:tracking", "yes");
  body.set("o:tracking-opens", "yes");
  body.set("o:tracking-clicks", mail.trackClicks ? "htmlonly" : "no");
  if (mail.unsubUrl) {
    body.set("h:List-Unsubscribe", `<${mail.unsubUrl}>`);
    body.set("h:List-Unsubscribe-Post", "List-Unsubscribe=One-Click");
  }
  const res = await fetch(`${cfg.base}/v3/${cfg.domain}/messages`, {
    method: "POST",
    headers: { Authorization: "Basic " + btoa(`api:${cfg.apiKey}`) },
    body,
  });
  if (!res.ok) throw new Error(`Mailgun ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

// ---------- Meta Conversions API ----------
// Pixel id is public; the access token is a Netlify secret. Missing token = CAPI is skipped silently.
export function metaConfig() {
  const token = Netlify.env.get("META_CAPI_TOKEN");
  if (!token) return null;
  return {
    pixel: Netlify.env.get("META_PIXEL_ID") || "1320302420180623",
    token,
    version: Netlify.env.get("META_GRAPH_VERSION") || "v24.0",
    testCode: Netlify.env.get("META_TEST_EVENT_CODE") || "",
  };
}

export const FBP_RE = /^fb\.[0-2]\.\d{10,14}\.\d{1,24}$/;
export const FBC_RE = /^fb\.[0-2]\.\d{10,14}\.[A-Za-z0-9_\-]{10,500}$/;
export const EVENT_ID_RE = /^[A-Za-z0-9_\-]{8,64}$/;

export type MetaUser = { em?: string; external_id?: string; fbp?: string; fbc?: string; client_ip_address?: string; client_user_agent?: string };
export type MetaEvent = { event_name: string; event_id: string; event_time?: number; event_source_url?: string; user_data: MetaUser; custom_data?: Record<string, unknown> };

// Sends events to Meta. Never throws: measurement must not break the product.
export async function sendMetaEvents(events: MetaEvent[]) {
  const cfg = metaConfig();
  if (!cfg || !events.length) return;
  const data = events.map((e) => {
    const user: Record<string, unknown> = {};
    if (e.user_data.em) user.em = [e.user_data.em];
    if (e.user_data.external_id) user.external_id = [e.user_data.external_id];
    for (const k of ["fbp", "fbc", "client_ip_address", "client_user_agent"] as const) if (e.user_data[k]) user[k] = e.user_data[k];
    return {
      event_name: e.event_name,
      event_id: e.event_id,
      event_time: e.event_time || Math.floor(Date.now() / 1000),
      action_source: "website",
      ...(e.event_source_url ? { event_source_url: e.event_source_url } : {}),
      user_data: user,
      ...(e.custom_data && Object.keys(e.custom_data).length ? { custom_data: e.custom_data } : {}),
    };
  });
  try {
    const res = await fetch(`https://graph.facebook.com/${cfg.version}/${cfg.pixel}/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data, access_token: cfg.token, ...(cfg.testCode ? { test_event_code: cfg.testCode } : {}) }),
    });
    if (!res.ok) console.error("Meta CAPI", res.status, (await res.text()).slice(0, 300));
  } catch (err) {
    console.error("Meta CAPI failed", err);
  }
}

// ---------- Pinterest Conversions API ----------
// Same events and event_ids as the browser Pinterest tag, so Pinterest deduplicates them (48 h window).
// The ad account id and conversion token are Netlify env vars; missing either = Pinterest CAPI is skipped silently.
export function pinConfig() {
  const token = Netlify.env.get("PINTEREST_CAPI_TOKEN");
  const account = Netlify.env.get("PINTEREST_AD_ACCOUNT_ID");
  if (!token || !account || !/^\d{6,20}$/.test(account)) return null;
  return { token, account, test: Netlify.env.get("PINTEREST_TEST") === "true" };
}

// _epik click id (set by the tag from ?epik= on Pinterest ad clicks).
export const EPIK_RE = /^[A-Za-z0-9_\-.=]{10,600}$/;

// FitMePlan event name -> Pinterest standard event name (Conversions API). The tag uses the same events (see track.js).
// Step events are Meta/GTM only.
export const PIN_EVENTS: Record<string, string> = {
  PageView: "page_visit",
  ViewContent: "view_category",
  Lead: "lead",
  CompleteRegistration: "signup",
};

export type PinUser = { em?: string; external_id?: string; click_id?: string; client_ip_address?: string; client_user_agent?: string };
export type PinEvent = { event_name: string; event_id: string; event_time?: number; event_source_url?: string; user_data: PinUser; custom_data?: Record<string, unknown> };

// Sends events to Pinterest. Takes FitMePlan event names; anything not in PIN_EVENTS is dropped. Never throws.
export async function sendPinterestEvents(events: PinEvent[]) {
  const cfg = pinConfig();
  if (!cfg) return;
  const data = events.filter((e) => PIN_EVENTS[e.event_name]).map((e) => {
    const user: Record<string, unknown> = {};
    if (e.user_data.em) user.em = [e.user_data.em];
    if (e.user_data.external_id) user.external_id = [e.user_data.external_id];
    if (e.user_data.click_id) user.click_id = e.user_data.click_id;
    if (e.user_data.client_ip_address) user.client_ip_address = e.user_data.client_ip_address;
    if (e.user_data.client_user_agent) user.client_user_agent = e.user_data.client_user_agent;
    // Pinterest needs an email or both IP and user agent.
    if (!user.em && !(user.client_ip_address && user.client_user_agent)) return null;
    const custom: Record<string, unknown> = {};
    const c = e.custom_data || {};
    if (typeof c.content_name === "string") custom.content_name = c.content_name;
    if (typeof c.content_category === "string") custom.content_category = c.content_category;
    return {
      event_name: PIN_EVENTS[e.event_name],
      event_id: e.event_id,
      event_time: e.event_time || Math.floor(Date.now() / 1000),
      action_source: "web",
      partner_name: "direct",
      ...(e.event_source_url ? { event_source_url: e.event_source_url } : {}),
      user_data: user,
      ...(Object.keys(custom).length ? { custom_data: custom } : {}),
    };
  }).filter(Boolean);
  if (!data.length) return;
  try {
    const res = await fetch(`https://api.pinterest.com/v5/ad_accounts/${cfg.account}/events${cfg.test ? "?test=true" : ""}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${cfg.token}` },
      body: JSON.stringify({ data }),
    });
    if (!res.ok) console.error("Pinterest CAPI", res.status, (await res.text()).slice(0, 300));
  } catch (err) {
    console.error("Pinterest CAPI failed", err);
  }
}

// Client IP and user agent, as Meta wants them for matching.
export function requestUser(req: Request, context: { ip?: string }) {
  return {
    client_ip_address: context.ip || req.headers.get("x-nf-client-connection-ip") || undefined,
    client_user_agent: (req.headers.get("user-agent") || "").slice(0, 400) || undefined,
  };
}

// ---------- Rendering ----------
export type Lang = "en" | "pt" | "br";
export const asLang = (v: unknown): Lang => (v === "pt" || v === "br" ? v : "en");
export const sitePath = (siteUrl: string, lang?: Lang) => (lang === "pt" || lang === "br" ? `${siteUrl}/${lang}/` : `${siteUrl}/`);
export const T = {
  en: {
    htmlLang: "en", locale: "en-GB",
    dayTitle: (d: string) => `Your ${d} meals`, dayLine: (k: string, p: string) => `${k} and ${p} of protein`, mealProt: (p: string) => `${p} protein`, dayRest: (cb: string, f: string) => `The day also has ${cb} of carbs and ${f} of fat.`, recipes: "Today's recipes", weekBtn: "See the full week",
    confirmTitle: "Confirm your daily meal plan", updateTitle: "Confirm your updated meal plan",
    confirmLead: "Four high-protein meals sized to your calories, in your inbox every morning at 7:00. On Saturdays, your shopping list too.",
    updateLead: "You asked to change the calories behind your meal plan. Confirm to get the new portions.",
    confirmBtn: "Confirm my email", updateBtn: "Confirm update",
    ignore: "If you didn't sign up, ignore this email and nothing will happen.", confirmFooter: "You're receiving this because this address was entered on FitMePlan.",
    yourDayPlan: (d: string) => `Your ${d} meal plan`, calories: "Calories", protein: "Protein", carbs: "Carbs", fat: "Fat", macro: ["P", "C", "F"],
    ingredients: "Ingredients", method: "Method", fullWeek: "See the full week and shopping list on FitMePlan →",
    footer: (k: string, home: string, account: string, unsub: string) => `Portions are sized for ${k} a day. Nutrition is estimated, so check labels if you have allergies. Not medical advice.<br><br><a href="${account}" style="color:#4f5953;">Change proteins or details</a> · <a href="${home}" style="color:#4f5953;">Change calories</a> (use this same email) · <a href="${unsub}" style="color:#4f5953;">Unsubscribe</a>`,
    subject: (d: string, lunch: string) => `Your ${d} meal plan: ${lunch} & more`,
    textFull: "Full week", textAccount: "Your account", textUnsub: "Unsubscribe", textConfirm: "Confirm",
    expiredTitle: "This link has expired", expiredBody: (u: string) => `It may have been used already or replaced by a newer email. You can <a href="${u}" style="color:#2e6b4f;">sign up again on FitMePlan</a>.`,
    notSubTitle: "You're not subscribed", notSubBody: "This address isn't on the FitMePlan daily email list anymore.",
    stopTitle: "Stop the daily meal plan?", stopBody: "You'll stop getting FitMePlan emails and we'll delete your email address and settings.", stopBtn: "Unsubscribe",
    shopSubject: "Your shopping list for the week is ready", shopTitle: "Your shopping list is ready",
    shopIntro: (n: number, k: string) => `${n} items for the whole week, sized to ${k} a day.`,
    shopTip: "Tap items off as you shop. Your ticks are saved.", shopBtn: "Open my list",
    shopFallback: "Can't open it? Here's this week's list", shopFallbackText: "This week's list",
    shopExtras: "Herbs, spices & extras (check your cupboard)", shopCta: "See this week's recipes",
    shopFooter: (home: string, account: string, unsub: string) => `<a href="${account}" style="color:#4f5953;">Change proteins or details</a> · <a href="${home}" style="color:#4f5953;">Change calories</a> (use this same email) · <a href="${unsub}" style="color:#4f5953;">Unsubscribe</a>`,
    doneTitle: "You're unsubscribed", doneBody: (u: string) => `Your email and settings have been deleted. You can <a href="${u}" style="color:#2e6b4f;">sign up again</a> any time.`,
  },
  pt: {
    htmlLang: "pt-PT", locale: "pt-PT",
    dayTitle: (d: string) => `As tuas refeições de ${d}`, dayLine: (k: string, p: string) => `${k} e ${p} de proteína`, mealProt: (p: string) => `${p} de proteína`, dayRest: (cb: string, f: string) => `O dia tem ainda ${cb} de hidratos e ${f} de gordura.`, recipes: "As receitas de hoje", weekBtn: "Ver a semana completa",
    confirmTitle: "Confirma o teu plano de refeições diário", updateTitle: "Confirma o teu plano de refeições atualizado",
    confirmLead: "Quatro refeições ricas em proteína, ajustadas às tuas calorias, no teu email todas as manhãs às 7:00. Ao sábado, também a lista de compras.",
    updateLead: "Pediste para mudar as calorias do teu plano de refeições. Confirma para receberes as novas porções.",
    confirmBtn: "Confirmar o meu email", updateBtn: "Confirmar atualização",
    ignore: "Se não fizeste esta subscrição, ignora este email e nada acontecerá.", confirmFooter: "Recebes este email porque este endereço foi introduzido no FitMePlan.",
    yourDayPlan: (d: string) => `O teu plano de ${d}`, calories: "Calorias", protein: "Proteína", carbs: "Hidratos", fat: "Gordura", macro: ["P", "H", "G"],
    ingredients: "Ingredientes", method: "Preparação", fullWeek: "Vê a semana completa e a lista de compras no FitMePlan →",
    footer: (k: string, home: string, account: string, unsub: string) => `Porções ajustadas a ${k} por dia. Os valores nutricionais são estimados, por isso confirma os rótulos se tiveres alergias. Não é aconselhamento médico.<br><br><a href="${account}" style="color:#4f5953;">Mudar proteínas ou dados</a> · <a href="${home}" style="color:#4f5953;">Mudar calorias</a> (usa este mesmo email) · <a href="${unsub}" style="color:#4f5953;">Cancelar subscrição</a>`,
    subject: (d: string, lunch: string) => `O teu plano de ${d}: ${lunch} ao almoço`,
    textFull: "Semana completa", textAccount: "A tua conta", textUnsub: "Cancelar subscrição", textConfirm: "Confirmar",
    expiredTitle: "Este link expirou", expiredBody: (u: string) => `Pode já ter sido usado ou substituído por um email mais recente. Podes <a href="${u}" style="color:#2e6b4f;">voltar a subscrever no FitMePlan</a>.`,
    notSubTitle: "Não tens subscrição ativa", notSubBody: "Este endereço já não está na lista do email diário do FitMePlan.",
    stopTitle: "Parar o plano de refeições diário?", stopBody: "Deixas de receber emails do FitMePlan e apagamos o teu endereço de email e as tuas definições.", stopBtn: "Cancelar subscrição",
    shopSubject: "A tua lista de compras da semana está pronta", shopTitle: "A tua lista de compras está pronta",
    shopIntro: (n: number, k: string) => `${n} produtos para a semana toda, ajustados a ${k} por dia.`,
    shopTip: "Vai riscando os produtos no supermercado. O que riscas fica guardado.", shopBtn: "Abrir a minha lista",
    shopFallback: "Não consegues abrir? Aqui está a lista desta semana", shopFallbackText: "A lista desta semana",
    shopExtras: "Ervas, especiarias e extras (confirma na despensa)", shopCta: "Ver as receitas da semana",
    shopFooter: (home: string, account: string, unsub: string) => `<a href="${account}" style="color:#4f5953;">Mudar proteínas ou dados</a> · <a href="${home}" style="color:#4f5953;">Mudar calorias</a> (usa este mesmo email) · <a href="${unsub}" style="color:#4f5953;">Cancelar subscrição</a>`,
    doneTitle: "Subscrição cancelada", doneBody: (u: string) => `O teu email e as tuas definições foram apagados. Podes <a href="${u}" style="color:#2e6b4f;">voltar a subscrever</a> quando quiseres.`,
  },
  br: {
    htmlLang: "pt-BR", locale: "pt-BR",
    dayTitle: (d: string) => `Suas refeições de ${d}`, dayLine: (k: string, p: string) => `${k} e ${p} de proteína`, mealProt: (p: string) => `${p} de proteína`, dayRest: (cb: string, f: string) => `O dia tem ainda ${cb} de carboidratos e ${f} de gordura.`, recipes: "As receitas de hoje", weekBtn: "Ver a semana completa",
    confirmTitle: "Confirme seu plano de refeições diário", updateTitle: "Confirme seu plano de refeições atualizado",
    confirmLead: "Quatro refeições ricas em proteína, na medida das suas calorias, no seu e-mail toda manhã às 7h. Aos sábados, a lista de compras também.",
    updateLead: "Você pediu para mudar as calorias do seu plano de refeições. Confirme para receber as novas porções.",
    confirmBtn: "Confirmar meu e-mail", updateBtn: "Confirmar atualização",
    ignore: "Se você não fez essa inscrição, ignore este e-mail e nada vai acontecer.", confirmFooter: "Você está recebendo este e-mail porque este endereço foi informado no FitMePlan.",
    yourDayPlan: (d: string) => `Seu plano de ${d}`, calories: "Calorias", protein: "Proteína", carbs: "Carboidratos", fat: "Gordura", macro: ["P", "C", "G"],
    ingredients: "Ingredientes", method: "Modo de preparo", fullWeek: "Veja a semana completa e a lista de compras no FitMePlan →",
    footer: (k: string, home: string, account: string, unsub: string) => `Porções na medida de ${k} por dia. Os valores nutricionais são estimados, então confira os rótulos se tiver alergias. Não é orientação médica.<br><br><a href="${account}" style="color:#4f5953;">Mudar proteínas ou dados</a> · <a href="${home}" style="color:#4f5953;">Mudar calorias</a> (use este mesmo e-mail) · <a href="${unsub}" style="color:#4f5953;">Cancelar inscrição</a>`,
    subject: (d: string, lunch: string) => `Seu plano de ${d}: ${lunch} no almoço`,
    textFull: "Semana completa", textAccount: "Sua conta", textUnsub: "Cancelar inscrição", textConfirm: "Confirmar",
    expiredTitle: "Este link expirou", expiredBody: (u: string) => `Ele pode já ter sido usado ou substituído por um e-mail mais recente. Você pode <a href="${u}" style="color:#2e6b4f;">se inscrever de novo no FitMePlan</a>.`,
    notSubTitle: "Você não está inscrito", notSubBody: "Este endereço não está mais na lista do e-mail diário do FitMePlan.",
    stopTitle: "Parar o plano de refeições diário?", stopBody: "Você deixa de receber os e-mails do FitMePlan e apagamos seu endereço de e-mail e suas configurações.", stopBtn: "Cancelar inscrição",
    shopSubject: "Sua lista de compras da semana está pronta", shopTitle: "Sua lista de compras está pronta",
    shopIntro: (n: number, k: string) => `${n} itens para a semana toda, na medida de ${k} por dia.`,
    shopTip: "Vá marcando os itens no mercado. O que você marca fica salvo.", shopBtn: "Abrir minha lista",
    shopFallback: "Não consegue abrir? Aqui está a lista desta semana", shopFallbackText: "A lista desta semana",
    shopExtras: "Ervas, temperos e extras (confira na despensa)", shopCta: "Ver as receitas da semana",
    shopFooter: (home: string, account: string, unsub: string) => `<a href="${account}" style="color:#4f5953;">Mudar proteínas ou dados</a> · <a href="${home}" style="color:#4f5953;">Mudar calorias</a> (use este mesmo e-mail) · <a href="${unsub}" style="color:#4f5953;">Cancelar inscrição</a>`,
    doneTitle: "Inscrição cancelada", doneBody: (u: string) => `Seu e-mail e suas configurações foram apagados. Você pode <a href="${u}" style="color:#2e6b4f;">se inscrever de novo</a> quando quiser.`,
  },
};
export const COLORS = { bg: "#fbfbf8", card: "#ffffff", ink: "#1e1c1a", muted: "#4f5953", line: "#e2e5dc", accent: "#2e6b4f", matcha: "#8fb339", lime: "#c6e27a", limeInk: "#15291f", onGreen: "#dcebe2" };

export function esc(t: unknown) {
  return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
const kcalL = (v: number, loc: string) => (Math.round(v / 10) * 10).toLocaleString(loc) + " kcal";

const FONT = "Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

// Every email: a green block with the one thing that matters, plain content under it, small print at the end.
// pre = the preview line mail apps show next to the subject.
function shell(inner: string, footer: string, lang: Lang = "en", pre = "") {
  const c = COLORS;
  return `<!doctype html><html lang="${T[lang].htmlLang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light">
<style>@media (min-width:640px){.w{padding:24px 0 !important}.hero{border-radius:24px !important;padding:32px 40px 36px !important}.hp{padding-bottom:0 !important}.b{padding-left:40px !important;padding-right:40px !important}.h1{font-size:46px !important}}</style></head>
<body style="margin:0;padding:0;background:${c.bg};font-family:${FONT};color:${c.ink};-webkit-text-size-adjust:100%;">
${pre ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(pre)}${"&#8199;&#847; ".repeat(40)}</div>` : ""}<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${c.bg}" style="background:${c.bg};"><tr><td class="w" align="center" style="padding:0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;">
${inner}
<tr><td class="b" style="padding:28px 20px 36px;font-size:13px;line-height:1.6;color:${c.muted};">${footer}</td></tr>
</table></td></tr></table></body></html>`;
}

// A pill button that also holds its shape in Outlook (the colour sits on the table cell).
function pill(url: string, label: string, bg: string, ink: string) {
  return `<table role="presentation" cellpadding="0" cellspacing="0"><tr><td bgcolor="${bg}" style="background:${bg};border-radius:999px;"><a href="${esc(url)}" style="display:inline-block;padding:16px 30px;font-size:17px;line-height:1.2;font-weight:600;color:${ink};text-decoration:none;border-radius:999px;">${label}</a></td></tr></table>`;
}

// The green block. lead and note are HTML; title is plain text from our own strings.
function hero(siteUrl: string, lang: Lang, o: { title: string; lead: string; btn?: { url: string; label: string }; note?: string; plate?: boolean }) {
  const c = COLORS;
  return `<tr><td class="hero${o.plate ? " hp" : ""}" bgcolor="${c.accent}" style="background:${c.accent};padding:24px 20px ${o.plate ? 0 : 32}px;color:#ffffff;">
<a href="${esc(sitePath(siteUrl, lang))}" style="text-decoration:none;color:#ffffff;"><img src="${esc(siteUrl)}/img/email/logo-green.png" width="143" height="48" alt="FitMePlan" style="display:inline-block;vertical-align:middle;border:0;color:#ffffff;font-size:24px;font-weight:700;"></a>
<div style="height:32px;line-height:32px;font-size:1px;">&nbsp;</div>
<!--greet--><h1 class="h1" style="margin:0 0 12px;font-size:38px;line-height:1.06;font-weight:800;letter-spacing:-1.3px;color:#ffffff;">${o.title}</h1>
${o.lead ? `<p style="margin:0;font-size:18px;line-height:1.45;color:${c.onGreen};">${o.lead}</p>` : ""}
${o.btn ? `<div style="padding:24px 0 0;">${pill(o.btn.url, o.btn.label, c.lime, c.limeInk)}</div>` : ""}${o.note ? `<p style="margin:22px 0 0;font-size:15px;line-height:1.5;color:${c.onGreen};">${o.note}</p>` : ""}${o.plate ? `<div style="padding:32px 0 0;text-align:center;"><img src="${esc(siteUrl)}/img/email/plate-top.jpg" width="320" alt="" style="display:block;width:100%;max-width:320px;height:auto;margin:0 auto;border:0;"></div>` : ""}
</td></tr>`;
}

export function renderConfirmEmail(siteUrl: string, confirmUrl: string, isUpdate: boolean, lang: Lang = "en") {
  const t = T[lang];
  const title = isUpdate ? t.updateTitle : t.confirmTitle;
  const lead = isUpdate ? t.updateLead : t.confirmLead;
  const inner = hero(siteUrl, lang, { title, lead, btn: { url: confirmUrl, label: isUpdate ? t.updateBtn : t.confirmBtn }, plate: !isUpdate });
  const text = `${title}\n\n${lead}\n\n${t.textConfirm}: ${confirmUrl}\n\n${t.ignore}`;
  return { subject: title, html: shell(inner, `${t.ignore} ${t.confirmFooter}`, lang, lead), text };
}

// ---------- Confirmation reminders ----------
// Sent only to sign-ups that never confirmed: 1 at 24h, 2 (the last) at 72h. They only ask to confirm, with no recipes or promotion.
export const REMINDER = {
  en: {
    1: { subject: "Your meal plan is one click away", title: "Your meal plan is one click away",
      lead: "Confirm your email and your first high-protein meal plan arrives tomorrow at 7:00." },
    2: { subject: "Last reminder: confirm to get your meal plan", title: "Last reminder",
      lead: "Confirm your email to get your meal plan every morning at 7:00. Changed your mind? Ignore this email and we won't write again." },
    btn: "Confirm my email",
    footer: (unsub: string) => `You're receiving this because this address was entered on FitMePlan and hasn't been confirmed. <a href="${unsub}" style="color:#4f5953;">Don't send me reminders</a>.`,
    textStop: "Don't send me reminders",
  },
  pt: {
    1: { subject: "O teu plano de refeições está a um clique", title: "O teu plano de refeições está a um clique",
      lead: "Confirma o teu email e o teu primeiro plano de refeições rico em proteína chega amanhã às 7:00." },
    2: { subject: "Último lembrete: confirma para receberes o teu plano", title: "Último lembrete",
      lead: "Confirma o teu email para receberes o teu plano de refeições todas as manhãs às 7:00. Mudaste de ideias? Ignora este email e não voltamos a escrever." },
    btn: "Confirmar o meu email",
    footer: (unsub: string) => `Recebes este email porque este endereço foi introduzido no FitMePlan e ainda não foi confirmado. <a href="${unsub}" style="color:#4f5953;">Não quero receber lembretes</a>.`,
    textStop: "Não quero receber lembretes",
  },
  br: {
    1: { subject: "Falta só 1 clique pro seu plano de refeições", title: "Falta só 1 clique pro seu plano de refeições",
      lead: "Confirme seu e-mail e seu primeiro plano de refeições rico em proteína chega amanhã às 7h." },
    2: { subject: "Último lembrete: confirme pra receber seu plano", title: "Último lembrete",
      lead: "Confirme seu e-mail para receber seu plano de refeições toda manhã às 7h. Mudou de ideia? Ignore este e-mail e não escrevemos mais." },
    btn: "Confirmar meu e-mail",
    footer: (unsub: string) => `Você está recebendo este e-mail porque este endereço foi informado no FitMePlan e ainda não foi confirmado. <a href="${unsub}" style="color:#4f5953;">Não quero receber lembretes</a>.`,
    textStop: "Não quero receber lembretes",
  },
};

export function renderReminderEmail(siteUrl: string, confirmUrl: string, unsubUrl: string, n: 1 | 2, lang: Lang = "en") {
  const r = REMINDER[lang], m = r[n];
  const inner = hero(siteUrl, lang, { title: m.title, lead: m.lead, btn: { url: confirmUrl, label: r.btn }, plate: true });
  const text = `${m.title}\n\n${m.lead}\n\n${r.btn}: ${confirmUrl}\n\n${r.textStop}: ${unsubUrl}`;
  return { subject: m.subject, html: shell(inner, r.footer(esc(unsubUrl)), lang, m.lead), text };
}

// ---------- One-off account invite ----------
// Sent once by send-invite to sign-ups that never confirmed. The button is the confirm link: it activates the emails, logs the
// person in and opens the account. Shows a real day of meals at their own calories and proteins.
export const INVITE = {
  en: {
    subject: "Four meals a day, sized to your calories", pre: "Open your free FitMePlan account in one tap.",
    title: "Your meals are ready",
    lead: "You're one step away from getting the ideal meals in your inbox. Sized to you, by you. Ready?",
    btn: "Open my free account",
    day: (k: string) => `A day at ${k}`,
    more: "Also in your account", items: ["A shopping list for the week that you tick off as you shop", "Your choice of proteins, so you only cook what you like"],
    footer: (u: string) => `You're getting this because this address was entered on FitMePlan and never confirmed. Opening your account confirms it and starts your daily recipe email. If you do nothing, we'll remind you once and then stop. <a href="${u}" style="color:#4f5953;">Delete my details now</a>.`, textStop: "Delete my details now",
  },
  pt: {
    subject: "Quatro refeições por dia, à medida das tuas calorias", pre: "Abre a tua conta FitMePlan grátis com um toque.",
    title: "As tuas refeições estão prontas",
    lead: "Estás a um passo de receber as refeições ideais no teu email. À tua medida, definidas por ti. Vamos a isso?",
    btn: "Abrir a minha conta grátis",
    day: (k: string) => `Um dia com ${k}`,
    more: "Também na tua conta", items: ["A lista de compras da semana, para riscares no supermercado", "As proteínas à tua escolha, para cozinhares só o que gostas"],
    footer: (u: string) => `Recebes este email porque este endereço foi introduzido no FitMePlan e nunca foi confirmado. Ao abrires a conta, confirmas o email e começas a receber as receitas diárias. Se não fizeres nada, lembramos-te só mais uma vez. <a href="${u}" style="color:#4f5953;">Apagar já os meus dados</a>.`, textStop: "Apagar já os meus dados",
  },
  br: {
    subject: "Quatro refeições por dia, na medida das suas calorias", pre: "Abra sua conta FitMePlan grátis com um toque.",
    title: "Suas refeições estão prontas",
    lead: "Você está a um passo de receber as refeições ideais no seu e-mail. Na sua medida, definidas por você. Vamos?",
    btn: "Abrir minha conta grátis",
    day: (k: string) => `Um dia com ${k}`,
    more: "Também na sua conta", items: ["A lista de compras da semana, para marcar no mercado", "As proteínas que você escolher, para cozinhar só o que gosta"],
    footer: (u: string) => `Você está recebendo este e-mail porque este endereço foi informado no FitMePlan e nunca foi confirmado. Ao abrir a conta, você confirma o e-mail e começa a receber as receitas diárias. Se não fizer nada, lembramos você só mais uma vez. <a href="${u}" style="color:#4f5953;">Apagar meus dados agora</a>.`, textStop: "Apagar meus dados agora",
  },
};

export function renderInviteEmail(o: { siteUrl: string; confirmUrl: string; unsubUrl: string; dayIndex: number; intake: number; prot: number; lang?: Lang; diet?: "all" | "veg" | string[] }) {
  const c = COLORS, lang = asLang(o.lang), t = INVITE[lang], k = kcalL(o.intake, T[lang].locale);
  const meals = M.buildDay(o.dayIndex, o.intake, o.prot, lang, o.diet);
  const top = hero(o.siteUrl, lang, { title: t.title, lead: t.lead, btn: { url: o.confirmUrl, label: t.btn } });
  const h2 = (x: string) => `<h2 style="margin:0;font-size:28px;line-height:1.1;font-weight:800;letter-spacing:-0.8px;">${x}</h2>`;
  const more = `<tr><td class="b" style="padding:40px 20px 0;">${h2(t.more)}${t.items.map((x) => `<p style="margin:0;padding:14px 0;border-bottom:1px solid ${c.line};font-size:17px;line-height:1.45;">${x}</p>`).join("")}</td></tr>
<tr><td class="b" style="padding:28px 20px 0;">${pill(o.confirmUrl, t.btn, c.accent, "#ffffff")}</td></tr>`;
  const inner = top + `<tr><td class="b" style="padding:36px 20px 0;">${h2(t.day(k))}</td></tr>` + dayMenu(meals, o.siteUrl, lang) + more;
  const text = [t.title, "", t.lead, "", `${t.btn}: ${o.confirmUrl}`, "", t.day(k) + ":", ...meals.map((m: any) => `- ${slotName(m)}: ${m.rec.name} (${kcalL(m.n.k, T[lang].locale)})`), "", t.more + ":", ...t.items.map((x) => "- " + x), "", t.footer("").replace(/ <a.*$/, ""), `${t.textStop}: ${o.unsubUrl}`].join("\n");
  return { subject: t.subject, html: shell(inner, t.footer(esc(o.unsubUrl)), lang, t.pre), text };
}

// The one reminder, the day after the invite. Short on purpose: no meals, one button.
export const INVITE_REMINDER = {
  en: { subject: "Your meals are still waiting", title: "Your meals are still waiting", lead: "Open your account and get four recipes by email every morning at 7:00, sized to your calories.",
    footer: (u: string) => `This is our last email to you unless you open your account, which confirms this address. <a href="${u}" style="color:#4f5953;">Delete my details now</a>.` },
  pt: { subject: "As tuas refeições continuam à tua espera", title: "As tuas refeições continuam à tua espera", lead: "Abre a tua conta e recebe quatro receitas por email todas as manhãs às 7:00, à medida das tuas calorias.",
    footer: (u: string) => `Este é o nosso último email, a não ser que abras a tua conta, o que confirma este endereço. <a href="${u}" style="color:#4f5953;">Apagar já os meus dados</a>.` },
  br: { subject: "Suas refeições continuam te esperando", title: "Suas refeições continuam te esperando", lead: "Abra sua conta e receba quatro receitas por e-mail toda manhã às 7h, na medida das suas calorias.",
    footer: (u: string) => `Este é nosso último e-mail, a não ser que você abra sua conta, o que confirma este endereço. <a href="${u}" style="color:#4f5953;">Apagar meus dados agora</a>.` },
};

export function renderInviteReminderEmail(o: { siteUrl: string; confirmUrl: string; unsubUrl: string; lang?: Lang }) {
  const lang = asLang(o.lang), t = INVITE_REMINDER[lang], i = INVITE[lang];
  const inner = hero(o.siteUrl, lang, { title: t.title, lead: t.lead, btn: { url: o.confirmUrl, label: i.btn }, plate: true });
  const text = `${t.title}\n\n${t.lead}\n\n${i.btn}: ${o.confirmUrl}\n\n${t.footer("").replace(/ <a.*$/, "")}\n${i.textStop}: ${o.unsubUrl}`;
  return { subject: t.subject, html: shell(inner, t.footer(esc(o.unsubUrl)), lang, t.lead), text };
}

export function renderDailyEmail(opts: { siteUrl: string; unsubUrl: string; clickToken?: string; dayIndex: number; dateLabel: string; intake: number; prot: number; imperial: boolean; lang?: Lang; diet?: "all" | "veg" | string[] }) {
  const swapUrl = opts.clickToken ? trackedLink(opts.siteUrl, opts.clickToken, "swap", `${opts.siteUrl}/api/swap?c=${opts.clickToken}${asLang(opts.lang) !== "en" ? "&l=" + asLang(opts.lang) : ""}`) : "";
  const c = COLORS, lang: Lang = asLang(opts.lang), t = T[lang];
  const kcal = (v: number) => kcalL(v, t.locale);
  const site = sitePath(opts.siteUrl, lang);
  const weekUrl = trackedLink(opts.siteUrl, opts.clickToken, "week", `${site}#meals`);
  const accountUrl = trackedLink(opts.siteUrl, opts.clickToken, "account", `${site}account/`);
  const homeUrl = trackedLink(opts.siteUrl, opts.clickToken, "recalc", site);
  const meals = M.buildDay(opts.dayIndex, opts.intake, opts.prot, lang, opts.diet);
  const tot = M.dayTotals(meals);
  const dayName = lang === "en" ? M.DAY_NAMES[opts.dayIndex] : (globalThis as any)[lang === "br" ? "FITME_MEALS_BR" : "FITME_MEALS_PT"].days[opts.dayIndex].toLowerCase();
  const line = t.dayLine(kcal(tot.k), `${Math.round(tot.p)} g`);
  const top = hero(opts.siteUrl, lang, { title: t.dayTitle(dayName), lead: line, note: swapUrl ? `<a href="${esc(swapUrl)}" style="color:${c.lime};font-weight:600;">${SWAP[lang].btn}</a>` : "" });
  const cta = `<tr><td class="b" style="padding:32px 20px 4px;">${pill(weekUrl, t.weekBtn, c.accent, "#ffffff")}</td></tr>`;
  const footer = t.footer(kcal(opts.intake), esc(homeUrl), esc(accountUrl), esc(opts.unsubUrl));
  const subject = t.subject(dayName, meals[1].rec.name);
  const text = [`${t.yourDayPlan(dayName)} (${opts.dateLabel})`, `${t.calories} ${kcal(tot.k)} / ${kcal(opts.intake)} · ${t.protein} ${Math.round(tot.p)} g`, ""]
    .concat(swapUrl ? [`${SWAP[lang].emailLead} ${SWAP[lang].emailLinkText}: ${swapUrl}`, ""] : [])
    .concat(meals.map((m: any) => {
      const ing = m.lines.map((l: any) => (l[0] === "~" ? `  - ${l[1]}` : `  - ${M.amountText(l, opts.imperial, lang).q} ${M.amountText(l, opts.imperial, lang).n}`)).join("\n");
      const steps = m.rec.steps.map((s: string, i: number) => `  ${i + 1}. ${M.stepText(s, opts.imperial)}`).join("\n");
      return `${m.slot.label.toUpperCase()}: ${m.rec.name} (${kcal(m.n.k)}, ${Math.round(m.n.p)} g ${t.protein.toLowerCase()})\n${t.ingredients}:\n${ing}\n${t.method}:\n${steps}\n`;
    }))
    .concat([`${t.textFull}: ${weekUrl}`, `${t.textAccount}: ${accountUrl}`, `${t.textUnsub}: ${opts.unsubUrl}`]).join("\n");
  return { subject, html: shell(top + dayMenu(meals, opts.siteUrl, lang) + dayRecipes(meals, opts.imperial, lang) + cta, footer, lang, meals.map((m: any) => m.rec.name).join(", ")), text };
}

// "Snack · mid-afternoon or after dinner" -> "Snack"
const slotName = (m: any) => String(m.slot.label).split(" · ")[0];

// A day at a glance: four round plates with name, time, calories and protein. Shared by the daily email and the swap page.
export function dayMenu(meals: any[], siteUrl: string, lang: Lang) {
  const c = COLORS, t = T[lang], tot = M.dayTotals(meals), kcal = (v: number) => kcalL(v, t.locale);
  const rows = meals.map((m: any) => {
    // Square JPEGs rounded here (Outlook shows them square). Made from public/img/email/<slug>.jpg.
    const photo = m.rec.img && !m.rec.noPhoto ? `<img src="${esc(siteUrl)}/img/email/round/${esc(m.rec.img)}.jpg" width="104" height="104" alt="" style="display:block;width:104px;height:104px;border:0;border-radius:52px;">` : `<div style="width:104px;height:104px;border-radius:52px;background:#eef5df;"></div>`;
    return `<tr><td width="104" style="padding:12px 0;vertical-align:middle;">${photo}</td><td style="padding:12px 0 12px 18px;vertical-align:middle;">
<div style="font-size:15px;line-height:1.4;color:${c.muted};">${esc(slotName(m))}, ${esc(m.rec.time)}</div>
<div style="font-size:19px;line-height:1.22;font-weight:700;letter-spacing:-0.3px;padding:2px 0 4px;">${esc(m.rec.name)}</div>
<div style="font-size:15px;line-height:1.4;"><b>${kcal(m.n.k)}</b>, ${t.mealProt(`${Math.round(m.n.p)} g`)}</div></td></tr>`;
  }).join("");
  return `<tr><td class="b" style="padding:20px 20px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
<p style="margin:10px 0 0;font-size:15px;line-height:1.5;color:${c.muted};">${t.dayRest(`${Math.round(tot.c)} g`, `${Math.round(tot.f)} g`)}</p></td></tr>`;
}

// Ingredients and method of each meal, under the menu.
export function dayRecipes(meals: any[], imperial: boolean, lang: Lang) {
  const c = COLORS, t = T[lang];
  return `<tr><td class="b" style="padding:40px 20px 0;"><h2 style="margin:0;font-size:28px;line-height:1.1;font-weight:800;letter-spacing:-0.8px;">${t.recipes}</h2></td></tr>` + meals.map((m: any) => {
    const ing = m.lines.map((l: any) => {
      if (l[0] === "~") return `<tr><td colspan="2" style="padding:9px 0;font-size:15px;line-height:1.45;color:${c.muted};">${esc(l[1])}</td></tr>`;
      const a = M.amountText(l, imperial, lang);
      return `<tr><td width="84" style="padding:9px 12px 9px 0;border-bottom:1px solid ${c.line};font-size:16px;font-weight:600;vertical-align:top;">${esc(a.q)}</td><td style="padding:9px 0;border-bottom:1px solid ${c.line};font-size:16px;line-height:1.4;">${esc(a.n)}</td></tr>`;
    }).join("");
    const steps = m.rec.steps.map((st: string) => `<li style="margin:0 0 9px;">${esc(M.stepText(st, imperial))}</li>`).join("");
    return `<tr><td class="b" style="padding:28px 20px 0;"><div style="font-size:15px;line-height:1.4;color:${c.muted};">${esc(slotName(m))}</div>
<h3 style="margin:0 0 8px;font-size:21px;line-height:1.2;font-weight:700;letter-spacing:-0.4px;">${esc(m.rec.name)}</h3>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${ing}</table>
<ol style="margin:14px 0 0;padding-left:22px;font-size:16px;line-height:1.5;">${steps}</ol></td></tr>`;
  }).join("");
}

// Saturday email: a reminder that the week's list is ready, with a button to the list page (/account/list/).
// fallback: also print the list itself under the button (meant for the first weeks after the switch).
export function renderShoppingEmail(opts: { siteUrl: string; unsubUrl: string; clickToken?: string; listToken?: string; fallback?: boolean; dateLabel: string; intake: number; prot: number; imperial: boolean; lang?: Lang; diet?: "all" | "veg" | string[] }) {
  const c = COLORS, lang: Lang = asLang(opts.lang), t = T[lang];
  const site = sitePath(opts.siteUrl, lang);
  const listPage = `${opts.siteUrl}${listPagePath(lang)}${opts.listToken ? "?k=" + opts.listToken : ""}`;
  const listUrl = trackedLink(opts.siteUrl, opts.clickToken, "list", listPage);
  const weekUrl = trackedLink(opts.siteUrl, opts.clickToken, "shop", `${site}#meals`);
  const accountUrl = trackedLink(opts.siteUrl, opts.clickToken, "account", `${site}account/`);
  const homeUrl = trackedLink(opts.siteUrl, opts.clickToken, "recalc", site);
  const list = M.shoppingList(opts.intake, opts.prot, lang, opts.imperial, opts.diet);
  const count = list.groups.reduce((n: number, g: any) => n + g.items.length, 0);
  const intro = t.shopIntro(count, kcalL(opts.intake, t.locale));
  const head = hero(opts.siteUrl, lang, { title: t.shopTitle, lead: esc(intro), btn: { url: listUrl, label: t.shopBtn }, note: esc(t.shopTip) });
  const h = (x: string) => `<h3 style="margin:0 0 4px;font-size:19px;line-height:1.25;font-weight:700;">${x}</h3>`;
  const fallback = !opts.fallback ? "" : `<tr><td class="b" style="padding:32px 20px 0;font-size:16px;color:${c.muted};">${t.shopFallback}</td></tr>` +
    list.groups.map((g: any) => `<tr><td class="b" style="padding:24px 20px 0;">${h(esc(g.aisle))}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${g.items.map((it: any) => `<tr><td style="padding:9px 0;border-bottom:1px solid ${c.line};font-size:16px;">${esc(it.n)}</td><td align="right" style="padding:9px 0 9px 12px;border-bottom:1px solid ${c.line};font-size:16px;font-weight:600;white-space:nowrap;">${esc(it.q)}</td></tr>`).join("")}</table></td></tr>`).join("") +
    `<tr><td class="b" style="padding:24px 20px 0;">${h(t.shopExtras)}<p style="margin:0;font-size:15px;line-height:1.55;color:${c.muted};">${esc(list.extras)}</p></td></tr>`;
  const cta = `<tr><td class="b" style="padding:28px 20px 0;font-size:16px;"><a href="${esc(weekUrl)}" style="color:${c.accent};font-weight:600;">${t.shopCta}</a></td></tr>`;
  const text = [t.shopTitle + ` (${opts.dateLabel})`, intro, t.shopTip, "", `${t.shopBtn}: ${listUrl}`, ""]
    .concat(opts.fallback ? [t.shopFallbackText.toUpperCase(), ""].concat(list.groups.map((g: any) => g.aisle.toUpperCase() + "\n" + g.items.map((it: any) => `  [ ] ${it.n}: ${it.q}`).join("\n") + "\n"), [t.shopExtras + ": " + list.extras, ""]) : [])
    .concat([`${t.textFull}: ${weekUrl}`, `${t.textAccount}: ${accountUrl}`, `${t.textUnsub}: ${opts.unsubUrl}`]).join("\n");
  return { subject: t.shopSubject, html: shell(head + fallback + cta, t.shopFooter(esc(homeUrl), esc(accountUrl), esc(opts.unsubUrl)), lang, intro), text };
}

export function htmlPage(siteUrl: string, title: string, body: string, status = 200, lang: Lang = "en") {
  const c = COLORS;
  return new Response(`<!doctype html><html lang="${T[lang].htmlLang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} · FitMePlan</title><link rel="icon" href="/favicon.svg"></head>
<body style="margin:0;background:${c.bg};color:${c.ink};font-family:${FONT};font-size:17px;">
<main style="max-width:480px;margin:0 auto;padding:28px 20px;"><a href="${esc(sitePath(siteUrl, lang))}" style="text-decoration:none;color:${c.ink};font-size:26px;font-weight:700;letter-spacing:-0.5px;"><img src="/brand/fitmeplan-logo-light.svg" width="137" height="46" alt="FitMePlan" style="display:block;border:0;"></a>
<h1 style="margin:48px 0 12px;font-size:36px;line-height:1.08;font-weight:800;letter-spacing:-1.2px;">${esc(title)}</h1>${body}</main></body></html>`,
    { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } });
}

// Local date, hour and weekday (Mon = 0) for a subscriber's time zone, plus a date label in their language.
const WEEKDAY: Record<string, number> = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };

export function localParts(now: Date, tz: string, lang: "en" | "pt" | "br" = "en") {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23", weekday: "short" })
      .formatToParts(now).map((p) => [p.type, p.value]),
  );
  const label = new Intl.DateTimeFormat(lang === "br" ? "pt-BR" : lang === "pt" ? "pt-PT" : "en-GB", { timeZone: tz, weekday: "long", day: "numeric", month: "long" }).format(now);
  return { date: `${parts.year}-${parts.month}-${parts.day}`, hour: Number(parts.hour), dayIndex: WEEKDAY[parts.weekday] ?? 0, label };
}

// ---------- Swap today's menu (/api/swap) ----------
// The daily email links to /api/swap?c=<clickToken>. GET only shows a page (link scanners open links); the swap itself is
// a POST from that page, which picks another day's menu at random from every day of Menu A and Menu B (M.buildDay with
// menu 'A' | 'B'), sized to the subscriber's calories and protein. Only today changes: swp/<hash> = { date, menu, day },
// and a swap from another day is ignored. Kept apart from the subscriber record so it never races with send-daily.
export type SwapState = { date: string; menu: "A" | "B"; day: number };
export const SWAP = {
  en: {
    emailLead: "Not in the mood for today's menu?", emailLink: "Swap it for another day's →", emailLinkText: "Swap it for another day's",
    pageTitle: "Swap today's menu", introTitle: "Want something different today?",
    introBody: "We'll pick another day's menu at random from all FitMePlan menus, sized to your calories and protein. A swap only changes today: tomorrow's email is back to your plan.",
    btn: "Swap today's menu", againBtn: "Swap again", resetBtn: "Back to today's original menu", newTitle: "Your new menu for today",
    notOnList: (l: string) => `Not on this week's shopping list: ${l}.`, allOnList: "Everything you need is already on this week's shopping list.",
    account: "Your account",
  },
  pt: {
    emailLead: "Não te apetece o menu de hoje?", emailLink: "Troca-o pelo de outro dia →", emailLinkText: "Troca-o pelo de outro dia",
    pageTitle: "Trocar o menu de hoje", introTitle: "Queres algo diferente hoje?",
    introBody: "Escolhemos ao acaso o menu de outro dia, de entre todos os menus do FitMePlan, ajustado às tuas calorias e proteína. A troca só vale para hoje: amanhã o email volta ao teu plano.",
    btn: "Trocar o menu de hoje", againBtn: "Trocar outra vez", resetBtn: "Voltar ao menu original de hoje", newTitle: "O teu novo menu de hoje",
    notOnList: (l: string) => `Não está na lista de compras desta semana: ${l}.`, allOnList: "Tudo o que precisas já está na lista de compras desta semana.",
    account: "A tua conta",
  },
  br: {
    emailLead: "Não está a fim das receitas de hoje?", emailLink: "Troque pelas de outro dia →", emailLinkText: "Troque pelas de outro dia",
    pageTitle: "Trocar as receitas de hoje", introTitle: "Quer algo diferente hoje?",
    introBody: "A gente sorteia as receitas de outro dia, entre todas as do FitMePlan, na medida das suas calorias e proteína. A troca vale só para hoje: amanhã o e-mail volta ao seu plano.",
    btn: "Trocar as receitas de hoje", againBtn: "Trocar de novo", resetBtn: "Voltar às receitas originais de hoje", newTitle: "Suas novas receitas de hoje",
    notOnList: (l: string) => `Não está na lista de compras desta semana: ${l}.`, allOnList: "Tudo o que você precisa já está na lista de compras desta semana.",
    account: "Sua conta",
  },
};

// A random day menu that differs from both the one showing now and today's original (days with the same dishes count once).
export function pickSwap(sub: Subscriber, dayIndex: number, current: { menu: "A" | "B"; day: number }): { menu: "A" | "B"; day: number } {
  const diet = planDiet(sub);
  const sig = (menu: "A" | "B", day: number) => M.buildDay(day, sub.intake, sub.prot, "en", diet, menu).map((m: any) => m.rec.name).join("|");
  const avoid = new Set([sig(current.menu, current.day), sig("A", dayIndex)]);
  const options: { menu: "A" | "B"; day: number }[] = [];
  for (const menu of ["A", "B"] as const) for (let day = 0; day < 7; day++) {
    const s = sig(menu, day);
    if (!avoid.has(s)) { avoid.add(s); options.push({ menu, day }); }
  }
  return options.length ? options[Math.floor(Math.random() * options.length)] : current;
}

// Ingredients of a day that aren't on this week's shopping list (the list follows the regular plan).
export function notOnWeekList(sub: Subscriber, lang: Lang, meals: any[]): string[] {
  const list = M.shoppingList(sub.intake, sub.prot, lang, sub.units === "imperial", planDiet(sub));
  const have = new Set<string>(list.groups.flatMap((g: any) => g.items.map((it: any) => String(it.id))));
  const miss: string[] = [];
  for (const m of meals) for (const l of m.lines) if (l[0] !== "~" && !have.has(l[0]) && !miss.includes(l[0])) miss.push(l[0]);
  return miss.map((k) => M.ingName(k, lang));
}

// The swap page: today's swapped menu (or the offer to swap), in the email's layout.
export function swapPage(siteUrl: string, lang: Lang, o: { token: string; dateLabel: string; sub: Subscriber; meals?: any[]; missing?: string[] }) {
  const c = COLORS, s = SWAP[lang], t = T[lang];
  const kcal = (v: number) => kcalL(v, t.locale);
  const action = `/api/swap?c=${esc(o.token)}${lang !== "en" ? "&l=" + lang : ""}`;
  const btn = (label: string, value: string, primary: boolean) => `<form method="post" action="${action}" style="display:inline-block;margin:0 8px 10px 0;"><input type="hidden" name="do" value="${value}"><button type="submit" style="background:${primary ? c.lime : "transparent"};color:${primary ? c.limeInk : "#ffffff"};border:1px solid ${primary ? c.lime : "rgba(255,255,255,.5)"};border-radius:999px;padding:15px 26px;font:600 16px ${FONT};cursor:pointer;">${label}</button></form>`;
  let inner: string;
  if (!o.meals) {
    inner = hero(siteUrl, lang, { title: s.introTitle, lead: s.introBody, note: btn(s.btn, "swap", true) });
  } else {
    const tot = M.dayTotals(o.meals);
    const miss = o.missing && o.missing.length ? s.notOnList(o.missing.map(esc).join(", ")) : s.allOnList;
    inner = hero(siteUrl, lang, { title: s.newTitle, lead: t.dayLine(kcal(tot.k), `${Math.round(tot.p)} g`), note: `${miss}<br><br>${btn(s.againBtn, "swap", true)}${btn(s.resetBtn, "reset", false)}` })
      + dayMenu(o.meals, siteUrl, lang) + dayRecipes(o.meals, o.sub.units === "imperial", lang);
  }
  const footer = `<a href="${esc(accountPath(siteUrl, lang))}" style="color:${c.muted};">${s.account}</a>`;
  const html = shell(inner, footer, lang).replace("<head>", `<head><title>${esc(s.pageTitle)} · FitMePlan</title><meta name="robots" content="noindex">`);
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } });
}

// ---------- Accounts: log in by email link ----------
// No passwords. POST /api/login emails a one-time link (15 min); opening it shows a button that POSTs to /api/auth
// (so email link scanners can't use it up), which starts a 30-day session kept in an HttpOnly cookie.
// Blobs: login/<token> = { hash, exp }, sess/<sid> = { hash, exp }. Only addresses already on FitMePlan can log in.
export const LOGIN_TTL_MS = 15 * 60 * 1000;
export const SESSION_TTL_MS = 30 * 864e5;
export const SESSION_COOKIE = "fm_s";
export const loginKey = (token: string) => `login/${token}`;
export const sessKey = (sid: string) => `sess/${sid}`;
export const TOKEN_RE = /^[a-f0-9]{48}$/;

export function sessionCookie(sid: string | null) {
  const v = sid ? `${sid}; Max-Age=${SESSION_TTL_MS / 1000}` : `; Max-Age=0`;
  return `${SESSION_COOKIE}=${v}; Path=/; HttpOnly; Secure; SameSite=Lax`;
}

// The account language, readable by the site's own scripts so every page can follow it (not a secret, so not HttpOnly).
export const LANG_COOKIE = "fm_lang";
export function langCookies(lang: Lang | null): string[] {
  return [`${LANG_COOKIE}=${lang || ""}; Path=/; Max-Age=${lang ? 31536000 : 0}; Secure; SameSite=Lax`];
}
// Headers for a session response: the session cookie plus the account-language cookies.
export function sessionHeaders(base: Record<string, string>, sid: string | null, lang: Lang | null): Headers {
  const h = new Headers(base);
  h.append("Set-Cookie", sessionCookie(sid));
  for (const c of langCookies(lang)) h.append("Set-Cookie", c);
  return h;
}

export function readSid(req: Request): string | null {
  const m = (req.headers.get("cookie") || "").match(new RegExp(`(?:^|;\\s*)${SESSION_COOKIE}=([a-f0-9]{48})`));
  return m ? m[1] : null;
}

// The logged-in subscriber, or null (no cookie, expired session, or the address was unsubscribed/deleted).
export async function currentUser(req: Request) {
  const sid = readSid(req);
  if (!sid) return null;
  const store = subscribers();
  const sess = (await store.get(sessKey(sid), { type: "json" })) as { hash: string; exp: number } | null;
  if (!sess || sess.exp < Date.now()) { if (sess) await store.delete(sessKey(sid)); return null; }
  const sub = (await store.get(subKey(sess.hash), { type: "json" })) as Subscriber | null;
  if (!sub) { await store.delete(sessKey(sid)); return null; }
  return { sid, hash: sess.hash, sub };
}

export const AUTH = {
  en: {
    mailSubject: "Your FitMePlan log-in link", mailTitle: "Log in to FitMePlan",
    mailLead: "This link works once and expires in 15 minutes.",
    mailBtn: "Log in", mailIgnore: "If you didn't ask to log in, ignore this email. Nobody can log in without this link.",
    mailFooter: "You're receiving this because someone asked to log in to FitMePlan with this address.",
    pageTitle: "Log in to FitMePlan", pageBody: "Tap the button to finish logging in on this device.", pageBtn: "Log in",
    expiredTitle: "This log-in link has expired", expiredBody: (u: string) => `Links work once and for 15 minutes. <a href="${u}" style="color:#2e6b4f;">Get a new link</a>.`,
  },
  pt: {
    mailSubject: "O teu link de acesso ao FitMePlan", mailTitle: "Entrar no FitMePlan",
    mailLead: "Este link só funciona uma vez e expira em 15 minutos.",
    mailBtn: "Entrar", mailIgnore: "Se não pediste para entrar, ignora este email. Ninguém consegue entrar sem este link.",
    mailFooter: "Recebes este email porque alguém pediu para entrar no FitMePlan com este endereço.",
    pageTitle: "Entrar no FitMePlan", pageBody: "Carrega no botão para terminares a entrada neste dispositivo.", pageBtn: "Entrar",
    expiredTitle: "Este link de acesso expirou", expiredBody: (u: string) => `Os links funcionam uma vez e durante 15 minutos. <a href="${u}" style="color:#2e6b4f;">Pede um novo link</a>.`,
  },
  br: {
    mailSubject: "Seu link de acesso ao FitMePlan", mailTitle: "Entrar no FitMePlan",
    mailLead: "Este link funciona uma vez só e expira em 15 minutos.",
    mailBtn: "Entrar", mailIgnore: "Se você não pediu para entrar, ignore este e-mail. Ninguém consegue entrar sem este link.",
    mailFooter: "Você está recebendo este e-mail porque alguém pediu para entrar no FitMePlan com este endereço.",
    pageTitle: "Entrar no FitMePlan", pageBody: "Toque no botão para terminar de entrar neste dispositivo.", pageBtn: "Entrar",
    expiredTitle: "Este link de acesso expirou", expiredBody: (u: string) => `Os links funcionam uma vez só e por 15 minutos. <a href="${u}" style="color:#2e6b4f;">Peça um novo link</a>.`,
  },
};

export const loginPath = (siteUrl: string, lang: Lang) => `${siteUrl}${lang === "en" ? "" : "/" + lang}/login/`;
export const accountPath = (siteUrl: string, lang: Lang) => `${siteUrl}${lang === "en" ? "" : "/" + lang}/account/`;

export function renderLoginEmail(siteUrl: string, url: string, lang: Lang = "en") {
  const a = AUTH[lang];
  const inner = hero(siteUrl, lang, { title: a.mailTitle, lead: a.mailLead, btn: { url, label: a.mailBtn } });
  const text = `${a.mailTitle}\n\n${a.mailLead}\n\n${a.mailBtn}: ${url}\n\n${a.mailIgnore}`;
  return { subject: a.mailSubject, html: shell(inner, `${a.mailIgnore} ${a.mailFooter}`, lang, a.mailLead), text };
}

// ---------- Nutritionist applications (/workwithus/nutri/) ----------
// Kept apart from the subscribers so the daily emails never touch them. Deleted after APPLICATION_KEEP_DAYS.
export function applications() {
  return getStore({ name: "fitme-applications", region: "eu-central-1", consistency: "strong" });
}
export const APPLICATION_KEEP_DAYS = 180;
export type Application = {
  firstName: string; lastName: string; email: string; phone: string; crn: string; qualifications: string;
  createdAt: string; updatedAt?: string; consentAt: string; consentText: string;
  src?: Subscriber["src"]; country?: string;
};

export async function purgeApplications(now = Date.now()) {
  const store = applications();
  const { blobs } = await store.list({ prefix: "app/" });
  let n = 0;
  for (const { key } of blobs) {
    const a = (await store.get(key, { type: "json" })) as Application | null;
    if (a && now - Date.parse(a.updatedAt || a.createdAt) > APPLICATION_KEEP_DAYS * 864e5) { await store.delete(key); n++; }
  }
  return n;
}

// To the applicant: we got it, and what happens next.
export function renderApplicationReply(siteUrl: string) {
  const title = "Recebi sua candidatura";
  const lead = "Obrigado por querer melhorar o conteúdo do FitMePlan. Vou ler com calma e, se fizer sentido para nós dois, falo com você por WhatsApp ou e-mail.";
  const c = COLORS;
  const inner = hero(siteUrl, "br", { title, lead })
    + `<tr><td class="b" style="padding:28px 20px 0;font-size:17px;line-height:1.55;color:${c.ink};">Enquanto isso, dê uma olhada no que já está no site: <a href="${esc(siteUrl)}/br/guias/" style="color:${c.accent};">os guias</a> e <a href="${esc(siteUrl)}/br/receitas/" style="color:${c.accent};">as receitas</a>. Se quiser mandar um texto seu ou contar mais alguma coisa, é só responder este e-mail. Ele chega direto para mim.<br><br>Moreno</td></tr>`;
  const footer = `Você recebeu este e-mail porque se candidatou em fitmeplan.com. Não foi você? Responda este e-mail e apagamos os dados.`;
  return { subject: title, html: shell(inner, footer, "br", lead), text: `${title}\n\n${lead}\n\nGuias: ${siteUrl}/br/guias/\nReceitas: ${siteUrl}/br/receitas/\n\nMoreno\n\n${footer}` };
}

// To FitMePlan: everything the applicant wrote. Reply-To is the applicant.
export function renderApplicationNotice(siteUrl: string, a: Application) {
  const c = COLORS, name = `${a.firstName} ${a.lastName}`;
  const wa = a.phone.replace(/\D/g, "");
  const from = a.src ? [a.src.source, a.src.campaign, a.src.content].filter(Boolean).join(" / ") : "";
  const rows: [string, string, string?][] = [["Email", a.email, `mailto:${a.email}`], ["Phone / WhatsApp", a.phone, `https://wa.me/${wa.length <= 11 ? "55" + wa : wa}`], ["CRN", a.crn], ["Came from", from || "no campaign label"]];
  const inner = hero(siteUrl, "en", { title: esc(name), lead: "New nutritionist application. Reply to this email to answer directly." })
    + `<tr><td class="b" style="padding:28px 20px 0;font-size:17px;line-height:1.55;color:${c.ink};">${rows.map(([k, v, u]) => `<p style="margin:0 0 12px;"><span style="color:${c.muted};">${k}</span><br>${u ? `<a href="${esc(u)}" style="color:${c.accent};">${esc(v)}</a>` : esc(v)}</p>`).join("")}<p style="margin:0;"><span style="color:${c.muted};">Qualifications</span><br>${esc(a.qualifications).replace(/\n/g, "<br>")}</p></td></tr>`;
  const footer = `Check the registration on the CRN's public register before you agree anything. Applications are deleted after ${APPLICATION_KEEP_DAYS} days.`;
  return { subject: `Nutritionist application: ${name}`, html: shell(inner, footer, "en"), text: `${name}\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nQualifications:\n${a.qualifications}\n\n${footer}` };
}
