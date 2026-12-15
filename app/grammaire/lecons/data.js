/* Les leçons de grammaire · Odyssée A1, units 1–8 (from Mel's book: the rules follow
   its grammar boxes; the explanations, examples and traps are written for Luciole).
   Every lesson:
     id, unit (Odyssée unit), room (see ROOMS), title (FR), gist (EN, one or two lines)
     rules     [{ fr, en }]           the rule as a pattern + what it means
     table     { head, rows }         optional
     examples  [{ fr, en }]           {…} marks the form the lesson is about (it glows)
     trap      EN                     where Spanish / English speakers slip
     sound     EN                     what you HEAR (Luciole is phonetics first)
     seeIn     "atelier" | "circuit"  L'Atelier door · Circuit switch (coming)       */

export const ROOMS = [
  { id: "verbes",      title: "Les verbes",          en: "Tenses and conjugation",              color: "#FFC27A" },
  { id: "accords",     title: "Les accords",         en: "Nouns, determiners, adjectives",      color: "#FF8AC9" },
  { id: "phrase",      title: "La phrase",           en: "Negation, questions, linking ideas",  color: "#B79CFF" },
  { id: "pronoms",     title: "Les pronoms",         en: "Who's who",                           color: "#9EF0C4" },
  { id: "lieux-temps", title: "Où et quand",         en: "Prepositions of place and time",      color: "#7FE8F7" },
  { id: "expressions", title: "Expressions",         en: "Fixed phrases and adverbs",           color: "#F7A6FF" },
];

export const LESSONS = [
  /* ───────────── LES VERBES ───────────── */
  { id: "etre", unit: 1, room: "verbes", title: "Le verbe être",
    gist: "être = to be: where you're from, how you feel, what you're like, whether you're married, your job, where you are. Irregular: learn it as a whole.",
    table: { head: ["", "être"], rows: [["je", "suis"], ["tu", "es"], ["il / elle / on", "est"], ["nous", "sommes"], ["vous", "êtes"], ["ils / elles", "sont"]] },
    rules: [{ fr: "sujet + être + adjectif / nationalité / métier", en: "Describe who someone is: je suis canadienne, il est médecin." },
            { fr: "il est + métier (sans article)", en: "No article before a job after être: elle est architecte (not *une architecte*)." }],
    examples: [{ fr: "Je {suis} canadienne.", en: "I'm Canadian." }, { fr: "Vous {êtes} professeur ?", en: "Are you a teacher?" },
               { fr: "Ils {sont} à Ottawa.", en: "They're in Ottawa." }, { fr: "Nous {sommes} fatigués.", en: "We're tired." }],
    trap: "Spanish has ser AND estar; French has only être for both: je suis fatiguée (estoy cansada), je suis chilienne (soy chilena).",
    sound: "est and es sound the same [ɛ]. Before a vowel, est links: c'est‿un ami [sɛ.t‿œ̃.n‿a.mi].",
    seeIn: "atelier" },
  { id: "avoir", unit: 2, room: "verbes", title: "Le verbe avoir",
    gist: "avoir = to have: what you own, but also your age (j'ai 30 ans), hunger and thirst (j'ai faim), feeling cold or hot (j'ai froid). Irregular: learn it as a whole.",
    table: { head: ["", "avoir"], rows: [["j'", "ai"], ["tu", "as"], ["il / elle / on", "a"], ["nous", "avons"], ["vous", "avez"], ["ils / elles", "ont"]] },
    rules: [{ fr: "avoir + âge", en: "Age is something you HAVE: j'ai trente ans (I am thirty)." },
            { fr: "avoir faim / soif / froid / chaud", en: "Physical states use avoir, not être." }],
    examples: [{ fr: "J'{ai} un chat.", en: "I have a cat." }, { fr: "Tu {as} quel âge ?", en: "How old are you?" },
               { fr: "Nous {avons} faim.", en: "We're hungry." }, { fr: "Elles {ont} deux enfants.", en: "They have two children." }],
    trap: "English says I AM thirty, I AM hungry; French (like Spanish tengo) uses avoir.",
    sound: "Listen to the liaison that tells ils ont from ils sont: ils‿ont [il.z‿ɔ̃] (have) vs ils sont [il sɔ̃] (are). The [z] is the only difference!",
    seeIn: "atelier" },
  { id: "verbes-er", unit: 2, room: "verbes", title: "Les verbes en -er au présent",
    gist: "Most French verbs end in -er. Take off -er and add the endings: -e, -es, -e, -ons, -ez, -ent.",
    table: { head: ["", "parler", "you hear"], rows: [["je", "parle", "[paʁl]"], ["tu", "parles", "[paʁl]"], ["il / elle", "parle", "[paʁl]"], ["nous", "parlons", "[paʁ.lɔ̃]"], ["vous", "parlez", "[paʁ.le]"], ["ils / elles", "parlent", "[paʁl]"]] },
    rules: [{ fr: "radical (parl-) + terminaison", en: "The stem stays, the ending follows the subject." },
            { fr: "manger → nous mangeons · commencer → nous commençons", en: "Keep the soft g / c sound before -ons." }],
    examples: [{ fr: "Je {parle} français.", en: "I speak French." }, { fr: "Vous {habitez} où ?", en: "Where do you live?" },
               { fr: "Ils {aiment} le cinéma.", en: "They like cinema." }, { fr: "Nous {mangeons} à midi.", en: "We eat at noon." }],
    trap: "-ent is SILENT: ils parlent sounds exactly like il parle. Don't say *parlènt*.",
    sound: "Six written forms, only three sounds: [paʁl] for je/tu/il/ils, then [paʁ.lɔ̃] and [paʁ.le].",
    seeIn: "atelier" },
  { id: "aller-faire-prendre", unit: 3, room: "verbes", title: "Aller, faire, prendre",
    gist: "Three irregular verbs you use every day: to go, to do/make, to take. Learn them by heart.",
    table: { head: ["", "aller", "faire", "prendre"], rows: [["je", "vais", "fais", "prends"], ["tu", "vas", "fais", "prends"], ["il / elle", "va", "fait", "prend"], ["nous", "allons", "faisons", "prenons"], ["vous", "allez", "faites", "prenez"], ["ils / elles", "vont", "font", "prennent"]] },
    rules: [{ fr: "aller à / au / chez", en: "Where you go: je vais à Paris, au cinéma, chez Mati." },
            { fr: "faire du / de la + activité", en: "Activities: je fais du sport, de la danse." },
            { fr: "prendre + transport / repas", en: "Take the metro, have a coffee: je prends le métro, un café." }],
    examples: [{ fr: "Je {vais} au travail.", en: "I'm going to work." }, { fr: "Tu {fais} du sport ?", en: "Do you do sports?" },
               { fr: "Nous {prenons} le bus.", en: "We take the bus." }, { fr: "Vous {faites} quoi ce soir ?", en: "What are you doing tonight?" }],
    trap: "faisons is pronounced [fə.zɔ̃], not [fɛ.zɔ̃]. And prennent has a double n: [pʁɛn].",
    sound: "prend [pʁɑ̃] and prennent [pʁɛn]: the plural is heard, the n comes back.",
    seeIn: "atelier" },
  { id: "venir", unit: 1, room: "verbes", title: "Venir de · habiter en / au",
    gist: "venir de = to come from. de changes with the country: de France, du Canada, des États-Unis.",
    table: { head: ["", "venir"], rows: [["je", "viens"], ["tu", "viens"], ["il / elle", "vient"], ["nous", "venons"], ["vous", "venez"], ["ils / elles", "viennent"]] },
    rules: [{ fr: "venir de + ville / pays féminin", en: "Je viens de Santiago, de France." },
            { fr: "venir du + pays masculin · des + pluriel", en: "Je viens du Chili, du Canada, des États-Unis." },
            { fr: "habiter à + ville · en + pays féminin · au + pays masculin", en: "J'habite à Ottawa, au Canada. Elle habite en France." }],
    examples: [{ fr: "Je {viens du} Chili.", en: "I come from Chile." }, { fr: "Elle {vient de} France.", en: "She comes from France." },
               { fr: "Nous habitons {au} Canada.", en: "We live in Canada." }, { fr: "Ils habitent {en} Espagne.", en: "They live in Spain." }],
    trap: "Spanish says en Canadá for everything; French changes the word: au Canada, en France, à Ottawa.",
    sound: "viens [vjɛ̃] (nasal) vs viennent [vjɛn] (n heard).",
    seeIn: "atelier" },
  { id: "imperatif", unit: 3, room: "verbes", title: "L'impératif",
    gist: "To give an order, advice or a suggestion: the present tense without the subject, only for tu, nous, vous.",
    rules: [{ fr: "Prends ! · Prenons ! · Prenez !", en: "Same as the present, no subject." },
            { fr: "-er verbs: tu parles → Parle !", en: "For tu, -er verbs lose their -s." },
            { fr: "être → sois, soyons, soyez · avoir → aie, ayons, ayez", en: "Two irregular ones to learn." },
            { fr: "va + y → vas-y", en: "The -s comes back before y, for the sound: vas-y [va.zi]." }],
    examples: [{ fr: "{Prends} le métro, c'est plus rapide !", en: "Take the metro, it's faster!" }, { fr: "{Ouvrez} vos livres.", en: "Open your books." },
               { fr: "{Partons} en voyage !", en: "Let's go on a trip!" }, { fr: "{Sois} gentil !", en: "Be nice!" }],
    trap: "No subject pronoun at all: Parle ! (not *Tu parle !*).",
    sound: "vas-y: the s is heard as [z] because it links to y.",
    seeIn: "atelier" },
  { id: "passe-recent", unit: 4, room: "verbes", title: "Le passé récent : venir de",
    gist: "Something that JUST happened: venir (present) + de + infinitive.",
    rules: [{ fr: "venir + de + infinitif", en: "Je viens de manger = I've just eaten." },
            { fr: "de → d' devant une voyelle ou un h muet", en: "Elle vient d'arriver." }],
    examples: [{ fr: "Je {viens de} finir.", en: "I've just finished." }, { fr: "Ils {viennent d'}arriver.", en: "They've just arrived." },
               { fr: "Nous {venons de} manger.", en: "We've just eaten." }, { fr: "Tu {viens de} rentrer ?", en: "Have you just got back?" }],
    trap: "Spanish acabar de works the same way: acabo de comer = je viens de manger.",
    sound: "Only venir changes; the infinitive never does.",
    seeIn: "atelier" },
  { id: "pronominaux", unit: 5, room: "verbes", title: "Les verbes pronominaux",
    gist: "Verbs with two pronouns: the subject AND a reflexive pronoun (me, te, se, nous, vous, se). Daily routine verbs.",
    table: { head: ["", "se lever"], rows: [["je", "me lève"], ["tu", "te lèves"], ["il / elle", "se lève"], ["nous", "nous levons"], ["vous", "vous levez"], ["ils / elles", "se lèvent"]] },
    rules: [{ fr: "me, te, se → m', t', s' devant une voyelle ou un h muet", en: "Je m'habille, il s'appelle." },
            { fr: "ne + pronom réfléchi + verbe + pas", en: "The negation wraps BOTH: je ne me couche pas tôt." }],
    examples: [{ fr: "Je {me lève} à sept heures.", en: "I get up at seven." }, { fr: "Elle {s'habille} vite.", en: "She gets dressed quickly." },
               { fr: "Nous {nous reposons}.", en: "We're resting." }, { fr: "Je {ne me couche pas} tard.", en: "I don't go to bed late." }],
    trap: "Same idea as Spanish me levanto, but the pronoun never sticks to the end: Spanish levantarse, French SE lever.",
    seeIn: "atelier" },
  { id: "futur-proche", unit: 5, room: "verbes", title: "Le futur proche",
    gist: "Plans and what's about to happen: aller (present) + infinitive. Like English going to.",
    rules: [{ fr: "aller + infinitif", en: "Je vais jouer au tennis = I'm going to play tennis." },
            { fr: "ne + aller + pas + infinitif", en: "The negation wraps aller: je ne vais pas jouer." }],
    examples: [{ fr: "Je {vais jouer} au tennis.", en: "I'm going to play tennis." }, { fr: "On {va faire} du bénévolat.", en: "We're going to volunteer." },
               { fr: "Il {ne va pas pleuvoir}.", en: "It's not going to rain." }, { fr: "Vous {allez partir} quand ?", en: "When are you going to leave?" }],
    trap: "Same as Spanish voy a + infinitive (voy a jugar), minus the a.",
    sound: "vais [vɛ], vas/va [va], allons [a.lɔ̃], allez [a.le], vont [vɔ̃].",
    seeIn: "atelier" },
  { id: "modaux", unit: 5, room: "verbes", title: "Pouvoir, vouloir, devoir, savoir",
    gist: "Ability, wish, obligation, knowledge: these verbs are followed by an infinitive.",
    table: { head: ["", "pouvoir", "vouloir", "devoir", "savoir"], rows: [["je", "peux", "veux", "dois", "sais"], ["tu", "peux", "veux", "dois", "sais"], ["il / elle", "peut", "veut", "doit", "sait"], ["nous", "pouvons", "voulons", "devons", "savons"], ["vous", "pouvez", "voulez", "devez", "savez"], ["ils / elles", "peuvent", "veulent", "doivent", "savent"]] },
    rules: [{ fr: "verbe modal + infinitif", en: "Je peux venir, je dois travailler." },
            { fr: "ne + modal + pas + infinitif", en: "Je ne peux pas partir maintenant." },
            { fr: "savoir (a skill) ≠ pouvoir (able right now)", en: "Je sais nager (I know how to swim); je ne peux pas nager aujourd'hui (I can't today)." }],
    examples: [{ fr: "Je {veux} prendre des vacances.", en: "I want to take a vacation." }, { fr: "Tu {peux} venir ?", en: "Can you come?" },
               { fr: "Nous {devons} partir.", en: "We have to leave." }, { fr: "Elle {sait} nager.", en: "She can swim." }],
    trap: "Spanish saber/poder split is the same as French savoir/pouvoir: lucky you!",
    seeIn: "atelier" },
  { id: "il-faut", unit: 5, room: "verbes", title: "Il faut + infinitif",
    gist: "To say what is necessary, in general. il is impersonal: it never changes.",
    rules: [{ fr: "il faut + infinitif", en: "Il faut arriver à 18 h = you have to / one must arrive at 6." },
            { fr: "il ne faut pas + infinitif", en: "You mustn't: il ne faut pas courir." }],
    examples: [{ fr: "{Il faut} porter un casque.", en: "You have to wear a helmet." }, { fr: "{Il ne faut pas} courir.", en: "You mustn't run." },
               { fr: "{Il faut} réserver.", en: "You need to book." }],
    trap: "Il ne faut pas = you MUSTN'T (forbidden), not you don't have to. Spanish hay que / no hay que.",
    seeIn: "atelier" },
  { id: "pc-avoir", unit: 7, room: "verbes", title: "Le passé composé avec avoir",
    gist: "To tell what happened: avoir (present) + past participle. Most verbs use avoir.",
    rules: [{ fr: "avoir + participe passé", en: "J'ai mangé, nous avons fini." },
            { fr: "-er → -é · -ir → -i", en: "étudier → étudié, finir → fini." },
            { fr: "irréguliers : faire → fait, dire → dit, boire → bu, avoir → eu, être → été, prendre → pris", en: "Learn the irregular participles." },
            { fr: "ne + avoir + pas + participe", en: "Je n'ai pas mangé." }],
    examples: [{ fr: "Nous {avons acheté} des fruits.", en: "We bought some fruit." }, { fr: "Elle {a fini} son livre.", en: "She finished her book." },
               { fr: "Tu {as bu} du café ?", en: "Did you drink coffee?" }, { fr: "Je {n'ai pas fait} la vaisselle.", en: "I didn't do the dishes." }],
    trap: "French uses the passé composé where English uses the simple past: I ate = j'ai mangé.",
    sound: "mangé, manger and mangez all sound [mɑ̃.ʒe]: the auxiliary tells you it's the past.",
    seeIn: "atelier" },
  { id: "pc-etre", unit: 7, room: "verbes", title: "Le passé composé avec être",
    gist: "Movement and change-of-state verbs (aller, venir, arriver, partir, naître, mourir, devenir…) and all pronominal verbs take être.",
    rules: [{ fr: "être + participe passé", en: "Je suis allée, ils sont venus." },
            { fr: "le participe s'accorde avec le sujet", en: "Like an adjective: arrivé, arrivée, arrivés, arrivées." }],
    examples: [{ fr: "Elle {est arrivée} hier.", en: "She arrived yesterday." }, { fr: "Ils {sont venus} au Canada.", en: "They came to Canada." },
               { fr: "Nous {sommes partis} tôt.", en: "We left early." }, { fr: "Je {suis devenue} cheffe.", en: "I became a chef." }],
    trap: "Agreement is easy to forget because you don't hear it: allé = allée = allés [a.le].",
    sound: "Most of these agreements are silent: allé, allée, allés, allées all sound [a.le]. You see them, you don't hear them.",
    seeIn: "atelier" },

  /* ───────────── LES ACCORDS ───────────── */
  { id: "articles-indefinis", unit: 1, room: "accords", title: "Les articles indéfinis : un, une, des",
    gist: "a / an / some. They show gender and number: every noun comes with one.",
    table: { head: ["", "singulier", "pluriel"], rows: [["masculin", "un livre", "des livres"], ["féminin", "une maison", "des maisons"]] },
    rules: [{ fr: "un + masculin · une + féminin · des + pluriel", en: "Learn each noun WITH its article." }],
    examples: [{ fr: "C'est {un} ami.", en: "He's a friend." }, { fr: "J'ai {une} sœur.", en: "I have a sister." }, { fr: "Il y a {des} enfants.", en: "There are children." }],
    trap: "English often drops some: there are children = il y a DES enfants. French needs the article.",
    sound: "un ami [œ̃.n‿a.mi], des amis [de.z‿a.mi]: the liaison tells you singular or plural.",
    seeIn: "circuit" },
  { id: "articles-definis", unit: 2, room: "accords", title: "Les articles définis : le, la, l', les",
    gist: "the. Also used for things in general and for likes: j'aime le chocolat.",
    rules: [{ fr: "le + masculin · la + féminin · les + pluriel", en: "le livre, la maison, les livres." },
            { fr: "le / la → l' devant une voyelle ou un h muet", en: "l'ami, l'école, l'hôtel." },
            { fr: "aimer, adorer, détester + le / la / les", en: "Likes take the definite article: j'adore les chats." }],
    examples: [{ fr: "{Le} métro est rapide.", en: "The metro is fast." }, { fr: "J'aime {le} chocolat.", en: "I like chocolate." },
               { fr: "{L'}école est fermée.", en: "The school is closed." }, { fr: "{Les} enfants jouent.", en: "The children are playing." }],
    trap: "English: I like chocolate (no article). French: j'aime LE chocolat.",
    sound: "le [lə] and les [le]: one vowel tells singular from plural. Listen carefully!",
    seeIn: "circuit" },
  { id: "pluriel-noms", unit: 2, room: "accords", title: "Le pluriel des noms",
    gist: "Usually add -s (silent). Some endings change: -eau → -eaux, -al → -aux.",
    rules: [{ fr: "nom + s", en: "un livre → des livres (you hear no difference)." },
            { fr: "-eau → -eaux · -al → -aux", en: "un bateau → des bateaux, un journal → des journaux." },
            { fr: "-s, -x, -z : pas de changement", en: "un pays → des pays." }],
    examples: [{ fr: "des {livres}", en: "books" }, { fr: "des {gâteaux}", en: "cakes" }, { fr: "des {journaux}", en: "newspapers" }],
    trap: "The plural s is silent: listen to the article (le / les, un / des) to know.",
    sound: "journal [ʒuʁ.nal] → journaux [ʒuʁ.no]: one of the rare plurals you hear.",
    seeIn: "circuit" },
  { id: "nationalite", unit: 1, room: "accords", title: "Les adjectifs de nationalité",
    gist: "Nationality adjectives agree with the person and take NO capital letter.",
    rules: [{ fr: "masculin + e = féminin", en: "français → française, chilien → chilienne." },
            { fr: "pas de majuscule", en: "Elle est canadienne (but: une Canadienne, the noun, has a capital)." }],
    examples: [{ fr: "Il est {français}.", en: "He's French." }, { fr: "Elle est {française}.", en: "She's French." },
               { fr: "Mel est {chilienne}.", en: "Mel is Chilean." }, { fr: "Ils sont {canadiens}.", en: "They're Canadian." }],
    trap: "English capitalizes nationalities; French doesn't (same as Spanish chilena).",
    sound: "The feminine is HEARD: français [fʁɑ̃.sɛ] → française [fʁɑ̃.sɛz], chilien [ʃi.ljɛ̃] → chilienne [ʃi.ljɛn].",
    seeIn: "circuit" },
  { id: "possessifs", unit: 4, room: "accords", title: "Les déterminants possessifs",
    gist: "my, your, his/her… They agree with the THING owned, not with the owner.",
    table: { head: ["", "masc.", "fém.", "pluriel"], rows: [["je", "mon", "ma", "mes"], ["tu", "ton", "ta", "tes"], ["il / elle", "son", "sa", "ses"], ["nous", "notre", "notre", "nos"], ["vous", "votre", "votre", "vos"], ["ils / elles", "leur", "leur", "leurs"]] },
    rules: [{ fr: "ma, ta, sa → mon, ton, son devant une voyelle", en: "mon amie, son histoire (for the sound)." },
            { fr: "son / sa = his OR her", en: "sa sœur = his sister or her sister: it depends on sœur, not on the owner." }],
    examples: [{ fr: "{Ma} mère s'appelle Ana.", en: "My mother's name is Ana." }, { fr: "{Mon} amie habite à Lyon.", en: "My (female) friend lives in Lyon." },
               { fr: "Ils aiment {leurs} enfants.", en: "They love their children." }, { fr: "C'est {son} frère.", en: "It's his / her brother." }],
    trap: "English his/her follows the owner; French son/sa follows the noun. Pierre et SA mère, Marie et SON père.",
    seeIn: "circuit" },
  { id: "feminin-adjectifs", unit: 4, room: "accords", title: "Le féminin et le pluriel des adjectifs",
    gist: "Adjectives agree in gender and number with the noun. Usually: + e for feminine, + s for plural.",
    table: { head: ["masculin", "féminin", "règle"], rows: [["sympathique", "sympathique", "already ends in -e"], ["musicien", "musicienne", "-en → -enne"], ["créatif", "créative", "-f → -ve"], ["sérieux", "sérieuse", "-x → -se"], ["beau / vieux", "belle / vieille", "different word"], ["blanc / roux", "blanche / rousse", "learn them"]] },
    rules: [{ fr: "adjectif + e (féminin) + s (pluriel)", en: "grand, grande, grands, grandes." }],
    examples: [{ fr: "Une robe {blanche}.", en: "A white dress." }, { fr: "Elle est {sportive}.", en: "She's sporty." },
               { fr: "Des amis {sérieux}.", en: "Serious friends." }, { fr: "Une {belle} maison.", en: "A beautiful house." }],
    trap: "Hard for Spanish speakers because you often DON'T hear it: bleu = bleue. Watch the spelling.",
    sound: "petit [pə.ti] → petite [pə.tit]: the final consonant appears in the feminine. bleu → bleue: nothing changes.",
    seeIn: "circuit" },
  { id: "place-adjectif", unit: 4, room: "accords", title: "La place de l'adjectif",
    gist: "Most adjectives go AFTER the noun. A few short, common ones go BEFORE: beau, bon, petit, grand, joli, jeune, vieux, nouveau.",
    rules: [{ fr: "nom + adjectif", en: "une robe longue, un chat noir." },
            { fr: "beau, bon, petit, grand… + nom", en: "un petit chat, une belle mariée, un grand costume." },
            { fr: "beau → bel, nouveau → nouvel, vieux → vieil devant une voyelle", en: "un bel ami, un nouvel hôtel." }],
    examples: [{ fr: "Un chat {noir}.", en: "A black cat." }, { fr: "Un {petit} chat.", en: "A little cat." },
               { fr: "Une {belle} journée.", en: "A beautiful day." }, { fr: "Un {vieil} hôtel.", en: "An old hotel." }],
    trap: "English puts every adjective first. Spanish is like French (una casa blanca, una gran casa).",
    seeIn: "atelier" },
  { id: "quel", unit: 6, room: "accords", title: "Quel, quelle, quels, quelles",
    gist: "which / what, before a noun. Four spellings, one sound [kɛl].",
    rules: [{ fr: "quel + masc. · quelle + fém. · quels / quelles + pluriel", en: "Quel style ? Quelle jupe ? Quels produits ? Quelles collections ?" }],
    examples: [{ fr: "{Quelle} jupe tu aimes ?", en: "Which skirt do you like?" }, { fr: "{Quel} style tu préfères ?", en: "Which style do you prefer?" },
               { fr: "{Quels} produits ils achètent ?", en: "What products are they buying?" }],
    trap: "Only the spelling changes; your ear won't help. Look at the noun.",
    sound: "Before a vowel: quels‿amis [kɛl.z‿a.mi]: the plural becomes audible!",
    seeIn: "circuit" },
  { id: "demonstratifs", unit: 6, room: "accords", title: "Ce, cet, cette, ces",
    gist: "this / that / these. They point at something and agree with it.",
    rules: [{ fr: "ce + masc. · cet + masc. devant voyelle / h muet · cette + fém. · ces + pluriel", en: "ce pull, cet accessoire, cet homme, cette ceinture, ces chaussures." }],
    examples: [{ fr: "{Ce} pull est chaud.", en: "This sweater is warm." }, { fr: "{Cet} hôtel est cher.", en: "This hotel is expensive." },
               { fr: "{Cette} écharpe est orange.", en: "This scarf is orange." }, { fr: "{Ces} chaussures sont neuves.", en: "These shoes are new." }],
    trap: "cet and cette sound the same [sɛt]: only the spelling shows the gender.",
    seeIn: "circuit" },
  { id: "des-de", unit: 6, room: "accords", title: "Des → de devant un adjectif",
    gist: "When an adjective comes BEFORE a plural noun, des becomes de.",
    rules: [{ fr: "des + nom + adj. → reste des", en: "des clés neuves." }, { fr: "de + adjectif + nom pluriel", en: "de petites clés, de beaux vases." }],
    examples: [{ fr: "J'ai {de} petites clés.", en: "I have small keys." }, { fr: "Il trouve {de} beaux vases.", en: "He finds beautiful vases." },
               { fr: "Je vends {des} objets anciens.", en: "I sell old objects." }],
    trap: "In everyday speech many French people still say des petits… but write de.",
    seeIn: "circuit" },
  { id: "partitifs", unit: 7, room: "accords", title: "Les articles partitifs",
    gist: "du, de la, de l', des = some, a part of something you can't count (or don't count).",
    rules: [{ fr: "du + masc. · de la + fém. · de l' + voyelle · des + pluriel", en: "du riz, de la farine, de l'huile, des céréales." },
            { fr: "négation → de / d'", en: "Je bois du vin → je ne bois pas de vin." }],
    examples: [{ fr: "Je mange {du} pain.", en: "I eat (some) bread." }, { fr: "Tu veux {de l'}eau ?", en: "Do you want some water?" },
               { fr: "Elle achète {de la} confiture.", en: "She buys some jam." }, { fr: "Je ne bois pas {de} café.", en: "I don't drink coffee." }],
    trap: "English and Spanish often drop the article: I drink coffee / bebo café = je bois DU café. Never *je bois café*.",
    sound: "du [dy] vs des [de]: one vowel. And du is de + le fused together.",
    seeIn: "atelier" },
  { id: "quantite", unit: 7, room: "accords", title: "Les expressions de quantité",
    gist: "After a word of quantity, use only de / d' (no le, la, du…).",
    rules: [{ fr: "quantité + de + nom", en: "un kilo de farine, un litre de lait, beaucoup de sel, un peu d'eau, trop de sucre." }],
    examples: [{ fr: "Un kilo {de} tomates.", en: "A kilo of tomatoes." }, { fr: "Beaucoup {de} sel.", en: "A lot of salt." },
               { fr: "Un peu {d'}eau.", en: "A little water." }, { fr: "Une tasse {de} thé.", en: "A cup of tea." }],
    trap: "beaucoup DE personnes, not *beaucoup personnes* and not *beaucoup des personnes* (a classic Spanish-speaker slip).",
    seeIn: "atelier" },
  { id: "comparaison", unit: 8, room: "accords", title: "La comparaison",
    gist: "plus … que (more), moins … que (less), aussi … que (as). The adjective still agrees!",
    rules: [{ fr: "plus / moins / aussi + adjectif + que", en: "Le train est plus rapide que le bus." },
            { fr: "bon → meilleur", en: "Ce café est meilleur (not *plus bon*)." }],
    examples: [{ fr: "Paris est {plus} grand {que} Lyon.", en: "Paris is bigger than Lyon." }, { fr: "Le train est {aussi} sûr {que} l'avion.", en: "The train is as safe as the plane." },
               { fr: "Ce lit est {moins} confortable.", en: "This bed is less comfortable." }, { fr: "Cette hôtesse est {plus} gentille {que} ce steward.", en: "This flight attendant (f) is nicer than this steward." }],
    trap: "que becomes qu' before a vowel: plus grand qu'Ottawa.",
    seeIn: "circuit" },

  /* ───────────── LA PHRASE ───────────── */
  { id: "negation", unit: 3, room: "phrase", title: "La négation : ne … pas",
    gist: "Two pieces that wrap around the conjugated verb, like a sandwich.",
    rules: [{ fr: "ne (n') + verbe + pas", en: "Je n'aime pas cette ville." },
            { fr: "un, une, des, du, de la → de (d')", en: "Il y a une mosquée → il n'y a pas de mosquée." },
            { fr: "le, la, les ne changent pas", en: "Je n'aime pas le café." }],
    examples: [{ fr: "Je {ne} parle {pas} anglais.", en: "I don't speak English." }, { fr: "Il {n'}y a {pas de} métro.", en: "There's no metro." },
               { fr: "Nous {n'}avons {pas d'}enfants.", en: "We don't have children." }, { fr: "Elle {ne} mange {pas de} viande.", en: "She doesn't eat meat." }],
    trap: "Spanish puts one word before the verb (no hablo); French needs BOTH ne and pas. In speech, ne often disappears: j'parle pas.",
    sound: "In everyday speech: je ne sais pas → [ʃe pa] (chais pas). See « Ce qu'on écrit, ce qu'on dit ».",
    seeIn: "atelier" },
  { id: "est-ce-que-c-est", unit: 1, room: "phrase", title: "Est-ce que c'est… ?",
    gist: "est-ce que turns any statement into a yes/no question. Nothing else moves.",
    rules: [{ fr: "est-ce que + phrase ?", en: "Est-ce que c'est ton ami ? = Is it your friend?" },
            { fr: "est-ce que → est-ce qu' devant une voyelle", en: "Est-ce qu'il vient ?" },
            { fr: "intonation montante ↗", en: "In speech, just raise your voice: C'est ton ami ? ↗" }],
    examples: [{ fr: "{Est-ce que} c'est ton passeport ?", en: "Is it your passport?" }, { fr: "{Est-ce qu'}elle est française ?", en: "Is she French?" },
               { fr: "Tu viens ? ↗", en: "Are you coming?" }],
    trap: "Don't translate it word by word (is it that…): it's just a question marker.",
    sound: "est-ce que [ɛs.kə], one block, two syllables.",
    seeIn: "atelier" },
  { id: "quand", unit: 2, room: "phrase", title: "Quand ?",
    gist: "when? To ask about time.",
    rules: [{ fr: "Quand + est-ce que + phrase ?", en: "Quand est-ce que tu pars ?" }, { fr: "Phrase + quand ?", en: "Tu pars quand ? (spoken)" }],
    examples: [{ fr: "{Quand} est-ce que tu commences ?", en: "When do you start?" }, { fr: "Tu arrives {quand} ?", en: "When are you arriving?" }],
    sound: "quand est-ce que: the d links as [t]: [kɑ̃.t‿ɛs.kə].",
    seeIn: "atelier" },
  { id: "qu-est-ce-que-c-est", unit: 3, room: "phrase", title: "Qu'est-ce que c'est ?",
    gist: "What is it? For things. Answer with c'est… / ce sont…",
    rules: [{ fr: "Qu'est-ce que c'est ? → C'est un / une… · Ce sont des…", en: "What is it? It's a… / They're…" }],
    examples: [{ fr: "{Qu'est-ce que c'est} ?", en: "What is it?" }, { fr: "C'est une petite partie d'une ville.", en: "It's a small part of a city." }],
    sound: "[kɛs.kə.sɛ]: three syllables, said fast.",
    seeIn: "atelier" },
  { id: "qui-est-ce", unit: 4, room: "phrase", title: "Qui est-ce ?",
    gist: "Who is it? For people. Answer with c'est (one person) or ce sont (several).",
    rules: [{ fr: "Qui est-ce ? → C'est ma sœur. · Ce sont mes parents.", en: "In speech, people often say c'est for plural too." },
            { fr: "Qui est + nom ?", en: "For one particular person: Qui est la femme aux cheveux roux ?" }],
    examples: [{ fr: "{Qui est-ce} ? — C'est mon frère.", en: "Who is it? — It's my brother." }, { fr: "{Qui est-ce} ? — Ce sont mes amis.", en: "Who are they? — They're my friends." }],
    trap: "C'est mon frère (not *Il est mon frère*): c'est + determiner + noun.",
    seeIn: "atelier" },
  { id: "questions-precises", unit: 5, room: "phrase", title: "À quelle heure ? Avec qui ?",
    gist: "When the question needs a preposition, it goes FIRST, at the start of the question.",
    rules: [{ fr: "À quelle heure… ? → à 18 h 30", en: "At what time…?" }, { fr: "Avec qui… ? → avec mes amis", en: "With whom…?" }],
    examples: [{ fr: "{À quelle heure} tu fais du yoga ?", en: "What time do you do yoga?" }, { fr: "{Avec qui} tu vas au cinéma ?", en: "Who are you going to the cinema with?" }],
    trap: "English leaves the preposition at the end (who with?); French never does.",
    seeIn: "atelier" },
  { id: "mais-et", unit: 4, room: "phrase", title: "Mais et et",
    gist: "et adds information; mais opposes it.",
    rules: [{ fr: "A et B", en: "Elle a deux frères et une sœur." }, { fr: "A, mais B", en: "Elle est mariée, mais elle n'est pas heureuse." }],
    examples: [{ fr: "J'aime le thé {et} le café.", en: "I like tea and coffee." }, { fr: "C'est beau, {mais} c'est cher.", en: "It's beautiful, but it's expensive." }],
    sound: "et [e] never links: et‿un is wrong, say et | un.",
    seeIn: "atelier" },
  { id: "et-ou", unit: 6, room: "phrase", title: "Et et ou",
    gist: "et connects (both), ou offers a choice (one or the other).",
    rules: [{ fr: "A et B", en: "Des draps et des serviettes." }, { fr: "A ou B ?", en: "Le savon ou la bougie ?" }],
    examples: [{ fr: "Tu préfères le savon {ou} la bougie ?", en: "Do you prefer the soap or the candle?" }, { fr: "Je prends le savon {et} la bougie.", en: "I'll take the soap and the candle." }],
    trap: "ou (or) has no accent; où (where) does.",
    seeIn: "atelier" },
  { id: "pour-infinitif", unit: 6, room: "phrase", title: "Pour + infinitif",
    gist: "To say the purpose of an action: pour + infinitive = (in order) to.",
    rules: [{ fr: "pour + infinitif", en: "Je vais à la pharmacie pour acheter des médicaments." }],
    examples: [{ fr: "Je vais au magasin {pour acheter} une bougie.", en: "I'm going to the shop to buy a candle." }, { fr: "Il travaille {pour voyager}.", en: "He works in order to travel." }],
    trap: "Spanish para + infinitive = French pour + infinitive. Never *pour achète*.",
    seeIn: "atelier" },
  { id: "cause", unit: 8, room: "phrase", title: "La cause : pourquoi, parce que",
    gist: "pourquoi asks why; parce que answers because.",
    rules: [{ fr: "Pourquoi… ? → Parce que…", en: "Pourquoi tu vas à Lyon ? — Parce que j'ai un voyage d'affaires." },
            { fr: "parce que → parce qu' devant une voyelle", en: "parce qu'elle a voyagé." }],
    examples: [{ fr: "{Pourquoi} tu es fatiguée ?", en: "Why are you tired?" }, { fr: "{Parce que} j'ai travaillé.", en: "Because I worked." },
               { fr: "Elle dort {parce qu'}elle est fatiguée.", en: "She's sleeping because she's tired." }],
    trap: "Spanish porque does both jobs; French splits them: pourquoi (?) / parce que (answer).",
    seeIn: "atelier" },
  { id: "consequence", unit: 8, room: "phrase", title: "La conséquence : donc, alors",
    gist: "donc and alors introduce a result: so.",
    rules: [{ fr: "A, donc B", en: "Il y a du décalage horaire, donc j'ai dormi." }, { fr: "A, alors B", en: "Alors is more spoken." }],
    examples: [{ fr: "Il pleut, {donc} je reste.", en: "It's raining, so I'm staying." }, { fr: "J'ai faim, {alors} je mange.", en: "I'm hungry, so I'm eating." }],
    seeIn: "atelier" },

  /* ───────────── LES PRONOMS ───────────── */
  { id: "pronoms-sujets", unit: 1, room: "pronoms", title: "Les pronoms sujets",
    gist: "je, tu, il, elle, on, nous, vous, ils, elles. In French the subject is ALWAYS said.",
    rules: [{ fr: "tu (familier) · vous (poli ou pluriel)", en: "tu for friends, vous for strangers or several people." },
            { fr: "on = nous (spoken)", en: "On va au cinéma = we're going to the cinema." },
            { fr: "je → j' devant une voyelle", en: "j'habite, j'aime." }],
    examples: [{ fr: "{Nous} habitons ici.", en: "We live here." }, { fr: "{On} mange ?", en: "Shall we eat?" }, { fr: "{Vous} êtes madame Chavez ?", en: "Are you Mrs Chavez?" }],
    trap: "Spanish drops the subject (hablo); French can't: je parle. *Parle français* means Speak French!",
    sound: "il parle and ils parlent sound the same: context (or a liaison) tells you.",
    seeIn: "atelier" },
  { id: "pronoms-toniques", unit: 2, room: "pronoms", title: "Les pronoms toniques",
    gist: "moi, toi, lui, elle, nous, vous, eux, elles: to stress, after a preposition, or alone.",
    table: { head: ["sujet", "tonique"], rows: [["je", "moi"], ["tu", "toi"], ["il", "lui"], ["elle", "elle"], ["nous", "nous"], ["vous", "vous"], ["ils", "eux"], ["elles", "elles"]] },
    rules: [{ fr: "Moi, je… · Et toi ?", en: "To stress or answer: Moi, j'aime le thé. Et toi ?" },
            { fr: "préposition + tonique", en: "avec moi, chez lui, pour eux." }],
    examples: [{ fr: "{Moi}, je suis chilienne.", en: "Me, I'm Chilean." }, { fr: "Tu viens avec {nous} ?", en: "Are you coming with us?" },
               { fr: "C'est {lui}.", en: "It's him." }],
    trap: "Spanish yo / conmigo; French moi / avec moi. Never *avec je*.",
    seeIn: "atelier" },
  { id: "pronom-y", unit: 3, room: "pronoms", title: "Le pronom y",
    gist: "y = there (a place already mentioned). Vas-y = go (there), go ahead!",
    rules: [{ fr: "y remplace à + lieu", en: "Tu vas à Paris ? — Oui, j'y vais." }, { fr: "va + y → vas-y", en: "The s comes back for the sound." }],
    examples: [{ fr: "J'{y} vais demain.", en: "I'm going there tomorrow." }, { fr: "{Vas-y} !", en: "Go on!" }],
    seeIn: "atelier" },

  /* ───────────── OÙ ET QUAND ───────────── */
  { id: "prepositions-lieu", unit: 3, room: "lieux-temps", title: "Les prépositions de lieu",
    gist: "Where something is: simple ones (dans, sur, sous, devant, derrière, entre) and compound ones with de.",
    rules: [{ fr: "dans, sur, sous, devant, derrière, entre", en: "in, on, under, in front of, behind, between." },
            { fr: "à côté de, en face de, loin de, près de, à droite de, à gauche de", en: "next to, opposite, far from, near, to the right / left of." },
            { fr: "de + le = du · de + les = des", en: "près du métro, à côté des magasins." }],
    examples: [{ fr: "Le livre est {sur} la table.", en: "The book is on the table." }, { fr: "L'épicerie est {près du} métro.", en: "The grocery store is near the metro." },
               { fr: "J'habite {en face de} la gare.", en: "I live opposite the station." }, { fr: "Le chat est {sous} le lit.", en: "The cat is under the bed." }],
    trap: "sur [syʁ] and sous [su]: the [y] / [u] contrast changes the meaning! Practise it in Les voyelles.",
    sound: "dessus / dessous, sur / sous: [y] vs [u].",
    seeIn: "atelier" },
  { id: "ici-la", unit: 3, room: "lieux-temps", title: "Ici et là",
    gist: "ici = here (very close to the speaker); là = there (further).",
    rules: [{ fr: "ici ≠ là", en: "J'habite ici. Tu habites là." }],
    examples: [{ fr: "Viens {ici} !", en: "Come here!" }, { fr: "C'est {là}, la gare.", en: "The station is there." }],
    trap: "In speech, là often just means here: je suis là = I'm here.",
    seeIn: "atelier" },
  { id: "villes-pays", unit: 1, room: "lieux-temps", title: "À, en, au : villes et pays",
    gist: "à + city, en + feminine country (most end in -e), au + masculine country, aux + plural.",
    rules: [{ fr: "à Ottawa · en France · au Canada · aux États-Unis", en: "in / to Ottawa, France, Canada, the United States." }],
    examples: [{ fr: "J'habite {à} Ottawa.", en: "I live in Ottawa." }, { fr: "Je vais {en} France.", en: "I'm going to France." },
               { fr: "Elle travaille {au} Chili.", en: "She works in Chile." }, { fr: "Ils sont {aux} États-Unis.", en: "They're in the United States." }],
    trap: "*à l'Angleterre* is a classic slip: it's en Angleterre.",
    seeIn: "atelier" },
  { id: "prepositions-temps", unit: 5, room: "lieux-temps", title: "Les prépositions de temps",
    gist: "à + time, de … à … (from… to…), en + month / year. No preposition before a date.",
    rules: [{ fr: "à 18 h · de 9 h à 17 h", en: "at 6 p.m. · from 9 to 5." }, { fr: "en juillet · en 1985", en: "in July, in 1985." }, { fr: "le 18 juin", en: "on June 18 (no preposition!)." }],
    examples: [{ fr: "Le cours commence {à} 16 heures.", en: "The class starts at 4 p.m." }, { fr: "Je travaille {de} 9 h {à} 17 h.", en: "I work from 9 to 5." },
               { fr: "On part {en} juillet.", en: "We're leaving in July." }, { fr: "Le concert est le 18 juin.", en: "The concert is on June 18." }],
    trap: "English on Monday = French lundi (no preposition); le lundi = every Monday.",
    seeIn: "atelier" },
  { id: "depuis-il-y-a-dans", unit: 8, room: "lieux-temps", title: "Depuis, il y a, dans",
    gist: "Place an action on a timeline: il y a (finished, in the past), depuis (started in the past, still going), dans (in the future).",
    rules: [{ fr: "il y a + durée", en: "ago: il est parti il y a 5 minutes." }, { fr: "depuis + durée", en: "for / since (still true): je suis en vacances depuis 2 jours." }, { fr: "dans + durée", en: "in (from now): l'avion décolle dans 2 minutes." }],
    examples: [{ fr: "Il est arrivé {il y a} trois ans.", en: "He arrived three years ago." }, { fr: "J'habite ici {depuis} cinq ans.", en: "I've lived here for five years." },
               { fr: "On part {dans} une heure.", en: "We're leaving in an hour." }],
    trap: "depuis takes the PRESENT: j'habite ici depuis 5 ans (English: I HAVE LIVED). Spanish: vivo aquí desde hace 5 años.",
    seeIn: "atelier" },

  /* ───────────── EXPRESSIONS ───────────── */
  { id: "il-y-a", unit: 3, room: "expressions", title: "Il y a",
    gist: "there is / there are. Never changes, singular or plural.",
    rules: [{ fr: "il y a + un / une / des", en: "Il y a un musée, des restaurants." }, { fr: "il n'y a pas de", en: "Il n'y a pas de métro." }],
    examples: [{ fr: "{Il y a} une église.", en: "There's a church." }, { fr: "{Il y a} des restaurants.", en: "There are restaurants." }, { fr: "{Il n'y a pas de} cinéma.", en: "There's no cinema." }],
    trap: "Spanish hay = French il y a (three words, one meaning).",
    sound: "Spoken French shortens it to [ja]: y a un problème.",
    seeIn: "atelier" },
  { id: "frequence", unit: 5, room: "expressions", title: "La fréquence",
    gist: "How often: jamais, une fois par semaine, souvent, toujours… usually AFTER the verb.",
    rules: [{ fr: "verbe + souvent / toujours / une fois par semaine", en: "Je me rase une fois par semaine." }, { fr: "ne + verbe + jamais", en: "jamais replaces pas: je ne vais jamais à la piscine." }],
    examples: [{ fr: "Je vais {souvent} au cinéma.", en: "I often go to the cinema." }, { fr: "Elle fait du yoga {deux fois par semaine}.", en: "She does yoga twice a week." },
               { fr: "Je {ne} bois {jamais} de café.", en: "I never drink coffee." }],
    trap: "English puts often before the verb (I often go); French after it (je vais souvent).",
    seeIn: "atelier" },
  { id: "adverbes-temps", unit: 5, room: "expressions", title: "Maintenant, demain, bientôt",
    gist: "Adverbs of time. maintenant and demain at the start or end; bientôt after the verb.",
    rules: [{ fr: "Demain, je… / …demain", en: "Demain, je vais regarder le match." }, { fr: "verbe + bientôt", en: "Je commence bientôt." }],
    examples: [{ fr: "{Maintenant}, je travaille.", en: "Now, I'm working." }, { fr: "On se voit {demain} !", en: "See you tomorrow!" }, { fr: "À {bientôt} !", en: "See you soon!" }],
    seeIn: "atelier" },
  { id: "contractions-elision", unit: 3, room: "expressions", title: "Contractions et élision",
    gist: "Some little words FUSE: de + le = du, à + le = au. Others lose their vowel before a vowel: le ami → l'ami.",
    table: { head: ["", "+ le", "+ les", "+ la / l'"], rows: [["de", "du", "des", "de la · de l'"], ["à", "au", "aux", "à la · à l'"]] },
    rules: [{ fr: "de + le = du · à + le = au", en: "Never *de le*, never *à le*." },
            { fr: "je, me, te, se, le, la, ne, de, que + voyelle → j', m', t', s', l', n', d', qu'", en: "l'ami, j'aime, qu'il." },
            { fr: "h muet ≠ h aspiré", en: "l'hôtel (h muet) but le héros (h aspiré: no élision, no liaison)." }],
    examples: [{ fr: "Je vais {au} cinéma.", en: "I'm going to the cinema." }, { fr: "Le café {du} coin.", en: "The corner café." },
               { fr: "{L'}école est loin.", en: "The school is far." }, { fr: "Je pense {qu'}il vient.", en: "I think he's coming." }],
    trap: "Spanish contracts too (a + el = al, de + el = del): French does it with le AND les.",
    sound: "Élision removes a whole syllable: le ami (2) → l'ami [la.mi].",
    seeIn: "atelier" },
];

export const lessonById = id => LESSONS.find(l => l.id === id);
export const roomById = id => ROOMS.find(r => r.id === id);

/* Rappel · NEW sentences for the recall, never the ones shown in Exemples:
   recalling a sentence you just read tests memory of that sentence; a new one
   tests the rule (transfer). {…} = what is hidden.                            */
export const RECALL = {
  "etre": [{ fr: "Mon frère {est} médecin.", en: "My brother is a doctor." }, { fr: "Vous {êtes} en retard.", en: "You're late." }, { fr: "Je {suis} contente.", en: "I'm happy." }],
  "avoir": [{ fr: "Il {a} trente ans.", en: "He's thirty." }, { fr: "Vous {avez} soif ?", en: "Are you thirsty?" }, { fr: "Nous {avons} une maison.", en: "We have a house." }],
  "verbes-er": [{ fr: "Tu {écoutes} la radio ?", en: "Are you listening to the radio?" }, { fr: "Elles {travaillent} à Ottawa.", en: "They work in Ottawa." }, { fr: "Vous {aimez} le thé ?", en: "Do you like tea?" }],
  "aller-faire-prendre": [{ fr: "Ils {vont} au marché.", en: "They're going to the market." }, { fr: "Je {fais} la cuisine.", en: "I'm cooking." }, { fr: "Tu {prends} un café ?", en: "Will you have a coffee?" }],
  "venir": [{ fr: "Je viens {du} Mexique.", en: "I come from Mexico." }, { fr: "Elle habite {en} Italie.", en: "She lives in Italy." }, { fr: "Nous {venons de} Santiago.", en: "We come from Santiago." }],
  "imperatif": [{ fr: "{Écoute} !", en: "Listen!" }, { fr: "{Allons} au parc !", en: "Let's go to the park!" }, { fr: "{Prenez} la deuxième rue.", en: "Take the second street." }],
  "passe-recent": [{ fr: "Elle {vient de} partir.", en: "She's just left." }, { fr: "Je {viens d'}acheter un livre.", en: "I've just bought a book." }, { fr: "Vous {venez de} commencer ?", en: "Have you just started?" }],
  "pronominaux": [{ fr: "Tu {te lèves} tôt ?", en: "Do you get up early?" }, { fr: "Ils {se reposent}.", en: "They're resting." }, { fr: "Je {m'appelle} Mel.", en: "My name is Mel." }],
  "futur-proche": [{ fr: "Nous {allons voyager}.", en: "We're going to travel." }, { fr: "Tu {vas manger} ici ?", en: "Are you going to eat here?" }, { fr: "Elles {ne vont pas venir}.", en: "They're not going to come." }],
  "modaux": [{ fr: "Je {dois} travailler demain.", en: "I have to work tomorrow." }, { fr: "Vous {voulez} un thé ?", en: "Do you want a tea?" }, { fr: "Tu {sais} cuisiner ?", en: "Can you cook?" }],
  "il-faut": [{ fr: "{Il faut} manger des légumes.", en: "You have to eat vegetables." }, { fr: "{Il ne faut pas} fumer ici.", en: "You mustn't smoke here." }, { fr: "{Il faut} parler français en classe.", en: "You have to speak French in class." }],
  "pc-avoir": [{ fr: "J'{ai mangé} une crêpe.", en: "I ate a crêpe." }, { fr: "Ils {ont pris} le train.", en: "They took the train." }, { fr: "Tu {as vu} le film ?", en: "Did you see the film?" }],
  "pc-etre": [{ fr: "Je {suis allée} au cinéma.", en: "I (f) went to the cinema." }, { fr: "Il {est né} en 1990.", en: "He was born in 1990." }, { fr: "Elles {sont arrivées} hier.", en: "They (f) arrived yesterday." }],
  "articles-indefinis": [{ fr: "Il y a {une} pharmacie ici.", en: "There's a pharmacy here." }, { fr: "J'ai {des} amis à Paris.", en: "I have friends in Paris." }, { fr: "C'est {un} bon livre.", en: "It's a good book." }],
  "articles-definis": [{ fr: "J'adore {les} chats.", en: "I love cats." }, { fr: "{La} gare est loin.", en: "The station is far." }, { fr: "{L'}hôtel est cher.", en: "The hotel is expensive." }],
  "pluriel-noms": [{ fr: "des {chevaux}", en: "horses" }, { fr: "des {chapeaux}", en: "hats" }, { fr: "des {maisons}", en: "houses" }],
  "nationalite": [{ fr: "Elle est {mexicaine}.", en: "She's Mexican." }, { fr: "Ils sont {italiens}.", en: "They're Italian." }, { fr: "Mati est {chilien}.", en: "Mati is Chilean." }],
  "possessifs": [{ fr: "{Ton} amie est sympa.", en: "Your (female) friend is nice." }, { fr: "C'est {notre} appartement.", en: "It's our apartment." }, { fr: "{Leurs} enfants sont grands.", en: "Their children are grown up." }],
  "feminin-adjectifs": [{ fr: "Une fille {sérieuse}.", en: "A serious girl." }, { fr: "Une {vieille} maison.", en: "An old house." }, { fr: "Des chaussures {blanches}.", en: "White shoes." }],
  "place-adjectif": [{ fr: "Une {grande} maison.", en: "A big house." }, { fr: "Un livre {intéressant}.", en: "An interesting book." }, { fr: "Un {nouvel} appartement.", en: "A new apartment." }],
  "quel": [{ fr: "{Quelle} heure est-il ?", en: "What time is it?" }, { fr: "{Quels} films tu aimes ?", en: "What films do you like?" }, { fr: "{Quelles} chaussures tu préfères ?", en: "Which shoes do you prefer?" }],
  "demonstratifs": [{ fr: "{Cet} homme est mon voisin.", en: "This man is my neighbour." }, { fr: "{Ces} pommes sont bonnes.", en: "These apples are good." }, { fr: "{Cette} maison est grande.", en: "This house is big." }],
  "des-de": [{ fr: "Il y a {de} beaux parcs.", en: "There are beautiful parks." }, { fr: "J'achète {de} jolies fleurs.", en: "I'm buying pretty flowers." }, { fr: "Elle a {des} yeux bleus.", en: "She has blue eyes." }],
  "partitifs": [{ fr: "Je bois {du} thé.", en: "I drink tea." }, { fr: "Il mange {de la} soupe.", en: "He's eating soup." }, { fr: "Tu ne prends pas {de} sucre ?", en: "Don't you take sugar?" }],
  "quantite": [{ fr: "Un litre {de} lait.", en: "A litre of milk." }, { fr: "Trop {de} sucre.", en: "Too much sugar." }, { fr: "Un paquet {de} pâtes.", en: "A packet of pasta." }],
  "comparaison": [{ fr: "Le thé est {moins} cher {que} le café.", en: "Tea is cheaper than coffee." }, { fr: "Mon frère est {plus} grand {que} moi.", en: "My brother is taller than me." }, { fr: "Ce gâteau est {meilleur}.", en: "This cake is better." }],
  "negation": [{ fr: "Je {n'}aime {pas} le café.", en: "I don't like coffee." }, { fr: "Il {ne} travaille {pas} demain.", en: "He isn't working tomorrow." }, { fr: "Je n'ai {pas de} voiture.", en: "I don't have a car." }],
  "est-ce-que-c-est": [{ fr: "{Est-ce que} tu parles anglais ?", en: "Do you speak English?" }, { fr: "{Est-ce qu'}il habite ici ?", en: "Does he live here?" }, { fr: "{Est-ce que} c'est loin ?", en: "Is it far?" }],
  "quand": [{ fr: "{Quand} est-ce que tu arrives ?", en: "When are you arriving?" }, { fr: "Le film commence {quand} ?", en: "When does the film start?" }],
  "qu-est-ce-que-c-est": [{ fr: "Qu'est-ce que c'est ? — {C'est} un stylo.", en: "What is it? — It's a pen." }, { fr: "Qu'est-ce que c'est ? — {Ce sont} des clés.", en: "What are they? — They're keys." }],
  "qui-est-ce": [{ fr: "{Qui est-ce} ? — C'est ma voisine.", en: "Who is it? — It's my neighbour." }, { fr: "{Qui est} le professeur ?", en: "Who's the teacher?" }],
  "questions-precises": [{ fr: "{À quelle heure} part le train ?", en: "What time does the train leave?" }, { fr: "{Avec qui} tu habites ?", en: "Who do you live with?" }],
  "mais-et": [{ fr: "Il est grand {et} sportif.", en: "He's tall and sporty." }, { fr: "J'aime le sport, {mais} je n'aime pas courir.", en: "I like sport, but I don't like running." }],
  "et-ou": [{ fr: "Tu veux du thé {ou} du café ?", en: "Do you want tea or coffee?" }, { fr: "J'achète du pain {et} du fromage.", en: "I'm buying bread and cheese." }],
  "pour-infinitif": [{ fr: "J'apprends le français {pour travailler} au Canada.", en: "I'm learning French to work in Canada." }, { fr: "Elle va à la banque {pour retirer} de l'argent.", en: "She's going to the bank to withdraw money." }],
  "cause": [{ fr: "{Pourquoi} tu apprends le français ?", en: "Why are you learning French?" }, { fr: "{Parce que} j'habite à Ottawa.", en: "Because I live in Ottawa." }, { fr: "Il reste {parce qu'}il pleut.", en: "He's staying because it's raining." }],
  "consequence": [{ fr: "Je suis fatiguée, {donc} je me couche.", en: "I'm tired, so I'm going to bed." }, { fr: "Il fait froid, {alors} je prends mon manteau.", en: "It's cold, so I'm taking my coat." }],
  "pronoms-sujets": [{ fr: "{Elles} sont sœurs.", en: "They're sisters." }, { fr: "{On} va au parc ?", en: "Shall we go to the park?" }, { fr: "{J'}habite ici.", en: "I live here." }],
  "pronoms-toniques": [{ fr: "Et {toi} ?", en: "And you?" }, { fr: "Je vais chez {elle}.", en: "I'm going to her place." }, { fr: "C'est pour {eux}.", en: "It's for them." }],
  "pronom-y": [{ fr: "Tu vas au cinéma ? — Oui, j'{y} vais.", en: "Are you going to the cinema? — Yes, I'm going (there)." }, { fr: "On {y} va !", en: "Let's go!" }],
  "prepositions-lieu": [{ fr: "Le chat est {derrière} la porte.", en: "The cat is behind the door." }, { fr: "La banque est {à côté de} la poste.", en: "The bank is next to the post office." }, { fr: "J'habite {loin du} centre.", en: "I live far from downtown." }],
  "ici-la": [{ fr: "Je suis {ici} !", en: "I'm here!" }, { fr: "Mets ton sac {là}.", en: "Put your bag there." }],
  "villes-pays": [{ fr: "Je vais {au} Mexique.", en: "I'm going to Mexico." }, { fr: "Elle habite {à} Montréal.", en: "She lives in Montreal." }, { fr: "Nous partons {en} Italie.", en: "We're leaving for Italy." }],
  "prepositions-temps": [{ fr: "J'ai cours {à} 9 heures.", en: "I have class at 9." }, { fr: "On part {en} août.", en: "We're leaving in August." }, { fr: "Le magasin est ouvert {de} 10 h {à} 19 h.", en: "The shop is open from 10 a.m. to 7 p.m." }],
  "depuis-il-y-a-dans": [{ fr: "J'apprends le français {depuis} un an.", en: "I've been learning French for a year." }, { fr: "Le train part {dans} dix minutes.", en: "The train leaves in ten minutes." }, { fr: "Je suis arrivée {il y a} deux jours.", en: "I arrived two days ago." }],
  "il-y-a": [{ fr: "{Il y a} un parc près d'ici.", en: "There's a park near here." }, { fr: "{Il n'y a pas de} lait.", en: "There's no milk." }, { fr: "{Il y a} trois chambres.", en: "There are three bedrooms." }],
  "frequence": [{ fr: "Il {ne} mange {jamais} de viande.", en: "He never eats meat." }, { fr: "Nous allons {souvent} au marché.", en: "We often go to the market." }, { fr: "Je vais à la piscine {une fois par semaine}.", en: "I go to the pool once a week." }],
  "adverbes-temps": [{ fr: "{Demain}, je travaille.", en: "Tomorrow, I'm working." }, { fr: "Le film commence {bientôt}.", en: "The film starts soon." }, { fr: "Je mange {maintenant}.", en: "I'm eating now." }],
  "contractions-elision": [{ fr: "Je vais {aux} États-Unis.", en: "I'm going to the United States." }, { fr: "C'est le livre {du} professeur.", en: "It's the teacher's book." }, { fr: "{J'}aime le chocolat.", en: "I like chocolate." }],
};

/* Each rule with its own examples (the lesson page shows rule → example, like a Les mots row).
   être and avoir list all their everyday uses, not just nationality and possession. */
export const RULES = {
 "etre": [
  {
   "fr": "sujet + être + nationalité",
   "en": "Where someone is from. No capital letter, and it agrees: chilien → chilienne.",
   "ex": [
    {
     "fr": "Je {suis} canadienne.",
     "en": "I'm Canadian."
    },
    {
     "fr": "Ils {sont} canadiens.",
     "en": "They're Canadian."
    }
   ]
  },
  {
   "fr": "sujet + être + état / sentiment",
   "en": "How you are right now: tired, happy, sick, sorry.",
   "ex": [
    {
     "fr": "Nous {sommes} fatigués.",
     "en": "We're tired."
    },
    {
     "fr": "Tu {es} malade ?",
     "en": "Are you sick?"
    }
   ]
  },
  {
   "fr": "sujet + être + trait de caractère",
   "en": "Personality and appearance: optimiste, timide, grand, petit.",
   "ex": [
    {
     "fr": "Elle {est} optimiste.",
     "en": "She's optimistic."
    },
    {
     "fr": "Mon frère {est} grand.",
     "en": "My brother is tall."
    }
   ]
  },
  {
   "fr": "sujet + être + état civil",
   "en": "Married, single, divorced.",
   "ex": [
    {
     "fr": "Je {suis} mariée.",
     "en": "I'm married."
    },
    {
     "fr": "Il {est} célibataire.",
     "en": "He's single."
    }
   ]
  },
  {
   "fr": "sujet + être + métier (sans article)",
   "en": "No article before a job: elle est architecte (not *une architecte*).",
   "ex": [
    {
     "fr": "Vous {êtes} professeur ?",
     "en": "Are you a teacher?"
    },
    {
     "fr": "Elle {est} architecte.",
     "en": "She's an architect."
    }
   ]
  },
  {
   "fr": "sujet + être + lieu",
   "en": "Where someone is.",
   "ex": [
    {
     "fr": "Ils {sont} à Ottawa.",
     "en": "They're in Ottawa."
    }
   ]
  }
 ],
 "avoir": [
  {
   "fr": "avoir + nom",
   "en": "Possession: what you have.",
   "ex": [
    {
     "fr": "J'{ai} un chat.",
     "en": "I have a cat."
    },
    {
     "fr": "Elles {ont} deux enfants.",
     "en": "They have two children."
    }
   ]
  },
  {
   "fr": "avoir + âge",
   "en": "Age is something you HAVE: j'ai trente ans (I am thirty).",
   "ex": [
    {
     "fr": "Tu {as} quel âge ?",
     "en": "How old are you?"
    },
    {
     "fr": "J'{ai} trente ans.",
     "en": "I'm thirty."
    }
   ]
  },
  {
   "fr": "avoir faim / soif",
   "en": "Hunger and thirst use avoir, not être.",
   "ex": [
    {
     "fr": "Nous {avons} faim.",
     "en": "We're hungry."
    },
    {
     "fr": "Elle {a} soif.",
     "en": "She's thirsty."
    }
   ]
  },
  {
   "fr": "avoir froid / chaud",
   "en": "How YOU feel. The weather is il fait froid / il fait chaud.",
   "ex": [
    {
     "fr": "J'{ai} froid.",
     "en": "I'm cold."
    },
    {
     "fr": "Tu {as} chaud ?",
     "en": "Are you hot?"
    }
   ]
  },
  {
   "fr": "avoir + participe passé",
   "en": "avoir is also the helper of the passé composé.",
   "ex": [
    {
     "fr": "J'{ai} mangé une crêpe.",
     "en": "I ate a crêpe."
    }
   ]
  }
 ],
 "verbes-er": [
  {
   "fr": "radical (parl-) + terminaison",
   "en": "The stem stays, the ending follows the subject.",
   "ex": [
    {
     "fr": "Je {parle} français.",
     "en": "I speak French."
    },
    {
     "fr": "Vous {habitez} où ?",
     "en": "Where do you live?"
    },
    {
     "fr": "Ils {aiment} le cinéma.",
     "en": "They like cinema."
    }
   ]
  },
  {
   "fr": "manger → nous mangeons · commencer → nous commençons",
   "en": "Keep the soft g / c sound before -ons.",
   "ex": [
    {
     "fr": "Nous {mangeons} à midi.",
     "en": "We eat at noon."
    },
    {
     "fr": "Nous {commençons} à neuf heures.",
     "en": "We start at nine."
    }
   ]
  }
 ],
 "aller-faire-prendre": [
  {
   "fr": "aller à / au / chez",
   "en": "Where you go: je vais à Paris, au cinéma, chez Mati.",
   "ex": [
    {
     "fr": "Je {vais} au travail.",
     "en": "I'm going to work."
    }
   ]
  },
  {
   "fr": "faire du / de la + activité",
   "en": "Activities: je fais du sport, de la danse.",
   "ex": [
    {
     "fr": "Tu {fais} du sport ?",
     "en": "Do you do sports?"
    },
    {
     "fr": "Vous {faites} quoi ce soir ?",
     "en": "What are you doing tonight?"
    }
   ]
  },
  {
   "fr": "prendre + transport / repas",
   "en": "Take the metro, have a coffee: je prends le métro, un café.",
   "ex": [
    {
     "fr": "Nous {prenons} le bus.",
     "en": "We take the bus."
    }
   ]
  }
 ],
 "venir": [
  {
   "fr": "venir de + ville / pays féminin",
   "en": "Je viens de Santiago, de France.",
   "ex": [
    {
     "fr": "Elle {vient de} France.",
     "en": "She comes from France."
    }
   ]
  },
  {
   "fr": "venir du + pays masculin · des + pluriel",
   "en": "Je viens du Chili, du Canada, des États-Unis.",
   "ex": [
    {
     "fr": "Je {viens du} Chili.",
     "en": "I come from Chile."
    }
   ]
  },
  {
   "fr": "habiter à + ville · en + pays féminin · au + pays masculin",
   "en": "J'habite à Ottawa, au Canada. Elle habite en France.",
   "ex": [
    {
     "fr": "Nous habitons {au} Canada.",
     "en": "We live in Canada."
    },
    {
     "fr": "Ils habitent {en} Espagne.",
     "en": "They live in Spain."
    }
   ]
  }
 ],
 "imperatif": [
  {
   "fr": "Prends ! · Prenons ! · Prenez !",
   "en": "Same as the present, no subject.",
   "ex": [
    {
     "fr": "{Prends} le métro, c'est plus rapide !",
     "en": "Take the metro, it's faster!"
    },
    {
     "fr": "{Ouvrez} vos livres.",
     "en": "Open your books."
    },
    {
     "fr": "{Partons} en voyage !",
     "en": "Let's go on a trip!"
    }
   ]
  },
  {
   "fr": "-er verbs: tu parles → Parle !",
   "en": "For tu, -er verbs lose their -s.",
   "ex": [
    {
     "fr": "{Regarde} !",
     "en": "Look!"
    }
   ]
  },
  {
   "fr": "être → sois, soyons, soyez · avoir → aie, ayons, ayez",
   "en": "Two irregular ones to learn.",
   "ex": [
    {
     "fr": "{Sois} gentil !",
     "en": "Be nice!"
    }
   ]
  },
  {
   "fr": "va + y → vas-y",
   "en": "The -s comes back before y, for the sound: vas-y [va.zi].",
   "ex": [
    {
     "fr": "{Vas-y} !",
     "en": "Go on!"
    }
   ]
  }
 ],
 "passe-recent": [
  {
   "fr": "venir + de + infinitif",
   "en": "Je viens de manger = I've just eaten.",
   "ex": [
    {
     "fr": "Je {viens de} finir.",
     "en": "I've just finished."
    },
    {
     "fr": "Nous {venons de} manger.",
     "en": "We've just eaten."
    },
    {
     "fr": "Tu {viens de} rentrer ?",
     "en": "Have you just got back?"
    }
   ]
  },
  {
   "fr": "de → d' devant une voyelle ou un h muet",
   "en": "Elle vient d'arriver.",
   "ex": [
    {
     "fr": "Ils {viennent d'}arriver.",
     "en": "They've just arrived."
    }
   ]
  }
 ],
 "pronominaux": [
  {
   "fr": "sujet + me / te / se / nous / vous / se + verbe",
   "en": "The reflexive pronoun matches the subject.",
   "ex": [
    {
     "fr": "Je {me lève} à sept heures.",
     "en": "I get up at seven."
    },
    {
     "fr": "Nous {nous reposons}.",
     "en": "We're resting."
    }
   ]
  },
  {
   "fr": "me, te, se → m', t', s' devant une voyelle ou un h muet",
   "en": "Je m'habille, il s'appelle.",
   "ex": [
    {
     "fr": "Elle {s'habille} vite.",
     "en": "She gets dressed quickly."
    }
   ]
  },
  {
   "fr": "ne + pronom réfléchi + verbe + pas",
   "en": "The negation wraps BOTH: je ne me couche pas tôt.",
   "ex": [
    {
     "fr": "Je {ne me couche pas} tard.",
     "en": "I don't go to bed late."
    }
   ]
  }
 ],
 "futur-proche": [
  {
   "fr": "aller + infinitif",
   "en": "Je vais jouer au tennis = I'm going to play tennis.",
   "ex": [
    {
     "fr": "Je {vais jouer} au tennis.",
     "en": "I'm going to play tennis."
    },
    {
     "fr": "On {va faire} du bénévolat.",
     "en": "We're going to volunteer."
    },
    {
     "fr": "Vous {allez partir} quand ?",
     "en": "When are you going to leave?"
    }
   ]
  },
  {
   "fr": "ne + aller + pas + infinitif",
   "en": "The negation wraps aller: je ne vais pas jouer.",
   "ex": [
    {
     "fr": "Il {ne va pas pleuvoir}.",
     "en": "It's not going to rain."
    }
   ]
  }
 ],
 "modaux": [
  {
   "fr": "verbe modal + infinitif",
   "en": "Je peux venir, je dois travailler.",
   "ex": [
    {
     "fr": "Je {veux} prendre des vacances.",
     "en": "I want to take a vacation."
    },
    {
     "fr": "Tu {peux} venir ?",
     "en": "Can you come?"
    },
    {
     "fr": "Nous {devons} partir.",
     "en": "We have to leave."
    }
   ]
  },
  {
   "fr": "ne + modal + pas + infinitif",
   "en": "Je ne peux pas partir maintenant.",
   "ex": [
    {
     "fr": "Je {ne peux pas} venir.",
     "en": "I can't come."
    }
   ]
  },
  {
   "fr": "savoir (a skill) ≠ pouvoir (able right now)",
   "en": "Je sais nager (I know how to swim); je ne peux pas nager aujourd'hui (I can't today).",
   "ex": [
    {
     "fr": "Elle {sait} nager.",
     "en": "She can swim."
    }
   ]
  }
 ],
 "il-faut": [
  {
   "fr": "il faut + infinitif",
   "en": "Il faut arriver à 18 h = you have to / one must arrive at 6.",
   "ex": [
    {
     "fr": "{Il faut} porter un casque.",
     "en": "You have to wear a helmet."
    },
    {
     "fr": "{Il faut} réserver.",
     "en": "You need to book."
    }
   ]
  },
  {
   "fr": "il ne faut pas + infinitif",
   "en": "You mustn't: il ne faut pas courir.",
   "ex": [
    {
     "fr": "{Il ne faut pas} courir.",
     "en": "You mustn't run."
    }
   ]
  }
 ],
 "pc-avoir": [
  {
   "fr": "avoir + participe passé",
   "en": "J'ai mangé, nous avons fini.",
   "ex": [
    {
     "fr": "Nous {avons acheté} des fruits.",
     "en": "We bought some fruit."
    }
   ]
  },
  {
   "fr": "-er → -é · -ir → -i",
   "en": "étudier → étudié, finir → fini.",
   "ex": [
    {
     "fr": "Elle {a fini} son livre.",
     "en": "She finished her book."
    }
   ]
  },
  {
   "fr": "irréguliers : faire → fait, dire → dit, boire → bu, avoir → eu, être → été, prendre → pris",
   "en": "Learn the irregular participles.",
   "ex": [
    {
     "fr": "Tu {as bu} du café ?",
     "en": "Did you drink coffee?"
    }
   ]
  },
  {
   "fr": "ne + avoir + pas + participe",
   "en": "Je n'ai pas mangé.",
   "ex": [
    {
     "fr": "Je {n'ai pas fait} la vaisselle.",
     "en": "I didn't do the dishes."
    }
   ]
  }
 ],
 "pc-etre": [
  {
   "fr": "être + participe passé",
   "en": "Je suis allée, ils sont venus.",
   "ex": [
    {
     "fr": "Elle {est arrivée} hier.",
     "en": "She arrived yesterday."
    },
    {
     "fr": "Ils {sont venus} au Canada.",
     "en": "They came to Canada."
    }
   ]
  },
  {
   "fr": "le participe s'accorde avec le sujet",
   "en": "Like an adjective: arrivé, arrivée, arrivés, arrivées.",
   "ex": [
    {
     "fr": "Nous {sommes partis} tôt.",
     "en": "We left early."
    },
    {
     "fr": "Je {suis devenue} cheffe.",
     "en": "I became a chef."
    }
   ]
  }
 ],
 "articles-indefinis": [
  {
   "fr": "un + masculin · une + féminin · des + pluriel",
   "en": "Learn each noun WITH its article.",
   "ex": [
    {
     "fr": "C'est {un} ami.",
     "en": "He's a friend."
    },
    {
     "fr": "J'ai {une} sœur.",
     "en": "I have a sister."
    },
    {
     "fr": "Il y a {des} enfants.",
     "en": "There are children."
    }
   ]
  }
 ],
 "articles-definis": [
  {
   "fr": "le + masculin · la + féminin · les + pluriel",
   "en": "le livre, la maison, les livres.",
   "ex": [
    {
     "fr": "{Le} métro est rapide.",
     "en": "The metro is fast."
    },
    {
     "fr": "{Les} enfants jouent.",
     "en": "The children are playing."
    }
   ]
  },
  {
   "fr": "le / la → l' devant une voyelle ou un h muet",
   "en": "l'ami, l'école, l'hôtel.",
   "ex": [
    {
     "fr": "{L'}école est fermée.",
     "en": "The school is closed."
    }
   ]
  },
  {
   "fr": "aimer, adorer, détester + le / la / les",
   "en": "Likes take the definite article: j'adore les chats.",
   "ex": [
    {
     "fr": "J'aime {le} chocolat.",
     "en": "I like chocolate."
    }
   ]
  }
 ],
 "pluriel-noms": [
  {
   "fr": "nom + s",
   "en": "un livre → des livres (you hear no difference).",
   "ex": [
    {
     "fr": "des {livres}",
     "en": "books"
    }
   ]
  },
  {
   "fr": "-eau → -eaux · -al → -aux",
   "en": "un bateau → des bateaux, un journal → des journaux.",
   "ex": [
    {
     "fr": "des {gâteaux}",
     "en": "cakes"
    },
    {
     "fr": "des {journaux}",
     "en": "newspapers"
    }
   ]
  },
  {
   "fr": "-s, -x, -z : pas de changement",
   "en": "un pays → des pays.",
   "ex": [
    {
     "fr": "des {pays}",
     "en": "countries"
    }
   ]
  }
 ],
 "nationalite": [
  {
   "fr": "masculin + e = féminin",
   "en": "français → française, chilien → chilienne.",
   "ex": [
    {
     "fr": "Il est {français}.",
     "en": "He's French."
    },
    {
     "fr": "Elle est {française}.",
     "en": "She's French."
    },
    {
     "fr": "Mel est {chilienne}.",
     "en": "Mel is Chilean."
    }
   ]
  },
  {
   "fr": "pas de majuscule",
   "en": "Elle est canadienne (but: une Canadienne, the noun, has a capital).",
   "ex": [
    {
     "fr": "Ils sont {canadiens}.",
     "en": "They're Canadian."
    }
   ]
  }
 ],
 "possessifs": [
  {
   "fr": "mon, ma, mes… + nom",
   "en": "They agree with the thing owned: ma mère, mon père, mes parents.",
   "ex": [
    {
     "fr": "{Ma} mère s'appelle Ana.",
     "en": "My mother's name is Ana."
    },
    {
     "fr": "Ils aiment {leurs} enfants.",
     "en": "They love their children."
    }
   ]
  },
  {
   "fr": "ma, ta, sa → mon, ton, son devant une voyelle",
   "en": "mon amie, son histoire (for the sound).",
   "ex": [
    {
     "fr": "{Mon} amie habite à Lyon.",
     "en": "My (female) friend lives in Lyon."
    }
   ]
  },
  {
   "fr": "son / sa = his OR her",
   "en": "sa sœur = his sister or her sister: it depends on sœur, not on the owner.",
   "ex": [
    {
     "fr": "C'est {son} frère.",
     "en": "It's his / her brother."
    }
   ]
  }
 ],
 "feminin-adjectifs": [
  {
   "fr": "adjectif + e (féminin) + s (pluriel)",
   "en": "grand, grande, grands, grandes.",
   "ex": [
    {
     "fr": "Une robe {blanche}.",
     "en": "A white dress."
    },
    {
     "fr": "Elle est {sportive}.",
     "en": "She's sporty."
    },
    {
     "fr": "Des amis {sérieux}.",
     "en": "Serious friends."
    },
    {
     "fr": "Une {belle} maison.",
     "en": "A beautiful house."
    }
   ]
  }
 ],
 "place-adjectif": [
  {
   "fr": "nom + adjectif",
   "en": "une robe longue, un chat noir.",
   "ex": [
    {
     "fr": "Un chat {noir}.",
     "en": "A black cat."
    }
   ]
  },
  {
   "fr": "beau, bon, petit, grand… + nom",
   "en": "un petit chat, une belle mariée, un grand costume.",
   "ex": [
    {
     "fr": "Un {petit} chat.",
     "en": "A little cat."
    },
    {
     "fr": "Une {belle} journée.",
     "en": "A beautiful day."
    }
   ]
  },
  {
   "fr": "beau → bel, nouveau → nouvel, vieux → vieil devant une voyelle",
   "en": "un bel ami, un nouvel hôtel.",
   "ex": [
    {
     "fr": "Un {vieil} hôtel.",
     "en": "An old hotel."
    }
   ]
  }
 ],
 "quel": [
  {
   "fr": "quel + masc. · quelle + fém. · quels / quelles + pluriel",
   "en": "Quel style ? Quelle jupe ? Quels produits ? Quelles collections ?",
   "ex": [
    {
     "fr": "{Quelle} jupe tu aimes ?",
     "en": "Which skirt do you like?"
    },
    {
     "fr": "{Quel} style tu préfères ?",
     "en": "Which style do you prefer?"
    },
    {
     "fr": "{Quels} produits ils achètent ?",
     "en": "What products are they buying?"
    }
   ]
  }
 ],
 "demonstratifs": [
  {
   "fr": "ce + masc. · cet + masc. devant voyelle / h muet · cette + fém. · ces + pluriel",
   "en": "ce pull, cet accessoire, cet homme, cette ceinture, ces chaussures.",
   "ex": [
    {
     "fr": "{Ce} pull est chaud.",
     "en": "This sweater is warm."
    },
    {
     "fr": "{Cet} hôtel est cher.",
     "en": "This hotel is expensive."
    },
    {
     "fr": "{Cette} écharpe est orange.",
     "en": "This scarf is orange."
    },
    {
     "fr": "{Ces} chaussures sont neuves.",
     "en": "These shoes are new."
    }
   ]
  }
 ],
 "des-de": [
  {
   "fr": "des + nom + adj. → reste des",
   "en": "des clés neuves.",
   "ex": [
    {
     "fr": "Je vends {des} objets anciens.",
     "en": "I sell old objects."
    }
   ]
  },
  {
   "fr": "de + adjectif + nom pluriel",
   "en": "de petites clés, de beaux vases.",
   "ex": [
    {
     "fr": "J'ai {de} petites clés.",
     "en": "I have small keys."
    },
    {
     "fr": "Il trouve {de} beaux vases.",
     "en": "He finds beautiful vases."
    }
   ]
  }
 ],
 "partitifs": [
  {
   "fr": "du + masc. · de la + fém. · de l' + voyelle · des + pluriel",
   "en": "du riz, de la farine, de l'huile, des céréales.",
   "ex": [
    {
     "fr": "Je mange {du} pain.",
     "en": "I eat (some) bread."
    },
    {
     "fr": "Tu veux {de l'}eau ?",
     "en": "Do you want some water?"
    },
    {
     "fr": "Elle achète {de la} confiture.",
     "en": "She buys some jam."
    }
   ]
  },
  {
   "fr": "négation → de / d'",
   "en": "Je bois du vin → je ne bois pas de vin.",
   "ex": [
    {
     "fr": "Je ne bois pas {de} café.",
     "en": "I don't drink coffee."
    }
   ]
  }
 ],
 "quantite": [
  {
   "fr": "quantité + de + nom",
   "en": "un kilo de farine, un litre de lait, beaucoup de sel, un peu d'eau, trop de sucre.",
   "ex": [
    {
     "fr": "Un kilo {de} tomates.",
     "en": "A kilo of tomatoes."
    },
    {
     "fr": "Beaucoup {de} sel.",
     "en": "A lot of salt."
    },
    {
     "fr": "Un peu {d'}eau.",
     "en": "A little water."
    },
    {
     "fr": "Une tasse {de} thé.",
     "en": "A cup of tea."
    }
   ]
  }
 ],
 "comparaison": [
  {
   "fr": "plus / moins / aussi + adjectif + que",
   "en": "Le train est plus rapide que le bus.",
   "ex": [
    {
     "fr": "Paris est {plus} grand {que} Lyon.",
     "en": "Paris is bigger than Lyon."
    },
    {
     "fr": "Le train est {aussi} sûr {que} l'avion.",
     "en": "The train is as safe as the plane."
    },
    {
     "fr": "Ce lit est {moins} confortable.",
     "en": "This bed is less comfortable."
    },
    {
     "fr": "Cette hôtesse est {plus} gentille {que} ce steward.",
     "en": "This flight attendant (f) is nicer than this steward."
    }
   ]
  },
  {
   "fr": "bon → meilleur",
   "en": "Ce café est meilleur (not *plus bon*).",
   "ex": [
    {
     "fr": "Ce café est {meilleur}.",
     "en": "This coffee is better."
    }
   ]
  }
 ],
 "negation": [
  {
   "fr": "ne (n') + verbe + pas",
   "en": "Je n'aime pas cette ville.",
   "ex": [
    {
     "fr": "Je {ne} parle {pas} anglais.",
     "en": "I don't speak English."
    }
   ]
  },
  {
   "fr": "un, une, des, du, de la → de (d')",
   "en": "Il y a une mosquée → il n'y a pas de mosquée.",
   "ex": [
    {
     "fr": "Il {n'}y a {pas de} métro.",
     "en": "There's no metro."
    },
    {
     "fr": "Nous {n'}avons {pas d'}enfants.",
     "en": "We don't have children."
    },
    {
     "fr": "Elle {ne} mange {pas de} viande.",
     "en": "She doesn't eat meat."
    }
   ]
  },
  {
   "fr": "le, la, les ne changent pas",
   "en": "Je n'aime pas le café.",
   "ex": [
    {
     "fr": "Il {ne} prend {pas} le métro.",
     "en": "He doesn't take the metro."
    }
   ]
  }
 ],
 "est-ce-que-c-est": [
  {
   "fr": "est-ce que + phrase ?",
   "en": "Est-ce que c'est ton ami ? = Is it your friend?",
   "ex": [
    {
     "fr": "{Est-ce que} c'est ton passeport ?",
     "en": "Is it your passport?"
    }
   ]
  },
  {
   "fr": "est-ce que → est-ce qu' devant une voyelle",
   "en": "Est-ce qu'il vient ?",
   "ex": [
    {
     "fr": "{Est-ce qu'}elle est française ?",
     "en": "Is she French?"
    }
   ]
  },
  {
   "fr": "intonation montante ↗",
   "en": "In speech, just raise your voice: C'est ton ami ? ↗",
   "ex": [
    {
     "fr": "Tu viens ? ↗",
     "en": "Are you coming?"
    }
   ]
  }
 ],
 "quand": [
  {
   "fr": "Quand + est-ce que + phrase ?",
   "en": "Quand est-ce que tu pars ?",
   "ex": [
    {
     "fr": "{Quand} est-ce que tu commences ?",
     "en": "When do you start?"
    }
   ]
  },
  {
   "fr": "Phrase + quand ?",
   "en": "Tu pars quand ? (spoken)",
   "ex": [
    {
     "fr": "Tu arrives {quand} ?",
     "en": "When are you arriving?"
    }
   ]
  }
 ],
 "qu-est-ce-que-c-est": [
  {
   "fr": "Qu'est-ce que c'est ? → C'est un / une… · Ce sont des…",
   "en": "What is it? It's a… / They're…",
   "ex": [
    {
     "fr": "{Qu'est-ce que c'est} ?",
     "en": "What is it?"
    },
    {
     "fr": "C'est une petite partie d'une ville.",
     "en": "It's a small part of a city."
    }
   ]
  }
 ],
 "qui-est-ce": [
  {
   "fr": "Qui est-ce ? → C'est ma sœur. · Ce sont mes parents.",
   "en": "In speech, people often say c'est for plural too.",
   "ex": [
    {
     "fr": "{Qui est-ce} ? — C'est mon frère.",
     "en": "Who is it? — It's my brother."
    },
    {
     "fr": "{Qui est-ce} ? — Ce sont mes amis.",
     "en": "Who are they? — They're my friends."
    }
   ]
  },
  {
   "fr": "Qui est + nom ?",
   "en": "For one particular person: Qui est la femme aux cheveux roux ?",
   "ex": [
    {
     "fr": "{Qui est} la femme aux cheveux roux ?",
     "en": "Who's the woman with red hair?"
    }
   ]
  }
 ],
 "questions-precises": [
  {
   "fr": "À quelle heure… ? → à 18 h 30",
   "en": "At what time…?",
   "ex": [
    {
     "fr": "{À quelle heure} tu fais du yoga ?",
     "en": "What time do you do yoga?"
    }
   ]
  },
  {
   "fr": "Avec qui… ? → avec mes amis",
   "en": "With whom…?",
   "ex": [
    {
     "fr": "{Avec qui} tu vas au cinéma ?",
     "en": "Who are you going to the cinema with?"
    }
   ]
  }
 ],
 "mais-et": [
  {
   "fr": "A et B",
   "en": "Elle a deux frères et une sœur.",
   "ex": [
    {
     "fr": "J'aime le thé {et} le café.",
     "en": "I like tea and coffee."
    }
   ]
  },
  {
   "fr": "A, mais B",
   "en": "Elle est mariée, mais elle n'est pas heureuse.",
   "ex": [
    {
     "fr": "C'est beau, {mais} c'est cher.",
     "en": "It's beautiful, but it's expensive."
    }
   ]
  }
 ],
 "et-ou": [
  {
   "fr": "A et B",
   "en": "Des draps et des serviettes.",
   "ex": [
    {
     "fr": "Je prends le savon {et} la bougie.",
     "en": "I'll take the soap and the candle."
    }
   ]
  },
  {
   "fr": "A ou B ?",
   "en": "Le savon ou la bougie ?",
   "ex": [
    {
     "fr": "Tu préfères le savon {ou} la bougie ?",
     "en": "Do you prefer the soap or the candle?"
    }
   ]
  }
 ],
 "pour-infinitif": [
  {
   "fr": "pour + infinitif",
   "en": "Je vais à la pharmacie pour acheter des médicaments.",
   "ex": [
    {
     "fr": "Je vais au magasin {pour acheter} une bougie.",
     "en": "I'm going to the shop to buy a candle."
    },
    {
     "fr": "Il travaille {pour voyager}.",
     "en": "He works in order to travel."
    }
   ]
  }
 ],
 "cause": [
  {
   "fr": "Pourquoi… ? → Parce que…",
   "en": "Pourquoi tu vas à Lyon ? — Parce que j'ai un voyage d'affaires.",
   "ex": [
    {
     "fr": "{Pourquoi} tu es fatiguée ?",
     "en": "Why are you tired?"
    },
    {
     "fr": "{Parce que} j'ai travaillé.",
     "en": "Because I worked."
    }
   ]
  },
  {
   "fr": "parce que → parce qu' devant une voyelle",
   "en": "parce qu'elle a voyagé.",
   "ex": [
    {
     "fr": "Elle dort {parce qu'}elle est fatiguée.",
     "en": "She's sleeping because she's tired."
    }
   ]
  }
 ],
 "consequence": [
  {
   "fr": "A, donc B",
   "en": "Il y a du décalage horaire, donc j'ai dormi.",
   "ex": [
    {
     "fr": "Il pleut, {donc} je reste.",
     "en": "It's raining, so I'm staying."
    }
   ]
  },
  {
   "fr": "A, alors B",
   "en": "Alors is more spoken.",
   "ex": [
    {
     "fr": "J'ai faim, {alors} je mange.",
     "en": "I'm hungry, so I'm eating."
    }
   ]
  }
 ],
 "pronoms-sujets": [
  {
   "fr": "tu (familier) · vous (poli ou pluriel)",
   "en": "tu for friends, vous for strangers or several people.",
   "ex": [
    {
     "fr": "{Vous} êtes madame Chavez ?",
     "en": "Are you Mrs Chavez?"
    }
   ]
  },
  {
   "fr": "on = nous (spoken)",
   "en": "On va au cinéma = we're going to the cinema.",
   "ex": [
    {
     "fr": "{On} mange ?",
     "en": "Shall we eat?"
    },
    {
     "fr": "{Nous} habitons ici.",
     "en": "We live here."
    }
   ]
  },
  {
   "fr": "je → j' devant une voyelle",
   "en": "j'habite, j'aime.",
   "ex": [
    {
     "fr": "{J'}aime le thé.",
     "en": "I like tea."
    }
   ]
  }
 ],
 "pronoms-toniques": [
  {
   "fr": "Moi, je… · Et toi ?",
   "en": "To stress or answer: Moi, j'aime le thé. Et toi ?",
   "ex": [
    {
     "fr": "{Moi}, je suis chilienne.",
     "en": "Me, I'm Chilean."
    },
    {
     "fr": "C'est {lui}.",
     "en": "It's him."
    }
   ]
  },
  {
   "fr": "préposition + tonique",
   "en": "avec moi, chez lui, pour eux.",
   "ex": [
    {
     "fr": "Tu viens avec {nous} ?",
     "en": "Are you coming with us?"
    }
   ]
  }
 ],
 "pronom-y": [
  {
   "fr": "y remplace à + lieu",
   "en": "Tu vas à Paris ? — Oui, j'y vais.",
   "ex": [
    {
     "fr": "J'{y} vais demain.",
     "en": "I'm going there tomorrow."
    }
   ]
  },
  {
   "fr": "va + y → vas-y",
   "en": "The s comes back for the sound.",
   "ex": [
    {
     "fr": "{Vas-y} !",
     "en": "Go on!"
    }
   ]
  }
 ],
 "prepositions-lieu": [
  {
   "fr": "dans, sur, sous, devant, derrière, entre",
   "en": "in, on, under, in front of, behind, between.",
   "ex": [
    {
     "fr": "Le livre est {sur} la table.",
     "en": "The book is on the table."
    },
    {
     "fr": "Le chat est {sous} le lit.",
     "en": "The cat is under the bed."
    }
   ]
  },
  {
   "fr": "à côté de, en face de, loin de, près de, à droite de, à gauche de",
   "en": "next to, opposite, far from, near, to the right / left of.",
   "ex": [
    {
     "fr": "J'habite {en face de} la gare.",
     "en": "I live opposite the station."
    }
   ]
  },
  {
   "fr": "de + le = du · de + les = des",
   "en": "près du métro, à côté des magasins.",
   "ex": [
    {
     "fr": "L'épicerie est {près du} métro.",
     "en": "The grocery store is near the metro."
    }
   ]
  }
 ],
 "ici-la": [
  {
   "fr": "ici ≠ là",
   "en": "J'habite ici. Tu habites là.",
   "ex": [
    {
     "fr": "Viens {ici} !",
     "en": "Come here!"
    },
    {
     "fr": "C'est {là}, la gare.",
     "en": "The station is there."
    }
   ]
  }
 ],
 "villes-pays": [
  {
   "fr": "à Ottawa · en France · au Canada · aux États-Unis",
   "en": "in / to Ottawa, France, Canada, the United States.",
   "ex": [
    {
     "fr": "J'habite {à} Ottawa.",
     "en": "I live in Ottawa."
    },
    {
     "fr": "Je vais {en} France.",
     "en": "I'm going to France."
    },
    {
     "fr": "Elle travaille {au} Chili.",
     "en": "She works in Chile."
    },
    {
     "fr": "Ils sont {aux} États-Unis.",
     "en": "They're in the United States."
    }
   ]
  }
 ],
 "prepositions-temps": [
  {
   "fr": "à 18 h · de 9 h à 17 h",
   "en": "at 6 p.m. · from 9 to 5.",
   "ex": [
    {
     "fr": "Le cours commence {à} 16 heures.",
     "en": "The class starts at 4 p.m."
    },
    {
     "fr": "Je travaille {de} 9 h {à} 17 h.",
     "en": "I work from 9 to 5."
    }
   ]
  },
  {
   "fr": "en juillet · en 1985",
   "en": "in July, in 1985.",
   "ex": [
    {
     "fr": "On part {en} juillet.",
     "en": "We're leaving in July."
    }
   ]
  },
  {
   "fr": "le 18 juin",
   "en": "on June 18 (no preposition!).",
   "ex": [
    {
     "fr": "Le concert est le 18 juin.",
     "en": "The concert is on June 18."
    }
   ]
  }
 ],
 "depuis-il-y-a-dans": [
  {
   "fr": "il y a + durée",
   "en": "ago: il est parti il y a 5 minutes.",
   "ex": [
    {
     "fr": "Il est arrivé {il y a} trois ans.",
     "en": "He arrived three years ago."
    }
   ]
  },
  {
   "fr": "depuis + durée",
   "en": "for / since (still true): je suis en vacances depuis 2 jours.",
   "ex": [
    {
     "fr": "J'habite ici {depuis} cinq ans.",
     "en": "I've lived here for five years."
    }
   ]
  },
  {
   "fr": "dans + durée",
   "en": "in (from now): l'avion décolle dans 2 minutes.",
   "ex": [
    {
     "fr": "On part {dans} une heure.",
     "en": "We're leaving in an hour."
    }
   ]
  }
 ],
 "il-y-a": [
  {
   "fr": "il y a + un / une / des",
   "en": "Il y a un musée, des restaurants.",
   "ex": [
    {
     "fr": "{Il y a} une église.",
     "en": "There's a church."
    },
    {
     "fr": "{Il y a} des restaurants.",
     "en": "There are restaurants."
    }
   ]
  },
  {
   "fr": "il n'y a pas de",
   "en": "Il n'y a pas de métro.",
   "ex": [
    {
     "fr": "{Il n'y a pas de} cinéma.",
     "en": "There's no cinema."
    }
   ]
  }
 ],
 "frequence": [
  {
   "fr": "verbe + souvent / toujours / une fois par semaine",
   "en": "Je me rase une fois par semaine.",
   "ex": [
    {
     "fr": "Je vais {souvent} au cinéma.",
     "en": "I often go to the cinema."
    },
    {
     "fr": "Elle fait du yoga {deux fois par semaine}.",
     "en": "She does yoga twice a week."
    }
   ]
  },
  {
   "fr": "ne + verbe + jamais",
   "en": "jamais replaces pas: je ne vais jamais à la piscine.",
   "ex": [
    {
     "fr": "Je {ne} bois {jamais} de café.",
     "en": "I never drink coffee."
    }
   ]
  }
 ],
 "adverbes-temps": [
  {
   "fr": "Demain, je… / …demain",
   "en": "Demain, je vais regarder le match.",
   "ex": [
    {
     "fr": "{Maintenant}, je travaille.",
     "en": "Now, I'm working."
    },
    {
     "fr": "On se voit {demain} !",
     "en": "See you tomorrow!"
    }
   ]
  },
  {
   "fr": "verbe + bientôt",
   "en": "Je commence bientôt.",
   "ex": [
    {
     "fr": "À {bientôt} !",
     "en": "See you soon!"
    }
   ]
  }
 ],
 "contractions-elision": [
  {
   "fr": "de + le = du · à + le = au",
   "en": "Never *de le*, never *à le*.",
   "ex": [
    {
     "fr": "Je vais {au} cinéma.",
     "en": "I'm going to the cinema."
    },
    {
     "fr": "Le café {du} coin.",
     "en": "The corner café."
    }
   ]
  },
  {
   "fr": "je, me, te, se, le, la, ne, de, que + voyelle → j', m', t', s', l', n', d', qu'",
   "en": "l'ami, j'aime, qu'il.",
   "ex": [
    {
     "fr": "{L'}école est loin.",
     "en": "The school is far."
    },
    {
     "fr": "Je pense {qu'}il vient.",
     "en": "I think he's coming."
    }
   ]
  },
  {
   "fr": "h muet ≠ h aspiré",
   "en": "l'hôtel (h muet) but le héros (h aspiré: no élision, no liaison).",
   "ex": [
    {
     "fr": "{L'}hôtel, mais {le} héros.",
     "en": "The hotel, but the hero."
    }
   ]
  }
 ]
};
