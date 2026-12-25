<p align="center"><img src="brand/fitme-logo-light.svg" alt="Fitmeplan" height="64"></p>

# Fitmeplan

A calorie-deficit weight loss calculator. Enter your details and a daily deficit to see when you could reach your goal weight.

## Features

- Basal (BMR) and maintenance calories from the Mifflin-St Jeor equation and your activity level
- Two plan modes: **Same intake** (loss slows as maintenance drops) and **Same deficit** (intake steps down)
- Three paces (slow, recommended, faster) with deficits suggested by age and body weight; the plan assumes the user follows it every day
- Week-by-week table under "How we calculated this"
- Safety flags for very low intake, fast loss rates and low goal BMI
- Weekly high-protein meal plan: 4 meals a day (breakfast, lunch, snack, dinner) with ingredients and method, portions scaled to the user's intake, plus a weekly shopping list. The week rotates a small pool (`POOL` in `meals.js`): 3 breakfasts, 4 mains that serve as lunch or dinner (tonight's dinner is tomorrow's lunch) and 2 snacks, sharing ingredients so the shopping list stays at about 27 items
- English, European Portuguese (`/pt/`) and Brazilian Portuguese (`/br/`): interface, recipes, shopping list and emails
- Brazilian recipe pages carry their own words from `scripts/recipes-br-extra.mjs` (keyed by recipe img): a Brazil-specific intro, tips, a storage note (Para a marmita / Para levar) and three questions rendered as a section plus FAQPage structured data. This keeps `/br/` pages from reading as near-copies of `/pt/` (Google had crawled them and left them out of the index). Every recipe needs an entry; the build fails without one
- Language is an account setting: there is no language switch in the site headers. Logged-out visitors get the language of their browser on the homepage (no country routing); direct links to `/pt/` and `/br/` pages open as linked. Logged-in users choose it on `/account/` (POST `/api/me` `{action:"lang"}`, saved as the subscriber's `lang`), and it drives everything: emails, the account, list, swap and log-in pages, and every public page. The server keeps the readable cookie `fm_lang` in step, set on log-in, on confirmation, on every `/api/me` GET and on change, and cleared on log-out. `track.js` sends a page with a different language to its version listed in `<link rel="alternate" hreflang>`. Crawlers never carry the cookie, so `/pt/` and `/br/` stay indexed as they are. Recalculating on another language's page keeps the account language
- The questions come one at a time in five short steps: woman or man (one tap moves on), body today (age, height, weight, with a kg / lb switch in English), goal weight (with a live "About 6 months" estimate; before the day question it assumes a lightly active day), a normal day (four cards, one tap moves on) and proteins (pick 2 or more). One "1 of 5" bar runs from the first to the last. Then comes the plan. New visitors start with empty fields; each field gets a tick once its value is valid. The meals page can reopen the protein step, which then returns to the meals
- Start screen: headline, one line, one button and cut-out photos of six real Fitmeplan dishes (`public/img/home/plate-*.webp`) that take turns every 1.5 s in the same spot (tap the plate to pause; still for reduced motion) on solid brand green. The calculator pages get `<body class="calc">` from the build: same markup, light background, no plate. Returning visitors with a plan skip it without a green flash (`html.returning`, set in `<head>`)
- A small menu (Calculator, Recipes, Guides) sits in the header of the homepage, the calculator pages and every built page. On the app it shows on the start screen and the meals page only and makes way for the step bar
- Protein picks are strict: lunches and dinners only use picked proteins. A template with no version for the picks is filled with a dish from another template or the other menu (`templateChoice` in `meals.js`)
- The plan sits on green: goal date first, a line going down from today's weight to the goal (drawn from the real weekly projection), then calories and protein. Everything else is folded under "How we calculated this". Motion is skipped for reduced-motion users
- The meals page: day tabs, breakfast, one green sign-up box (`data-box="meals-top"`), the other meals. An "Email me this plan" bar at the bottom of the screen shows whenever that box is out of view
- Light and dark themes

- Daily meal-plan email at 07:00 and a weekly shopping-list email on Saturdays at 08:00, in each subscriber's time zone and language; double opt-in, one-click unsubscribe
- Email design (`shell`, `hero`, `dayMenu`, `dayRecipes` in `netlify/lib/core.mts`): every email opens with a green block holding one headline, one line and at most one lime button. The daily email then shows the four meals with round plates, and the recipes under them. The preview line next to the subject is set with `shell(…, pre)`. Round photos are `public/img/email/round/<slug>.jpg` (264 px centre crops of `public/img/email/<slug>.jpg`): make one for every new recipe photo
- Confirmation reminders for sign-ups that haven't confirmed: reminder 1 at 24h, reminder 2 (the last) at 72h and at least 48h after the first, in the sign-up's language, by the hourly scheduled `send-reminders` (at :30 UTC). They reuse the current confirm link, add `v=r1`/`v=r2` so `/api/confirm` records which email the click came from (`confirmedVia`), and `/api/stats` reports them under `reminders`. Set `REMINDERS_OFF=1` to pause them

## Stack

- `public/`: the static site (`index.html`, shared recipe and portion logic in `meals.js`, Portuguese recipes in `meals.pt.js`, interface text in `i18n.js`, brand assets). No build step. `/pt/` is served by a rewrite in `netlify.toml`.
- `netlify/functions/`: `subscribe`, `confirm`, `unsubscribe`, `track`, `stats`, `go` (email click redirect), `list` (shopping list) and the hourly scheduled `send-daily` and `send-reminders`. Emails use the subscriber's protein picks (`prots`), falling back to `diet` for older sign-ups.
- Guides (`/guides/`, `/pt/guias/`, `/br/guias/`) and About (`/about/`, `/pt/sobre/`, `/br/sobre/`) are built by the same script from `scripts/guides-content.mjs` (Markdown subset, Article + Breadcrumb + FAQPage structured data). The homepage `.site-links` links the calorie deficit guide.
- Recipe pages (`/recipes/`, `/pt/receitas/`, `/br/receitas/`) are static HTML built by `node scripts/build-recipes.mjs` from `public/meals*.js` (numbers) and `scripts/recipes-content.mjs` + `scripts/recipes-content-2.mjs` (words per language, tips). Every plan recipe has a page (breakfasts, mains, snacks); each page shows 8 related recipes (same course first). The sitemap carries `lastmod`, kept from the previous build unless the page HTML changed. Rebuild and commit after changing either. Slugs are permanent once live. The homepage links to them quietly from the start screen (`.site-links`).
- `netlify/edge-functions/meta-locale.ts`: swaps the title, description and share (Open Graph) tags for `/pt/` and `/br/`, since crawlers don't run the page script. Share images: `public/img/og/fitmeplan-{en,pt,br}.jpg` (1200×630).
- Accounts: log in by email link, no passwords. `/login/` (and `/pt/login/`, `/br/login/`) posts to `/api/login`, which emails a one-time link (15 min) to addresses already on Fitmeplan only, and always answers ok so it never reveals who has an account. The link opens `/api/auth`, which shows a button (so email link scanners can't use the token up); its POST starts a 30-day session in the HttpOnly cookie `fm_s` (`sess/<sid>` in Blobs) and goes to `/account/`. `/api/me` returns the logged-in user's details; POST `{action:"logout"}` ends the session. Unsubscribing deletes the record, which also ends any session. The account page also has an optional profile (first/last name, mobile in international format, a social profile link, and interest in a Fitness Coach / a personalised plan), saved with POST `{action:"profile"}` and counted in `/api/stats` under `profiles`. The mobile number is not used for contact. On `/account/`, users can change only their protein picks (POST `{action:"plan", plan:{prots}}`); calories and protein come from the calculator. Recalculating on the homepage with an address that has already confirmed applies the new plan straight away, logged in or not, with no new confirmation or consent box (`/api/subscribe` answers `applied: true`); when the request isn't from that person's own logged-in session, they get a short "your plan was updated" email. Logged-in confirmed users see their email filled in and no consent box. New or never-confirmed addresses still tick the box and confirm. Clicking the confirmation link also logs the person in (it proves the address) and opens `/account/?welcome=1`, which shows a short welcome; the daily and Saturday emails link to the account page in the footer.
- Log in, account and shopping list pages share `public/account.css`. Account: green block (calories, protein, list button), protein tiles as in the app (Save shows only after a change), interest boxes, personal details folded, language switches on tap
- Continue with Google (Google Identity Services, Google Cloud project `fitmeplan`): `public/google.js` draws the button on `/login/` and in the sign-up box; `netlify/lib/google.mts` checks the ID token (public client ID, no secret). Gmail and Workspace addresses count as proven: `/api/google` logs them in, `/api/subscribe` with a `credential` makes them active at once with no confirmation email (`confirmedVia: "google"`, consent box still required). Other addresses get the usual emailed link. Hidden in in-app browsers, where Google refuses its login. A new domain must be added under Authorised JavaScript origins
- Email click tracking (first-party): links in the daily and Saturday emails (full week / shopping list, account, recalculate) go through `/api/go?c=<clickToken>&k=<kind>&to=<path>` on fitmeplan.com. It redirects (302) to a path on this site only (anything else goes to `/`) and records the click in `act/<hash>` as clicks per day and link kind (`week`, `shop`, `account`, `recalc`, `list`, `swap`, plus `swapped` counted by `/api/swap`), kept for 120 days (older days are dropped on each click and after each daily send). Link scanners and crawlers (by user agent) are redirected but not counted. Each subscriber gets a `clickToken` (lookup `clk/<token>`) the first time a tracked email is sent; emails without one keep plain links. Confirm, log-in and unsubscribe links are never wrapped. Unsubscribing deletes `clk/` and `act/` with the record. `/api/stats` reports totals under `clicks`. Mailgun's own click tracking stays off; opens are still tracked by Mailgun.
- Shopping list: `/account/list/` (and `/pt/…`, `/br/…`) shows the week's list from `M.shoppingList` (aisles, extras, the user's own items) as a tap-to-tick checklist: ticked items drop to the bottom of their aisle, progress bar, "Hide ticked", "Start over", "Keep screen on" (Screen Wake Lock). Ticks are applied on the phone first and queued in local storage, then synced to `/api/list` (works with bad signal). `/api/list` accepts the log-in session or the list token from the Saturday email (`?k=` on the page, sent as `x-list-key`): the token only opens the list and ticks; adding/removing own items needs a log-in. Storage: `ltk/<hash>/<saturday>` (ticks per shopping week, Saturday to Friday in the user's time zone, kept 14 days), `lown/<hash>` (own items, max 40), `lst/<token>` (list link). Unsubscribing deletes all of it. The account page links to the list.
- Swap today's menu: the daily email links to `/api/swap?c=<clickToken>` (via `/api/go`, kind `swap`). GET shows a page and never changes anything (link scanners); its POST (`do=swap`) picks another day's menu at random from every day of Menu A and Menu B (`M.buildDay(..., menu)` with `'A'` or `'B'`), skipping days with the same dishes as the one showing or today's original, sized to the subscriber's calories and protein and their protein picks. `do=reset` goes back to the original. The swap is kept in `swp/<hash>` for the subscriber's local date only, so tomorrow's email is back to the plan. The page lists anything not on this week's shopping list. Swaps are counted in `act/<hash>` as `swapped`. Unsubscribing deletes `swp/`.
- Menu B (`MENU_B` in `meals.js`, `menuB` in the PT/BR files): the second week of recipes. Used by the swap page now; the weekly rotation will use it too. Recipes listed in `MENU_B_PHOTOS` have real photos; the rest get `noPhoto: true` until theirs exist (add the img to the list once its files are in `public/img/meals/` and `public/img/email/`).
- Saturday email: a reminder ("Your shopping list for the week is ready", item count, "Open my list" button, tracked as `list`), with the full list printed underneath until `LIST_FALLBACK_UNTIL` in `send-daily` (the first two Saturdays). Each subscriber gets a `listToken` at their first Saturday send.
- Subscribers are stored in Netlify Blobs (store `fitme-subscribers`, EU region `eu-central-1`). Emails are sent through the Mailgun API.

## Email setup (Netlify environment variables, scope: Functions)

| Variable | Value |
|---|---|
| `MAILGUN_API_KEY` | Mailgun sending API key |
| `MAILGUN_DOMAIN` | Verified sending domain, e.g. `mg.yourdomain.com` |
| `MAILGUN_REGION` | `eu` (default) or `us` |
| `MAIL_FROM` | Optional, e.g. `Fitmeplan <plan@mg.yourdomain.com>` |

Until `MAILGUN_API_KEY` and `MAILGUN_DOMAIN` are set, sign-up shows "opens soon" and the scheduled send does nothing.

## Meta Pixel + Conversions API

- `public/track.js` shows a consent banner (EN/PT). Nothing from Meta loads and no `_fbp`/`_fbc` cookies are set until the visitor accepts; "Cookie settings" in the footers reopens the choice (declining later clears the cookies).
- Events (each browser event has an `event_id`; the server sends the same id so Meta deduplicates):
  - `PageView`: page load, Pixel + CAPI via `/api/track`
  - `ViewContent`: first time the plan is shown, Pixel + CAPI via `/api/track`
  - `Lead`: new email sign-up, Pixel + CAPI from `/api/subscribe` (hashed email)
  - `CompleteRegistration`: double opt-in confirmed, CAPI only from `/api/confirm`
  - Custom step events, once per browser session, Pixel + CAPI: `Step1_About` (1), `Step1b_Body` (1), `Step2_Goal` (2), `Step2b_Day` (2), `Step3_Plan` (3), `Step4_Proteins` (4), `Step4_Meals` (5; name kept for continuity) (custom_data: step, content_name, lang). `Step1b_Body` and `Step2b_Day` came with the four question steps. Since Dec 2026 the protein step comes before the plan, so `Step4_Proteins` fires before `Step3_Plan`; names and values are unchanged
- Google Tag Manager (`GTM-MR4N337L`) loads from `track.js` only after consent, like the Pixel; tracked events are pushed to the dataLayer with the same names (PageView, ViewContent, Step…, Lead) and their custom data as `fitme_*`. The consent key is `fitme-consent-v3` (bumped when Google, then Pinterest, was added). Don't add a Meta Pixel tag inside GTM. The Google Ads tag (`AW-18588647321`) and its Sign-up conversion are in `track.js` (fired with Lead, `transaction_id` = event id), so don't also add a Sign-up conversion tag in GTM.
- The Pixel's own history-change PageViews are off (`fbq.disablePushState`): the steps change the URL hash, and only the page-load PageView (with its server copy) should count.
- Privacy policy (EN/PT): `public/privacy.html`, served at `/privacy.html` and `/pt/privacy.html`; linked from the banner, the footers and the sign-up consent line. Unconfirmed sign-ups are deleted after 30 days by `send-daily`.
- Server events are sent only for visitors who accepted cookies. `fbp`/`fbc` are kept on the subscriber record until confirmation, then deleted.

| Variable | Value |
|---|---|
| `META_CAPI_TOKEN` | Conversions API access token from Events Manager (mark as secret). Without it, CAPI is skipped and the Pixel still works. |
| `META_PIXEL_ID` | Optional, defaults to `1320302420180623` |
| `META_TEST_EVENT_CODE` | Optional: set to the code from Events Manager → Test events while testing, then remove |
| `META_GRAPH_VERSION` | Optional, defaults to `v24.0` |

## Pinterest tag + Conversions API

- Same consent and the same `event_id`s as Meta, so Pinterest deduplicates browser and server copies. Tag id: `PIN_TAG_ID` in `public/track.js` (empty = the tag doesn't load).
- Events: `PageView` → `pagevisit`/`page_visit`, `ViewContent` → `viewcategory`/`view_category` (tag + CAPI via `/api/track`); `Lead` → `lead` (tag + CAPI from `/api/subscribe`, hashed email); `CompleteRegistration` → `signup` (CAPI only, from `/api/confirm`). Step events are not sent to Pinterest.
- The `_epik` click id (from `?epik=` on ad clicks) is sent as `click_id` and kept on the sign-up (`meta.epik`) until confirmation, like `_fbp`/`_fbc`.

| Env var | |
|---|---|
| `PINTEREST_AD_ACCOUNT_ID` | Ad account id (digits). Without it, Pinterest CAPI is skipped. |
| `PINTEREST_CAPI_TOKEN` | Conversion access token from Ads Manager → Conversions → Conversions API (mark as secret). |
| `PINTEREST_TEST` | Optional: `true` sends CAPI events to Pinterest's test mode only; remove when done |

## Brand

Logo files live in `brand/`: full logo in light and dark versions (SVG and PNG) and the app icon.

> Fitmeplan gives estimates, not medical advice.
- Recipe pages end with a share bar (built by `scripts/build-recipes.mjs`, wired by `public/share.js`): the phone's share sheet (phones only), WhatsApp, Instagram (on phones the share sheet with the recipe photo as a JPEG, so Instagram offers Stories/Feed/Direct; on computers it copies the link and offers to open Instagram), Facebook, Pinterest, X, Telegram, email and copy link. Shared links carry `utm_source=<channel>&utm_medium=share&utm_campaign=recipe`; clicks are tracked as the `Share` event (with consent).
