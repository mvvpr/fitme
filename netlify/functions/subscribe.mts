// POST /api/subscribe — store a pending subscriber and send a double opt-in email.
// With a Google credential for a Gmail or Workspace address, the address is already proven: the subscription is active at
// once, no confirmation email, and the person is logged in. The consent box is still required.
import type { Config, Context } from "@netlify/functions";
import "../../public/email-check.js";
import { subscribers, sha256, subKey, tokKey, unsKey, newToken, validTimeZone, mailConfig, sendMail, renderConfirmEmail, sendMetaEvents, sendPinterestEvents, requestUser, FBP_RE, FBC_RE, EPIK_RE, EVENT_ID_RE, asLang, cleanProts, cleanSrc, countryOf, currentUser, renderPlanUpdatedEmail, sitePath, sessKey, sessionHeaders, SESSION_TTL_MS, type Subscriber } from "../lib/core.mts";
import { verifyGoogle, isJson, type GoogleUser } from "../lib/google.mts";

const CONSENT_TEXT = "I agree to receive a daily meal-plan email from FitMe. I can unsubscribe at any time. (privacy policy version 2026-11-13; form text 2026-12-26)";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Why a sign-up was turned away, for the function log. The reason and page language only: never the email.
const reject = (error: string, lang?: unknown, extra: Record<string, unknown> = {}) => {
  console.log(`signup_rejected reason=${error} lang=${asLang(lang)}`);
  return Response.json({ ok: false, error, ...extra }, { status: 400 });
};

export default async (req: Request, context: Context) => {
  let input: any;
  try { input = await req.json(); } catch { return reject("bad_request"); }

  let google: GoogleUser | null = null;
  if (input?.credential) {
    if (!isJson(req)) return reject("bad_request");
    try { google = await verifyGoogle(input.credential); } catch (err) { console.error("google keys failed", err); }
    if (!google) return Response.json({ ok: false, error: "google_failed" }, { status: 401 });
  }
  const proven = !!google?.trusted;

  const email = google ? google.email : String(input?.email || "").trim().toLowerCase();
  // Probable typo (gmial.com, .comi, mail.com…): send the suggestion back unless the visitor chose to keep what they typed.
  const suggestion = google || input?.typoOk === true ? null : (globalThis as any).FITME_EMAIL_CHECK?.suggest(email);
  if (suggestion) return reject("typo", input?.lang, { suggest: suggestion });
  if (!EMAIL_RE.test(email) || email.length > 254) return reject("invalid_email", input?.lang);
  if (typeof input?.website === "string" && input.website) return Response.json({ ok: true }); // honeypot

  const intake = Math.round(Number(input?.intake));
  const prot = Math.round(Number(input?.prot));
  if (!(intake >= 1000 && intake <= 6000)) return reject("invalid_intake", input?.lang);
  const settings = {
    tz: validTimeZone(input?.tz) ? input.tz : "Europe/Lisbon",
    intake,
    prot: prot >= 40 && prot <= 400 ? prot : Math.round(intake * 0.3 / 4),
    units: input?.units === "imperial" ? "imperial" as const : "metric" as const,
    lang: asLang(input?.lang),
    diet: input?.diet === "veg" ? "veg" as const : "all" as const,
    prots: cleanProts(input?.prots),
  };

  // Meta measurement context: present only if the visitor accepted Meta cookies on the site.
  const m = input?.meta && typeof input.meta === "object" ? input.meta : null;
  const meta = m && EVENT_ID_RE.test(String(m.event_id || ""))
    ? {
        event_id: String(m.event_id),
        fbp: typeof m.fbp === "string" && FBP_RE.test(m.fbp) ? m.fbp : undefined,
        fbc: typeof m.fbc === "string" && FBC_RE.test(m.fbc) ? m.fbc : undefined,
        epik: typeof m.epik === "string" && EPIK_RE.test(m.epik) ? m.epik : undefined,
        url: typeof m.url === "string" ? m.url.split("#")[0].slice(0, 500) : undefined,
        placement: ["plan", "meals-top", "meals-bottom"].includes(m.placement) ? m.placement : undefined,
      }
    : null;

  const cfg = mailConfig();
  if (!cfg) return Response.json({ ok: false, error: "not_configured" }, { status: 503 });

  const store = subscribers();
  const hash = await sha256(email);
  const existing = (await store.get(subKey(hash), { type: "json" })) as Subscriber | null;
  const now = new Date().toISOString();

  // Agreeing is needed once: a new address (or one that never confirmed) must tick the box.
  if (input?.consent !== true && existing?.status !== "active") return reject("consent_required", input?.lang);

  // Logs the person in along with the answer; only for an address Google has proven.
  const respond = async (body: Record<string, unknown>, lang: Subscriber["lang"]) => {
    if (!proven) return Response.json(body);
    const sid = newToken();
    await store.setJSON(sessKey(sid), { hash, exp: Date.now() + SESSION_TTL_MS });
    return new Response(JSON.stringify(body), { headers: sessionHeaders({ "content-type": "application/json", "cache-control": "no-store" }, sid, asLang(lang)) });
  };

  // Already confirmed once: apply the recalculated plan straight away, no new confirmation or consent needed.
  // If the request isn't from that person's own logged-in session, email them a short notice so a change they
  // didn't make doesn't go unnoticed.
  if (existing?.status === "active") {
    if (existing.confirmToken) await store.delete(tokKey(existing.confirmToken));
    // The language is an account setting (changed on /account/), so recalculating on another language's page keeps it.
    settings.lang = asLang(existing.lang || settings.lang);
    await store.setJSON(subKey(hash), { ...existing, ...settings, pending: null, confirmToken: null, planUpdatedAt: now });
    const me = await currentUser(req);
    if (!proven && !(me && me.hash === hash)) {
      const siteUrl = context.site.url || new URL(req.url).origin;
      const notice = sendMail(cfg, { to: existing.email, ...renderPlanUpdatedEmail(siteUrl, settings), tag: "plan-updated", firstName: existing.profile?.firstName, lang: settings.lang }).catch((err) => console.error("plan notice failed", err));
      if (typeof (context as any).waitUntil === "function") (context as any).waitUntil(notice); else await notice;
    }
    return respond({ ok: true, applied: true }, settings.lang);
  }

  // Throttle repeat confirmation emails to the same address.
  if (!proven && existing?.lastConfirmMailAt && Date.now() - Date.parse(existing.lastConfirmMailAt) < 2 * 60 * 1000) {
    return Response.json({ ok: true });
  }

  // A repeat sign-up keeps its link, so every confirmation email they have works.
  if (proven && existing?.confirmToken) await store.delete(tokKey(existing.confirmToken));
  const confirmToken = proven ? null : existing?.confirmToken || newToken();

  const metaKeep = meta ? { fbp: meta.fbp, fbc: meta.fbc, epik: meta.epik, url: meta.url } : null;
  const record: Subscriber = {
        email,
        status: proven ? "active" : "pending",
        ...settings,
        pending: null,
        confirmToken,
        unsubToken: existing?.unsubToken || newToken(),
        createdAt: existing?.createdAt || now,
        // A repeat sign-up before confirming doesn't restart the reminders (2 at most per address).
        ...(existing?.reminders ? { reminders: existing.reminders, lastReminderAt: existing.lastReminderAt } : {}),
        consentAt: now,
        consentText: CONSENT_TEXT,
        ...(proven ? { confirmedAt: now, confirmedVia: "google" as const } : { lastConfirmMailAt: now }),
        meta: proven ? null : metaKeep, // only kept until the confirmation is reported
        src: existing?.src || cleanSrc(input?.src),
        country: existing?.country || countryOf(context),
      };

  await store.setJSON(subKey(hash), record);
  if (confirmToken) await store.set(tokKey(confirmToken), hash);
  await store.set(unsKey(record.unsubToken), hash);

  const siteUrl = context.site.url || new URL(req.url).origin;
  if (confirmToken) {
  const confirmUrl = `${siteUrl}/api/confirm?t=${confirmToken}${settings.lang && settings.lang !== "en" ? "&l=" + settings.lang : ""}`;
  const mail = renderConfirmEmail(siteUrl, confirmUrl, false, settings.lang);
  try {
    await sendMail(cfg, { to: email, ...mail, tag: "confirm", firstName: existing?.profile?.firstName, lang: settings.lang });
  } catch (err) {
    console.error("confirm email failed", err);
    return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
  }
  // Lead: a brand-new address only (not a settings update or a repeat sign-up before confirming), same event_id as the
  // browser Pixel event. The response says whether it was a lead, so the browser fires its copy only then.
  const isLead = !existing;
  if (meta && isLead) {
    const leadUrl = meta.url && meta.url.startsWith(siteUrl) ? meta.url : siteUrl;
    const who = requestUser(req, context);
    const leadData = { content_name: "Daily meal plan email", ...(meta.placement ? { content_category: meta.placement } : {}) };
    const send = Promise.all([
      sendMetaEvents([{ event_name: "Lead", event_id: meta.event_id, event_source_url: leadUrl, user_data: { em: hash, external_id: hash, fbp: meta.fbp, fbc: meta.fbc, ...who }, custom_data: leadData }]),
      sendPinterestEvents([{ event_name: "Lead", event_id: meta.event_id, event_source_url: leadUrl, user_data: { em: hash, external_id: hash, click_id: meta.epik, ...who }, custom_data: leadData }]),
    ]);
    if (typeof (context as any).waitUntil === "function") (context as any).waitUntil(send); else await send;
  }
  // Signing up with Google is also the confirmation, so report it here (confirm.mts does it for the emailed link).
  // The cookie ids are the ones kept at the first sign-up if this one came without them.
  const ids = meta || existing?.meta;
  if (proven && ids) {
    const crId = `cr_${hash.slice(0, 32)}`, crUrl = sitePath(siteUrl, settings.lang), who = requestUser(req, context);
    const crData = { content_name: "Daily meal plan email", status: "confirmed" };
    const send = Promise.all([
      sendMetaEvents([{ event_name: "CompleteRegistration", event_id: crId, event_source_url: crUrl, user_data: { em: hash, external_id: hash, fbp: ids.fbp, fbc: ids.fbc, ...who }, custom_data: crData }]),
      sendPinterestEvents([{ event_name: "CompleteRegistration", event_id: crId, event_source_url: crUrl, user_data: { em: hash, external_id: hash, click_id: ids.epik, ...who }, custom_data: crData }]),
    ]);
    if (typeof (context as any).waitUntil === "function") (context as any).waitUntil(send); else await send;
  }
  return respond({ ok: true, lead: isLead, ...(proven ? { active: true } : {}) }, settings.lang);
};

export const config: Config = {
  path: "/api/subscribe",
  method: "POST",
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
