// Lexicon Play — Spark Chain: small seeded random helpers. The game draws its
// seed words and spark letters from a mulberry32 generator so a run can be
// replayed from its seed; the seed comes from the clock at game start.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makeRng(seed) {
  const next = mulberry32(seed);
  return {
    next,
    intBelow(n) {
      return Math.floor(next() * n);
    },
    pick(list) {
      return list[Math.floor(next() * list.length)];
    },
    pickChar(pool) {
      return pool[Math.floor(next() * pool.length)];
    },
  };
}
