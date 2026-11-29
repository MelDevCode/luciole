/* Luciole · Dictionnaire: conjugation labels and the auxiliaries
   (no data loading: safe for the server AND the browser)              */

export const TENSES = [
  { key: "present", label: "Présent" },
  { key: "passe", label: "Passé composé" },
  { key: "imparfait", label: "Imparfait" },
  { key: "futur", label: "Futur" },
];

export const PERSONS = ["je", "tu", "il / elle", "nous", "vous", "ils / elles"];

export const GROUP = { 0: "auxiliaire", 1: "1er groupe", 2: "2e groupe", 3: "3e groupe" };
export const AUX = { a: "avec avoir", e: "avec être" };

// Present of the two auxiliaries, for the passé composé: [written, ipa]
export const AUX_PRESENT = {
  a: [["ai", "e"], ["a[s]", "a"], ["a", "a"], ["avon[s]", "a.vɔ̃"], ["ave[z]", "a.ve"], ["on[t]", "ɔ̃"]],
  e: [["sui[s]", "sɥi"], ["e[s]", "ɛ"], ["es[t]", "ɛ"], ["somm[es]", "sɔm"], ["ête[s]", "ɛt"], ["son[t]", "sɔ̃"]],
};

// Present of aller, for the futur proche (je vais + infinitive)
export const ALLER_PRESENT = [["vai[s]", "vɛ"], ["va[s]", "va"], ["va", "va"], ["allon[s]", "a.lɔ̃"], ["alle[z]", "a.le"], ["von[t]", "vɔ̃"]];

/* The ~200 most frequent French verbs. Used to decide when a conjugated form
   is worth pointing out: "est" → être yes, "pomme" → pommer no.          */
export const COMMON_VERBS = new Set(("être avoir faire dire pouvoir aller voir savoir vouloir venir falloir devoir " +
  "croire trouver donner prendre parler aimer passer mettre demander tenir sembler laisser rester penser entendre " +
  "regarder répondre rendre connaître paraître arriver sentir attendre vivre chercher sortir comprendre porter " +
  "devenir entrer appeler tomber partir reprendre écrire suivre revenir montrer mourir jouer recevoir lire " +
  "servir finir ouvrir perdre courir commencer marcher manger boire dormir travailler habiter étudier écouter " +
  "chanter danser acheter payer fermer apprendre vendre préférer cuisiner nager voyager laver adorer détester " +
  "choisir oublier essayer envoyer rentrer monter descendre naître rire sourire offrir permettre promettre " +
  "conduire construire produire dire lever asseoir battre boire coudre craindre peindre plaire pleuvoir " +
  "valoir vaincre joindre éteindre atteindre tuer gagner aider changer garder jeter tirer pousser compter " +
  "raconter quitter rencontrer retrouver retourner sauter toucher tourner utiliser visiter crier pleurer " +
  "rêver espérer expliquer imaginer inviter mériter nettoyer préparer présenter protéger ranger réfléchir " +
  "remercier remplir réussir grandir grossir maigrir obéir punir rougir vieillir bâtir agir avancer " +
  "décider découvrir dessiner deviner discuter emprunter enseigner entrer fumer goûter laisser louer mentir " +
  "neiger organiser oser partager peser plier poser prêter prier prononcer proposer réparer répéter " +
  "réveiller rouler signer souhaiter tenter terminer traduire vérifier voler appartenir apercevoir " +
  "s'appeler se lever se laver").split(" "));

/* 1er groupe: -er (except aller) · 2e: -ir with "nous …issons" · 3e: everything else.
   être and avoir are usually listed apart as "auxiliaires".               */
export function verbGroup(verb, nousForm = "") {
  if (verb === "être" || verb === "avoir") return 0;
  if (/er$/.test(verb) && verb !== "aller") return 1;
  if (/ir$/.test(verb) && /issons$/.test(nousForm.replace(/[[\]]/g, ""))) return 2;
  return 3;
}

/* Passé composé: present of avoir/être + participle, with (e)/(e)s agreement for être.
   c = the object returned by conjugation() in engine.js                    */
export function passeCompose(c) {
  const [pp, ppIpa] = c.participle;
  return AUX_PRESENT[c.aux].map(([aux, auxIpa], n) => {
    if (!c.tenses.present[n]) return null;                     // falloir: only "il a fallu"
    const agree = c.aux === "e" ? (n < 3 ? "(e)" : "(e)s") : "";
    return [`${aux} ${pp}${agree}`, `${auxIpa} ${ppIpa}`];
  });
}

// Futur proche: present of aller + infinitive
export function futurProche(c) {
  return ALLER_PRESENT.map(([aller, allerIpa], n) =>
    c.tenses.present[n] ? [`${aller} ${c.verb}`, `${allerIpa} ${c.ipa}`] : null);
}

// The four tenses as tables: { present, passe, imparfait, futur }
export function allTenses(c) {
  return { present: c.tenses.present, passe: passeCompose(c), imparfait: c.tenses.imparfait, futur: c.tenses.futur };
}
