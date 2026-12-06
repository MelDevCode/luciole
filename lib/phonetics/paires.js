/* Luciole · Paires minimales (ear training)
   Words that differ by ONE sound. None of these pairs repeat the ones already
   shown in Les voyelles or Les consonnes.
   sets: each item is 2 words (or 3 for the nasals): [written, ipa, English]          */

export const CONTRASTS = [
  {
    id: "y-u", label: "[y] / [u]", hint: "lèvres rondes, langue devant ou derrière",
    sets: [[["rue", "ʁy", "street"], ["roue", "ʁu", "wheel"]], [["dessus", "də.sy", "on top"], ["dessous", "də.su", "underneath"]], [["pur", "pyʁ", "pure"], ["pour", "puʁ", "for"]],
           [["lu", "ly", "read (past)"], ["loup", "lu", "wolf"]], [["bu", "by", "drunk (past of boire)"], ["bout", "bu", "end, tip"]], [["su", "sy", "known (past of savoir)"], ["sous", "su", "under"]]],
  },
  {
    id: "e-E", label: "[e] / [ɛ]", hint: "é fermé ou è ouvert",
    sets: [[["les", "le", "the (plural)"], ["lait", "lɛ", "milk"]], [["été", "e.te", "summer"], ["était", "e.tɛ", "was"]], [["fée", "fe", "fairy"], ["fait", "fɛ", "done; fact"]],
           [["pré", "pʁe", "meadow"], ["prêt", "pʁɛ", "ready"]], [["mes", "me", "my (plural)"], ["mais", "mɛ", "but"]], [["ses", "se", "his / her (plural)"], ["c'est", "sɛ", "it is"]]],
  },
  {
    id: "schwa-e", label: "[ə] / [e]", hint: "singulier ou pluriel ?",
    sets: [[["le", "lə", "the (masc.)"], ["les", "le", "the (plural)"]], [["de", "də", "of"], ["des", "de", "some"]], [["ce", "sə", "this"], ["ces", "se", "these"]],
           [["je", "ʒə", "I"], ["j'ai", "ʒe", "I have"]], [["me", "mə", "me"], ["mes", "me", "my (plural)"]], [["te", "tə", "you (object)"], ["tes", "te", "your (plural)"]]],
  },
  {
    id: "a-an", label: "[a] / [ɑ̃]", hint: "orale ou nasale ?",
    sets: [[["chat", "ʃa", "cat"], ["chant", "ʃɑ̃", "song"]], [["sa", "sa", "his / her (fem.)"], ["sang", "sɑ̃", "blood"]], [["cas", "ka", "case"], ["quand", "kɑ̃", "when"]],
           [["tas", "ta", "pile"], ["tant", "tɑ̃", "so much"]], [["gars", "ɡa", "guy"], ["gant", "ɡɑ̃", "glove"]], [["rat", "ʁa", "rat"], ["rang", "ʁɑ̃", "row, rank"]]],
  },
  {
    id: "o-on", label: "[o] / [ɔ̃]", hint: "orale ou nasale ?",
    sets: [[["mot", "mo", "word"], ["mon", "mɔ̃", "my"]], [["pot", "po", "pot, jar"], ["pont", "pɔ̃", "bridge"]], [["seau", "so", "bucket"], ["son", "sɔ̃", "sound; his / her"]],
           [["eau", "o", "water"], ["on", "ɔ̃", "we, one"]], [["faux", "fo", "false"], ["font", "fɔ̃", "(they) make"]], [["trop", "tʁo", "too much"], ["tronc", "tʁɔ̃", "trunk"]]],
  },
  {
    id: "nasales", label: "[ɛ̃] / [ɑ̃] / [ɔ̃]", hint: "les trois nasales",
    sets: [[["lin", "lɛ̃", "linen"], ["lent", "lɑ̃", "slow"], ["long", "lɔ̃", "long"]], [["plein", "plɛ̃", "full"], ["plan", "plɑ̃", "plan, map"], ["plomb", "plɔ̃", "lead (metal)"]],
           [["frein", "fʁɛ̃", "brake"], ["franc", "fʁɑ̃", "frank; franc"], ["front", "fʁɔ̃", "forehead"]], [["teint", "tɛ̃", "complexion"], ["temps", "tɑ̃", "time; weather"], ["thon", "tɔ̃", "tuna"]]],
  },
  {
    id: "b-v", label: "[b] / [v]", hint: "deux lèvres, ou dents sur la lèvre",
    sets: [[["bol", "bɔl", "bowl"], ["vol", "vɔl", "flight; theft"]], [["bague", "baɡ", "ring"], ["vague", "vaɡ", "wave"]], [["base", "baz", "base"], ["vase", "vaz", "vase"]],
           [["bœuf", "bœf", "beef, ox"], ["veuf", "vœf", "widower"]], [["bu", "by", "drunk (past of boire)"], ["vu", "vy", "seen"]], [["bas", "ba", "low"], ["va", "va", "goes"]]],
  },
  {
    id: "s-z", label: "[s] / [z]", hint: "le z vibre",
    sets: [[["dessert", "de.sɛʁ", "dessert"], ["désert", "de.zɛʁ", "desert"]], [["coussin", "ku.sɛ̃", "cushion"], ["cousin", "ku.zɛ̃", "cousin"]], [["ils sont", "il sɔ̃", "they are"], ["ils ont", "il.z‿ɔ̃", "they have"]],
           [["russe", "ʁys", "Russian"], ["ruse", "ʁyz", "trick"]], [["sel", "sɛl", "salt"], ["zèle", "zɛl", "zeal"]], [["casser", "ka.se", "to break"], ["caser", "ka.ze", "to fit in"]]],
  },
  {
    id: "ch-j", label: "[ʃ] / [ʒ]", hint: "le j vibre",
    sets: [[["bouche", "buʃ", "mouth"], ["bouge", "buʒ", "moves"]], [["hache", "aʃ", "axe"], ["âge", "aʒ", "age"]], [["chêne", "ʃɛn", "oak"], ["gêne", "ʒɛn", "discomfort"]],
           [["manche", "mɑ̃ʃ", "sleeve"], ["mange", "mɑ̃ʒ", "eats"]], [["cache", "kaʃ", "hides; hiding place"], ["cage", "kaʒ", "cage"]], [["champ", "ʃɑ̃", "field"], ["gens", "ʒɑ̃", "people"]]],
  },
  {
    id: "r-l", label: "[ʁ] / [l]", hint: "gorge ou bout de la langue",
    sets: [[["riz", "ʁi", "rice"], ["lit", "li", "bed"]], [["rire", "ʁiʁ", "to laugh"], ["lire", "liʁ", "to read"]], [["air", "ɛʁ", "air"], ["aile", "ɛl", "wing"]],
           [["roi", "ʁwa", "king"], ["loi", "lwa", "law"]], [["rame", "ʁam", "oar"], ["lame", "lam", "blade"]]],
  },
];

export const contrastById = id => CONTRASTS.find(c => c.id === id);
