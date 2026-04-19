# GIANT LEAP Okayama — Bike LP

Bike-specialist LP for the Okayama 大元上町 location. Mobile-first, black-first, silver/grey accent (the brand's beading cyan is deliberately withheld here — the sister-site location is automotive-focused; this one is quieter and more artisanal).

## Deviations from the main design system

- **No cyan accent.** Replaced with a brushed-silver ramp (`--silver` / `--silver-2`). Beading cyan stays available but is reserved for one moment only: the subscription (サブスク) pricing marker, because that's the business's primary conversion.
- **Heavier reliance on photography placeholders** — copy brief is explicit: bike close-ups + craftsman's hands + quiet shop atmosphere. All Photo placeholders are labeled with the intended shot.
- **Scroll-locked hero** — 300vh sticky section that transitions the bike tank photo while the headline holds. Personifies the craftsman's concentration as requested.
- **Section order matches the brief**: Hero → 課題提起 → 差別化3選 → 単発洗車 → **サブスク (本命)** → コーティング → 施工事例 → FAQ → 店舗情報 → 最終CTA.

## Files
- `index.html` — the page.
- `Primitives.jsx` — shared Button, Eyebrow, Icon, Photo, etc. (subset tuned for bike LP — no cyan CTAs).
- `Nav.jsx`, `ScrollHero.jsx`, `Problems.jsx`, `Differentiators.jsx`, `SingleWash.jsx`, `Subscription.jsx`, `Coating.jsx`, `Works.jsx`, `FAQ.jsx`, `Store.jsx`, `FinalCTA.jsx`, `Footer.jsx`.

Tokens are loaded from the root `colors_and_type.css`; a scoped `<style>` block in `index.html` adds `--silver` / `--silver-2` + mobile breakpoints.
