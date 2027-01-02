/* Méli the jellyfish. Usage: <Meli pose="lecture" />  (or className="small", "tile-meli"…)
   Two drawings per pose: the glowing night one (/img/meli/) and the day one
   (/img/meli/jour/). Both are rendered; globals.css shows the one that matches
   the theme (.meli-nuit / .meli-jour), and the hidden one isn't downloaded
   until it's needed (lazy loading).

   SAME SIZE EVERYWHERE: the drawings have different amounts of empty space and
   glow around the jellyfish, so a fixed image width made some Mélis look tiny.
   GEO holds, for every drawing, its size and a box (x, y, w, h as fractions of
   the image, from pixels with alpha > 128; update it when a drawing changes).
   Left to right the box holds everything drawn: Méli and her props (speech
   bubbles, stars, notes…), so nothing solid can be cut off or slide under the
   text beside her. Top to bottom it is Méli herself. Each Méli is shown in a
   box exactly that size, with its height = --meli-h (set per place in CSS); the
   image is scaled and shifted to fill the box, and only the soft glow spills
   outside it.                                                              */
import Image from "next/image";

// pose: { n: night [width, height, x, y, w, h], j: day [same] }
const GEO = {
  alphabet: { n: [344, 358, 0.186, 0.087, 0.683, 0.894], j: [256, 340, 0.051, 0.018, 0.898, 0.965] },
  anniversaire: { n: [256, 340, 0.098, 0.065, 0.816, 0.874], j: [185, 340, 0.032, 0.018, 0.935, 0.965] },
  bonjour: { n: [261, 340, 0.1, 0.103, 0.816, 0.826], j: [201, 340, 0.03, 0.018, 0.94, 0.965] },
  bravo: { n: [307, 340, 0.068, 0.059, 0.87, 0.871], j: [247, 340, 0.024, 0.018, 0.951, 0.965] },
  cafe: { n: [245, 340, 0.147, 0.109, 0.755, 0.838], j: [209, 340, 0.029, 0.018, 0.943, 0.965] },
  casque: { n: [344, 330, 0.081, 0.17, 0.799, 0.77], j: [226, 340, 0.027, 0.018, 0.947, 0.965] },
  chut: { n: [344, 360, 0.18, 0.211, 0.616, 0.753], j: [207, 340, 0.058, 0.018, 0.913, 0.965] },
  confuse: { n: [255, 340, 0.114, 0.091, 0.788, 0.835], j: [191, 340, 0.031, 0.018, 0.937, 0.965] },
  consonnes: { n: [344, 330, 0.142, 0.167, 0.709, 0.797], j: [219, 340, 0.059, 0.018, 0.913, 0.965] },
  ecoute: { n: [278, 293, 0.061, 0.078, 0.928, 0.898], j: [220, 340, 0.027, 0.021, 0.941, 0.962] },
  grammaire: { n: [402, 340, 0.082, 0.121, 0.851, 0.803], j: [422, 340, 0.047, 0.041, 0.896, 0.891] },
  guide: { n: [344, 360, 0.195, 0.206, 0.724, 0.694], j: [213, 340, 0.028, 0.018, 0.944, 0.965] },
  hiver: { n: [350, 340, 0.077, 0.074, 0.857, 0.859], j: [229, 340, 0.026, 0.018, 0.948, 0.965] },
  joie: { n: [309, 356, 0.155, 0.053, 0.786, 0.924], j: [207, 340, 0.029, 0.018, 0.942, 0.965] },
  lecture: { n: [315, 330, 0.086, 0.148, 0.876, 0.827], j: [211, 340, 0.033, 0.018, 0.938, 0.965] },
  liaison: { n: [344, 330, 0.134, 0.218, 0.814, 0.724], j: [345, 340, 0.02, 0.018, 0.962, 0.962] },
  liste: { n: [283, 340, 0.102, 0.115, 0.816, 0.818], j: [216, 340, 0.028, 0.018, 0.944, 0.965] },
  loupe: { n: [344, 360, 0.166, 0.225, 0.733, 0.708], j: [183, 340, 0.038, 0.018, 0.929, 0.962] },
  marche: { n: [314, 340, 0.086, 0.112, 0.838, 0.821], j: [167, 340, 0.036, 0.018, 0.922, 0.965] },
  noel: { n: [326, 340, 0.071, 0.068, 0.862, 0.868], j: [240, 340, 0.025, 0.018, 0.95, 0.965] },
  oups: { n: [250, 340, 0.088, 0.121, 0.824, 0.818], j: [188, 340, 0.032, 0.021, 0.936, 0.962] },
  pinceau: { n: [342, 330, 0.184, 0.076, 0.778, 0.888], j: [253, 340, 0.047, 0.018, 0.929, 0.965] },
  pluie: { n: [320, 340, 0.069, 0.065, 0.869, 0.894], j: [212, 340, 0.028, 0.068, 0.943, 0.915] },
  reflexion: { n: [286, 339, 0.031, 0.106, 0.927, 0.861], j: [194, 340, 0.031, 0.018, 0.938, 0.965] },
  repos: { n: [255, 350, 0.098, 0.131, 0.8, 0.854], j: [183, 340, 0.033, 0.018, 0.934, 0.965] },
  sommeil: { n: [286, 261, 0.049, 0.065, 0.916, 0.908], j: [210, 340, 0.029, 0.018, 0.943, 0.965] },
  surprise: { n: [258, 340, 0.081, 0.068, 0.837, 0.871], j: [187, 340, 0.032, 0.021, 0.93, 0.962] },
  telephone: { n: [294, 340, 0.088, 0.121, 0.806, 0.812], j: [205, 340, 0.034, 0.018, 0.937, 0.965] },
  traduction: { n: [325, 340, 0.077, 0.082, 0.846, 0.85], j: [313, 340, 0.019, 0.018, 0.962, 0.962] },
  voyage: { n: [289, 340, 0.128, 0.065, 0.792, 0.871], j: [216, 340, 0.032, 0.018, 0.94, 0.962] },
};

const r = n => Math.round(n * 1000) / 1000;

function Pic({ src, g, className, priority, eager }) {
  const [W, H, x, y, w, h] = g;
  // every length is a multiple of --meli-h (the jellyfish's height on screen)
  const per = 1 / (h * H);                       // screen px per image px, in units of --meli-h
  const box = { width: `calc(var(--meli-h) * ${r(w * W * per)})` };
  const img = {
    height: `calc(var(--meli-h) * ${r(1 / h)})`,
    left: `calc(var(--meli-h) * ${r(-x * W * per)})`,
    top: `calc(var(--meli-h) * ${r(-y / h)})`,
  };
  return (
    <span className={className} style={box}>
      <Image src={src} width={W} height={H} alt="" priority={priority} loading={eager ? "eager" : undefined} style={img} />
    </span>
  );
}

export default function Meli({ pose = "repos", className = "", priority = false }) {
  const known = GEO[pose] ? pose : "repos";
  const cls = `meli ${className}`.trim();
  return (
    <>
      <Pic className={`${cls} meli-nuit`} src={`/img/meli/${known}.png`} g={GEO[known].n} priority={priority} />
      {/* the day drawing isn't preloaded too (only one theme shows), but it loads at once when Méli is a priority */}
      <Pic className={`${cls} meli-jour`} src={`/img/meli/jour/${known}.png`} g={GEO[known].j} eager={priority} />
    </>
  );
}
