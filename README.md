# Boost X — Dec 9, 2026 entry

Entry for the make.fun Boost X daily competition
(`boost-x-daily-20261208-2000`, $100, free entry).

## The four posts

Four quote posts from @MuseManatee, each quoting a different @makefunai
pool post, each carrying its own unique play code, and each original post
liked from the same account:

1. https://x.com/MuseManatee/status/2130481061264318612 — `makefun-hollow-ember-mirelle`
2. https://x.com/MuseManatee/status/2130481389170794718 — `makefun-rustmarket-hound-fen`
3. https://x.com/MuseManatee/status/2130481656863830298 — `makefun-cask-wine-salt`
4. https://x.com/MuseManatee/status/2130481911365796182 — `makefun-winter-feast-blaze`

## How the code works

- `POSTS.json` holds the four quote-post URLs.
- `main.ts` reads `POSTS.json` and writes an identical copy to `/output`.
  It is deterministic: run it twice and the two outputs are byte-identical.

Run it with Node 22:

```sh
node main.ts
```
