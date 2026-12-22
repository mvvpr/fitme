// Sign in with Google: checks the ID token the button hands to the page (signature, audience, issuer, expiry).
// The client ID is public. No client secret is used or needed.
export const GOOGLE_CLIENT_ID = "143820294724-7f6kri99au0vs3umun8baiapi7gdjrff.apps.googleusercontent.com";
const CERTS = "https://www.googleapis.com/oauth2/v3/certs";
const SKEW = 60; // seconds of clock difference allowed

let cache: { keys: any[]; until: number } | null = null;
async function googleKeys(fresh = false): Promise<any[]> {
  if (!fresh && cache && cache.until > Date.now()) return cache.keys;
  const res = await fetch(CERTS);
  if (!res.ok) throw new Error(`google certs ${res.status}`);
  const age = Number((res.headers.get("cache-control") || "").match(/max-age=(\d+)/)?.[1] || 3600);
  cache = { keys: ((await res.json()) as any).keys || [], until: Date.now() + age * 1000 };
  return cache.keys;
}
const bytes = (s: string) => new Uint8Array(Buffer.from(s, "base64url"));
const parse = (s: string) => JSON.parse(Buffer.from(s, "base64url").toString("utf8"));

// trusted = Google runs this mailbox (Gmail, or a Workspace domain), so the token alone proves who owns the address.
// For any other address Google only checked it once, maybe years ago: the caller must still email a link.
export type GoogleUser = { email: string; trusted: boolean };

// The verified user, or null if the token isn't valid. Throws only if Google's keys can't be loaded.
export async function verifyGoogle(credential: unknown): Promise<GoogleUser | null> {
  if (typeof credential !== "string" || credential.length > 4096) return null;
  const parts = credential.split(".");
  if (parts.length !== 3) return null;
  let head: any, claims: any;
  try { head = parse(parts[0]); claims = parse(parts[1]); } catch { return null; }
  if (head?.alg !== "RS256" || typeof head.kid !== "string" || !claims) return null;
  const now = Date.now() / 1000;
  if (claims.aud !== GOOGLE_CLIENT_ID) return null;
  if (claims.iss !== "https://accounts.google.com" && claims.iss !== "accounts.google.com") return null;
  if (!(Number(claims.exp) > now - SKEW) || Number(claims.iat) > now + SKEW * 5) return null;

  const find = (keys: any[]) => keys.find((k) => k.kid === head.kid && k.kty === "RSA");
  const jwk = find(await googleKeys()) || find(await googleKeys(true));
  if (!jwk) return null;
  const alg = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" };
  const key = await crypto.subtle.importKey("jwk", { kty: "RSA", n: jwk.n, e: jwk.e }, alg, false, ["verify"]);
  if (!(await crypto.subtle.verify(alg, key, bytes(parts[2]), new TextEncoder().encode(`${parts[0]}.${parts[1]}`)))) return null;

  const email = String(claims.email || "").trim().toLowerCase();
  if (claims.email_verified !== true || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) return null;
  return { email, trusted: email.endsWith("@gmail.com") || (typeof claims.hd === "string" && claims.hd !== "") };
}

// Only the site's own scripts can send JSON here (other sites would need a CORS preflight, which is never granted).
export const isJson = (req: Request) => /^application\/json\b/i.test(req.headers.get("content-type") || "");
