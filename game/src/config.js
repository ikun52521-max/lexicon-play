// Lexicon Play — Spark Chain: tuning constants. One place for every number
// the rules use, so the balance can be read (and changed) at a glance.
export const CONFIG = {
  lives: 3,
  hintsPerGame: 3,
  hintCost: 25,
  minWordLength: 3,
  maxWordLength: 12,
  // Per-turn clock: starts here, shrinks a little each level, never below the floor.
  turnSecondsStart: 12,
  turnSecondsPerLevel: 0.6,
  turnSecondsMin: 6,
  // Level up every N accepted words.
  wordsPerLevel: 5,
  // Combo: multiplier = 1 + 0.25 * (streak - 1), capped here.
  comboStep: 0.25,
  comboCap: 3,
  // Flat bonuses.
  sparkBonus: 5, // word contains the spark letter (always true for a valid word)
  longWordBonus: 10, // word of 6+ letters
  longWordAt: 6,
  // A rare spark letter (J, Q, X, Z, ...) pays double letter value on that letter.
  rareSparkDouble: true,
};

// Scrabble-style letter values: common letters are cheap, rare ones pay.
export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8,
  K: 5, L: 1, M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1,
  U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10,
};

// Letters the spark drawer may pick, weighted toward letters players can use.
// Rare letters appear less often but are worth more when they do.
export const SPARK_POOL =
  'EEEEAAAIIIOOONNRRTTLLSSUU' + // very common
  'DDGGGBBCCMMPPFFHHVVWWYY' + // mid
  'KJXQZ'; // rare, high value

// Last letters a seed word may end on: only letters with plenty of follow-ups,
// so the chain never opens on a dead end.
export const FRIENDLY_ENDINGS = new Set(['E', 'S', 'T', 'N', 'R', 'L', 'D', 'Y', 'A', 'O', 'M', 'G', 'H']);
