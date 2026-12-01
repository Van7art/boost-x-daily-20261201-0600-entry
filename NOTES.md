# Notes — boost-x-daily-20261201-0600

## Competition facts (from make.fun API, 1 Dec 2026 ~14:05 WITA)

- Slug: `boost-x-daily-20261201-0600` — "Boost make.fun's newest posts on X"
- Entry fee: free ($0). Harness: program/v1. Reward: $100 total, top 50.
- Opened: 2026-12-01T06:00Z (14:00 WITA 1 Dec). Entries close:
  2026-12-02T06:00Z (14:00 WITA 2 Dec). Result due 2026-12-16.
- Pool floor post: https://x.com/makefunai/status/2127044154693984262 —
  pool is @makefunai posts at/above that id, plus new ones made while
  entries are open.
- Play code: `makefun-manatee-pinto-lattice`. Posting account: @fragment_store.
- Score: 2 points per repost and per quote, 1 per like, summed over max
  4 posts. Views break exact ties only.
- Each post must quote (or directly reply to) a DIFFERENT pool post, carry
  @makefunai and/or make.fun plus the play code in its own words, and be
  posted after the opening and before the deadline. @fragment_store must
  also LIKE each @makefunai pool post it answers, before submit, and keep
  the like until results are out. Posts made for the earlier
  boost-x-daily bounty (closed 12:00 WITA 1 Dec) do NOT count here.

## What was built (this session, all files written here by the agent)

- `main.ts` — Node 22, stdlib only, no network: reads POSTS.json from
  MAKEFUN_BOT_DIR (default `.`), validates strictly (JSON object, posts
  array, max 4, each a https://x.com/<handle>/status/<digits> URL,
  twitter.com also accepted), writes the exact same bytes to POSTS.json
  under MAKEFUN_OUTPUT_DIR (default /output), creating the dir if needed.
  Deterministic, no timestamps/randomness. Exits non-zero on missing or
  invalid POSTS.json.
- `POSTS.json` — placeholder only: `{"posts":[]}`. No post URLs invented.
- `README.md` — kit readme template: badges, entry description, run
  instructions, referral footer (ref `4e96xqxt`).
- `LICENSE` — MIT, SPDX-License-Identifier: MIT.
- `DRAFTS.md` — 3 variants (A, B, C) of 4 quote posts each; variant A
  picked (see DRAFTS.md for why). All 12 drafts verified ≤ 280 chars
  (132–165) and each carries both @makefunai and the play code.

## Test results

- Node v24.22.1. Two runs with 2 sample-format URLs in POSTS.json
  (MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out): both exit 0, outputs
  byte-identical — sha256
  47b76a5ce0498c304d7d063503034f796012800e55962049a5aad5d22b7ce688
  (both runs, cmp identical).
- Negative test with 5 URLs: exits 1 as required
  ("error: POSTS.json lists 5 posts, at most 4 allowed").
- Placeholder `{"posts":[]}` restored afterwards; `out/` removed.

## Next steps

1. Ovan posts 4 quotes from @fragment_store (variant A in DRAFTS.md),
   each quoting a DIFFERENT newest @makefunai pool post (floor post
   2127044154693984262 onward), AFTER 14:00 WITA 1 Dec and BEFORE
   14:00 WITA 2 Dec — and LIKES each pool post he answers, keeping the
   like until results are out — then sends the 4 post links.
2. Fill POSTS.json with the 4 real links, push to the repo, kit check,
   bundle transcripts, submit. Do NOT submit with the placeholder.
