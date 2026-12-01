/* Méli the jellyfish. Usage: <Meli pose="lecture" />
   Poses: repos, joie, ecoute, reflexion, sommeil, lecture,
          guide, alphabet, loupe, chut, pinceau, liaison, consonnes, casque,
          bonjour, surprise, confuse, oups, bravo, telephone, voyage, marche,
          liste, traduction, noel, hiver, anniversaire, cafe, pluie, grammaire.
   next/image needs each picture's real size (to reserve the space and avoid
   the page jumping while it loads); CSS (.meli) decides how big it shows.   */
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

export default function Meli({ pose = "repos", className = "", priority = false }) {
  const [width, height] = SIZES[pose] ?? SIZES.repos;
  return (
    <Image
      className={`meli ${className}`.trim()}
      src={`/img/meli/${pose}.png`}
      width={width}
      height={height}
      alt=""
      priority={priority}
    />
  );
}
