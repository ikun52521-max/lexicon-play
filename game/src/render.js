// Lexicon Play — Spark Chain: everything the player sees. render() redraws the
// play screen from the game state; showScreen() switches between the three
// screens; showEnd() fills the game-over card.
import { comboMultiplier, requiredLetter, turnSeconds } from './chain.js';

const $ = (id) => document.getElementById(id);

export function showScreen(name) {
  for (const screen of ['title', 'play', 'end']) {
    $(`screen-${screen}`).classList.toggle('hidden', screen !== name);
  }
}

function hearts(lives) {
  return '♥'.repeat(lives) + '♡'.repeat(Math.max(0, 3 - lives));
}

export function render(game) {
  $('hud-score').textContent = game.score;
  $('hud-level').textContent = game.level;
  $('hud-combo').textContent = `×${comboMultiplier(game.streak).toFixed(1)}`;
  $('hud-lives').textContent = hearts(game.lives);
  $('hud-words').textContent = game.wordsPlayed;

  const last = game.chain[game.chain.length - 1];
  const tail = last.slice(-1).toUpperCase();
  $('chain-word').textContent = last.toUpperCase().slice(0, -1);
  $('chain-tail').textContent = tail;
  $('need-letter').textContent = requiredLetter(game);
  $('spark-letter').textContent = game.sparkLetter;
  $('hints-left').textContent = game.hintsLeft;
  $('btn-hint').disabled = game.hintsLeft <= 0;

  const list = $('chain-list');
  list.innerHTML = '';
  for (const word of game.chain) {
    const li = document.createElement('li');
    li.textContent = word.toUpperCase();
    list.appendChild(li);
  }

  const log = $('play-log');
  log.innerHTML = '';
  for (const entry of game.log.slice(0, 8)) {
    const li = document.createElement('li');
    if (entry.detail) {
      li.innerHTML = '';
      const b = document.createElement('b');
      b.textContent = entry.text;
      li.appendChild(b);
      li.appendChild(document.createTextNode(` — ${entry.detail}`));
    } else {
      li.textContent = entry.text;
    }
    log.appendChild(li);
  }
}

export function renderTimer(secondsLeft, totalSeconds) {
  const bar = $('timer-bar');
  const pct = Math.max(0, (secondsLeft / totalSeconds) * 100);
  bar.style.width = `${pct}%`;
  bar.classList.toggle('low', secondsLeft <= 3);
  $('timer-secs').textContent = Math.ceil(secondsLeft);
}

export function setTimerTotal(game) {
  renderTimer(turnSeconds(game.level), turnSeconds(game.level));
}

export function flashFeedback(message, kind) {
  const el = $('feedback');
  el.textContent = message;
  el.className = `feedback ${kind}`;
}

export function showEnd(game) {
  $('end-score').textContent = game.score;
  $('end-words').textContent = game.wordsPlayed;
  $('end-longest').textContent = game.longestWord ? game.longestWord.toUpperCase() : '—';
  $('end-combo').textContent = `×${comboMultiplier(game.bestStreak).toFixed(1)}`;
  $('end-level').textContent = game.level;
  $('end-best').textContent = game.bestWord
    ? `${game.bestWord.toUpperCase()} (+${game.bestWordScore})`
    : '—';
  const chain = $('end-chain');
  chain.innerHTML = '';
  game.chain.forEach((word, i) => {
    if (i > 0) {
      const arrow = document.createElement('span');
      arrow.textContent = ' → ';
      chain.appendChild(arrow);
    }
    const w = document.createElement('span');
    w.textContent = word.toUpperCase();
    chain.appendChild(w);
  });
  const titles = [
    'The chain breaks',
    'Out of lives — great run',
    'The spark fades… for now',
  ];
  $('end-title').textContent = titles[game.score % titles.length];
  $('end-subtitle').textContent =
    game.wordsPlayed >= 10
      ? `You chained ${game.wordsPlayed} words — the Lexicon is impressed.`
      : 'Three lives spent — but what a run.';
}

export function showBest(score) {
  $('best-line').textContent = score > 0 ? `Best score on this machine: ${score}` : '';
}
