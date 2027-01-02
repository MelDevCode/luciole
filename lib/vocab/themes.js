/* Luciole · Vocabulaire: the themes (« Thèmes » in Les mots)
   A theme groups words that are already in data.js: it only names them here by
   their "fr" text, so a word has one entry, one icon, and one Je sais / À revoir
   mark wherever it shows up. Themes hold the words that have a picture.
   To add a word to a theme: copy its "fr" exactly. A new word goes in data.js first.
   Les objets, Le voyage and La nourriture also keep words of their own in
   data.js (kind "theme"); what those themes show is decided here.           */
import { COLLECTIONS } from "./data";

const THEME_LIST = [
  { id: "objets", title: "Les objets", sub: "Mes affaires de tous les jours", icon: "objets/sac-a-dos", sections: [
    ["Dans mon sac", ["le sac à dos", "le téléphone", "la montre", "les lunettes", "le parapluie", "une clé", "un portefeuille", "un chargeur", "une batterie", "des écouteurs"]],
    ["Au bureau", ["l'ordinateur", "la règle", "les ciseaux", "un stylo", "un crayon", "un document", "une pièce jointe", "une carte de visite"]],
  ] },
  { id: "voyage", title: "Le voyage", sub: "Partir, louer, visiter", icon: "voyage/passeport", sections: [
    ["Avant de partir", ["le passeport", "un visa", "une carte d'identité", "un permis de conduire", "le billet", "une valise", "la carte", "l'appareil photo"]],
    ["En route", ["le train", "la voiture", "le vélo", "un guichet", "un billet de train", "un aéroport", "un bagage cabine", "un bagage en soute", "une porte d'embarquement"]],
    ["Sur place", ["l'hôtel", "une chambre d'hôtel", "une prise"]],
  ] },
  { id: "nourriture", title: "La nourriture", sub: "Au marché, au café", icon: "themes/nourriture", sections: [
    ["Fruits et légumes", ["la pomme", "la carotte", "des fruits", "des fraises", "le raisin", "les noix", "des légumes", "des pommes de terre", "un oignon", "l'ail", "les épinards", "des olives"]],
    ["Pain et petit-déjeuner", ["le pain", "une baguette", "un croissant", "des céréales", "le beurre", "la confiture", "le miel", "le sirop d'érable"]],
    ["Viande, poisson, œufs et fromage", ["la viande", "du poulet", "le jambon", "le bacon", "une saucisse", "des brochettes", "le poisson", "les fruits de mer", "l'œuf", "le fromage", "le soja", "le tofu"]],
    ["Plats et desserts", ["le riz", "les pâtes", "une soupe", "une quiche", "une crêpe", "le gâteau", "une mousse au chocolat", "le chocolat"]],
    ["Pour cuisiner", ["la farine", "le sucre", "le sel", "le poivre", "l'huile", "le gingembre", "un piment"]],
  ] },
  { id: "table", title: "À table", sub: "Les boissons et la vaisselle", icon: "a1/couverts", sections: [
    ["Les boissons", ["l'eau", "le café", "le thé", "le lait", "la bière", "le vin"]],
    ["La vaisselle", ["une assiette", "un bol", "un verre", "un saladier", "des couverts", "une fourchette", "un couteau", "une cuillère", "une serviette de table"]],
  ] },
  { id: "famille", title: "La famille", sub: "Les proches, petits et grands", icon: "a1/famille", sections: [
    ["La famille", ["la famille", "la mère", "le père", "la sœur", "le frère", "la grand-mère", "le grand-père", "un enfant", "une femme", "un homme"]],
  ] },
  { id: "maison", title: "La maison", sub: "Les pièces, les meubles, la toilette", icon: "a1/canape", sections: [
    ["Le logement", ["une maison", "un appartement", "un immeuble", "un jardin", "un salon", "une cuisine", "une chambre"]],
    ["Les meubles et la déco", ["un canapé", "un fauteuil", "une chaise", "une table", "un lit", "une commode", "une lampe", "un tableau", "un vase", "une bougie", "un drap"]],
    ["Dans la salle de bains", ["une serviette", "du savon", "du shampooing", "une brosse à dents", "du dentifrice", "une brosse à cheveux", "un médicament"]],
  ] },
  { id: "vetements", title: "Les vêtements", sub: "S'habiller et s'accessoiriser", icon: "themes/vetements", sections: [
    ["Les vêtements", ["un t-shirt", "une chemise", "un pull", "un pantalon", "un short", "une jupe", "une robe", "un costume", "une veste", "un blouson", "un manteau"]],
    ["Les chaussures", ["des chaussures", "des chaussures à talon", "des baskets"]],
    ["Les accessoires", ["une ceinture", "une cravate", "un nœud papillon", "une écharpe", "un chapeau", "un sac à main", "une banane", "un collier", "un bracelet", "une bague", "une chaîne en or"]],
  ] },
  { id: "metiers", title: "Les métiers", sub: "Qui fait quoi ?", icon: "a1/architecte", sections: [
    ["Au service des autres", ["un médecin", "un pompier", "un policier · une policière", "un professeur · une professeure", "un avocat · une avocate", "un facteur · une factrice", "un chauffeur", "un pilote"]],
    ["Artisans et commerçants", ["un boulanger · une boulangère", "un chef · une cheffe", "un fleuriste · une fleuriste", "un coiffeur · une coiffeuse", "un vendeur · une vendeuse", "un couturier · une couturière", "un plombier", "un agriculteur · une agricultrice", "un pêcheur"]],
    ["Création et technique", ["un artiste · une artiste", "un acteur · une actrice", "un réalisateur · une réalisatrice", "un photographe · une photographe", "un journaliste · une journaliste", "un styliste · une styliste", "un mannequin", "un influenceur · une influenceuse", "un architecte · une architecte", "un ingénieur · une ingénieure", "un informaticien · une informaticienne"]],
  ] },
  { id: "ville", title: "La ville", sub: "Les lieux et les bâtiments", icon: "themes/ville", sections: [
    ["Se promener", ["une rue", "un parc", "un monument", "une cathédrale", "une église", "une mosquée"]],
    ["Sortir", ["un café", "un bar", "un restaurant", "un cinéma", "un théâtre", "un musée", "une boîte de nuit", "un stade", "la piscine"]],
    ["Les services", ["une mairie", "un bureau de poste", "une banque", "un commissariat", "un hôpital", "une pharmacie", "une gare", "une école", "une université", "une bibliothèque"]],
  ] },
  { id: "achats", title: "Les achats", sub: "Les magasins et l'argent", icon: "a1/boutique", sections: [
    ["Les magasins", ["un magasin", "une boutique", "un centre commercial", "un supermarché", "une épicerie", "un marché", "une boulangerie", "une bijouterie"]],
    ["Payer", ["un billet", "une pièce", "une carte de paiement", "une carte de crédit", "un reçu", "une facture"]],
    ["Emballer", ["un paquet", "une boîte"]],
  ] },
  { id: "transports", title: "Les transports", sub: "Se déplacer", icon: "a1/bus", sections: [
    ["En ville", ["le bus", "le métro", "le tramway", "le taxi", "la voiture", "le vélo", "le scooter", "la trottinette", "un ticket"]],
    ["Plus loin", ["le train", "l'avion", "le bateau", "le camion"]],
  ] },
  { id: "animaux", title: "Les animaux", sub: "De la savane à l'océan", icon: "themes/animaux", sections: [
    ["Les animaux", ["un éléphant", "un buffle", "un gorille", "un singe", "une panthère", "un perroquet", "une baleine", "un dauphin"]],
  ] },
  { id: "nature", title: "La nature et la météo", sub: "Les paysages et le ciel", icon: "themes/meteo", sections: [
    ["Les paysages", ["le monde", "la planète", "la montagne", "la forêt", "la mer", "une île", "le désert", "un glacier"]],
    ["La météo", ["des nuages", "un orage", "le vent"]],
  ] },
  { id: "loisirs", title: "Les sports et les loisirs", sub: "Jouer, nager, sortir", icon: "a1/ballon", sections: [
    ["Le sport", ["un ballon", "une balle", "une raquette", "un casque", "des chaussures de sport", "un maillot de bain", "un bonnet de bain"]],
    ["Les sorties", ["un concert", "une pièce de théâtre", "un jeu vidéo"]],
  ] },
  { id: "fetes", title: "Les fêtes", sub: "Inviter, offrir, célébrer", icon: "a1/cadeau", sections: [
    ["Les fêtes", ["une fête", "un anniversaire", "un mariage", "un cadeau", "une invitation", "un faire-part", "une carte de vœux"]],
  ] },
];

// fr → the word. When a word is in several units, keep the first one with a picture.
const BY_FR = new Map();
for (const c of COLLECTIONS) for (const sec of c.sections) for (const w of sec.words) {
  if (!BY_FR.has(w.fr) || (!BY_FR.get(w.fr).icon && w.icon)) BY_FR.set(w.fr, w);
}

function find(fr, theme) {
  const word = BY_FR.get(fr);
  if (!word && process.env.NODE_ENV !== "production") console.warn(`Thème « ${theme} » : « ${fr} » n'est pas dans data.js`);
  return word;
}

/* Same shape as the units in COLLECTIONS, with the real words in each section */
export const THEMES = THEME_LIST.map(t => ({
  ...t, kind: "theme", label: "Thème",
  sections: t.sections.map(([title, words]) => ({ title, words: words.map(fr => find(fr, t.id)).filter(Boolean) })),
}));
