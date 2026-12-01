# AGENTS.md — grandparkvillagehomes.com

Next.js 16 App Router (TypeScript, `output: "standalone"`). Vercel runs `npm run build` and deploys `main` to Production at https://www.grandparkvillagehomes.com/ (the apex redirects to `www`). Both `package-lock.json` and `pnpm-lock.yaml` are committed: when you change a dependency, update both in the same commit.

## Build and live checks

```bash
npm ci
npm run build
npx next start -p 4173 &                                    # production server
node scripts/live-checks.mjs --base http://localhost:4173   # before pushing
node scripts/live-checks.mjs                                # production
```

`scripts/live-checks.mjs` crawls every sitemap URL and fails on: a non-200 or redirected URL, anything but one H1, JSON-LD that does not parse or holds a raw `<`, AggregateRating or Review markup, FAQ JSON-LD that is not visible on the page, a phone number missing from `scripts/live-checks.config.json`, a page without 702-500-1942, and a broken `llms.txt`. Long titles and metas, canonical mismatches, and dead Calendly links are warnings only.

`.github/workflows/live-checks.yml` runs the production check after every successful Production deployment. Run it by hand from the Actions tab, with an optional public `base` URL.

## Ship rules

- Before pushing, run `git fetch origin main`. If `main` moved since you started, rebase, rebuild, and re-run live checks. Where you and another agent changed the same lines, keep theirs and re-plan yours. Never force-push `main`.
- Every new fact (price, count, date, ZIP, HOA fee, builder, statistic) needs a source. Put the source sentence, URL, and the date you read it in the commit message. ZIP claims need an MLS number or the builder's sales-office address.
- 702-500-1942 is this site's tracking line (Dr. Jan Duffy's decision, Dec 1, 2026). Phone changes need her approval. When she approves one, update `allowedPhones` in `scripts/live-checks.config.json` in the same commit.
- FAQPage JSON-LD must come from the same array as the visible FAQ on that page. No visible FAQ, no FAQPage markup.
- Escape `<` as `\u003c` inside JSON-LD strings. No AggregateRating or Review markup.
- Schools: name them without ratings or rankings. Check every public school against the NCES directory for Clark County (`https://educationdata.urban.org/api/v1/schools/ccd/directory/2024/?leaid=3200060`) before listing it, and keep the "check each address's CCSD school zone" note.
- Fair Housing: no protected-class references or proxies (family-friendly, safe or secure neighborhood, good schools, exclusive or established community). Describe square footage, amenities, school names, and commute times instead.
- Do not modify `components/idx/*` without explicit approval.
