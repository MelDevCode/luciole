/* Vocabulary icons that have a day ("jour") drawing in public/img/vocab/jour/<folder>/.
   Keys are the item's "icon" value ("a1/bus", "objets/montre", "themes/ville").
   The others keep their night drawing in both themes. Add a key here when its file lands. */
export const DAY_ICONS = `
a1/appel-telephonique a1/billet-de-banque a1/billet-de-train a1/cafe-lieu
a1/chambre-d-hotel a1/fruits a1/legumes a1/ticket
a1/accessoire a1/acteur a1/aeroport a1/agriculteur a1/ail a1/anniversaire a1/appartement
a1/architecte a1/artiste a1/assiette a1/avion a1/avocat a1/bacon a1/bagage-cabine a1/bagage-en-soute
a1/bague a1/baguette a1/baleine a1/balle a1/ballon a1/banane a1/banque a1/bar a1/barbe a1/baskets
a1/bateau a1/batterie a1/beurre a1/bibliotheque a1/biere a1/bijouterie a1/blouson a1/boite-de-nuit
a1/boite a1/bol a1/bonnet-de-bain a1/bougie a1/boulanger a1/boulangerie a1/boutique a1/bracelet
a1/brochettes a1/brosse-a-cheveux a1/brosse-a-dents a1/buffle a1/bureau-de-poste a1/bureau a1/bus
a1/cadeau a1/camion a1/canape a1/carte-d-identite a1/carte-de-credit a1/carte-de-paiement
a1/carte-de-visite a1/carte-de-voeux a1/casque a1/cathedrale a1/ceinture a1/centre-commercial
a1/cereales a1/chaine-en-or a1/chaise a1/chambre a1/chapeau a1/chargeur a1/chauffeur
a1/chaussures-a-talon a1/chaussures-de-sport a1/chaussures a1/chef a1/chemise a1/chocolat-chaud
a1/chocolat a1/cinema a1/cle a1/coiffeur a1/collier a1/commissariat a1/commode a1/concert
a1/confiture a1/costume a1/couteau a1/couturier a1/couverts a1/cravate a1/crayon a1/crepe
a1/croissant a1/cuillere a1/cuisine a1/dauphin a1/dentifrice a1/desert a1/document a1/drap
a1/echarpe a1/ecole a1/ecouteurs a1/eglise a1/elephant a1/enfant a1/epicerie a1/epinards a1/etudiant
a1/facteur a1/facture a1/faire-part a1/famille a1/farine a1/fauteuil a1/femme a1/fete a1/fleuriste
a1/foret a1/fourchette a1/fraises a1/frere a1/fruits-de-mer a1/gare a1/gingembre a1/glacier
a1/gorille a1/grand-mere a1/grand-pere a1/guichet a1/homme a1/hopital a1/huile a1/ile a1/immeuble
a1/influenceur a1/informaticien a1/ingenieur a1/invitation a1/jambon a1/jardin a1/jeu-video
a1/journaliste a1/jupe a1/jus-d-orange a1/lait a1/lampe a1/lit a1/livre a1/magasin
a1/maillot-de-bain a1/main a1/mairie a1/maison a1/mannequin a1/manteau a1/marche a1/mariage
a1/medecin a1/medicament a1/mer a1/mere a1/metro a1/miel a1/monde a1/montagne a1/monument a1/mosquee
a1/mousse-au-chocolat a1/moustache a1/musee a1/neige a1/noeud-papillon a1/noix a1/nuage a1/oignon
a1/olives a1/orage a1/pantalon a1/panthere a1/paquet a1/parc a1/pates a1/pecheur a1/pere
a1/permis-de-conduire a1/perroquet a1/pharmacie a1/photographe a1/piece-jointe a1/piece a1/pilote
a1/piment a1/piscine a1/planete a1/plombier a1/pluie a1/poisson a1/poivre a1/policier
a1/pommes-de-terre a1/pompier a1/porte-d-embarquement a1/portefeuille a1/poulet a1/prise
a1/professeur a1/pull a1/quiche a1/raisin a1/raquette a1/realisateur a1/recu a1/restaurant a1/riz
a1/robe a1/rue a1/sac-a-main a1/saladier a1/salon a1/saucisse a1/savon a1/scooter a1/sel
a1/serviette-de-table a1/serviette a1/shampooing a1/short a1/singe a1/sirop-d-erable a1/soeur
a1/soja a1/soleil a1/soupe a1/stade a1/styliste a1/stylo a1/sucre a1/supermarche a1/t-shirt a1/table
a1/tableau a1/taxi a1/tete a1/the a1/theatre a1/tofu a1/tramway a1/trottinette a1/universite
a1/valise a1/vase a1/vendeur a1/vent a1/verre a1/veste a1/vetements a1/viande a1/vin a1/visa
nourriture/cafe nourriture/carotte nourriture/eau nourriture/fromage nourriture/gateau
nourriture/oeuf nourriture/pain nourriture/pomme objets/ciseaux objets/lunettes objets/montre
objets/ordinateur objets/parapluie objets/regle objets/sac-a-dos objets/telephone themes/animaux
themes/boissons themes/corps themes/ecriture themes/meteo themes/nourriture themes/vetements
themes/ville voyage/appareil-photo voyage/billet voyage/carte voyage/hotel voyage/passeport
voyage/train voyage/velo voyage/voiture
`.trim().split(/\s+/);
