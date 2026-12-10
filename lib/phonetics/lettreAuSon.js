/* =========================================================
   Luciole · "De la lettre au son": every spelling → sound rule, written ONCE.
   - The topic pages (/phonetique/lettre-au-son/<slug>) show everything.
   - Mon guide (/phonetique/guide) shows only `guide` + the first example.

   Topic fields: slug (URL), icon (hub tile), pose (Méli on the topic page), color, lede.

   Rule fields:
     title    French heading
     explain  the explanation (English, like all grammar explanations)
     examples [{ w, ipa, en }]  w: *letters* between asterisks = the ones the rule is about
     except   optional exceptions (English) + their examples
     guide    one-line summary for Mon guide (English)

   UI text in French · explanations in English · IPA always.
   ========================================================= */

export const TOPICS = [
  /* ---------------------------------------------------------------- */
  {
    slug: "groupes",
    icon: "/img/icons/phonetique/groupes.png",
    title: "Les groupes de lettres",
    emoji: "🔠",
    pose: "alphabet",
    color: "c-phon",
    lede: "Two or three letters together, one single sound.",
    rules: [
      {
        id: "ou", title: "ou → [u]",
        explain: "Always the sound [u], lips pushed forward. Never like English “out”.",
        examples: [{ w: "n*ou*s", ipa: "nu", en: "we" }, { w: "r*ou*ge", ipa: "ʁuʒ", en: "red" }, { w: "bonj*ou*r", ipa: "bɔ̃.ʒuʁ", en: "hello" }],
        guide: "ou = [u]",
      },
      {
        id: "ai", title: "ai, ei → [ɛ]",
        explain: "Both sound like è: an open [ɛ].",
        examples: [{ w: "m*ai*son", ipa: "mɛ.zɔ̃", en: "house" }, { w: "l*ai*t", ipa: "lɛ", en: "milk" }, { w: "n*ei*ge", ipa: "nɛʒ", en: "snow" }],
        except: { text: "In some verb endings ai is a closed [e]: j'ai, je parlerai.", examples: [{ w: "j'*ai*", ipa: "ʒe", en: "I have" }] },
        guide: "ai, ei = [ɛ] (but j'ai = [ʒe])",
      },
      {
        id: "au", title: "au, eau → [o]",
        explain: "One closed [o], like a small round “oh”.",
        examples: [{ w: "ch*au*d", ipa: "ʃo", en: "hot" }, { w: "b*eau*", ipa: "bo", en: "beautiful" }, { w: "*eau*", ipa: "o", en: "water" }],
        guide: "au, eau = [o]",
      },
      {
        id: "eu", title: "eu, œu → [ø] ou [œ]",
        explain: "Closed [ø] when the syllable ends with the sound (deux, bleu). Open [œ] when a pronounced consonant follows (peur, sœur).",
        examples: [{ w: "d*eu*x", ipa: "dø", en: "two" }, { w: "bl*eu*", ipa: "blø", en: "blue" }, { w: "p*eu*r", ipa: "pœʁ", en: "fear" }, { w: "s*œu*r", ipa: "sœʁ", en: "sister" }],
        guide: "eu, œu = [ø] at the end (deux) · [œ] + consonant (peur)",
      },
      {
        id: "oi", title: "oi → [wa] · oin → [wɛ̃]",
        explain: "oi is a quick [w] gliding into [a]. With n it becomes nasal: oin = [wɛ̃].",
        examples: [{ w: "m*oi*", ipa: "mwa", en: "me" }, { w: "v*oi*ture", ipa: "vwa.tyʁ", en: "car" }, { w: "l*oin*", ipa: "lwɛ̃", en: "far" }],
        guide: "oi = [wa] · oin = [wɛ̃]",
      },
      {
        id: "nasales", title: "Voyelle + n / m → son nasal",
        explain: "an, am, en, em = [ɑ̃] · on, om = [ɔ̃] · in, im, ain, ein, un = [ɛ̃]. The n or m is NOT pronounced: the air goes through the nose.",
        examples: [{ w: "*en*f*an*t", ipa: "ɑ̃.fɑ̃", en: "child" }, { w: "b*on*", ipa: "bɔ̃", en: "good" }, { w: "p*ain*", ipa: "pɛ̃", en: "bread" }, { w: "v*in*", ipa: "vɛ̃", en: "wine" }],
        except: { text: "No nasal when a vowel or a second n/m follows: then you hear the n.", examples: [{ w: "b*onne*", ipa: "bɔn", en: "good (f.)" }, { w: "*ani*mal", ipa: "a.ni.mal", en: "animal" }] },
        guide: "vowel + n/m = nasal (bon [bɔ̃]) · but vowel + n + vowel or nn = not nasal (bonne [bɔn])",
      },
      {
        id: "ill", title: "ill, -il → [j]",
        explain: "After a vowel, ill and final -il sound like the y in “yes”.",
        examples: [{ w: "f*ill*e", ipa: "fij", en: "girl, daughter" }, { w: "trav*ail*", ipa: "tʁa.vaj", en: "work" }, { w: "sol*eil*", ipa: "sɔ.lɛj", en: "sun" }],
        except: { text: "A few common words keep [l]: ville, mille, tranquille.", examples: [{ w: "v*ill*e", ipa: "vil", en: "city" }, { w: "m*ill*e", ipa: "mil", en: "thousand" }] },
        guide: "ill, -il = [j] (fille, travail) · except ville, mille = [l]",
      },
      {
        id: "ch", title: "ch → [ʃ] · gn → [ɲ] · ph → [f]",
        explain: "ch is like English “sh”. gn is like the ñ in Spanish “España”. ph is an [f]. th and qu are simply [t] and [k].",
        examples: [{ w: "*ch*at", ipa: "ʃa", en: "cat" }, { w: "monta*gn*e", ipa: "mɔ̃.taɲ", en: "mountain" }, { w: "*ph*oto", ipa: "fɔ.to", en: "photo" }, { w: "*qu*i", ipa: "ki", en: "who" }, { w: "*th*é", ipa: "te", en: "tea" }],
        guide: "ch = [ʃ] · gn = [ɲ] (like ñ) · ph = [f] · qu = [k] · th = [t]",
      },
      {
        id: "cg", title: "c et g : doux ou durs",
        explain: "Before e, i, y they are soft: c = [s], g = [ʒ]. Before a, o, u or a consonant they are hard: c = [k], g = [ɡ]. To keep g hard before e/i, French adds a u: gu. To keep it soft before a/o, it adds an e: ge.",
        examples: [{ w: "i*c*i", ipa: "i.si", en: "here" }, { w: "*c*afé", ipa: "ka.fe", en: "coffee" }, { w: "pa*g*e", ipa: "paʒ", en: "page" }, { w: "*g*are", ipa: "ɡaʁ", en: "station" }, { w: "*gu*itare", ipa: "ɡi.taʁ", en: "guitar" }, { w: "man*ge*ons", ipa: "mɑ̃.ʒɔ̃", en: "we eat" }],
        guide: "c, g + e/i/y = soft [s] [ʒ] · + a/o/u = hard [k] [ɡ] · gu keeps g hard, ge keeps it soft",
      },
      {
        id: "s", title: "s entre deux voyelles → [z]",
        explain: "A single s between two vowels sounds [z]. Double ss is always [s]. This changes the meaning!",
        examples: [{ w: "ro*s*e", ipa: "ʁoz", en: "pink, rose" }, { w: "mai*s*on", ipa: "mɛ.zɔ̃", en: "house" }, { w: "poi*s*on", ipa: "pwa.zɔ̃", en: "poison" }, { w: "poi*ss*on", ipa: "pwa.sɔ̃", en: "fish" }],
        guide: "vowel + s + vowel = [z] (rose) · ss = [s] (poisson ≠ poison)",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "accents",
    icon: "/img/icons/phonetique/accents.png",
    title: "Les accents et la cédille",
    emoji: "✒️",
    pose: "pinceau",
    color: "c-gram",
    lede: "On e, accents change the sound. On other letters, they mostly don't.",
    rules: [
      {
        id: "aigu", title: "é (accent aigu) → [e]",
        explain: "Closed [e]: smile, small opening, tense. The accent aigu only exists on e.",
        examples: [{ w: "*é*t*é*", ipa: "e.te", en: "summer" }, { w: "caf*é*", ipa: "ka.fe", en: "coffee" }, { w: "*é*cole", ipa: "e.kɔl", en: "school" }],
        guide: "é = [e] closed",
      },
      {
        id: "grave", title: "è (accent grave) → [ɛ]",
        explain: "Open [ɛ]: the jaw drops a little more than for é.",
        examples: [{ w: "m*è*re", ipa: "mɛʁ", en: "mother" }, { w: "tr*è*s", ipa: "tʁɛ", en: "very" }, { w: "pi*è*ce", ipa: "pjɛs", en: "room, coin" }],
        except: { text: "On à and ù the grave accent doesn't change the sound: it only tells two words apart.", examples: [{ w: "*à*", ipa: "a", en: "to, at (a = has)" }, { w: "o*ù*", ipa: "u", en: "where (ou = or)" }, { w: "l*à*", ipa: "la", en: "there (la = the)" }] },
        guide: "è = [ɛ] open · à, ù = same sound, different word (a/à, ou/où, la/là)",
      },
      {
        id: "circonflexe", title: "ê (accent circonflexe) → [ɛ]",
        explain: "On e, the circumflex gives an open [ɛ], like è. It often marks an old s that disappeared (fête = feast, forêt = forest).",
        examples: [{ w: "f*ê*te", ipa: "fɛt", en: "party" }, { w: "t*ê*te", ipa: "tɛt", en: "head" }, { w: "for*ê*t", ipa: "fɔ.ʁɛ", en: "forest" }],
        except: { text: "On other vowels: î and û don't change the sound. ô is always a closed [o]. â was [ɑ] in older French; most speakers today just say [a].", examples: [{ w: "h*ô*tel", ipa: "o.tɛl", en: "hotel" }, { w: "*î*le", ipa: "il", en: "island" }, { w: "p*â*te", ipa: "pat", en: "dough, pasta" }] },
        guide: "ê = [ɛ] · ô = [o] closed · â, î, û = usually no change",
      },
      {
        id: "e-seul", title: "e sans accent",
        explain: "Without an accent, e can be: [ə] in short words and open syllables (le, petit) · [ɛ] before two consonants or a pronounced final consonant (merci, belle) · silent at the end of a word (table). See Les lettres muettes.",
        examples: [{ w: "l*e*", ipa: "lə", en: "the" }, { w: "p*e*tit", ipa: "pə.ti", en: "small" }, { w: "m*e*rci", ipa: "mɛʁ.si", en: "thank you" }, { w: "b*e*lle", ipa: "bɛl", en: "beautiful (f.)" }],
        guide: "e alone = [ə] (le) · [ɛ] before 2 consonants (merci) · silent at the end (table)",
      },
      {
        id: "trema", title: "ë, ï (tréma) → on sépare",
        explain: "The tréma means: read this vowel separately from the one before it.",
        examples: [{ w: "No*ë*l", ipa: "nɔ.ɛl", en: "Christmas" }, { w: "na*ï*f", ipa: "na.if", en: "naive" }, { w: "ma*ï*s", ipa: "ma.is", en: "corn" }],
        guide: "ë, ï = say the vowel separately (Noël [nɔ.ɛl], maïs [ma.is])",
      },
      {
        id: "cedille", title: "ç (cédille) → [s]",
        explain: "Before a, o, u, a c is hard [k]. The cédille makes it soft [s]. You never see ç before e or i: c is already soft there.",
        examples: [{ w: "fran*ç*ais", ipa: "fʁɑ̃.sɛ", en: "French" }, { w: "gar*ç*on", ipa: "ɡaʁ.sɔ̃", en: "boy" }, { w: "re*ç*u", ipa: "ʁə.sy", en: "received" }],
        guide: "ç = [s] before a, o, u (français, garçon)",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "lettres-muettes",
    icon: "/img/icons/phonetique/lettres-muettes.png",
    title: "Les lettres muettes",
    emoji: "🤫",
    pose: "chut",
    color: "c-dict",
    lede: "Written, but not said. French loves them! (In Spanish every letter is said: in French, most final letters are silent.)",
    rules: [
      {
        id: "e-final", title: "Le e final",
        explain: "A final e is silent, but it does an important job: it makes the consonant before it heard. That's how you hear masculine vs feminine.",
        examples: [{ w: "tabl*e*", ipa: "tabl", en: "table" }, { w: "gran*d* · grand*e*", ipa: "ɡʁɑ̃ · ɡʁɑ̃d", en: "big (m. · f.)" }, { w: "peti*t* · petit*e*", ipa: "pə.ti · pə.tit", en: "small (m. · f.)" }],
        except: { text: "In very short words, e is a soft [ə]: le, de, je, me, ne, que.", examples: [{ w: "d*e*", ipa: "də", en: "of" }] },
        guide: "final e = silent, but it makes the consonant before it heard (grand [ɡʁɑ̃] / grande [ɡʁɑ̃d])",
      },
      {
        id: "consonnes-muettes", title: "Les consonnes finales muettes",
        explain: "Most final consonants are silent: s, t, d, x, z, p… (For the ones you DO pronounce, see Les consonnes finales.)",
        examples: [{ w: "vou*s*", ipa: "vu", en: "you" }, { w: "peti*t*", ipa: "pə.ti", en: "small" }, { w: "deu*x*", ipa: "dø", en: "two" }, { w: "ne*z*", ipa: "ne", en: "nose" }, { w: "beaucou*p*", ipa: "bo.ku", en: "a lot" }],
        guide: "final s, t, d, x, z, p = usually silent (vous, petit, deux, nez)",
      },
      {
        id: "pluriel", title: "Le s du pluriel",
        explain: "The plural s is silent: you hear the plural in the article (le / les), not in the noun.",
        examples: [{ w: "le chat · les chat*s*", ipa: "lə ʃa · le ʃa", en: "the cat · the cats" }],
        guide: "plural -s = silent: le chat / les chats sound the same except the article",
      },
      {
        id: "ent", title: "-ent des verbes (ils, elles)",
        explain: "The verb ending -ent (ils parlent, elles travaillent) is completely silent. It sounds exactly like il parle.",
        examples: [{ w: "ils parl*ent*", ipa: "il paʁl", en: "they speak" }, { w: "elles travaill*ent*", ipa: "ɛl tʁa.vaj", en: "they work" }],
        except: { text: "Only in verbs! In other words -ent is nasal [ɑ̃].", examples: [{ w: "souv*ent*", ipa: "su.vɑ̃", en: "often" }] },
        guide: "verb ending -ent (ils parlent) = silent · but souvent, lentement = [ɑ̃]",
      },
      {
        id: "h", title: "Le h : toujours muet",
        explain: "French never pronounces h. But there are two kinds: h muet behaves like a vowel (elision and liaison happen), h aspiré blocks them.",
        examples: [{ w: "l'*h*omme", ipa: "lɔm", en: "the man" }, { w: "les‿*h*ommes", ipa: "le.z‿ɔm", en: "the men" }, { w: "le *h*éros", ipa: "lə e.ʁo", en: "the hero (h aspiré)" }],
        guide: "h = never pronounced · h muet: l'homme, les‿hommes · h aspiré: le héros, no liaison",
      },
      {
        id: "autres", title: "Autres lettres muettes",
        explain: "Some silent letters hide in the middle or at the end of common words. Just learn these.",
        examples: [{ w: "se*p*t", ipa: "sɛt", en: "seven" }, { w: "com*p*ter", ipa: "kɔ̃.te", en: "to count" }, { w: "genti*l*", ipa: "ʒɑ̃.ti", en: "kind (the l is silent)" }, { w: "doi*g*t", ipa: "dwa", en: "finger" }],
        guide: "learn by heart: sept [sɛt], compter [kɔ̃.te], gentil [ʒɑ̃.ti], doigt [dwa]",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "consonnes-finales",
    icon: "/img/icons/phonetique/consonnes-finales.png",
    title: "Les consonnes finales",
    emoji: "🎯",
    pose: "consonnes",
    color: "c-voc",
    lede: "Silent… except when you're CaReFuL.",
    rules: [
      {
        id: "careful", title: "CaReFuL : c, r, f, l se prononcent",
        explain: "Remember the English word CaReFuL: final c, r, f and l are usually pronounced.",
        examples: [{ w: "sa*c*", ipa: "sak", en: "bag" }, { w: "bonjou*r*", ipa: "bɔ̃.ʒuʁ", en: "hello" }, { w: "neu*f*", ipa: "nœf", en: "nine, new" }, { w: "se*l*", ipa: "sɛl", en: "salt" }],
        guide: "CaReFuL: final c, r, f, l are pronounced (sac, bonjour, neuf, sel)",
      },
      {
        id: "er", title: "Attention : -er",
        explain: "The big exception: -er at the end of verbs (and many nouns of jobs) is [e], the r is silent.",
        examples: [{ w: "parl*er*", ipa: "paʁ.le", en: "to speak" }, { w: "boulang*er*", ipa: "bu.lɑ̃.ʒe", en: "baker" }, { w: "premi*er*", ipa: "pʁə.mje", en: "first" }],
        except: { text: "Some short words do pronounce -er: mer, hiver, fer, cher.", examples: [{ w: "m*er*", ipa: "mɛʁ", en: "sea" }, { w: "hiv*er*", ipa: "i.vɛʁ", en: "winter" }] },
        guide: "-er verbs and jobs = [e] (parler, boulanger) · but mer, hiver, cher = [ɛʁ]",
      },
      {
        id: "careful-except", title: "Les exceptions de CaReFuL",
        explain: "A few common words break the rule: their final c, f or l is silent.",
        examples: [{ w: "blan*c*", ipa: "blɑ̃", en: "white" }, { w: "taba*c*", ipa: "ta.ba", en: "tobacco" }, { w: "genti*l*", ipa: "ʒɑ̃.ti", en: "kind" }, { w: "cle*f*", ipa: "kle", en: "key" }],
        guide: "silent CaReFuL: blanc, tabac, gentil, clef",
      },
      {
        id: "autres", title: "D'autres consonnes qui se prononcent",
        explain: "Some other final consonants are pronounced in common words: q, b, k, and often s in a few words.",
        examples: [{ w: "cin*q*", ipa: "sɛ̃k", en: "five" }, { w: "bu*s*", ipa: "bys", en: "bus" }, { w: "fil*s*", ipa: "fis", en: "son" }],
        guide: "also pronounced: cinq [sɛ̃k], bus [bys], fils [fis]",
      },
      {
        id: "six-dix", title: "six, dix, huit : ça dépend !",
        explain: "Rule from class: alone, the final consonant is heard. Before a consonant it's silent. Before a vowel it links (liaison).",
        examples: [{ w: "si*x*", ipa: "sis", en: "six (alone)" }, { w: "si*x* livres", ipa: "si livʁ", en: "six books" }, { w: "si*x*‿amis", ipa: "si.z‿a.mi", en: "six friends" }, { w: "di*x*‿heures", ipa: "di.z‿œʁ", en: "ten o'clock" }],
        guide: "six, dix: [sis] alone · [si] + consonant · [siz‿] + vowel (same for dix, huit)",
      },
    ],
  },
];

export const topicBySlug = slug => TOPICS.find(t => t.slug === slug);
