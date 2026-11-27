/* The fireflies. They look random, but they come from a "seeded" random
   generator: the same seed always gives the same numbers. So the server and the
   browser draw exactly the same fireflies (no mismatch), and this stays a
   Server Component with no JavaScript sent to the browser.
   Change SEED for a different arrangement, COUNT for more or fewer.          */
const COUNT = 22;
const SEED = 2026;

// mulberry32: a tiny, well-known pseudo-random number generator
function seeded(seed) {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r = seeded(SEED);
const FLIES = Array.from({ length: COUNT }, () => ({
  left: (r() * 100).toFixed(2) + "%",
  top: (15 + r() * 80).toFixed(2) + "%",
  "--x": (r() * 120 - 60).toFixed(1) + "px",
  "--y": (r() * 120 - 60).toFixed(1) + "px",
  "--d": (6 + r() * 8).toFixed(2) + "s",
  "--b": (2 + r() * 3).toFixed(2) + "s",
  animationDelay: `${(-r() * 8).toFixed(2)}s, ${(-r() * 4).toFixed(2)}s`,
}));

export default function Fireflies() {
  return (
    <div className="amb-flies" aria-hidden="true">
      {FLIES.map((style, i) => <span key={i} className="amb-fly" style={style} />)}
    </div>
  );
}
