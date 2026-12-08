/* Méli the jellyfish. Usage: <Meli pose="lecture" />
   Poses: repos, joie, ecoute, reflexion, sommeil, lecture,
          guide, alphabet, loupe, chut, pinceau, liaison, consonnes, casque,
          bonjour, surprise, confuse, oups, bravo, telephone, voyage, marche,
          liste, traduction, noel, hiver, anniversaire, cafe, pluie, grammaire.
   next/image needs each picture's real size (to reserve the space and avoid
   the page jumping while it loads); CSS (.meli) decides how big it shows.
   Two drawings per pose: the glowing night one (/img/meli/) and the day one
   for light backgrounds (/img/meli/jour/). Both are in the page; CSS shows
   the one that matches the theme (see .meli-nuit / .meli-jour in globals.css),
   and the hidden one isn't downloaded until it's needed (lazy loading).      */
import Image from "next/image";

const SIZES = {
  repos: [255, 350], joie: [309, 356], ecoute: [278, 293],
  reflexion: [286, 339], sommeil: [286, 261], lecture: [315, 330],
  guide: [344, 360], alphabet: [344, 358], loupe: [344, 360], chut: [344, 360],
  pinceau: [342, 330], liaison: [344, 330], consonnes: [344, 330], casque: [344, 330],
  bonjour: [261, 340], surprise: [258, 340], confuse: [255, 340], oups: [250, 340],
  bravo: [307, 340], telephone: [294, 340], voyage: [289, 340], marche: [314, 340],
  liste: [283, 340], traduction: [325, 340], noel: [326, 340], hiver: [350, 340],
  anniversaire: [256, 340], cafe: [245, 340], pluie: [320, 340], grammaire: [402, 340],
};

// the day drawings (light background), same poses
const SIZES_JOUR = {
  repos: [241, 340], joie: [483, 340], ecoute: [329, 340], reflexion: [287, 340],
  sommeil: [365, 340], lecture: [367, 340], guide: [280, 340], alphabet: [253, 340],
  loupe: [329, 340], chut: [275, 340], pinceau: [276, 340], liaison: [392, 340],
  consonnes: [342, 340], casque: [377, 340], bonjour: [270, 340], surprise: [236, 340],
  confuse: [250, 340], oups: [261, 340], bravo: [312, 340], telephone: [320, 340],
  voyage: [298, 340], marche: [323, 340], liste: [297, 340], traduction: [325, 340],
  noel: [314, 340], hiver: [340, 340], anniversaire: [255, 340], cafe: [230, 340],
  pluie: [312, 340], grammaire: [422, 340],
};

export default function Meli({ pose = "repos", className = "", priority = false }) {
  const known = SIZES[pose] ? pose : "repos";
  const [w, h] = SIZES[known];
  const [wj, hj] = SIZES_JOUR[known];
  const cls = `meli ${className}`.trim();
  return (
    <>
      <Image className={`${cls} meli-nuit`} src={`/img/meli/${known}.png`} width={w} height={h} alt="" priority={priority} />
      <Image className={`${cls} meli-jour`} src={`/img/meli/jour/${known}.png`} width={wj} height={hj} alt="" />
    </>
  );
}
