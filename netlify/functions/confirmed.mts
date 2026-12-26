// POST /api/confirmed { email } — has this address been confirmed? Asked by the "Check your email" box when the visitor comes
// back from their inbox, so the recipes also open where they signed up. Reads only; says nothing else about the address
// (typing a confirmed address in the sign-up form already gives the same answer).
import type { Config } from "@netlify/functions";
import { subscribers, sha256, subKey, type Subscriber } from "../lib/core.mts";

export default async (req: Request) => {
  let email = "";
  try { email = String((await req.json())?.email || "").trim().toLowerCase(); } catch {}
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) return Response.json({ ok: false }, { status: 400 });
  const sub = (await subscribers().get(subKey(await sha256(email)), { type: "json" })) as Subscriber | null;
  return Response.json({ ok: true, confirmed: sub?.status === "active" }, { headers: { "cache-control": "no-store" } });
};

export const config: Config = {
  path: "/api/confirmed",
  method: "POST",
  rateLimit: { windowLimit: 12, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
