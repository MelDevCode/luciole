/* Luciole · Faux amis: French words that look like a Spanish or English word
   but mean something else.
   Plain data (safe in the browser). The IPA is added on the server by the page
   (lib/ipa/transcribe.js), so it never needs to be typed by hand.

   FAUX_AMIS: one track per language (es, en).
     fr     the French word          means  what it really means (English)
     trap   the look-alike word      trapMeans  what the look-alike means
     say    how to say the trap's meaning in French
     ex     an example sentence      exEn   its translation                    */

export const FAUX_AMIS = {
  es: [
    { fr: "embarrassé", means: "embarrassed, awkward", trap: "embarazada", trapMeans: "pregnant", say: "enceinte", ex: "Elle est un peu embarrassée.", exEn: "She's a bit embarrassed." },
    { fr: "constipé", means: "constipated", trap: "constipado", trapMeans: "having a cold", say: "enrhumé", ex: "Je suis enrhumé, pas constipé !", exEn: "I have a cold, I'm not constipated!" },
    { fr: "le nombre", means: "the number (amount)", trap: "nombre", trapMeans: "name", say: "le nom", ex: "Quel est ton nom ?", exEn: "What is your name?" },
    { fr: "salir", means: "to make dirty", trap: "salir", trapMeans: "to go out", say: "sortir", ex: "Ce soir, on sort.", exEn: "Tonight, we're going out." },
    { fr: "quitter", means: "to leave (a place, a person)", trap: "quitar", trapMeans: "to remove, to take off", say: "enlever", ex: "J'enlève mon manteau.", exEn: "I take off my coat." },
    { fr: "rester", means: "to stay", trap: "restar", trapMeans: "to subtract", say: "soustraire", ex: "Je reste à la maison.", exEn: "I'm staying home." },
    { fr: "le vase", means: "the vase", trap: "vaso", trapMeans: "a drinking glass", say: "un verre", ex: "Un verre d'eau, s'il vous plaît.", exEn: "A glass of water, please." },
    { fr: "la tasse", means: "the cup", trap: "tasa", trapMeans: "a rate", say: "un taux", ex: "Une tasse de thé ?", exEn: "A cup of tea?" },
    { fr: "le sol", means: "the floor, the ground", trap: "sol", trapMeans: "the sun", say: "le soleil", ex: "Le soleil brille.", exEn: "The sun is shining." },
    { fr: "large", means: "wide", trap: "largo", trapMeans: "long", say: "long", ex: "La rue est longue et large.", exEn: "The street is long and wide." },
    { fr: "la nouvelle", means: "the news, a short story", trap: "novela", trapMeans: "a novel", say: "un roman", ex: "J'ai une bonne nouvelle !", exEn: "I have good news!" },
    { fr: "la robe", means: "the dress", trap: "ropa", trapMeans: "clothes", say: "les vêtements", ex: "J'achète des vêtements.", exEn: "I'm buying clothes." },
    { fr: "la carrière", means: "the career", trap: "carrera", trapMeans: "a race, a university degree", say: "une course, des études", ex: "Elle fait des études de droit.", exEn: "She's studying law." },
    { fr: "la boîte", means: "the box", trap: "bote", trapMeans: "a boat, a jar", say: "un bateau", ex: "Le bateau part à midi.", exEn: "The boat leaves at noon." },
    { fr: "taper", means: "to type, to hit", trap: "tapar", trapMeans: "to cover", say: "couvrir", ex: "Je tape un message.", exEn: "I'm typing a message." },
    { fr: "le vent", means: "the wind", trap: "venta", trapMeans: "a sale", say: "la vente", ex: "Il y a du vent aujourd'hui.", exEn: "It's windy today." },
    { fr: "contester", means: "to dispute, to challenge", trap: "contestar", trapMeans: "to answer", say: "répondre", ex: "Tu peux répondre au téléphone ?", exEn: "Can you answer the phone?" },
    { fr: "tirer", means: "to pull", trap: "tirar", trapMeans: "to throw (away)", say: "jeter", ex: "Je jette le papier.", exEn: "I throw the paper away." },
    { fr: "crier", means: "to shout", trap: "criar", trapMeans: "to raise (children)", say: "élever", ex: "Ne crie pas, s'il te plaît.", exEn: "Don't shout, please." },
    { fr: "la jubilation", means: "great joy", trap: "jubilación", trapMeans: "retirement", say: "la retraite", ex: "Mon père est à la retraite.", exEn: "My father is retired." },
    { fr: "la carpette", means: "a small rug", trap: "carpeta", trapMeans: "a folder", say: "un dossier", ex: "Le dossier est sur la table.", exEn: "The folder is on the table." },
    { fr: "la jambe", means: "the leg", trap: "gamba", trapMeans: "a prawn", say: "une crevette", ex: "J'ai mal à la jambe.", exEn: "My leg hurts." },
    { fr: "molester", means: "to manhandle, to assault", trap: "molestar", trapMeans: "to bother", say: "déranger", ex: "Je ne veux pas vous déranger.", exEn: "I don't want to bother you." },
    { fr: "bigot", means: "sanctimonious, overly pious", trap: "bigote", trapMeans: "a moustache", say: "une moustache", ex: "Mon grand-père a une moustache.", exEn: "My grandfather has a moustache." },
    { fr: "le succès", means: "the success", trap: "suceso", trapMeans: "an event", say: "un événement", ex: "Le concert est un grand succès.", exEn: "The concert is a big success." },
    { fr: "la pâte", means: "the dough, the paste", trap: "pata", trapMeans: "an animal's leg, a paw", say: "la patte", ex: "Le chat a une patte blanche.", exEn: "The cat has a white paw." },
    { fr: "la carte", means: "the map, the card, the menu", trap: "carta", trapMeans: "a letter", say: "une lettre", ex: "J'écris une lettre à ma mère.", exEn: "I'm writing a letter to my mother." },
    { fr: "sombre", means: "dark", trap: "sombra", trapMeans: "shade, shadow", say: "l'ombre", ex: "On mange à l'ombre.", exEn: "We eat in the shade." },
    { fr: "la tente", means: "the tent", trap: "tienda", trapMeans: "a shop", say: "un magasin", ex: "Le magasin ferme à sept heures.", exEn: "The shop closes at seven." },
  ],
  en: [
    { fr: "la librairie", means: "the bookshop", trap: "library", trapMeans: "a place to borrow books", say: "la bibliothèque", ex: "J'étudie à la bibliothèque.", exEn: "I study at the library." },
    { fr: "actuellement", means: "currently, at the moment", trap: "actually", trapMeans: "in fact", say: "en fait", ex: "En fait, je ne suis pas française.", exEn: "Actually, I'm not French." },
    { fr: "éventuellement", means: "possibly, if need be", trap: "eventually", trapMeans: "in the end", say: "finalement", ex: "Finalement, on reste à la maison.", exEn: "In the end, we're staying home." },
    { fr: "la journée", means: "the day (all day long)", trap: "journey", trapMeans: "a trip", say: "le voyage", ex: "Bonne journée !", exEn: "Have a nice day!" },
    { fr: "attendre", means: "to wait", trap: "to attend", trapMeans: "to be present at", say: "assister à", ex: "J'attends le bus.", exEn: "I'm waiting for the bus." },
    { fr: "rester", means: "to stay", trap: "to rest", trapMeans: "to relax", say: "se reposer", ex: "Je me repose le dimanche.", exEn: "I rest on Sundays." },
    { fr: "sensible", means: "sensitive", trap: "sensible", trapMeans: "reasonable", say: "raisonnable", ex: "Il est très sensible.", exEn: "He's very sensitive." },
    { fr: "le collège", means: "middle school (ages 11–15)", trap: "college", trapMeans: "university, higher education", say: "l'université, la fac", ex: "Ma fille va au collège.", exEn: "My daughter goes to middle school." },
    { fr: "la location", means: "the rental", trap: "location", trapMeans: "a place, a spot", say: "un endroit", ex: "C'est un endroit magnifique.", exEn: "It's a beautiful place." },
    { fr: "la monnaie", means: "change (coins), currency", trap: "money", trapMeans: "money in general", say: "l'argent", ex: "Je n'ai pas d'argent.", exEn: "I don't have any money." },
    { fr: "un car", means: "a coach (long-distance bus)", trap: "car", trapMeans: "an automobile", say: "une voiture", ex: "On prend le car pour Lyon.", exEn: "We're taking the coach to Lyon." },
    { fr: "un préservatif", means: "a condom", trap: "preservative", trapMeans: "an additive in food", say: "un conservateur", ex: "Sans conservateurs.", exEn: "No preservatives." },
    { fr: "blesser", means: "to injure, to hurt", trap: "to bless", trapMeans: "to give a blessing", say: "bénir", ex: "Il est blessé à la main.", exEn: "His hand is injured." },
    { fr: "la lecture", means: "reading", trap: "lecture", trapMeans: "a talk, a class", say: "une conférence, un cours", ex: "J'adore la lecture.", exEn: "I love reading." },
    { fr: "un coin", means: "a corner", trap: "coin", trapMeans: "a piece of money", say: "une pièce", ex: "Le café est au coin de la rue.", exEn: "The café is on the corner." },
    { fr: "la chair", means: "the flesh", trap: "chair", trapMeans: "a seat", say: "une chaise", ex: "Il y a six chaises.", exEn: "There are six chairs." },
    { fr: "demander", means: "to ask", trap: "to demand", trapMeans: "to insist on", say: "exiger", ex: "Je demande l'addition.", exEn: "I ask for the bill." },
    { fr: "assister à", means: "to attend", trap: "to assist", trapMeans: "to help", say: "aider", ex: "Tu peux m'aider ?", exEn: "Can you help me?" },
    { fr: "la cave", means: "the cellar", trap: "cave", trapMeans: "a hole in a mountain", say: "une grotte", ex: "Le vin est à la cave.", exEn: "The wine is in the cellar." },
    { fr: "le raisin", means: "grapes", trap: "raisin", trapMeans: "a dried grape", say: "un raisin sec", ex: "J'aime le raisin blanc.", exEn: "I like white grapes." },
    { fr: "large", means: "wide", trap: "large", trapMeans: "big", say: "grand", ex: "Une grande maison.", exEn: "A big house." },
    { fr: "propre", means: "clean (also: own)", trap: "proper", trapMeans: "correct, suitable", say: "correct, convenable", ex: "Ma chambre est propre.", exEn: "My room is clean." },
    { fr: "la phrase", means: "the sentence", trap: "phrase", trapMeans: "a group of words, an expression", say: "une expression", ex: "Lis la phrase à voix haute.", exEn: "Read the sentence out loud." },
    { fr: "rude", means: "harsh, tough", trap: "rude", trapMeans: "impolite", say: "impoli", ex: "Il est un peu impoli.", exEn: "He's a little rude." },
    { fr: "le stage", means: "the internship", trap: "stage", trapMeans: "a platform, a phase", say: "la scène, l'étape", ex: "Je fais un stage à Paris.", exEn: "I'm doing an internship in Paris." },
    { fr: "la chance", means: "luck", trap: "chance", trapMeans: "an opportunity", say: "l'occasion", ex: "Bonne chance !", exEn: "Good luck!" },
    { fr: "user", means: "to wear out", trap: "to use", trapMeans: "to employ, to make use of", say: "utiliser", ex: "J'utilise un dictionnaire.", exEn: "I use a dictionary." },
    { fr: "la veste", means: "the jacket", trap: "vest", trapMeans: "a sleeveless top", say: "un gilet, un débardeur", ex: "Mets ta veste, il fait froid.", exEn: "Put on your jacket, it's cold." },
    { fr: "une pièce", means: "a room, a coin, a play", trap: "piece", trapMeans: "a bit, a part", say: "un morceau", ex: "Un morceau de gâteau ?", exEn: "A piece of cake?" },
  ],
};

/* French words that are faux amis, for the « faux ami » badge in the Dictionnaire */
const plain = w => w.replace(/^(le |la |l'|les |un |une )/, "");
export const FAUX_AMIS_WORDS = new Set([...FAUX_AMIS.es, ...FAUX_AMIS.en].map(f => plain(f.fr)));
