/* Le Circuit des accords · the parts and all their forms.
   Forms by key: ms (masc. sing.) · fs · mp · fp, each [written, IPA].
   v = the form before a vowel / silent h, its IPA ending in ‿ (liaison) or
   ⁀ (enchaînement), or an elision (l'): it joins the next word directly.   */

export const NOUNS = {
  ami:      { kind: "person", vowel: true,  g: "both", ms: ["ami", "a.mi"], fs: ["amie", "a.mi"], mp: ["amis", "a.mi"], fp: ["amies", "a.mi"] },
  voisin:   { kind: "person", vowel: false, g: "both", ms: ["voisin", "vwa.zɛ̃"], fs: ["voisine", "vwa.zin"], mp: ["voisins", "vwa.zɛ̃"], fp: ["voisines", "vwa.zin"] },
  étudiant: { kind: "person", vowel: true,  g: "both", ms: ["étudiant", "e.ty.djɑ̃"], fs: ["étudiante", "e.ty.djɑ̃t"], mp: ["étudiants", "e.ty.djɑ̃"], fp: ["étudiantes", "e.ty.djɑ̃t"] },
  enfant:   { kind: "person", vowel: true,  g: "both", ms: ["enfant", "ɑ̃.fɑ̃"], fs: ["enfant", "ɑ̃.fɑ̃"], mp: ["enfants", "ɑ̃.fɑ̃"], fp: ["enfants", "ɑ̃.fɑ̃"], epicene: true },
  robe:     { kind: "thing",  vowel: false, g: "f", fs: ["robe", "ʁɔb"], fp: ["robes", "ʁɔb"] },
  livre:    { kind: "thing",  vowel: false, g: "m", ms: ["livre", "livʁ"], mp: ["livres", "livʁ"] },
  hôtel:    { kind: "thing",  vowel: true,  g: "m", ms: ["hôtel", "o.tɛl"], mp: ["hôtels", "o.tɛl"], hMuet: true },
  maison:   { kind: "thing",  vowel: false, g: "f", fs: ["maison", "mɛ.zɔ̃"], fp: ["maisons", "mɛ.zɔ̃"] },
};

export const DETS = {
  un:   { label: "un · une · des",       ms: ["un", "œ̃"], fs: ["une", "yn"], mp: ["des", "de"], fp: ["des", "de"],
          v: { ms: ["un", "œ̃.n‿"], fs: ["une", "y.n⁀"], mp: ["des", "de.z‿"], fp: ["des", "de.z‿"] } },
  le:   { label: "le · la · les",        ms: ["le", "lə"], fs: ["la", "la"], mp: ["les", "le"], fp: ["les", "le"],
          v: { ms: ["l'", "l"], fs: ["l'", "l"], mp: ["les", "le.z‿"], fp: ["les", "le.z‿"] } },
  mon:  { label: "mon · ma · mes",       ms: ["mon", "mɔ̃"], fs: ["ma", "ma"], mp: ["mes", "me"], fp: ["mes", "me"],
          v: { ms: ["mon", "mɔ̃.n‿"], fs: ["mon", "mɔ̃.n‿"], mp: ["mes", "me.z‿"], fp: ["mes", "me.z‿"] } },
  ce:   { label: "ce · cette · ces",     ms: ["ce", "sə"], fs: ["cette", "sɛt"], mp: ["ces", "se"], fp: ["ces", "se"],
          v: { ms: ["cet", "sɛ.t⁀"], fs: ["cette", "sɛ.t⁀"], mp: ["ces", "se.z‿"], fp: ["ces", "se.z‿"] } },
  quel: { label: "quel · quelle…",       ms: ["quel", "kɛl"], fs: ["quelle", "kɛl"], mp: ["quels", "kɛl"], fp: ["quelles", "kɛl"],
          v: { ms: ["quel", "kɛ.l⁀"], fs: ["quelle", "kɛ.l⁀"], mp: ["quels", "kɛl.z‿"], fp: ["quelles", "kɛl.z‿"] } },
};

// adjectives that go BEFORE the noun (beau, nouveau, vieux have a special form before a vowel)
export const BEFORE = {
  petit:   { ms: ["petit", "pə.ti"], fs: ["petite", "pə.tit"], mp: ["petits", "pə.ti"], fp: ["petites", "pə.tit"],
             v: { ms: ["petit", "pə.ti.t‿"], fs: ["petite", "pə.ti.t⁀"], mp: ["petits", "pə.ti.z‿"], fp: ["petites", "pə.tit.z‿"] } },
  grand:   { ms: ["grand", "ɡʁɑ̃"], fs: ["grande", "ɡʁɑ̃d"], mp: ["grands", "ɡʁɑ̃"], fp: ["grandes", "ɡʁɑ̃d"],
             v: { ms: ["grand", "ɡʁɑ̃.t‿"], fs: ["grande", "ɡʁɑ̃.d⁀"], mp: ["grands", "ɡʁɑ̃.z‿"], fp: ["grandes", "ɡʁɑ̃d.z‿"] } },
  beau:    { ms: ["beau", "bo"], fs: ["belle", "bɛl"], mp: ["beaux", "bo"], fp: ["belles", "bɛl"],
             v: { ms: ["bel", "bɛ.l⁀"], fs: ["belle", "bɛ.l⁀"], mp: ["beaux", "bo.z‿"], fp: ["belles", "bɛl.z‿"] } },
  nouveau: { ms: ["nouveau", "nu.vo"], fs: ["nouvelle", "nu.vɛl"], mp: ["nouveaux", "nu.vo"], fp: ["nouvelles", "nu.vɛl"],
             v: { ms: ["nouvel", "nu.vɛ.l⁀"], fs: ["nouvelle", "nu.vɛ.l⁀"], mp: ["nouveaux", "nu.vo.z‿"], fp: ["nouvelles", "nu.vɛl.z‿"] } },
  vieux:   { ms: ["vieux", "vjø"], fs: ["vieille", "vjɛj"], mp: ["vieux", "vjø"], fp: ["vieilles", "vjɛj"],
             v: { ms: ["vieil", "vjɛ.j⁀"], fs: ["vieille", "vjɛ.j⁀"], mp: ["vieux", "vjø.z‿"], fp: ["vieilles", "vjɛj.z‿"] } },
};

// adjectives that go AFTER the noun, or after être
export const AFTER = {
  français:    { kinds: ["person", "thing"], ms: ["français", "fʁɑ̃.sɛ"], fs: ["française", "fʁɑ̃.sɛz"], mp: ["français", "fʁɑ̃.sɛ"], fp: ["françaises", "fʁɑ̃.sɛz"] },
  canadien:    { kinds: ["person", "thing"], ms: ["canadien", "ka.na.djɛ̃"], fs: ["canadienne", "ka.na.djɛn"], mp: ["canadiens", "ka.na.djɛ̃"], fp: ["canadiennes", "ka.na.djɛn"] },
  sportif:     { kinds: ["person"], ms: ["sportif", "spɔʁ.tif"], fs: ["sportive", "spɔʁ.tiv"], mp: ["sportifs", "spɔʁ.tif"], fp: ["sportives", "spɔʁ.tiv"] },
  sérieux:     { kinds: ["person"], ms: ["sérieux", "se.ʁjø"], fs: ["sérieuse", "se.ʁjøz"], mp: ["sérieux", "se.ʁjø"], fp: ["sérieuses", "se.ʁjøz"] },
  content:     { kinds: ["person"], ms: ["content", "kɔ̃.tɑ̃"], fs: ["contente", "kɔ̃.tɑ̃t"], mp: ["contents", "kɔ̃.tɑ̃"], fp: ["contentes", "kɔ̃.tɑ̃t"] },
  fatigué:     { kinds: ["person"], ms: ["fatigué", "fa.ti.ɡe"], fs: ["fatiguée", "fa.ti.ɡe"], mp: ["fatigués", "fa.ti.ɡe"], fp: ["fatiguées", "fa.ti.ɡe"] },
  sympathique: { kinds: ["person", "thing"], ms: ["sympathique", "sɛ̃.pa.tik"], fs: ["sympathique", "sɛ̃.pa.tik"], mp: ["sympathiques", "sɛ̃.pa.tik"], fp: ["sympathiques", "sɛ̃.pa.tik"] },
  bleu:        { kinds: ["thing"], ms: ["bleu", "blø"], fs: ["bleue", "blø"], mp: ["bleus", "blø"], fp: ["bleues", "blø"] },
  blanc:       { kinds: ["thing"], ms: ["blanc", "blɑ̃"], fs: ["blanche", "blɑ̃ʃ"], mp: ["blancs", "blɑ̃"], fp: ["blanches", "blɑ̃ʃ"] },
  noir:        { kinds: ["thing"], ms: ["noir", "nwaʁ"], fs: ["noire", "nwaʁ"], mp: ["noirs", "nwaʁ"], fp: ["noires", "nwaʁ"] },
};

export const VERB = { ms: ["est", "ɛ"], fs: ["est", "ɛ"], mp: ["sont", "sɔ̃"], fp: ["sont", "sɔ̃"] };
