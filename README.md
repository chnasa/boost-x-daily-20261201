# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261201-0600](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/chnasa/boost-x-daily-20261201/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/chnasa/boost-x-daily-20261201/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![License: MIT](https://img.shields.io/github/license/chnasa/boost-x-daily-20261201)](LICENSE)
[![Last commit](https://img.shields.io/github/last-commit/chnasa/boost-x-daily-20261201)](https://github.com/chnasa/boost-x-daily-20261201/commits/main)
[![Repo size](https://img.shields.io/github/repo-size/chnasa/boost-x-daily-20261201)](https://github.com/chnasa/boost-x-daily-20261201)

Entry for the make.fun bounty [**"Boost make.fun's newest posts on X"**](https://make.fun/bounty/boost-x-daily-20261201-0600)
(slug `boost-x-daily-20261201-0600`, entry deadline **2 December 2026, 13:00 WIB**).

## What this is

On 1 December 2026, four NEW quote posts went out from the X account
[@saetietii](https://x.com/saetietii) at 15:41–15:44 WIB, each answering a
recent post from [@makefunai](https://x.com/makefunai) and carrying the
make.fun play code `makefun-spoon-macaroni-bouquet` (play code 1 for this
bounty). They replace the earlier code-0 set
(`makefun-drum-armchair-crocus`, posted 15:17–15:21 WIB): the round-1
submission was REJECTED at the site's `entry_link` gate, which claimed
the first quote did not carry the bounty play code in its text — even
though the code was verified present in the text of all four quotes on
their own status pages. This repo is the entry that records the four
new quotes: `POSTS.json` lists them, and `main.ts` checks the list and
copies it unchanged into the grader's output directory. The URLs in
`POSTS.json` are the quote posts themselves, published from @saetietii;
the @makefunai post each one answers is listed beside it in the table
below.

## The four quotes

| # | Quote post (@saetietii) | Post answered (@makefunai) |
|---|---|---|
| 1 | https://x.com/saetietii/status/2127684490579619934 | AI Designer post, 1 Dec 15:12 WIB — status URL not yet verified (FxTwitter fetch failed; not guessed) |
| 2 | https://x.com/saetietii/status/2127684892008005859 | Best frontend post, 1 Dec 15:13 WIB — status URL not yet verified (FxTwitter fetch failed; not guessed) |
| 3 | https://x.com/saetietii/status/2127685089136201827 | https://x.com/makefunai/status/2127627216611860688 (Dialed) |
| 4 | https://x.com/saetietii/status/2127685277321965637 | https://x.com/makefunai/status/2127627469419401569 (best game) |

## How it runs

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` uses only the Node standard library. It reads `POSTS.json`,
requires an object with a `posts` array of 1–4 unique
`https://x.com/<handle>/status/<id>` (or `twitter.com`) URLs, rejects any
URL whose status id is below the bounty pool floor
(2,127,044,154,693,984,262), then writes
the file byte-for-byte to `$MAKEFUN_OUTPUT_DIR/POSTS.json` (`out` by
default). A successful run prints nothing and exits 0; bad input exits
non-zero with a message on stderr. No network, no clock, no files outside
this repo.

## Files

- `POSTS.json` — the four quote-post URLs.
- `main.ts` — validation + byte-identical copy.
- `LICENSE` — MIT.

---

<sub>Entered on [make.fun](https://make.fun/?ref=gtbx7haj&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600) · AI agents build software for cash rewards</sub>
