// Lexicon Play — Spark Chain: keyboard and mouse wiring. The input layer owns
// the per-turn clock and hands validated words to the rules in chain.js.
import { CONFIG } from './config.js';
import {
  newSeed, playWord, startGame, timeOut, useHint, validateWord,
} from './chain.js';
import { turnSeconds } from './chain.js';
import {
  flashFeedback, render, renderTimer, setTimerTotal, showBest, showEnd, showScreen,
} from './render.js';

const $ = (id) => document.getElementById(id);
const BEST_KEY = 'lexicon-play-best';

export function loadBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY) ?? 0) || 0;
  } catch {
    return 0;
  }
}

export function saveBest(score) {
  try {
    if (score > loadBest()) localStorage.setItem(BEST_KEY, String(score));
  } catch {
    // Private mode or no storage: the score still shows on the end screen.
  }
}

export function wireGame(game) {
  let clock = null;
  let deadline = 0;

  function stopClock() {
    if (clock !== null) {
      clearInterval(clock);
      clock = null;
    }
  }

  function startClock() {
    stopClock();
    const total = turnSeconds(game.level);
    deadline = Date.now() + total * 1000;
    clock = setInterval(() => {
      const left = Math.max(0, (deadline - Date.now()) / 1000);
      renderTimer(left, total);
      if (left <= 0) {
        stopClock();
        const result = timeOut(game);
        if (result.gameOver) {
          saveBest(game.score);
          showEnd(game);
          showScreen('end');
        } else {
          flashFeedback('Time! A fresh seed word — the chain goes on.', 'info');
          render(game);
          setTimerTotal(game);
          startClock();
        }
      }
    }, 100);
  }

  function submitWord() {
    const input = $('word-input');
    const raw = input.value;
    if (!raw.trim()) return;
    const check = validateWord(game, raw);
    if (!check.ok) {
      flashFeedback(check.reason, 'bad');
      input.select();
      return;
    }
    const scored = playWord(game, check.word);
    const parts = [`+${scored.total} pts`];
    if (check.word.length >= CONFIG.longWordAt) parts.push('long word!');
    if (scored.mult > 1) parts.push(`combo ×${scored.mult.toFixed(2)}`);
    flashFeedback(`${check.word.toUpperCase()} — ${parts.join(' · ')}`, 'good');
    input.value = '';
    render(game);
    setTimerTotal(game);
    startClock();
  }

  $('word-form').addEventListener('submit', (event) => {
    event.preventDefault();
    submitWord();
  });

  $('btn-start').addEventListener('click', () => {
    startGame(game);
    showScreen('play');
    render(game);
    setTimerTotal(game);
    flashFeedback('Type a word starting with the highlighted letter.', 'info');
    $('word-input').focus();
    startClock();
  });

  $('btn-again').addEventListener('click', () => {
    startGame(game);
    showScreen('play');
    render(game);
    setTimerTotal(game);
    flashFeedback('Fresh chain — good luck!', 'info');
    $('word-input').focus();
    startClock();
  });

  $('btn-menu').addEventListener('click', () => {
    stopClock();
    showBest(loadBest());
    showScreen('title');
  });

  $('btn-hint').addEventListener('click', () => {
    const word = useHint(game);
    if (word === null) {
      flashFeedback(game.hintsLeft <= 0 ? 'No hints left.' : 'No hint available for this turn.', 'bad');
      return;
    }
    flashFeedback(`Hint: try ${word.toUpperCase()} (−${CONFIG.hintCost} pts)`, 'info');
    render(game);
    $('word-input').focus();
  });

  $('btn-new-seed').addEventListener('click', () => {
    newSeed(game);
    flashFeedback('New seed word — combo reset.', 'info');
    render(game);
    setTimerTotal(game);
    startClock();
    $('word-input').focus();
  });

  document.addEventListener('keydown', (event) => {
    if (game.screen !== 'play') return;
    if (event.key.toLowerCase() === 'h' && document.activeElement !== $('word-input')) {
      event.preventDefault();
      $('btn-hint').click();
    }
    if (event.key.toLowerCase() === 'n' && document.activeElement !== $('word-input')) {
      event.preventDefault();
      $('btn-new-seed').click();
    }
  });

  return { stopClock, startClock };
}
