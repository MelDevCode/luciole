/* Luciole · Paires minimales (ear training)
   Words that differ by ONE sound. None of these pairs repeat the ones already
   shown in Les voyelles or Les consonnes.
   sets: each item is 2 words (or 3 for the nasals): [written, ipa]          */

export const CONTRASTS = [
  {
    id: "y-u", label: "[y] / [u]", hint: "lèvres rondes, langue devant ou derrière",
    sets: [[["rue", "ʁy"], ["roue", "ʁu"]], [["dessus", "də.sy"], ["dessous", "də.su"]], [["pur", "pyʁ"], ["pour", "puʁ"]],
           [["lu", "ly"], ["loup", "lu"]], [["bu", "by"], ["bout", "bu"]], [["su", "sy"], ["sous", "su"]]],
  },
  {
    id: "e-E", label: "[e] / [ɛ]", hint: "é fermé ou è ouvert",
    sets: [[["les", "le"], ["lait", "lɛ"]], [["été", "e.te"], ["était", "e.tɛ"]], [["fée", "fe"], ["fait", "fɛ"]],
           [["pré", "pʁe"], ["prêt", "pʁɛ"]], [["mes", "me"], ["mais", "mɛ"]], [["ses", "se"], ["c'est", "sɛ"]]],
  },
  {
    id: "schwa-e", label: "[ə] / [e]", hint: "singulier ou pluriel ?",
    sets: [[["le", "lə"], ["les", "le"]], [["de", "də"], ["des", "de"]], [["ce", "sə"], ["ces", "se"]],
           [["je", "ʒə"], ["j'ai", "ʒe"]], [["me", "mə"], ["mes", "me"]], [["te", "tə"], ["tes", "te"]]],
  },
  {
    id: "a-an", label: "[a] / [ɑ̃]", hint: "orale ou nasale ?",
    sets: [[["chat", "ʃa"], ["chant", "ʃɑ̃"]], [["sa", "sa"], ["sang", "sɑ̃"]], [["cas", "ka"], ["quand", "kɑ̃"]],
           [["tas", "ta"], ["tant", "tɑ̃"]], [["gars", "ɡa"], ["gant", "ɡɑ̃"]], [["rat", "ʁa"], ["rang", "ʁɑ̃"]]],
  },
  {
    id: "o-on", label: "[o] / [ɔ̃]", hint: "orale ou nasale ?",
    sets: [[["mot", "mo"], ["mon", "mɔ̃"]], [["pot", "po"], ["pont", "pɔ̃"]], [["seau", "so"], ["son", "sɔ̃"]],
           [["eau", "o"], ["on", "ɔ̃"]], [["faux", "fo"], ["font", "fɔ̃"]], [["trop", "tʁo"], ["tronc", "tʁɔ̃"]]],
  },
  {
    id: "nasales", label: "[ɛ̃] / [ɑ̃] / [ɔ̃]", hint: "les trois nasales",
    sets: [[["lin", "lɛ̃"], ["lent", "lɑ̃"], ["long", "lɔ̃"]], [["plein", "plɛ̃"], ["plan", "plɑ̃"], ["plomb", "plɔ̃"]],
           [["frein", "fʁɛ̃"], ["franc", "fʁɑ̃"], ["front", "fʁɔ̃"]], [["teint", "tɛ̃"], ["temps", "tɑ̃"], ["thon", "tɔ̃"]]],
  },
  {
    id: "b-v", label: "[b] / [v]", hint: "deux lèvres, ou dents sur la lèvre",
    sets: [[["bol", "bɔl"], ["vol", "vɔl"]], [["bague", "baɡ"], ["vague", "vaɡ"]], [["base", "baz"], ["vase", "vaz"]],
           [["bœuf", "bœf"], ["veuf", "vœf"]], [["bu", "by"], ["vu", "vy"]], [["bas", "ba"], ["va", "va"]]],
  },
  {
    id: "s-z", label: "[s] / [z]", hint: "le z vibre",
    sets: [[["dessert", "de.sɛʁ"], ["désert", "de.zɛʁ"]], [["coussin", "ku.sɛ̃"], ["cousin", "ku.zɛ̃"]], [["ils sont", "il sɔ̃"], ["ils ont", "il.z‿ɔ̃"]],
           [["russe", "ʁys"], ["ruse", "ʁyz"]], [["sel", "sɛl"], ["zèle", "zɛl"]], [["casser", "ka.se"], ["caser", "ka.ze"]]],
  },
  {
    id: "ch-j", label: "[ʃ] / [ʒ]", hint: "le j vibre",
    sets: [[["bouche", "buʃ"], ["bouge", "buʒ"]], [["hache", "aʃ"], ["âge", "aʒ"]], [["chêne", "ʃɛn"], ["gêne", "ʒɛn"]],
           [["manche", "mɑ̃ʃ"], ["mange", "mɑ̃ʒ"]], [["cache", "kaʃ"], ["cage", "kaʒ"]], [["champ", "ʃɑ̃"], ["gens", "ʒɑ̃"]]],
  },
  {
    id: "r-l", label: "[ʁ] / [l]", hint: "gorge ou bout de la langue",
    sets: [[["riz", "ʁi"], ["lit", "li"]], [["rire", "ʁiʁ"], ["lire", "liʁ"]], [["air", "ɛʁ"], ["aile", "ɛl"]],
           [["roi", "ʁwa"], ["loi", "lwa"]], [["rame", "ʁam"], ["lame", "lam"]]],
  },
];

export const contrastById = id => CONTRASTS.find(c => c.id === id);
