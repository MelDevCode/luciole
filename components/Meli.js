/* Méli the jellyfish. Usage: <Meli pose="lecture" />  (or className="small", "tile-meli"…)
   Two drawings per pose: the glowing night one (/img/meli/) and the day one
   (/img/meli/jour/). Both are rendered; globals.css shows the one that matches
   the theme (.meli-nuit / .meli-jour), and the hidden one isn't downloaded
   until it's needed (lazy loading).

   SAME SIZE EVERYWHERE: the drawings have different amounts of empty space and
   glow around the jellyfish, so a fixed image width made some Mélis look tiny.
   GEO holds, for every drawing, its size and the box around the jellyfish
   itself (x, y, w, h as fractions of the image, from pixels with alpha > 128;
   made by a script, re-run it when a drawing changes). Each Méli is shown in a
   box exactly that size, with the jellyfish height = --meli-h (set per place in
   CSS); the image is scaled and shifted so the jellyfish fills the box, and the
   glow simply spills outside it.                                              */
import Image from "next/image";

// pose: { n: night [width, height, x, y, w, h], j: day [same] }
const GEO = {
  alphabet: { n: [344, 358, 0.186, 0.087, 0.683, 0.894], j: [253, 340, 0.091, 0.059, 0.854, 0.894] },
  anniversaire: { n: [256, 340, 0.098, 0.065, 0.816, 0.874], j: [255, 340, 0.075, 0.044, 0.871, 0.909] },
  bonjour: { n: [261, 340, 0.1, 0.103, 0.816, 0.826], j: [270, 340, 0.067, 0.041, 0.859, 0.897] },
  bravo: { n: [307, 340, 0.068, 0.059, 0.87, 0.871], j: [312, 340, 0.051, 0.053, 0.846, 0.894] },
  cafe: { n: [245, 340, 0.147, 0.109, 0.755, 0.838], j: [230, 340, 0.061, 0.041, 0.857, 0.897] },
  casque: { n: [344, 330, 0.081, 0.17, 0.799, 0.77], j: [377, 340, 0.053, 0.059, 0.883, 0.888] },
  chut: { n: [344, 360, 0.18, 0.211, 0.616, 0.753], j: [275, 340, 0.08, 0.059, 0.735, 0.888] },
  confuse: { n: [255, 340, 0.114, 0.091, 0.788, 0.835], j: [250, 340, 0.076, 0.065, 0.792, 0.876] },
  consonnes: { n: [344, 330, 0.142, 0.167, 0.709, 0.797], j: [342, 340, 0.044, 0.224, 0.605, 0.732] },
  ecoute: { n: [278, 293, 0.061, 0.078, 0.928, 0.898], j: [329, 340, 0.058, 0.044, 0.878, 0.909] },
  grammaire: { n: [402, 340, 0.082, 0.121, 0.851, 0.803], j: [422, 340, 0.047, 0.041, 0.896, 0.891] },
  guide: { n: [344, 360, 0.195, 0.206, 0.724, 0.694], j: [280, 340, 0.086, 0.274, 0.807, 0.626] },
  hiver: { n: [350, 340, 0.077, 0.074, 0.857, 0.859], j: [340, 340, 0.044, 0.044, 0.915, 0.903] },
  joie: { n: [309, 356, 0.155, 0.053, 0.786, 0.924], j: [483, 340, 0.277, 0.041, 0.46, 0.906] },
  lecture: { n: [315, 330, 0.086, 0.148, 0.876, 0.827], j: [367, 340, 0.076, 0.062, 0.866, 0.885] },
  liaison: { n: [344, 330, 0.134, 0.218, 0.814, 0.724], j: [392, 340, 0.23, 0.203, 0.724, 0.75] },
  liste: { n: [283, 340, 0.102, 0.115, 0.816, 0.818], j: [297, 340, 0.071, 0.044, 0.875, 0.906] },
  loupe: { n: [344, 360, 0.166, 0.225, 0.733, 0.708], j: [329, 340, 0.064, 0.079, 0.875, 0.859] },
  marche: { n: [314, 340, 0.086, 0.112, 0.838, 0.821], j: [323, 340, 0.056, 0.053, 0.901, 0.891] },
  noel: { n: [326, 340, 0.071, 0.068, 0.862, 0.868], j: [314, 340, 0.045, 0.056, 0.914, 0.894] },
  oups: { n: [250, 340, 0.088, 0.121, 0.824, 0.818], j: [261, 340, 0.054, 0.047, 0.877, 0.906] },
  pinceau: { n: [342, 330, 0.184, 0.076, 0.778, 0.888], j: [276, 340, 0.105, 0.074, 0.826, 0.885] },
  pluie: { n: [320, 340, 0.069, 0.065, 0.869, 0.894], j: [312, 340, 0.051, 0.044, 0.885, 0.915] },
  reflexion: { n: [286, 339, 0.031, 0.106, 0.927, 0.861], j: [287, 340, 0.146, 0.047, 0.697, 0.903] },
  repos: { n: [255, 350, 0.098, 0.131, 0.8, 0.854], j: [241, 340, 0.087, 0.053, 0.73, 0.894] },
  sommeil: { n: [286, 261, 0.049, 0.065, 0.916, 0.908], j: [365, 340, 0.101, 0.153, 0.849, 0.8] },
  surprise: { n: [258, 340, 0.081, 0.068, 0.837, 0.871], j: [236, 340, 0.064, 0.038, 0.881, 0.909] },
  telephone: { n: [294, 340, 0.088, 0.121, 0.806, 0.812], j: [320, 340, 0.072, 0.041, 0.841, 0.906] },
  traduction: { n: [325, 340, 0.077, 0.082, 0.846, 0.85], j: [325, 340, 0.055, 0.053, 0.898, 0.894] },
  voyage: { n: [289, 340, 0.128, 0.065, 0.792, 0.871], j: [298, 340, 0.067, 0.047, 0.866, 0.909] },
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
