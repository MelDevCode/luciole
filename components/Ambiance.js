/* Heure bleue ambience shown behind every page:
   stars and fireflies (fixed to the window), and the horizon: dusk colours,
   full-width hills and two glowing mushrooms (at the bottom of the page).
   Used once, in app/layout.js.
   This is a Server Component (no "use client"): it's plain markup,
   so it is rendered on the server and sends no JavaScript at all.          */
import Fireflies from "./Fireflies";

function Mushroom({ side }) {
  return (
    <svg className={`amb-mush ${side}`} viewBox="0 0 120 120" aria-hidden="true">
      <rect className="stem" x="50" y="58" width="16" height="52" rx="8" />
      <path className="cap" d="M18 62 Q58 6 102 62 Q60 74 18 62Z" />
      <circle className="dot" cx="45" cy="44" r="4" />
      <circle className="dot" cx="68" cy="38" r="3" />
      <circle className="dot" cx="80" cy="52" r="3" />
      {side === "l" && (
        <>
          <rect className="stem" x="88" y="88" width="9" height="24" rx="4" />
          <path className="cap" d="M76 90 Q93 64 110 90 Q93 96 76 90Z" />
        </>
      )}
    </svg>
  );
}

export default function Ambiance() {
  return (
    <>
      <div className="amb-stars" aria-hidden="true" />
      {/* the horizon sits at the bottom of the page (see .amb-horizon in globals.css) */}
      <div className="amb-horizon" aria-hidden="true">
        <svg className="amb-hills" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
          <path className="h1" d="M0 120 L120 70 L220 110 L340 40 L470 105 L600 60 L720 115 L860 50 L1000 100 L1120 55 L1260 110 L1440 70 L1440 220 L0 220Z" />
          <path className="h2" d="M0 170 Q180 120 360 165 T720 160 T1080 150 T1440 160 L1440 220 L0 220Z" />
        </svg>
        <Mushroom side="l" />
        <Mushroom side="r" />
      </div>
      <Fireflies />
    </>
  );
}
