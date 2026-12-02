// Lexicon Play — Spark Chain: boot. Starts on the title screen; the demo modes
// (?demo=mid and ?demo=end) play real words through the real rules so the
// screenshots show genuine game states, not mockups.
import { createGame, playWord, startGame, timeOut } from './chain.js';
import { findAnyWord } from './words.js';
import { flashFeedback, render, setTimerTotal, showBest, showEnd, showScreen } from './render.js';
import { loadBest, wireGame } from './input.js';

const params = new URLSearchParams(location.search);
const demo = params.get('demo');
// A fixed seed keeps the demo states steady between screenshot runs.
const game = createGame(demo ? 20261202 : undefined);
const controls = wireGame(game);
showBest(loadBest());
showScreen('title');

// Play one valid word through the real rules; false when none can be played.
function demoPlayOne() {
  const need = game.chain[game.chain.length - 1].slice(-1).toUpperCase();
  const word = findAnyWord(need, game.sparkLetter, game.used);
  if (!word) return false;
  const scored = playWord(game, word);
  flashFeedback(`${word.toUpperCase()} — +${scored.total} pts`, 'good');
  return true;
}

if (demo === 'mid' || demo === 'end') {
  startGame(game);
  let played = 0;
  const target = demo === 'mid' ? 4 : 9;
  while (played < target && demoPlayOne()) played += 1;
  render(game);
  setTimerTotal(game);
  if (demo === 'end') {
    // Spend the three lives through the real timeout path.
    while (!game.over) timeOut(game);
    showEnd(game);
    showScreen('end');
  } else {
    showScreen('play');
  }
  controls.stopClock();
}
