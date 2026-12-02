// Lexicon Play — Spark Chain: the rules, as pure logic with no DOM in it.
// A game is a chain of words; each new word must start with the last letter
// of the previous word and contain the turn's spark letter.
import { CONFIG, LETTER_VALUES, SPARK_POOL } from './config.js';
import { SEED_WORDS, findAnyWord, isKnownWord } from './words.js';
import { makeRng } from './random.js';

export function letterValue(letter) {
  return LETTER_VALUES[letter.toUpperCase()] ?? 1;
}

export function turnSeconds(level) {
  return Math.max(
    CONFIG.turnSecondsMin,
    CONFIG.turnSecondsStart - CONFIG.turnSecondsPerLevel * (level - 1),
  );
}

export function comboMultiplier(streak) {
  if (streak <= 0) return 1;
  return Math.min(CONFIG.comboCap, 1 + CONFIG.comboStep * (streak - 1));
}

export function scoreWord(word, streak, sparkLetter) {
  const upper = word.toUpperCase();
  let base = 0;
  for (const ch of upper) {
    let v = letterValue(ch);
    if (CONFIG.rareSparkDouble && ch === sparkLetter && v >= 5) v *= 2;
    base += v;
  }
  let bonus = CONFIG.sparkBonus; // every valid word contains the spark
  if (upper.length >= CONFIG.longWordAt) bonus += CONFIG.longWordBonus;
  const mult = comboMultiplier(streak + 1);
  return { base, bonus, mult, total: Math.round((base + bonus) * mult) };
}

export function createGame(seed) {
  const rng = makeRng(seed ?? (Date.now() % 2147483647));
  const game = {
    rng,
    screen: 'title',
    seedWord: '',
    sparkLetter: 'R',
    score: 0,
    level: 1,
    streak: 0,
    bestStreak: 0,
    lives: CONFIG.lives,
    hintsLeft: CONFIG.hintsPerGame,
    wordsPlayed: 0,
    longestWord: '',
    bestWord: '',
    bestWordScore: 0,
    chain: [],
    used: new Set(),
    log: [],
    over: false,
  };
  return game;
}

function drawSeed(game) {
  for (let tries = 0; tries < 40; tries++) {
    const word = game.rng.pick(SEED_WORDS);
    if (!game.used.has(word)) return word;
  }
  return game.rng.pick(SEED_WORDS);
}

function drawSpark(game) {
  const need = game.chain[game.chain.length - 1].slice(-1).toUpperCase();
  // Re-roll the spark until at least one word can actually be played.
  for (let tries = 0; tries < 30; tries++) {
    const spark = game.rng.pickChar(SPARK_POOL);
    if (findAnyWord(need, spark, game.used)) return spark;
  }
  // No spark works with this chain end: try every letter before giving up.
  for (let code = 65; code <= 90; code++) {
    const spark = String.fromCharCode(code);
    if (findAnyWord(need, spark, game.used)) return spark;
  }
  return null; // no unused word starts with this letter at all
}

// Make sure the turn is playable: if the chain end is a dead end, deal a
// fresh seed word (no life lost — the chain, not the player, is stuck).
function refreshTurn(game) {
  let spark = drawSpark(game);
  for (let tries = 0; tries < 10 && spark === null; tries++) {
    game.seedWord = drawSeed(game);
    game.chain.push(game.seedWord);
    game.used.add(game.seedWord);
    game.log.unshift({ kind: 'seed', text: `Dead end — new seed: ${game.seedWord.toUpperCase()}` });
    spark = drawSpark(game);
  }
  game.sparkLetter = spark ?? 'E';
}

export function startGame(game) {
  game.screen = 'play';
  game.score = 0;
  game.level = 1;
  game.streak = 0;
  game.bestStreak = 0;
  game.lives = CONFIG.lives;
  game.hintsLeft = CONFIG.hintsPerGame;
  game.wordsPlayed = 0;
  game.longestWord = '';
  game.bestWord = '';
  game.bestWordScore = 0;
  game.chain = [];
  game.used = new Set();
  game.log = [];
  game.over = false;
  game.seedWord = drawSeed(game);
  game.chain.push(game.seedWord);
  game.used.add(game.seedWord);
  refreshTurn(game);
  game.log.push({ kind: 'seed', text: `Seed word: ${game.seedWord.toUpperCase()}` });
  return game;
}

export function requiredLetter(game) {
  return game.chain[game.chain.length - 1].slice(-1).toUpperCase();
}

// Validate a raw typed word. Returns {ok, reason} or {ok:true, word}.
export function validateWord(game, raw) {
  const word = raw.trim().toLowerCase();
  if (word.length < CONFIG.minWordLength) return { ok: false, reason: `Too short — ${CONFIG.minWordLength}+ letters.` };
  if (word.length > CONFIG.maxWordLength) return { ok: false, reason: `Too long — ${CONFIG.maxWordLength} letters max.` };
  if (!/^[a-z]+$/.test(word)) return { ok: false, reason: 'Letters only, please.' };
  if (!isKnownWord(word)) return { ok: false, reason: `"${word.toUpperCase()}" isn't in the Lexicon word list.` };
  if (game.used.has(word)) return { ok: false, reason: `"${word.toUpperCase()}" was already played.` };
  const need = requiredLetter(game);
  if (word[0].toUpperCase() !== need) return { ok: false, reason: `Must start with ${need}.` };
  if (!word.includes(game.sparkLetter.toLowerCase())) {
    return { ok: false, reason: `Must contain the spark letter ${game.sparkLetter}.` };
  }
  return { ok: true, word };
}

// Play a validated word: score it, extend the chain, advance the level.
export function playWord(game, word) {
  const scored = scoreWord(word, game.streak, game.sparkLetter);
  game.score += scored.total;
  game.streak += 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  game.wordsPlayed += 1;
  if (word.length > game.longestWord.length) game.longestWord = word;
  if (scored.total > game.bestWordScore) {
    game.bestWordScore = scored.total;
    game.bestWord = word;
  }
  game.chain.push(word);
  game.used.add(word);
  game.log.unshift({
    kind: 'play',
    text: `${word.toUpperCase()}  +${scored.total}`,
    detail: `base ${scored.base} + bonus ${scored.bonus} × ${scored.mult.toFixed(2)}`,
  });
  game.level = 1 + Math.floor(game.wordsPlayed / CONFIG.wordsPerLevel);
  refreshTurn(game);
  return scored;
}

// A hint reveals one playable word and costs points. Returns the word or null.
export function useHint(game) {
  if (game.hintsLeft <= 0) return null;
  const word = findAnyWord(requiredLetter(game), game.sparkLetter, game.used);
  if (!word) return null;
  game.hintsLeft -= 1;
  game.score = Math.max(0, game.score - CONFIG.hintCost);
  game.log.unshift({ kind: 'hint', text: `Hint: ${word.toUpperCase()}  (−${CONFIG.hintCost} pts)` });
  return word;
}

// The clock ran out: lose a life, break the combo, deal a fresh seed word.
export function timeOut(game) {
  game.lives -= 1;
  game.streak = 0;
  game.log.unshift({ kind: 'timeout', text: `Time! The chain resets — ${game.lives} ${game.lives === 1 ? 'life' : 'lives'} left.` });
  if (game.lives <= 0) {
    game.over = true;
    game.screen = 'end';
    return { gameOver: true };
  }
  game.seedWord = drawSeed(game);
  game.chain.push(game.seedWord);
  game.used.add(game.seedWord);
  refreshTurn(game);
  return { gameOver: false };
}

// Give up the current chain end for a fresh seed word; the combo resets.
export function newSeed(game) {
  game.streak = 0;
  game.seedWord = drawSeed(game);
  game.chain.push(game.seedWord);
  game.used.add(game.seedWord);
  refreshTurn(game);
  game.log.unshift({ kind: 'seed', text: `New seed: ${game.seedWord.toUpperCase()}` });
  return game.seedWord;
}
