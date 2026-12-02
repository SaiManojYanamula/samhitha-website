# Vercel migration notes: pending items

Branch: `migration/vercel-setup`. The site builds and runs without Lovable and
without vendor accounts. The items below must be resolved before production
cutover to `https://drsamhithaalukur.in`.

## Deployment

- Vercel: Node.js **22.x**, framework preset auto. `vercel.json` sets
  `npm ci` / `npm run build`. Nitro detects Vercel and emits `.vercel/output`
  (static assets + one SSR function).
- No environment variables are required for preview.
- Previews must use Vercel Deployment Protection.

## Pending production integrations

| Item | Current state | Needed |
| --- | --- | --- |
| Google Tag Manager | Disabled. It loads only if `VITE_GTM_ID` is set at build time. The previous container `GTM-WJ22BKX2` has unknown ownership. | Confirm the hospital owns that container or provide a hospital-owned one, then set `VITE_GTM_ID` for production only. |
| Appointment form | Backend implemented: `/api/appointments` sends HMAC-signed requests to the hospital's Apps Script, which writes to the "Samhitha - Appointment Enquiries" sheet. Until the server variables are set, the form sends nothing and says so. Success is shown only after the row is confirmed. | Follow `apps-script/README.md`: create the secret, set Script Properties, deploy the web app, set the Vercel variables, test in TEST mode, then switch to PRODUCTION with approval. Add a privacy notice near the form (medical data). |
| Analytics / Ads / Meta Pixel | None present. | Configure through the hospital's GTM if required. |

## Search Console ownership

`public/google2ac9f1ce78592fad.html` verifies a Google Search Console property
for the domain. We don't know which Google account owns it.

- If it belongs to the previous vendor, verify the domain under a
  hospital-owned account (DNS TXT record preferred).
- Remove the vendor as an owner, then delete this file.

## Photo permissions

All site images are now stored locally in `src/assets/` (byte-identical copies
of the previously Lovable-hosted files). We don't know where these images came
from or under what licence. Confirm with the hospital that it owns or is
licensed to use:

- the doctor portraits (`hero-doctor`, `about-doctor-1/2`)
- the gallery photos (`gallery-*`), which show patients, newborns and staff.
  Patient consent for public use is required.
- service and blog images (`why-*`, `cosmetic-care-02`, `blog-*`,
  `hero-newborn`)

`why-2.jpg`, `why-3.jpg` and `why-cosmetic-care.png` are not used by the site
and are kept only as an archive.

## SEO issues

- **No social share image.** The previous `og:image`/`twitter:image` was a
  Lovable-hosted screenshot of an unrelated template ("PS CLINIC",
  "Dr. Saumya Rajput"), so it has been removed. Provide an approved
  1200×630 image to place in `public/` and reference with an absolute URL.
- **Canonical / `og:url`:** these previously pointed to
  `gentle-web-sparkle.lovable.app` on the live site. They now point to
  `https://drsamhithaalukur.in/`.
- **No structured data:** add `MedicalClinic` / `Physician` JSON-LD with
  approved details.
- **Sitemap:** `lastmod` is `2026-09-06`. Update it on release.
- **Social links:** the Facebook, Instagram and LinkedIn icons link to `#`.
  Provide the real profile URLs or remove the icons.
- **Blog cards:** these do not link to articles.

## Known pre-existing (not migration) issues

- About 119 Prettier formatting errors and 6 fast-refresh warnings in existing
  files, left untouched to keep the migration diff minimal.
- `@hookform/resolvers` and other shadcn UI dependencies are installed but unused.
- `recharts` 2.x is deprecated upstream.

## Security status at handover

- `npm audit`: 0 vulnerabilities.
- `zod` was removed: it was unused, and TanStack tooling has its own patched copy.
- Gitleaks scan of git history, working tree and build output: no leaks found.
- The lockfile resolves only from `registry.npmjs.org`.
