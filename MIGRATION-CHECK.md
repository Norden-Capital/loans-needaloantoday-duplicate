# needaloantoday.online: Next.js → Astro, check report

Branch: `astro-migration` (local only; not committed, not pushed, not deployed).
Date of check: 2026-11-15.

This is the small "-duplicate" site (8 pages, no blog). It was moved the same way as the other sites: the same Astro setup ("Next compatibility" layer), so the old pages and components stay as they were. Only this repo's own code and IDs are used.

How the check was done:
- Old site: a Next.js production build of this repo's `main` (port 3107), in a separate copy outside the repo.
- New site: `npm run build` + `PORT=4329 npm run preview`.
- Crawl of every sitemap URL, files and test URLs; layout and behaviour in a real browser, both sites side by side. GA, Clarity and LeadScout were blocked in the test browser.

## Result in one line

All pages, files, tracking, layout and behaviour match. Only difference: the new page `/unsubscribe` (section 6).

## Things the old site already does (not changed, owner may want to look)

The same on the old and new site; I kept them as they are.
1. **The site's links and SEO say `needaloantoday.ca`, not `needaloantoday.online`.** Canonical links, sitemap and robots.txt all point to needaloantoday.ca (the main site).
2. **No IndexNow key** on this site. The Search Console file is the same one as needaloantoday.ca (`google211528508b1fc7e4.html`).
3. Google Analytics and Clarity load only after the visitor's first scroll, click, key or touch (or after 5 seconds).
4. `package.json` listed `@next/third-parties`, but no code used it. It is left out (it only works with Next).

## 1. Pages, head tags, text

| Check | Result |
|---|---|
| Sitemap pages | 5 old, 5 new + `/unsubscribe` |
| Head tags + body text | **5 of 5 the same**; the only difference is where the delayed JSON-LD blocks sit in the page source. After loading, each page has the same JSON-LD blocks as before (checked in a browser). |
| Other pages (`/application-form`, `/loans`, `/resources`) and test URLs (`/does-not-exist`, …) | same status, same page |

## 2. Files

robots.txt, sitemap.xml (same lines; only the build date differs, as on every new build), site.webmanifest, favicon.ico, icon.png, icon.svg, favicon.svg, logos, partner logos, Search Console file: **same content**. Only local-server header differences (`Cache-Control`, charset).

## 3. Layout and behaviour

- **Layout:** 8 pages + the 404 page × computer (1280) + phone (390): **17 of 18 identical** to the pixel; the last one differs only by the moving countdown seconds.
- **Behaviour, same on both:** "Loans" and "Resources" menus, mobile menu, countdown bar, chatbot, home FAQ, cookie banner (Accept All saves the same choices), contact form (not sent), apply form: LeadScout starts with the same settings (checked with a fake LeadScout file; affiliate `4PrKYVa8`, sub1 `needaloantoday.online`; no application sent).
- No console errors on any tested page.

## 4. Tracking (this site's own IDs)

| Piece | ID | Result |
|---|---|---|
| Google Analytics 4 | `G-17QZPRKHPY` | ✅ same; loads after the first scroll, as before |
| Microsoft Clarity | `yeponv78gv` | ✅ same; loads after the first scroll, as before |
| JSON-LD (3 site blocks + breadcrumb on /about and /contact) | | ✅ same after load |
| LeadScout | affiliate `4PrKYVa8`, sub1 `needaloantoday.online` | ✅ same options |
| IndexNow | none on the old site | none (unchanged) |

## 5. Speed (JavaScript sent to the browser, gzip)

| Page | Old (Next) | New (Astro) |
|---|---|---|
| Home | 246 KB | 161 KB |
| /contact | 246 KB | 144 KB |
| /application-form | 248 KB | 142 KB |
| /loans | 253 KB | 140 KB |

## 6. New page: /unsubscribe

Same design as needaloantoday.ca's /unsubscribe (Art Direction: duplicates use their main site's design; mockup `LMS/design/brand-unsubscribe/needaloantoday`). **Not reviewed by the owner yet.**
- Compared with the mockup in all 5 states, computer + phone: every item in the page body has the same size and position. Only differences: the curly apostrophe in "You’re" (as on the other sites), and on phone the page is a bit shorter because this site's own footer is shorter.
- Server route: sends `host: "needaloantoday.online"` to the LMS (this site's real domain; checked with a fake LMS on this computer; nothing reached the real LMS). Bad email → 400, LMS error → "Something went wrong". Test mode without `LMS_URL` / `PROXY_SECRET`: nothing sent, 503. GET → 405.
- Head: title "Unsubscribe | NeedALoanToday"; canonical `https://needaloantoday.ca/unsubscribe` and a sitemap entry (priority 0.8, weekly, like every page in this site's sitemap), following point 1 above.
- Not tested: the real LMS (needs `LMS_URL` and `PROXY_SECRET` on Vercel; owner only).

## 7. Not checked (needs a Vercel preview deploy, owner + DevOps)

Vercel image optimizer, cache headers, the Vercel "Framework" setting (change only at launch, after the owner says yes).

## 8. What changed in the code

- Added (same as the other sites): `astro.config.mjs`, `integrations/`, `lib/compat/`, `src/`, `scripts/serve-local.mjs`.
- `lib/compat/site.ts`, `src/fonts/`, `src/styles/fonts.css`: this site's fonts and icons (from its own Next build).
- `src/pages/robots.txt.ts`, `src/pages/sitemap.xml.ts`: serve `app/robots.ts` and `app/sitemap.ts` as before.
- `public/favicon.ico`, `public/icon.png`, `public/icon.svg`: copies of the files in `app/` (served at the same URLs).
- `package.json` / lock, `tsconfig.json`, `.gitignore`.
- Unsubscribe: `app/unsubscribe/page.tsx`, `app/unsubscribe/UnsubscribeClient.tsx`, `components/unsubscribe/unsubscribe-form.tsx` (same as needaloantoday.ca), `app/api/unsubscribe/route.ts`, `lib/unsubscribe.ts`, `src/pages/api/unsubscribe.ts`, one word in `app/sitemap.ts`.
- Removed: `next.config.ts`, `eslint.config.mjs`, `postcss.config.mjs`. All other source is unchanged. `npm run check`: 0 errors, 0 warnings.

## How to open the new site locally

```bash
npm install
npm run build
PORT=4329 npm run preview
```

Then open http://localhost:4329.
