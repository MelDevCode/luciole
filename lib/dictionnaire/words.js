/* =========================================================
   Luciole · Dictionnaire: hand-picked "top picks" (English → standard French)
   Words listed here are always shown FIRST for their English key, and their
   notes (💡) are added to the card. To fix a ranking you don't like, add a line.

   Fields:
     en     main English word (the lookup key)
     alt    other English ways to search for it (optional)
     fr     French word, without article
     art    article for nouns: "le ", "la ", "l'" (optional)
     ipa    IPA, including the article for nouns
     pos    nom | verbe | adjectif | adverbe | interjection
     g      gender for nouns: "m" | "f"
     fem    feminine form for adjectives: { fr, ipa } (optional)
     note   short learner note (optional)
   ========================================================= */
export const WORDS = [
  // ---------- Nouns: autumn & cozy ----------
  { en: "apple",     fr: "pomme",       art: "la ", ipa: "la pɔm",       pos: "nom", g: "f" },
  { en: "leaf",      fr: "feuille",     art: "la ", ipa: "la fœj",       pos: "nom", g: "f" },
  { en: "tree",      fr: "arbre",       art: "l'",  ipa: "laʁbʁ",        pos: "nom", g: "m", note: "Élision : le → l' devant une voyelle." },
  { en: "mushroom",  fr: "champignon",  art: "le ", ipa: "lə ʃɑ̃piɲɔ̃",   pos: "nom", g: "m" },
  { en: "squirrel",  fr: "écureuil",    art: "l'",  ipa: "lekyʁœj",      pos: "nom", g: "m" },
  { en: "hedgehog",  fr: "hérisson",    art: "le ", ipa: "lə eʁisɔ̃",     pos: "nom", g: "m", note: "h aspiré : pas d'élision, pas de liaison (les | hérissons)." },
  { en: "pumpkin",   fr: "citrouille",  art: "la ", ipa: "la sitʁuj",    pos: "nom", g: "f" },
  { en: "autumn",    fr: "automne",     art: "l'",  ipa: "lotɔn",        pos: "nom", g: "m", alt: ["fall"] },
  { en: "winter",    fr: "hiver",       art: "l'",  ipa: "livɛʁ",        pos: "nom", g: "m", note: "h muet : élision (l'hiver) et liaison (les‿hivers)." },
  { en: "spring",    fr: "printemps",   art: "le ", ipa: "lə pʁɛ̃tɑ̃",    pos: "nom", g: "m" },
  { en: "summer",    fr: "été",         art: "l'",  ipa: "lete",         pos: "nom", g: "m" },
  { en: "rain",      fr: "pluie",       art: "la ", ipa: "la plɥi",      pos: "nom", g: "f" },
  { en: "sun",       fr: "soleil",      art: "le ", ipa: "lə sɔlɛj",     pos: "nom", g: "m" },
  { en: "wind",      fr: "vent",        art: "le ", ipa: "lə vɑ̃",        pos: "nom", g: "m" },
  { en: "flower",    fr: "fleur",       art: "la ", ipa: "la flœʁ",      pos: "nom", g: "f" },
  { en: "bird",      fr: "oiseau",      art: "l'",  ipa: "lwazo",        pos: "nom", g: "m" },
  { en: "scarf",     fr: "écharpe",     art: "l'",  ipa: "leʃaʁp",       pos: "nom", g: "f" },
  { en: "sweater",   fr: "pull",        art: "le ", ipa: "lə pyl",       pos: "nom", g: "m", alt: ["jumper"] },
  { en: "blanket",   fr: "couverture",  art: "la ", ipa: "la kuvɛʁtyʁ",  pos: "nom", g: "f" },
  { en: "candle",    fr: "bougie",      art: "la ", ipa: "la buʒi",      pos: "nom", g: "f" },

  // ---------- Nouns: food & drink ----------
  { en: "tea",       fr: "thé",         art: "le ", ipa: "lə te",        pos: "nom", g: "m" },
  { en: "coffee",    fr: "café",        art: "le ", ipa: "lə kafe",      pos: "nom", g: "m" },
  { en: "water",     fr: "eau",         art: "l'",  ipa: "lo",           pos: "nom", g: "f" },
  { en: "milk",      fr: "lait",        art: "le ", ipa: "lə lɛ",        pos: "nom", g: "m" },
  { en: "bread",     fr: "pain",        art: "le ", ipa: "lə pɛ̃",        pos: "nom", g: "m" },
  { en: "cheese",    fr: "fromage",     art: "le ", ipa: "lə fʁɔmaʒ",    pos: "nom", g: "m" },
  { en: "soup",      fr: "soupe",       art: "la ", ipa: "la sup",       pos: "nom", g: "f" },
  { en: "cake",      fr: "gâteau",      art: "le ", ipa: "lə ɡato",      pos: "nom", g: "m" },

  // ---------- Nouns: home & everyday ----------
  { en: "house",     fr: "maison",      art: "la ", ipa: "la mɛzɔ̃",      pos: "nom", g: "f", alt: ["home"] },
  { en: "door",      fr: "porte",       art: "la ", ipa: "la pɔʁt",      pos: "nom", g: "f" },
  { en: "window",    fr: "fenêtre",     art: "la ", ipa: "la f(ə)nɛtʁ",  pos: "nom", g: "f" },
  { en: "table",     fr: "table",       art: "la ", ipa: "la tabl",      pos: "nom", g: "f" },
  { en: "chair",     fr: "chaise",      art: "la ", ipa: "la ʃɛz",       pos: "nom", g: "f" },
  { en: "bed",       fr: "lit",         art: "le ", ipa: "lə li",        pos: "nom", g: "m" },
  { en: "book",      fr: "livre",       art: "le ", ipa: "lə livʁ",      pos: "nom", g: "m" },
  { en: "car",       fr: "voiture",     art: "la ", ipa: "la vwatyʁ",    pos: "nom", g: "f" },
  { en: "train",     fr: "train",       art: "le ", ipa: "lə tʁɛ̃",       pos: "nom", g: "m" },
  { en: "street",    fr: "rue",         art: "la ", ipa: "la ʁy",        pos: "nom", g: "f" },
  { en: "city",      fr: "ville",       art: "la ", ipa: "la vil",       pos: "nom", g: "f", alt: ["town"] },
  { en: "school",    fr: "école",       art: "l'",  ipa: "lekɔl",        pos: "nom", g: "f" },

  // ---------- Nouns: people, animals, body ----------
  { en: "cat",       fr: "chat",        art: "le ", ipa: "lə ʃa",        pos: "nom", g: "m" },
  { en: "dog",       fr: "chien",       art: "le ", ipa: "lə ʃjɛ̃",       pos: "nom", g: "m" },
  { en: "fish",      fr: "poisson",     art: "le ", ipa: "lə pwasɔ̃",     pos: "nom", g: "m", note: "Attention : poisson /pwasɔ̃/ ≠ poison /pwazɔ̃/." },
  { en: "friend",    fr: "ami",         art: "l'",  ipa: "lami",         pos: "nom", g: "m", note: "Féminin : l'amie /lami/ (même prononciation)." },
  { en: "family",    fr: "famille",     art: "la ", ipa: "la famij",     pos: "nom", g: "f" },
  { en: "mother",    fr: "mère",        art: "la ", ipa: "la mɛʁ",       pos: "nom", g: "f", alt: ["mom", "mum"] },
  { en: "father",    fr: "père",        art: "le ", ipa: "lə pɛʁ",       pos: "nom", g: "m", alt: ["dad"] },
  { en: "child",     fr: "enfant",      art: "l'",  ipa: "lɑ̃fɑ̃",         pos: "nom", g: "m", alt: ["kid"], note: "Peut aussi être féminin : une enfant." },
  { en: "hand",      fr: "main",        art: "la ", ipa: "la mɛ̃",        pos: "nom", g: "f" },
  { en: "eye",       fr: "œil",         art: "l'",  ipa: "lœj",          pos: "nom", g: "m", note: "Pluriel irrégulier : les‿yeux /lezjø/." },
  { en: "heart",     fr: "cœur",        art: "le ", ipa: "lə kœʁ",       pos: "nom", g: "m" },

  // ---------- Nouns: time ----------
  { en: "day",       fr: "jour",        art: "le ", ipa: "lə ʒuʁ",       pos: "nom", g: "m" },
  { en: "night",     fr: "nuit",        art: "la ", ipa: "la nɥi",       pos: "nom", g: "f" },
  { en: "morning",   fr: "matin",       art: "le ", ipa: "lə matɛ̃",      pos: "nom", g: "m" },
  { en: "evening",   fr: "soir",        art: "le ", ipa: "lə swaʁ",      pos: "nom", g: "m" },
  { en: "week",      fr: "semaine",     art: "la ", ipa: "la s(ə)mɛn",   pos: "nom", g: "f" },
  { en: "year",      fr: "année",       art: "l'",  ipa: "lane",         pos: "nom", g: "f", note: "Aussi : un an /œ̃n‿ɑ̃/, avec liaison." },

  // ---------- Verbs ----------
  { en: "be",        fr: "être",        ipa: "ɛtʁ",     pos: "verbe" },
  { en: "have",      fr: "avoir",       ipa: "avwaʁ",   pos: "verbe" },
  { en: "go",        fr: "aller",       ipa: "ale",     pos: "verbe" },
  { en: "do",        fr: "faire",       ipa: "fɛʁ",     pos: "verbe", alt: ["make"] },
  { en: "eat",       fr: "manger",      ipa: "mɑ̃ʒe",    pos: "verbe" },
  { en: "drink",     fr: "boire",       ipa: "bwaʁ",    pos: "verbe" },
  { en: "read",      fr: "lire",        ipa: "liʁ",     pos: "verbe" },
  { en: "sleep",     fr: "dormir",      ipa: "dɔʁmiʁ",  pos: "verbe" },
  { en: "speak",     fr: "parler",      ipa: "paʁle",   pos: "verbe", alt: ["talk"] },
  { en: "love",      fr: "aimer",       ipa: "eme",     pos: "verbe", alt: ["like"] },
  { en: "run",       fr: "courir",      ipa: "kuʁiʁ",   pos: "verbe" },
  { en: "walk",      fr: "marcher",     ipa: "maʁʃe",   pos: "verbe" },
  { en: "see",       fr: "voir",        ipa: "vwaʁ",    pos: "verbe" },
  { en: "live",      fr: "habiter",     ipa: "abite",   pos: "verbe", note: "h muet : j'habite /ʒabit/." },
  { en: "learn",     fr: "apprendre",   ipa: "apʁɑ̃dʁ",  pos: "verbe" },

  // ---------- Adjectives ----------
  { en: "red",       fr: "rouge",       ipa: "ʁuʒ",     pos: "adjectif" },
  { en: "orange",    fr: "orange",      ipa: "ɔʁɑ̃ʒ",    pos: "adjectif", note: "Invariable : des feuilles orange." },
  { en: "yellow",    fr: "jaune",       ipa: "ʒon",     pos: "adjectif" },
  { en: "green",     fr: "vert",        ipa: "vɛʁ",     pos: "adjectif", fem: { fr: "verte", ipa: "vɛʁt" } },
  { en: "blue",      fr: "bleu",        ipa: "blø",     pos: "adjectif", fem: { fr: "bleue", ipa: "blø" } },
  { en: "brown",     fr: "marron",      ipa: "maʁɔ̃",    pos: "adjectif", note: "Invariable : des yeux marron." },
  { en: "small",     fr: "petit",       ipa: "pəti",    pos: "adjectif", fem: { fr: "petite", ipa: "pətit" }, alt: ["little"] },
  { en: "big",       fr: "grand",       ipa: "ɡʁɑ̃",     pos: "adjectif", fem: { fr: "grande", ipa: "ɡʁɑ̃d" }, alt: ["tall", "large"] },
  { en: "pretty",    fr: "joli",        ipa: "ʒɔli",    pos: "adjectif", fem: { fr: "jolie", ipa: "ʒɔli" } },
  { en: "beautiful", fr: "beau",        ipa: "bo",      pos: "adjectif", fem: { fr: "belle", ipa: "bɛl" }, note: "Devant une voyelle : un bel‿arbre /œ̃ bɛl‿aʁbʁ/." },
  { en: "good",      fr: "bon",         ipa: "bɔ̃",      pos: "adjectif", fem: { fr: "bonne", ipa: "bɔn" } },
  { en: "new",       fr: "nouveau",     ipa: "nuvo",    pos: "adjectif", fem: { fr: "nouvelle", ipa: "nuvɛl" } },
  { en: "hot",       fr: "chaud",       ipa: "ʃo",      pos: "adjectif", fem: { fr: "chaude", ipa: "ʃod" }, alt: ["warm"] },
  { en: "cold",      fr: "froid",       ipa: "fʁwa",    pos: "adjectif", fem: { fr: "froide", ipa: "fʁwad" } },
  { en: "cozy",      fr: "douillet",    ipa: "dujɛ",    pos: "adjectif", fem: { fr: "douillette", ipa: "dujɛt" }, alt: ["cosy", "comfy"] },
  { en: "soft",      fr: "doux",        ipa: "du",      pos: "adjectif", fem: { fr: "douce", ipa: "dus" } },
  { en: "happy",     fr: "heureux",     ipa: "øʁø",     pos: "adjectif", fem: { fr: "heureuse", ipa: "øʁøz" } },

  // ---------- Adverbs & expressions ----------
  { en: "today",     fr: "aujourd'hui", ipa: "oʒuʁdɥi", pos: "adverbe" },
  { en: "tomorrow",  fr: "demain",      ipa: "d(ə)mɛ̃",  pos: "adverbe" },
  { en: "very",      fr: "très",        ipa: "tʁɛ",     pos: "adverbe" },
  { en: "here",      fr: "ici",         ipa: "isi",     pos: "adverbe" },
  { en: "yes",       fr: "oui",         ipa: "wi",      pos: "adverbe" },
  { en: "no",        fr: "non",         ipa: "nɔ̃",      pos: "adverbe" },
  { en: "hello",     fr: "bonjour",     ipa: "bɔ̃ʒuʁ",   pos: "interjection", alt: ["hi", "good morning"] },
  { en: "goodbye",   fr: "au revoir",   ipa: "o ʁ(ə)vwaʁ", pos: "interjection", alt: ["bye"] },
  { en: "thank you", fr: "merci",       ipa: "mɛʁsi",   pos: "interjection", alt: ["thanks"] },
];
