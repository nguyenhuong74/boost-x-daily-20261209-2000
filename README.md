[![make.fun · boost-x-daily-20261209-2000](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261209-2000/nguyenhuong74/boost-x-daily-20261209-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261209-2000/nguyenhuong74/boost-x-daily-20261209-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)

# boost-x-daily-20261209-2000

Entry for the make.fun bounty **boost-x-daily-20261209-2000** ($100, "Boost make.fun's newest posts on X").

[![Bounty](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261209-2000-rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261209-2000-reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)

## Quote posts

Four quote posts from [@noctisbitcoin](https://x.com/noctisbitcoin), each quoting one of @makefunai's newest posts, tagging @makefunai, and including the play code `makefun-reindeer-bucket-bucket`. The four matching @makefunai originals were also liked from the same account.

1. **Creator Hunter** — https://x.com/noctisbitcoin/status/2130835322108047593
2. **Marketing Vault** — https://x.com/noctisbitcoin/status/2130835552199127372
3. **Wow Keywords** — https://x.com/noctisbitcoin/status/2130835723775582693
4. **Heyron** — https://x.com/noctisbitcoin/status/2130836070950645760

The full list lives in `POSTS.json`.

## Running it

Requires Node.js 22 or newer. No dependencies — only the Node standard library.

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` reads `POSTS.json` from `MAKEFUN_BOT_DIR`, checks that it is a JSON object whose `posts` field is an array of 1–4 distinct `https://x.com/<handle>/status/<digits>` URLs, then copies it byte-for-byte into `MAKEFUN_OUTPUT_DIR` and verifies the copy matches before exiting successfully.

## Note

The four quote posts and the four likes stay public until the bounty results are announced.
