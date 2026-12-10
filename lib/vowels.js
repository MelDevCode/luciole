/* Luciole · data for the "Les voyelles" page
   Example words: *letters* between asterisks are the ones that make the sound.
   img: mouth picture in public/img/mouths/
   To change a card, edit it here: the page reads everything from this file. */

const M = n => `/img/mouths/${n}.jpg`;

export const ORAL_ROWS = [
  { label: "Fermées", cards: [
    { sym: "[i]", img: M("01-i"), lips: "étirées", tongue: "avant", open: 1,
      desc: "Big smile, tongue high and forward.", spell: "i, î, y", ex: ["v*i*e", "*i*c*i*", "l*i*t"] },
    { sym: "[y]", img: M("05-y"), lips: "arrondies", tongue: "avant", open: 1,
      desc: "Say [i], keep your tongue, round your lips.", spell: "u, û", ex: ["t*u*", "l*u*ne", "r*u*e"],
      note: "Same lips as [u]: the difference is the tongue (forward). Spanish has only [u], so tu ≠ tout, rue ≠ roue." },
    { sym: "[u]", img: M("09-u"), lips: "arrondies", tongue: "arrière", open: 1,
      desc: "Lips pushed forward, tongue pulled back.", spell: "ou, où, oû", ex: ["t*ou*t", "v*ou*s", "l*ou*p"] },
  ]},
  { label: "Mi-fermées", cards: [
    { sym: "[e]", img: M("02-e"), lips: "étirées", tongue: "avant", open: 2,
      desc: "Smile, small opening, tense.", spell: "é, -er, -ez", ex: ["*é*t*é*", "n*ez*", "parl*er*"],
      note: "Spanish has one e, French has three, and they make different words: le [lə] · les [le] · lait [lɛ]." },
    { sym: "[ø]", img: M("06-oe-ferme"), lips: "arrondies", tongue: "avant", open: 2,
      desc: "Say [e], keep your tongue, round your lips.", spell: "eu, œu (end of syllable)", ex: ["f*eu*", "d*eu*x", "bl*eu*"] },
    { sym: "[o]", img: M("10-o"), lips: "arrondies", tongue: "arrière", open: 2,
      desc: "Small tight oval, tongue back.", spell: "o (end of word), au, eau, ô", ex: ["m*o*t", "*eau*", "d*o*s"] },
  ]},
  { label: "Mi-ouvertes", cards: [
    { sym: "[ɛ]", img: M("03-eps"), lips: "étirées", tongue: "avant", open: 3,
      desc: "Relaxed, jaw drops a little more.", spell: "è, ê, ai, e + 2 consonants", ex: ["t*ê*te", "m*è*re", "l*ai*t"] },
    { sym: "[œ]", img: M("07-oe-ouvert"), lips: "arrondies", tongue: "avant", open: 3,
      desc: "Say [ɛ], keep your tongue, round your lips.", spell: "eu, œu + pronounced consonant", ex: ["c*œu*r", "p*eu*r", "fl*eu*r"] },
    { sym: "[ɔ]", img: M("11-o-ouvert"), lips: "arrondies", tongue: "arrière", open: 3,
      desc: "Bigger, looser oval than [o].", spell: "o + pronounced consonant", ex: ["p*o*rte", "m*o*rt", "b*o*l"] },
  ]},
];

export const ORAL_EXTRA = [
  { sym: "[a] ~ [ɑ]", img: M("04-a"), lips: "neutres", tongue: "basse", open: 4,
    desc: "Wide open, relaxed, tongue low and flat.", spell: "a, à, â", ex: ["p*a*p*a*", "ch*a*t", "l*à*"],
    note: "Paris today: one sound, patte = pâte. Some speakers (e.g. in Québec) still say [ɑ] in pâte." },
  { sym: "[ə]", img: M("08-schwa"), lips: "légèrement arrondies", tongue: "centre", open: 2,
    desc: "Short, soft, lightly rounded. Often dropped: p'tit.", spell: "e (unstressed)", ex: ["l*e*", "p*e*tit", "d*e*main"],
    note: "Not the English “uh”: French [ə] is lightly rounded, close to [ø]." },
];

export const NASALS = [
  { sym: "[ɑ̃]", img: M("12-an"), lips: "légèrement arrondies", tongue: "arrière", open: 3, nasal: true,
    desc: "Open, from the back, through the nose.", spell: "an, am, en, em", ex: ["s*an*s", "*en*f*an*t", "t*em*ps"],
    note: "Don't say the n (in Spanish you would): the n only tells you the vowel is nasal. banc = [bɑ̃]." },
  { sym: "[ɔ̃]", img: M("13-on"), lips: "arrondies", tongue: "arrière", open: 2, nasal: true,
    desc: "Rounded like [o], through the nose.", spell: "on, om", ex: ["b*on*", "n*om*", "m*on*de"] },
  { sym: "[ɛ̃] ~ [œ̃]", img: M("14-in"), lips: "étirées", tongue: "avant", open: 3, nasal: true,
    desc: "Open and spread like [ɛ], through the nose.", spell: "in, im, ain, ein, (i)en · un, um", ex: ["v*in*", "p*ain*", "br*un*"],
    note: "Paris today: one sound, brin = brun. Québec, Belgium and southern France still keep [œ̃] in un, brun." },
];

export const SEMIS = [
  { sym: "[j]", img: M("01-i"), lips: "étirées", tongue: "avant", glide: true,
    desc: "A very quick [i] gliding into the next vowel.", spell: "y, i + vowel, ill, -il", ex: ["*y*eux", "f*ill*e", "p*i*ed"] },
  { sym: "[w]", img: M("09-u"), lips: "arrondies", tongue: "arrière", glide: true,
    desc: "A very quick [u]. oi = [wa].", spell: "ou + vowel, oi, oin", ex: ["*ou*i", "m*o*i", "l*o*in"] },
  { sym: "[ɥ]", img: M("05-y"), lips: "arrondies", tongue: "avant", glide: true,
    desc: "A very quick [y]. Lui ≠ Louis!", spell: "u + vowel", ex: ["l*u*i", "n*u*it", "h*u*ile"] },
];

export const PAIRS = [
  [["tu", "ty"], ["tout", "tu"]],
  [["vie", "vi"], ["vue", "vy"]],
  [["peu", "pø"], ["peur", "pœʁ"]],
  [["bon", "bɔ̃"], ["banc", "bɑ̃"]],
  [["vin", "vɛ̃"], ["vent", "vɑ̃"]],
  [["lui", "lɥi"], ["Louis", "lwi"]],
  [["rue", "ʁy"], ["roue", "ʁu"]],
  [["dessus", "də.sy"], ["dessous", "də.su"]],
  [["vont", "vɔ̃"], ["vent", "vɑ̃"]],
  [["le", "lə"], ["les", "le"]],
  [["été", "e.te"], ["était", "e.tɛ"]],
];

/* Native recordings (Wikimedia Commons, via Wiktionary) for the example words.
   Words not listed here are read by the browser voice instead.
   Extracted once from Petit Dico's dictionary, so this page doesn't need to
   load the whole dictionary (several MB) just for ~50 words.            */
export const VOWEL_AUDIO = {
  "papa": "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/3c/Fr-papa.ogg/Fr-papa.ogg.mp3",
  "vie": "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/20/Fr-vie.ogg/Fr-vie.ogg.mp3",
  "ici": "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6a/Fr-ici.ogg/Fr-ici.ogg.mp3",
  "lit": "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/20/Fr-lit.ogg/Fr-lit.ogg.mp3",
  "tu": "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/16/Fr-tu.ogg/Fr-tu.ogg.mp3",
  "lune": "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/75/Fr-lune.ogg/Fr-lune.ogg.mp3",
  "rue": "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7c/Fr-rue.ogg/Fr-rue.ogg.mp3",
  "tout": "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9f/Fr-tout.ogg/Fr-tout.ogg.mp3",
  "vous": "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/aa/Fr-vous.ogg/Fr-vous.ogg.mp3",
  "loup": "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/8f/Fr-loup.ogg/Fr-loup.ogg.mp3",
  "été": "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7e/Fr-%C3%A9t%C3%A9-fr_CA.ogg/Fr-%C3%A9t%C3%A9-fr_CA.ogg.mp3",
  "nez": "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/09/Fr-nez.ogg/Fr-nez.ogg.mp3",
  "parler": "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c3/Fr-parler.ogg/Fr-parler.ogg.mp3",
  "feu": "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/ba/Fr-feu.ogg/Fr-feu.ogg.mp3",
  "deux": "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/08/LL-Q150_%28fra%29-Aemines6-deux.wav/LL-Q150_%28fra%29-Aemines6-deux.wav.mp3",
  "bleu": "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/63/Fr-bleu.ogg/Fr-bleu.ogg.mp3",
  "mot": "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9d/Fr-mot.ogg/Fr-mot.ogg.mp3",
  "eau": "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/04/Fr-eau.ogg/Fr-eau.ogg.mp3",
  "dos": "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0c/Fr-dos.ogg/Fr-dos.ogg.mp3",
  "tête": "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1f/LL-Q150_%28fra%29-Poslovitch-t%C3%AAte.wav/LL-Q150_%28fra%29-Poslovitch-t%C3%AAte.wav.mp3",
  "mère": "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/36/Fr-m%C3%A8re.ogg/Fr-m%C3%A8re.ogg.mp3",
  "lait": "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a9/LL-Q150_%28fra%29-Ltrlg-lait.wav/LL-Q150_%28fra%29-Ltrlg-lait.wav.mp3",
  "cœur": "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/bc/Fr-c%C5%93ur.ogg/Fr-c%C5%93ur.ogg.mp3",
  "peur": "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/02/Fr-peur.ogg/Fr-peur.ogg.mp3",
  "fleur": "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/00/Fr-une_fleur-fr-ouest.ogg/Fr-une_fleur-fr-ouest.ogg.mp3",
  "porte": "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/66/Fr-porte.ogg/Fr-porte.ogg.mp3",
  "mort": "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/11/Fr-mort.ogg/Fr-mort.ogg.mp3",
  "bol": "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/46/Fr-bol.ogg/Fr-bol.ogg.mp3",
   "chat": "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/65/Fr-chat.ogg/Fr-chat.ogg.mp3",
  "là": "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/65/Fr-l%C3%A0.ogg/Fr-l%C3%A0.ogg.mp3",
  "le": "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d1/Fr-le.ogg/Fr-le.ogg.mp3",
  "petit": "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/24/Fr-petit.ogg/Fr-petit.ogg.mp3",
  "demain": "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/Fr-demain.ogg/Fr-demain.ogg.mp3",
  "sans": "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/01/Fr-sans.ogg/Fr-sans.ogg.mp3",
  "enfant": "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/81/Fr-enfant.ogg/Fr-enfant.ogg.mp3",
  "temps": "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6f/Fr-temps.ogg/Fr-temps.ogg.mp3",
  "bon": "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/00/Fr-bon.ogg/Fr-bon.ogg.mp3",
  "nom": "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/01/Fr-nom.ogg/Fr-nom.ogg.mp3",
  "monde": "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b9/Fr-monde.ogg/Fr-monde.ogg.mp3",
  "vin": "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d6/Fr-vin.ogg/Fr-vin.ogg.mp3",
  "pain": "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/23/Fr-Pain-fr-Paris.ogg/Fr-Pain-fr-Paris.ogg.mp3",
  "brun": "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/8b/Fr-brun.ogg/Fr-brun.ogg.mp3",
  "fille": "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f1/Fr-fille.ogg/Fr-fille.ogg.mp3",
  "pied": "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/40/Fr-pied.ogg/Fr-pied.ogg.mp3",
  "oui": "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/51/Fr-oui.ogg/Fr-oui.ogg.mp3",
  "moi": "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4f/Fr-moi.ogg/Fr-moi.ogg.mp3",
  "loin": "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1c/Fr-loin.ogg/Fr-loin.ogg.mp3",
  "lui": "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/2a/Fr-lui.ogg/Fr-lui.ogg.mp3",
  "nuit": "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4c/Fr-nuit.ogg/Fr-nuit.ogg.mp3",
  "huile": "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5d/Fr-huile.ogg/Fr-huile.ogg.mp3",
  "vue": "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5c/Fr-vue.ogg/Fr-vue.ogg.mp3",
  "peu": "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/aa/LL-Q150_%28fra%29-Penegal-peu.wav/LL-Q150_%28fra%29-Penegal-peu.wav.mp3",
  "banc": "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b7/Fr-banc.ogg/Fr-banc.ogg.mp3",
  "vent": "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/64/Fr-vent.ogg/Fr-vent.ogg.mp3",
};
