# Friday Verdict — Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/NathaniaQuentin/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/NathaniaQuentin/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Friday Verdict is a Black Friday and Cyber Monday deal finder with 33 real deals, each checked on Friday 27 November 2026 in a deals source that names the store and the price. Every deal shows its product, store, store link, sale price, usual price, discount, check time and source — plus an honest verdict: REAL DEAL, STRONG DEAL or MODEST DEAL.

Search by name, filter by category, store and minimum discount, sort by biggest discount, biggest saving, lowest price or name, and open any deal for its full detail and a same-product comparison across stores.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — the site runs offline in a desktop browser or on a phone, no network requests, no build step.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
