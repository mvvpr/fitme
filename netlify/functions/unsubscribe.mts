// /api/unsubscribe?u=TOKEN
// GET shows a confirm button (so link scanners can't unsubscribe people); POST deletes the subscriber.
// POST also serves RFC 8058 one-click unsubscribe from mail clients (List-Unsubscribe-Post).
import type { Config, Context } from "@netlify/functions";
import { subscribers, subKey, tokKey, unsKey, clkKey, actKey, swpKey, deleteListData, htmlPage, esc, sitePath, T, asLang, type Subscriber } from "../lib/core.mts";

export default async (req: Request, context: Context) => {
  const siteUrl = context.site.url || new URL(req.url).origin;
  const token = new URL(req.url).searchParams.get("u") || "";
  const store = subscribers();
  const hash = /^[a-f0-9]{48}$/.test(token) ? ((await store.get(unsKey(token))) as string | null) : null;

  const sub = hash ? ((await store.get(subKey(hash), { type: "json" })) as Subscriber | null) : null;
  const lang = sub?.lang ? asLang(sub.lang) : asLang(new URL(req.url).searchParams.get("l"));
  const t = T[lang];

  if (req.method === "GET") {
    if (!hash) return htmlPage(siteUrl, t.notSubTitle, `<p style="line-height:1.55;color:#4f5953;">${t.notSubBody}</p>`, 200, lang);
    return htmlPage(siteUrl, t.stopTitle,
      `<p style="line-height:1.55;color:#4f5953;margin:0 0 18px;">${t.stopBody}</p>
<form method="post" action="/api/unsubscribe?u=${esc(token)}${lang !== "en" ? "&l=" + lang : ""}"><button type="submit" style="background:#2e6b4f;color:#fff;border:0;border-radius:999px;padding:16px 30px;font-family:inherit;font-size:17px;font-weight:600;cursor:pointer;">${t.stopBtn}</button></form>`, 200, lang);
  }

  if (hash) {
    if (sub?.confirmToken) await store.delete(tokKey(sub.confirmToken));
    if (sub?.usedToken) await store.delete(tokKey(sub.usedToken));
    if (sub?.clickToken) await store.delete(clkKey(sub.clickToken));
    await store.delete(actKey(hash)); // email click history goes with the rest
    await store.delete(swpKey(hash)); // today's menu swap, if any
    await deleteListData(store, hash, sub); // shopping-list ticks, own items and list link
    await store.delete(subKey(hash));
    await store.delete(unsKey(token));
  }
  // One-click requests from mail clients just need a 200.
  if ((req.headers.get("content-type") || "").includes("application/x-www-form-urlencoded")) {
    const body = await req.text();
    if (body.includes("List-Unsubscribe=One-Click")) return new Response("Unsubscribed", { status: 200 });
  }
  return htmlPage(siteUrl, t.doneTitle, `<p style="line-height:1.55;color:#4f5953;">${t.doneBody(sitePath(siteUrl, lang) + "#meals")}</p>`, 200, lang);
};

export const config: Config = { path: "/api/unsubscribe", method: ["GET", "POST"] };
