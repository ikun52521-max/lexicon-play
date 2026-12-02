# Lexicon Play — Spark Chain

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/ikun52521-max/lexicon-play/rank.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/ikun52521-max/lexicon-play/reward.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A fast, original word-chain game built for the [make.fun](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) word game bounty.

## The game

**Spark Chain** — a word chain with a twist:

1. **Chain it.** Each word must start with the **last letter** of the word before it.
2. **Catch the spark.** Every turn shows a **spark letter** — your word must contain it somewhere.
3. **Beat the clock.** Each word has its own timer (12s at level 1, faster as you level up). Run out and you lose a life.
4. **Build a combo.** Words in a row multiply your score. Long words and rare letters pay more.
5. **Three lives.** Level up every 5 words. Hints cost 25 points (3 per game).

The spark letter is the twist: a chain of *orange → eagle → ember* is easy, but when the spark is **Z**, you have to get creative. Dead ends are impossible — if no word can follow, the game deals a fresh seed word.

## Play it

No install, no network — static files under `game/`:

```sh
node serve.ts
# open http://localhost:8080
```

Type a word and press **Enter**. **H** for a hint, **N** for a new seed word. Mouse works too.

## Layout

- `game/index.html` — page shell: title, play, and game-over screens
- `game/style.css` — warm paper-and-ink styling
- `game/src/config.js` — tuning: timers, scoring, lives, spark pool
- `game/src/words.js` — the hand-picked word list (the referee)
- `game/src/random.js` — seeded RNG for seeds and sparks
- `game/src/chain.js` — the rules: validation, scoring, lives, levels
- `game/src/render.js` — everything the player sees
- `game/src/input.js` — keyboard/mouse wiring and the per-turn clock
- `game/src/main.js` — boot (plus `?demo=mid` / `?demo=end` screenshot modes)
- `main.ts` — the entry program: copies `game/` + `screenshots/` to `/output` and writes `dossier.json`
- `screenshots/` — real renders of the game in desktop Chrome
- `vendor/makefun-game.ts` — the make.fun dossier library, unchanged from the kit

## License

MIT — see [LICENSE](LICENSE).
