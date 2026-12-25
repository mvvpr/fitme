// POST /api/apply — nutritionist application from /workwithus/nutri/: stores it, emails Fitmeplan, and replies to the applicant.
import type { Config, Context } from "@netlify/functions";
import "../../public/email-check.js";
import { applications, sha256, mailConfig, sendMail, renderApplicationReply, renderApplicationNotice, cleanSrc, countryOf, type Application } from "../lib/core.mts";

const CONSENT_TEXT = "Concordo que o Fitmeplan guarde estes dados por até 6 meses para avaliar minha candidatura e falar comigo. (2026-12-24)";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const line = (v: unknown, max: number) => (typeof v === "string" ? v : "").replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max);

export default async (req: Request, context: Context) => {
  const bad = (error: string, extra = {}) => Response.json({ ok: false, error, ...extra }, { status: 400 });
  let i: any;
  try { i = await req.json(); } catch { return bad("bad_request"); }
  if (typeof i?.website === "string" && i.website) return Response.json({ ok: true }); // honeypot

  const firstName = line(i?.firstName, 60), lastName = line(i?.lastName, 80), crn = line(i?.crn, 40), phone = line(i?.phone, 30);
  const email = line(i?.email, 254).toLowerCase();
  const qualifications = (typeof i?.qualifications === "string" ? i.qualifications : "").replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ").trim().slice(0, 3000);
  const digits = phone.replace(/\D/g, "");
  if (!firstName) return bad("firstName");
  if (!lastName) return bad("lastName");
  if (!EMAIL_RE.test(email)) return bad("email");
  const suggest = i?.typoOk === true ? null : (globalThis as any).FITME_EMAIL_CHECK?.suggest(email);
  if (suggest) return bad("typo", { suggest });
  if (digits.length < 10 || digits.length > 15) return bad("phone");
  if (!/\d{3,}/.test(crn.replace(/\D/g, ""))) return bad("crn");
  if (qualifications.length < 10) return bad("qualifications");
  if (i?.consent !== true) return bad("consent");

  const store = applications(), key = "app/" + (await sha256(email)), now = new Date().toISOString();
  const before = (await store.get(key, { type: "json" })) as Application | null;
  const a: Application = {
    firstName, lastName, email, phone, crn, qualifications, createdAt: before?.createdAt || now, ...(before ? { updatedAt: now } : {}),
    consentAt: now, consentText: CONSENT_TEXT, src: before?.src || cleanSrc(i?.src), country: before?.country || countryOf(context),
  };
  await store.setJSON(key, a);

  // The application is saved, so a mail problem never shows the applicant an error.
  const cfg = mailConfig();
  if (cfg) {
    const siteUrl = context.site.url || new URL(req.url).origin;
    const owner = Netlify.env.get("OWNER_EMAIL") || "morenopribeiro@gmail.com";
    const jobs = [sendMail(cfg, { to: owner, ...renderApplicationNotice(siteUrl, a), tag: "application-notice", replyTo: email })];
    // One automatic reply per address, however often the form is sent.
    if (!before) jobs.push(sendMail(cfg, { to: email, ...renderApplicationReply(siteUrl), tag: "application-reply", firstName, lang: "br", replyTo: owner }));
    for (const r of await Promise.allSettled(jobs)) if (r.status === "rejected") console.error("application mail failed", r.reason);
  } else console.error("application saved, mail not configured");
  return Response.json({ ok: true });
};

export const config: Config = {
  path: "/api/apply",
  method: "POST",
  rateLimit: { windowLimit: 6, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
