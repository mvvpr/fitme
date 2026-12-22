// POST /api/google { credential, lang } — log in with the Google button on /login/.
// Gmail and Workspace addresses are logged in at once. For other addresses Google doesn't run the mailbox, so the page
// is told to use the usual emailed link instead ({ ok: false, error: "use_link", email }).
import type { Config, Context } from "@netlify/functions";
import { subscribers, sha256, subKey, sessKey, newToken, SESSION_TTL_MS, sessionHeaders, accountPath, asLang, type Subscriber } from "../lib/core.mts";
import { verifyGoogle, isJson, type GoogleUser } from "../lib/google.mts";

const fail = (error: string, status: number, extra = {}) => Response.json({ ok: false, error, ...extra }, { status });

export default async (req: Request, context: Context) => {
  if (!isJson(req)) return fail("bad_request", 400);
  let input: any;
  try { input = await req.json(); } catch { return fail("bad_request", 400); }
  let user: GoogleUser | null;
  try { user = await verifyGoogle(input?.credential); } catch (err) { console.error("google keys failed", err); return fail("google_down", 502); }
  if (!user) return fail("invalid_google", 401);
  if (!user.trusted) return fail("use_link", 409, { email: user.email });

  const store = subscribers();
  const hash = await sha256(user.email);
  const sub = (await store.get(subKey(hash), { type: "json" })) as Subscriber | null;
  if (!sub) return fail("no_account", 404, { email: user.email });

  const sid = newToken();
  await store.setJSON(sessKey(sid), { hash, exp: Date.now() + SESSION_TTL_MS });
  const lang = asLang(sub.lang || input?.lang);
  return new Response(JSON.stringify({ ok: true, to: accountPath("", lang) }), {
    headers: sessionHeaders({ "content-type": "application/json", "cache-control": "no-store" }, sid, lang),
  });
};

export const config: Config = {
  path: "/api/google",
  method: "POST",
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
