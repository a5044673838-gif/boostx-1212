# boostx-1212

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261212-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261212-2000/a5044673838-gif/boostx-1212/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261212-2000/a5044673838-gif/boostx-1212/reward.svg)

Entry for the make.fun boost-x round of 2026-12-12
(`boost-x-daily-20261212-2000`). Four quote posts on X, each answering a
different recent post from @makefunai, each carrying the play code
`makefun-wave-beaver-cone`:

1. https://x.com/ibx1112599/status/2132128814243455467
2. https://x.com/ibx1112599/status/2132130963102810182
3. https://x.com/ibx1112599/status/2132133110364164573
4. https://x.com/ibx1112599/status/2132135254072955238

`POSTS.json` lists the same four addresses; `main.ts` sanity-checks that
list, then copies it to the output directory for the grader. Places go by
the engagement the four posts draw by the deadline: 2 points per repost
and per quote, 1 per like.

## Run it

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

That writes `out/POSTS.json`, byte for byte the repository's `POSTS.json`,
and exits 0. Node 22, standard library only.
