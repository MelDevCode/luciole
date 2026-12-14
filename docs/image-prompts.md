# Luciole: image prompts

**Style decision (7 Dec, replaces 30 Nov):** the **Gemini** style is the house style for every icon and for Méli: a glowing neon-pastel subject in a slate-indigo circle (night), redrawn on a violet circle for the day theme ("dawn"). The ChatGPT sheets further down are history.
**Reference images (Dec 11):** `docs/style-reference-gemini-nuit.png` (8 finished night icons + la mère / le père), `docs/style-reference-gemini-aube.png` (the same 8, dawn), `docs/aube-a-refaire.png` (4 dawn icons to redo: night on top, current dawn below).

One request = one sheet of **24 icons** (6 × 4). More than ~24 and both free tools start skipping or repeating objects.
**Always attach a reference image**: `docs/style-reference.png` (8 finished icons, no text) for icons, two Méli PNGs for Méli.
Send the results back and Claude cuts them into files with the names below.

Regenerate the list of missing icons with `node scripts/vocab-icons-todo.mjs`.
**Next to send: sheets G7, G8 and G9 (G3 to G6 done Dec 13).** New night reference: `docs/style-reference-gemini-nuit-2.jpg` (brighter than the first one).

## Sheets G3 to G9 · Gemini · Dec 13 (Grammaire, Lire, Mon carnet, sun + moon, the 4 grammar tools, the 118 missing vocabulary icons)

**Why 7 sheets:** 136 drawings in all (9 app icons × night + dawn, and 118 vocabulary icons). Past ~24 per sheet both free tools skip or repeat objects, and the reference sheet has exactly 24, so 24 is the ceiling. The app icons get a sheet of 9 on their own so they come out bigger and more detailed.
**Colour:** the last batch came out a little muted, so every prompt asks for the saturation of the new reference and names the mistake to avoid.
**Order:** G3 first (night), then G4 (dawn) with G3's result attached, so the two versions match. G5 to G9 can be done in any order, on different days if the free quota runs out.
**Vocabulary icons are night only**, like the 600 already in the app (the night drawings show in both themes).
**Attach** `docs/style-reference-gemini-nuit-2.jpg` (Mel's 24-icon sheet, Dec 13) to every night sheet.

### Sheet G3 · night · the 9 app icons · ✅ done Dec 13

```
Create ONE image, square 1:1, with exactly 9 round app icons in a grid of 3 columns × 3 rows, evenly spaced, on a flat near-black navy background (#0b0b1e).
Match the attached reference sheet exactly: each icon is ONE subject centred in its own circle filled with a rich slate-violet (about #3a3578, a little lighter in the centre), a few soft bokeh dots and 2 or 3 tiny gold sparkles; the subject is a glowing neon-pastel illustration with soft luminous outlines and gentle gradient fills.
COLOUR: as vivid and saturated as the reference: clear lavender, aqua, mint, rose pink, peach and warm firefly gold, every subject glowing brightly against its circle. Do NOT make the colours grey, dusty, washed-out or muted.
Same circle colour for every icon, NO border or ring. Same size, line weight and lighting for all 9. Circles must not touch. Elegant and calm, not childish. NO text, letters or numbers anywhere.
Draw exactly these 9 subjects, in this order, left to right, top to bottom:
1. a sentence made of five small glowing rounded blocks in different pastel colours (mint, rose, lavender, gold, aqua), floating slightly apart in a gentle arc as if being taken apart, thin light threads linking them
2. a small wooden craftsman's workbench seen at an angle, with three glowing pastel word blocks on it, a pair of tweezers and a round magnifying lens
3. a stack of three closed books with a glowing ribbon bookmark hanging out, a small paper lantern with a firefly glow sitting on top
4. a small round hologram projector disc giving off a cone of soft aqua light, with three translucent glowing blocks floating in mid-air inside the cone
5. three small glowing round nodes (rose, aqua, gold) linked by bright circuit-board lines with right-angle turns, a tiny spark travelling along one line
6. an open storybook with a soft crescent moon and three tiny stars rising out of the pages like a story coming alive
7. a closed personal notebook with a soft leather cover, an elastic band around it, a glowing ribbon bookmark and a small pencil lying beside it
8. a simple, bold glowing sun with soft rounded rays, readable at a small size
9. a simple, bold crescent moon with two tiny stars, readable at a small size
```

| # | for | file |
|---|---|---|
| 1 | Grammaire (section) | icons/grammaire.png |
| 2 | L'Atelier | icons/grammaire/atelier.png |
| 3 | Les leçons | icons/grammaire/lecons.png |
| 4 | L'Hologramme | icons/grammaire/hologramme.png |
| 5 | Le Circuit des accords | icons/grammaire/circuit.png |
| 6 | Lire | icons/app/lire.png |
| 7 | Mon carnet | icons/app/carnet.png (mon-carnet.png stays the Mes listes icon) |
| 8 | sun (day/night switch) | icons/app/soleil.png |
| 9 | moon (day/night switch) | icons/app/lune.png |

### Sheet G4 · dawn · the same 9 · ✅ done Dec 13

Attach: the G3 result (first) and `docs/style-reference-gemini-aube.png` (how dawn looks).

```
Create ONE image, square 1:1, with exactly 9 round app icons in a grid of 3 columns × 3 rows, evenly spaced, on a flat very light lavender background (#f4f2fa).
This is the DAWN (day theme) version of the 9 night icons in the first attached image, in the SAME order and the SAME positions: redraw each one with the same subject and composition. Match the second attached image (the dawn reference) for the look: every circle is filled with a medium violet (#5B45B0, a little lighter in the centre), with soft bokeh dots and tiny sparkles; the drawings use bright pastel colours (cream, peach, aqua, rose, lavender, warm gold) and soft glows so each one stands out clearly on the violet.
COLOUR: bright and saturated. Do NOT make the colours grey, dusty, washed-out or muted.
Every circle has the same violet and NO border or ring. Same size, line weight and lighting for all 9. Circles must not touch. NO text, letters or numbers anywhere.
```

Files: the same names as G3, in `icons/jour/…` (e.g. icons/jour/app/lire.png).

### Sheets G5 to G9 · night · the 118 vocabulary icons

Every one of these five sheets uses the same opening; only the list changes. Paste the block, then the list of that sheet.

```
Create ONE image, landscape 3:2, with exactly 24 round app icons in a grid of 6 columns × 4 rows, evenly spaced, on a flat near-black navy background (#0b0b1e).
Match the attached reference sheet exactly: each icon is ONE subject centred in its own circle filled with a rich slate-violet (about #3a3578, a little lighter in the centre), a few soft bokeh dots and 2 or 3 tiny gold sparkles; the subject is a glowing neon-pastel illustration with soft luminous outlines and gentle gradient fills.
COLOUR: as vivid and saturated as the reference: clear lavender, aqua, mint, rose pink, peach and warm firefly gold, every subject glowing brightly against its circle. Do NOT make the colours grey, dusty, washed-out or muted.
Same circle colour for every icon, NO border or ring. Same size, line weight and lighting for all 24. Circles must not touch. Elegant and calm, not childish. NO text, letters or numbers anywhere (signs, labels, receipts and screens stay blank or use simple lines).
Draw exactly these 24 subjects, in this order, left to right, top to bottom:
```
(G9 has 22: change "24" to "22" in the three places and add: "The last row has 4 icons, centred.")

**G5 · sport, sorties, shopping · ✅ done Dec 13**
```
1. a round sports stadium seen at an angle from above, green pitch, glowing floodlights
2. a swimming pool with a metal ladder and rippling aqua water
3. a football (soccer ball)
4. a small fuzzy tennis ball
5. a tennis racket
6. a bicycle helmet
7. a pair of casual high-top canvas sneakers
8. a pair of sleek running shoes seen from the side, with a small stopwatch next to them
9. a pair of sports shorts
10. a one-piece swimsuit
11. a silicone swim cap with swimming goggles
12. a video game controller
13. a sparkling disco ball
14. a stage microphone with music notes and two stage spotlights
15. a small shop front with a striped awning and a display window
16. a large glass shopping mall building with several floors
17. a glowing green pharmacy cross sign
18. a small shop window with a necklace and earrings on velvet stands
19. a bakery shop front with a baguette and a croissant in the window
20. a bank card being tapped on a card terminal, with contactless waves
21. a single gold credit card with a chip, slightly tilted
22. a gold coin
23. a leather wallet with a card peeking out
24. a long curled paper till receipt (only lines, no text)
```

**G6 · shopping, vêtements, la maison · ✅ done Dec 13**
```
1. an envelope with a folded bill and a small round stamp seal (only lines, no text)
2. sunglasses resting on a small handbag
3. a knitted sweater
4. a plain T-shirt
5. a pleated skirt
6. a short zip-up bomber jacket
7. a long winter coat with buttons
8. a knitted scarf with fringes
9. a belt bag (fanny pack) with a zip
10. a ring with one sparkling gem
11. a gold chain necklace
12. a bow tie
13. a single old-fashioned key
14. a sharpened pencil
15. a lit candle
16. a vase with a few flowers
17. a framed landscape painting hanging on a wall
18. a bed with a smooth sheet folded back
19. a stack of two rolled bath towels
20. a bar of soap with bubbles
21. a shampoo bottle with bubbles
22. a toothbrush standing in a cup
23. a tube of toothpaste squeezing out a swirl
24. a hairbrush
```

**G7 · la salle de bains, la cuisine**
```
1. a blister pack of pills and a small medicine bottle
2. three strawberries
3. a baguette
4. a croissant
5. a cereal box with flakes falling out (no text on the box)
6. a block of butter on a dish with a butter knife
7. a jar of strawberry jam with a checked cloth lid
8. a honey jar with a wooden dipper and a golden drip
9. a maple syrup bottle with a red maple leaf
10. a raw steak
11. a golden roast chicken
12. slices of pink ham
13. strips of bacon
14. a sausage
15. two kebab skewers with meat and vegetables
16. a fish
17. a shrimp, a mussel and a crab claw together
18. a bowl of rice with chopsticks
19. a plate of spaghetti with a fork
20. a few potatoes
21. an onion
22. a garlic bulb
23. fresh spinach leaves
24. green olives on a small branch
```

**G8 · la cuisine, à table**
```
1. walnuts, one cracked open
2. a bunch of grapes
3. a steaming bowl of soup
4. a slice of quiche
5. a thin folded crêpe on a plate
6. a glass of chocolate mousse
7. a broken chocolate bar
8. green soybean pods
9. a few cubes of tofu
10. a sack of flour with a wooden scoop
11. a few sugar cubes
12. a glass salt shaker
13. a wooden pepper mill with peppercorns
14. a bottle of olive oil
15. a ginger root
16. a red chili pepper
17. a mug of beer with foam
18. a wine bottle and a glass of red wine
19. a sealed paper snack packet (no text)
20. a tin can (no label text)
21. an empty plate
22. an empty bowl
23. an empty drinking glass
24. a large salad bowl full of salad
```

**G9 · à table, voyage, la nature (22 icons)**
```
1. a fork, a knife and a spoon crossed together
2. a fork
3. a knife
4. a spoon
5. a folded cloth napkin with a napkin ring
6. a rolling suitcase
7. a phone power bank with glowing charge bars
8. a phone charger plug with its cable
9. a wall socket
10. wireless earbuds in their open case
11. a ticket window with a small arched opening and a ticket
12. an airport control tower with a plane taking off
13. a small carry-on trolley bag
14. a large suitcase on a luggage conveyor belt
15. an airport boarding gate doorway with a plane seen through the window
16. snowy mountains
17. a pine forest
18. a calm sea with gentle waves under the moon
19. sand dunes with a cactus
20. a blue glacier ice wall with floating ice
21. a dark cloud with a lightning bolt and rain
22. swirling wind lines blowing a few leaves
```

Send each result back: Claude cuts it into files with the names the app expects (the vocabulary file names come from `node scripts/vocab-icons-todo.mjs`).

## Sheet G1 · Gemini · night (Dec 11: new menu, fixes)

Attach: `docs/style-reference-gemini-nuit.png` (8 icons + la mère and le père, the last icon of each row)

```
Create ONE image, landscape 4:3, with exactly 12 round app icons in a grid of 4 columns × 3 rows, evenly spaced, on a flat near-black navy background (#0b0b1e).
Match the attached reference sheet exactly. Each icon is ONE subject centred in its own circle filled with a muted slate-indigo (#2d2b5a, a little lighter in the centre), with a few soft out-of-focus bokeh dots and 2 or 3 tiny sparkles. The subject is a glowing neon-pastel illustration: soft luminous outlines, gentle gradient fills in lavender, cyan, rose pink, mint and warm firefly gold, a soft glow around it. Every circle has the same slate colour and NO border or ring. Elegant, calm twilight mood, not childish, no faces. Same size, line weight and lighting for all 12. Circles must not touch.
Only the text written in quotes below may appear; no other text, letters or labels. Keep the exact order: left to right, top row first.

1. an open spiral-bound notebook with lined pages, a glowing gold star on a ribbon bookmark and a small pencil resting across it
2. a closed soft journal held shut by an elastic band, a tiny glowing firefly charm hanging from the band, three pastel sticky tabs peeking out of the pages
3. an open zip pencil pouch with a magnifying glass, a fountain pen and a small flashcard sticking out
4. a thick dictionary standing upright, seen at three-quarters, with a column of thumb-index notches on its page edge showing "A", "B", "C", and a glowing ribbon bookmark
5. in the same neon-card style as the "EN" and "FR" cards of the reference: a glowing sound wave on the left flowing into a neon card that shows "/ʒ/", with a small cyan arc under it
6. a small fan of three neon flashcards with a glowing circular "repeat" arrow looping around them
7. three glossy balloon-shaped digits "1", "2", "3" in pastel colours, floating, each tied to a thin glowing string
8. two look-alike speech bubbles side by side, a cyan one and a pink one; the pink one hides a small masquerade mask behind it
9. a grandmother drawn EXACTLY like the woman in the last icon of the reference's top row (same soft painterly figure, faceless, from the chest up, holding a small glowing heart in her hands), but older: grey-white hair in a soft bun, round glasses, a cosy shawl
10. a grandfather drawn EXACTLY like the man in the last icon of the reference's bottom row (same soft painterly figure, faceless, from the chest up, holding a small glowing heart in his hands), but older: white hair, a short white beard, a cardigan
11. a simple, bold glowing sun with soft rounded rays, readable at a small size
12. a simple, bold crescent moon with two tiny stars, readable at a small size
```

| # | for | file |
|---|---|---|
| 1 | Apprendre (the notebook idea from the old Mon carnet) | icons/app/apprendre.png |
| 2 | Mon carnet | icons/app/mon-carnet.png |
| 3 | Outils | icons/app/outils.png |
| 4 | Dictionnaire | icons/app/dictionnaire.png |
| 5 | Transcrire | icons/app/transcrire.png |
| 6 | À revoir | icons/app/a-revoir.png |
| 7 | Les nombres | icons/app/nombres.png |
| 8 | Faux amis | icons/phonetique/faux-amis.png |
| 9 | une grand-mère | vocab/a1/grand-mere.png |
| 10 | un grand-père | vocab/a1/grand-pere.png |
| 11 | day/night switch: day | icons/app/soleil.png |
| 12 | day/night switch: night | icons/app/lune.png |

## Sheet G1b · ideas, not sent alone (Dec 11: Dictionnaire options + Lire): fold into the next sheet

Attach: `docs/style-reference-gemini-nuit.png`. Mel picks one of the three dictionaries.

```
Create ONE image, landscape 2:1, with exactly 4 round app icons in one row, evenly spaced, on a flat near-black navy background (#0b0b1e).
Match the attached reference sheet exactly: each icon is ONE subject centred in its own circle filled with a muted slate-indigo (#2d2b5a, a little lighter in the centre), a few soft bokeh dots and 2 or 3 tiny sparkles; the subject is a glowing neon-pastel illustration (soft luminous outlines, gentle gradient fills in lavender, cyan, rose pink, mint and warm firefly gold). Same slate colour for every circle, NO border or ring. Elegant, calm, not childish. Same size and lighting for all 4. Circles must not touch.
Only the text written in quotes below may appear; no other text or letters. Keep the order, left to right.

1. two glowing books standing side by side and leaning on each other, one cyan with "EN" on its spine and one lavender with "FR" on its spine, a small glowing two-way arrow between their tops
2. a thick dictionary lying open, pages gently fanning, a tiny glowing firefly hovering above the pages and lighting one word that shows "é"
3. a thick dictionary seen from the front with a glowing gold "A–Z" on its cover and a soft sound wave rising from its top edge (a dictionary you can listen to)
4. an open storybook with a soft crescent moon and three tiny stars rising out of the pages like a story coming alive
```

| # | for | file |
|---|---|---|
| 1, 2 or 3 | Dictionnaire (Mel's pick) | icons/app/dictionnaire.png |
| 4 | Lire | icons/app/lire.png |

## Sheet G2 · Gemini · dawn (Dec 11: every icon still missing its day version)

Attach: `docs/aube-a-dessiner.png` (the 12 night icons, in order) and `docs/style-reference-gemini-aube.png` (how dawn looks)

```
Create ONE image, landscape 4:3, with exactly 12 round app icons in a grid of 4 columns × 3 rows, evenly spaced, on a flat very light lavender background (#f4f2fa).
This is the DAWN (day theme) version of the 12 night icons in the first attached image, in the SAME order and the SAME positions: redraw each one with the same subject, composition and any text exactly as it is. Match the second attached image (the dawn reference) for the look: every circle is filled with a medium violet (#5B45B0, a little lighter in the centre), with soft bokeh dots and tiny sparkles; the drawings use brighter pastel colours (cream, peach, aqua, rose, lavender, warm gold) and soft glows so each one stands out clearly on the violet. Every circle has the same violet and NO border or ring. Same size, line weight and lighting for all 12. Circles must not touch. Add no new text.
Icon 9 (the open book under a paper lantern) must also lose its brown wooden table and warm background: put the book and the lantern on the violet circle like the others.
```

| # | for | file (in icons/jour/…) |
|---|---|---|
| 1 | Mes listes | app/mon-carnet.png |
| 2 | Transcrire | app/transcrire.png |
| 3 | Les nombres | app/nombres.png |
| 4 | Outils | app/outils.png |
| 5 | Apprendre | app/apprendre.png |
| 6 | Dictionnaire (the current book; the new one comes with a later sheet) | app/dictionnaire.png |
| 7 | À revoir | app/a-revoir.png |
| 8 | Faux amis | phonetique/faux-amis.png |
| 9 | Grammaire (redo) | grammaire.png |
| 10 | Mon guide and Mon carnet (redo) | phonetique/guide.png |
| 11 | Consonnes finales (redo) | phonetique/consonnes-finales.png |
| 12 | Groupes (redo) | phonetique/groupes.png |

**Waiting for the next sheet (bundle them, never alone):** the new Dictionnaire (night + dawn, ideas in G1b), Lire (night + dawn), the day/night switch's sun and moon in dawn style (icons/jour/app/soleil.png, lune.png; then ThemeToggle uses ThemeIcon), Mon guide's own icon if Mon carnet keeps the moon book, « Ce qu'on écrit, ce qu'on dit » (uses the lips icon app/voix.png for now).

## Sheet 1 · Gemini

```
Create ONE image, landscape 3:2, with exactly 24 app icons in a grid of 6 columns × 4 rows, evenly spaced, on a solid flat near-black indigo background (#0b0b1e).
Style (match the attached reference sheet): each icon is ONE object centred in its own dark purple circle (#2a2160 to #3a2d7a) with a soft inner glow; soft neon-outlined illustration with gentle pastel fills (lavender, peach, cyan, rose, mint), a few bokeh dots and one tiny glowing warm-yellow firefly per circle. Elegant twilight mood, not childish, no faces on objects. Same size, line weight and lighting for all 24.
NO text, NO letters, NO numbers, NO labels anywhere. Circles must not touch. Keep the exact order below: left to right, top row first.

1. a globe on a stand
2. a small island with one palm tree
3. a ringed planet
4. a school backpack with a notebook and pencil peeking out
5. a small teddy bear
6. an elegant woman's silhouette, no face details
7. a man's silhouette, no face details
8. an ID card with a photo silhouette
9. a driver's licence card with a tiny car
10. a passport page with a visa stamp
11. a stack of business cards
12. scales of justice
13. scissors crossed with a comb
14. a monitor showing code brackets </>
15. a stethoscope
16. a wrench crossed with a pipe
17. a police cap with a badge
18. a firefighter helmet
19. a small chalkboard with an apple
20. a paperclip on a sheet of paper
21. a document with a folded corner
22. comedy and tragedy theatre masks
23. a small tractor
24. a blueprint roll with a set square
```

| # | mot | fichier |
|---|---|---|
| 1 | le monde | monde.png |
| 2 | une île | ile.png |
| 3 | la planète | planete.png |
| 4 | un étudiant · une étudiante | etudiant.png |
| 5 | un enfant | enfant.png |
| 6 | une femme | femme.png |
| 7 | un homme | homme.png |
| 8 | une carte d'identité | carte-d-identite.png |
| 9 | un permis de conduire | permis-de-conduire.png |
| 10 | un visa | visa.png |
| 11 | une carte de visite | carte-de-visite.png |
| 12 | un avocat · une avocate | avocat.png |
| 13 | un coiffeur · une coiffeuse | coiffeur.png |
| 14 | un informaticien · une informaticienne | informaticien.png |
| 15 | un médecin | medecin.png |
| 16 | un plombier | plombier.png |
| 17 | un policier · une policière | policier.png |
| 18 | un pompier | pompier.png |
| 19 | un professeur · une professeure | professeur.png |
| 20 | une pièce jointe | piece-jointe.png |
| 21 | un document | document.png |
| 22 | un acteur · une actrice | acteur.png |
| 23 | un agriculteur · une agricultrice | agriculteur.png |
| 24 | un architecte · une architecte | architecte.png |

## Sheet 2 · Gemini

```
Create ONE image, landscape 3:2, with exactly 24 app icons in a grid of 6 columns × 4 rows, evenly spaced, on a solid flat near-black indigo background (#0b0b1e).
Style (match the attached reference sheet): each icon is ONE object centred in its own dark purple circle (#2a2160 to #3a2d7a) with a soft inner glow; soft neon-outlined illustration with gentle pastel fills (lavender, peach, cyan, rose, mint), a few bokeh dots and one tiny glowing warm-yellow firefly per circle. Elegant twilight mood, not childish, no faces on objects. Same size, line weight and lighting for all 24.
NO text, NO letters, NO numbers, NO labels anywhere. Circles must not touch. Keep the exact order below: left to right, top row first.

1. a paint palette with a brush
2. a baker's hat with a baguette
3. a chef's toque with a wooden spoon
4. a steering wheel
5. a dress form with a measuring tape
6. a mail bag with letters
7. a bouquet of flowers in paper
8. a hard hat with a gear
9. a microphone and a notepad
10. a fashion runway high-heel shoe and sunglasses
11. a vintage camera with a flash
12. a film clapperboard
13. a clothes hanger with a fabric swatch
14. a fishing rod with a fish
15. a pilot cap with golden wings
16. a price tag and a small shopping bag
17. a smartphone with floating hearts
18. a buffalo
19. an elephant
20. a gorilla
21. a black panther
22. a parrot
23. a monkey
24. a whale
```

| # | mot | fichier |
|---|---|---|
| 1 | un artiste · une artiste | artiste.png |
| 2 | un boulanger · une boulangère | boulanger.png |
| 3 | un chef · une cheffe | chef.png |
| 4 | un chauffeur | chauffeur.png |
| 5 | un couturier · une couturière | couturier.png |
| 6 | un facteur · une factrice | facteur.png |
| 7 | un fleuriste · une fleuriste | fleuriste.png |
| 8 | un ingénieur · une ingénieure | ingenieur.png |
| 9 | un journaliste · une journaliste | journaliste.png |
| 10 | un mannequin | mannequin.png |
| 11 | un photographe · une photographe | photographe.png |
| 12 | un réalisateur · une réalisatrice | realisateur.png |
| 13 | un styliste · une styliste | styliste.png |
| 14 | un pêcheur | pecheur.png |
| 15 | un pilote | pilote.png |
| 16 | un vendeur · une vendeuse | vendeur.png |
| 17 | un influenceur · une influenceuse | influenceur.png |
| 18 | un buffle | buffle.png |
| 19 | un éléphant | elephant.png |
| 20 | un gorille | gorille.png |
| 21 | une panthère | panthere.png |
| 22 | un perroquet | perroquet.png |
| 23 | un singe | singe.png |
| 24 | une baleine | baleine.png |

## Sheet 3 · Gemini

```
Create ONE image, landscape 3:2, with exactly 24 app icons in a grid of 6 columns × 4 rows, evenly spaced, on a solid flat near-black indigo background (#0b0b1e).
Style (match the attached reference sheet): each icon is ONE object centred in its own dark purple circle (#2a2160 to #3a2d7a) with a soft inner glow; soft neon-outlined illustration with gentle pastel fills (lavender, peach, cyan, rose, mint), a few bokeh dots and one tiny glowing warm-yellow firefly per circle. Elegant twilight mood, not childish, no faces on objects. Same size, line weight and lighting for all 24.
NO text, NO letters, NO numbers, NO labels anywhere. Circles must not touch. Keep the exact order below: left to right, top row first.

1. a dolphin
2. a desk with a lamp
3. a park bench under a tree
4. a classical bank building with columns and a gold coin
5. a cocktail glass on a bar counter
6. a bookshelf full of books
7. a mailbox with a letter
8. a gothic cathedral with a rose window
9. a film reel with a popcorn box
10. a police station building with a blue light
11. a little school building with a bell
12. a small chapel with a steeple
13. a small shop front with fruit crates
14. a big station clock above a platform
15. a hospital building with a cross
16. an apartment building
17. a flower bed with a watering can
18. a shop front with an awning
19. a town hall with a flag and a clock
20. a cosy house with a chimney
21. a market stall with a striped awning
22. a stone arch monument
23. a mosque dome with a minaret
24. a framed painting on a museum stand
```

| # | mot | fichier |
|---|---|---|
| 1 | un dauphin | dauphin.png |
| 2 | un bureau | bureau.png |
| 3 | un parc | parc.png |
| 4 | une banque | banque.png |
| 5 | un bar | bar.png |
| 6 | une bibliothèque | bibliotheque.png |
| 7 | un bureau de poste | bureau-de-poste.png |
| 8 | une cathédrale | cathedrale.png |
| 9 | un cinéma | cinema.png |
| 10 | un commissariat | commissariat.png |
| 11 | une école | ecole.png |
| 12 | une église | eglise.png |
| 13 | une épicerie | epicerie.png |
| 14 | une gare | gare.png |
| 15 | un hôpital | hopital.png |
| 16 | un immeuble | immeuble.png |
| 17 | un jardin | jardin.png |
| 18 | un magasin | magasin.png |
| 19 | une mairie | mairie.png |
| 20 | une maison | maison.png |
| 21 | un marché | marche.png |
| 22 | un monument | monument.png |
| 23 | une mosquée | mosquee.png |
| 24 | un musée | musee.png |

## Sheet 4 · ChatGPT

```
Make one image, 1536×1024 landscape, containing exactly 24 icons in a 6-column × 4-row grid, evenly spaced, on a plain solid near-black indigo background (#0b0b1e).
Match the style of the attached reference image exactly: every icon is a single object centred inside its own dark purple circle (#2a2160 to #3a2d7a) with a soft inner glow, drawn as a soft neon-outlined illustration with gentle pastel fills (lavender, peach, cyan, rose, mint), a few bokeh dots and one tiny glowing warm-yellow firefly in each circle. Calm twilight mood, elegant, not childish, no faces on objects. Identical size, line weight and lighting for all 24.
Absolutely no text, letters, numbers or labels. Circles never touch. Follow this exact order, left to right, top row first:

1. a plate with fork and knife under a silver cloche
2. a shopping cart
3. red stage curtains
4. a graduation cap on a stack of books
5. an apartment door with a number and a key
6. a street with a street sign and lamp
7. a city bus
8. a subway train coming out of a tunnel
9. a tram
10. a vespa scooter
11. a kick scooter
12. a taxi car with a roof light
13. an airplane
14. a small sailboat
15. a delivery truck
16. a small house with a heart above it
17. a ball of yarn with knitting needles
18. reading glasses on a folded newspaper
19. a collared shirt
20. a necktie
21. a suit jacket on a hanger
22. a leather belt with a buckle
23. a felt hat with a ribbon
24. a pair of shoes
```

| # | mot | fichier |
|---|---|---|
| 1 | un restaurant | restaurant.png |
| 2 | un supermarché | supermarche.png |
| 3 | un théâtre | theatre.png |
| 4 | une université | universite.png |
| 5 | un appartement | appartement.png |
| 6 | une rue | rue.png |
| 7 | le bus | bus.png |
| 8 | le métro | metro.png |
| 9 | le tramway | tramway.png |
| 10 | le scooter | scooter.png |
| 11 | la trottinette | trottinette.png |
| 12 | le taxi | taxi.png |
| 13 | l'avion | avion.png |
| 14 | le bateau | bateau.png |
| 15 | le camion | camion.png |
| 16 | la famille | famille.png |
| 17 | la grand-mère | grand-mere.png |
| 18 | le grand-père | grand-pere.png |
| 19 | une chemise | chemise.png |
| 20 | une cravate | cravate.png |
| 21 | un costume | costume.png |
| 22 | une ceinture | ceinture.png |
| 23 | un chapeau | chapeau.png |
| 24 | des chaussures | chaussures.png |

## Sheet 5 · ChatGPT

```
Make one image, 1536×1024 landscape, containing exactly 24 icons in a 6-column × 4-row grid, evenly spaced, on a plain solid near-black indigo background (#0b0b1e).
Match the style of the attached reference image exactly: every icon is a single object centred inside its own dark purple circle (#2a2160 to #3a2d7a) with a soft inner glow, drawn as a soft neon-outlined illustration with gentle pastel fills (lavender, peach, cyan, rose, mint), a few bokeh dots and one tiny glowing warm-yellow firefly in each circle. Calm twilight mood, elegant, not childish, no faces on objects. Identical size, line weight and lighting for all 24.
Absolutely no text, letters, numbers or labels. Circles never touch. Follow this exact order, left to right, top row first:

1. a charm bracelet
2. a pearl necklace
3. a bed with a pillow and blanket
4. a sofa with cushions
5. a wooden chair
6. a chest of drawers
7. a cosy armchair
8. a birthday cake with candles
9. a wrapped gift box with a bow
10. party balloons and confetti
11. an envelope with a wax seal and ribbon
12. a beard and moustache (no face)
13. a teapot with a cup of tea
14. a glass of orange juice
15. a milk bottle
16. a mug of hot chocolate with marshmallows
17. the sun
18. a rain cloud with drops
19. a snowflake
20. a cloud
21. a head silhouette in profile
22. an open hand
23. a closed book
24. a ballpoint pen
```

| # | mot | fichier |
|---|---|---|
| 1 | un bracelet | bracelet.png |
| 2 | un collier | collier.png |
| 3 | une chambre | chambre.png |
| 4 | un canapé | canape.png |
| 5 | une chaise | chaise.png |
| 6 | une commode | commode.png |
| 7 | un fauteuil | fauteuil.png |
| 8 | un anniversaire | anniversaire.png |
| 9 | un cadeau | cadeau.png |
| 10 | une fête | fete.png |
| 11 | un faire-part | faire-part.png |
| 12 | une barbe | barbe.png |
| 13 | le thé | the.png |
| 14 | le jus d'orange | jus-d-orange.png |
| 15 | le lait | lait.png |
| 16 | le chocolat chaud | chocolat-chaud.png |
| 17 | le soleil | soleil.png |
| 18 | la pluie | pluie.png |
| 19 | la neige | neige.png |
| 20 | le nuage | nuage.png |
| 21 | la tête | tete.png |
| 22 | la main | main.png |
| 23 | le livre | livre.png |
| 24 | le stylo | stylo.png |

## Méli · Gemini

Attach two Méli images (`public/img/meli/repos.png` and `joie.png`).

```
Using the attached images as the character reference, draw NEW poses of this exact character: Méli, a small glowing jellyfish (same body shape, colours, glow, eyes and tentacles as the reference, same soft painterly twilight style). Keep her consistent in every pose.
ONE image, landscape 4:3, a grid of 4 columns × 4 rows = 16 poses, each Méli centred in her own cell with plenty of empty space around her, same size in every cell, on a solid flat pure black background (#000000) so she can be cut out. No circles, no frames, no text, no letters, no numbers.
The 16 poses, left to right, top row first:
1. waving hello with one tentacle, warm smile
2. surprised: big round eyes, little "oh" mouth
3. confused: head tilted, a small glowing question mark floating beside her
4. oops: sheepish smile, one tentacle touching her head (a wrong answer)
5. celebrating: tentacles up, golden sparkles and confetti around her
6. on the phone: holding a vintage telephone receiver
7. travelling: holding a tiny suitcase, a passport tucked in a tentacle
8. at the market: a small wicker basket with a baguette and an apple
9. holding a long checklist scroll and a pencil
10. translating: two small speech bubbles beside her, one lavender and one peach (empty bubbles)
11. Christmas: a red Santa hat, holding a tiny wrapped gift, a few snowflakes
12. winter: a cosy knitted scarf and earmuffs, snowflakes falling
13. birthday: a party hat, holding a small cake with one candle
14. cosy café: holding a warm cup of coffee with steam, eyes half closed happily
15. rainy day: holding a small umbrella, a few raindrops
16. writing grammar notes: holding a quill pen over a small open notebook
```

Files: 1. bonjour.png, 2. surprise.png, 3. confuse.png, 4. oups.png, 5. bravo.png, 6. telephone.png, 7. voyage.png, 8. marche.png, 9. liste.png, 10. traduction.png, 11. noel.png, 12. hiver.png, 13. anniversaire.png, 14. cafe.png, 15. pluie.png, 16. grammaire.png

## Restyle in the ChatGPT style (sheets R1–R3)

Attach `docs/style-reference.png` (now 8 ChatGPT icons). Same file names: the new icons simply replace the old ones.

### Sheet R1

```
Make one image, 1536×1024 landscape, containing exactly 24 icons in a 6-column × 4-row grid, evenly spaced, on a plain solid near-black indigo background (#0b0b1e).
Match the style of the attached reference image exactly: each icon is a single object inside its own glowing violet circle, painted in a soft, rich, painterly illustration style with warm lamp-like light, deep violet and indigo tones, gentle highlights, a few golden sparkles and soft bokeh. Cosy twilight mood, elegant, not childish, no faces on objects. Identical circle size, lighting and level of detail for all 24.
Absolutely no text, letters, numbers or labels. Circles never touch. Follow this exact order, left to right, top row first:

1. a lavender school backpack
2. a wooden ruler
3. a pair of scissors
4. a laptop computer
5. a smartphone
6. a wristwatch
7. a pair of round glasses
8. an open umbrella
9. a modern high-speed train
10. a travel ticket
11. a closed passport (no writing on it)
12. a hotel room key with a tag
13. a folded paper map with a location pin
14. a small vintage car
15. a city bicycle with a basket
16. a compact camera
17. a baguette
18. a wedge of cheese
19. a red apple
20. a carrot with its leaves
21. a glass pitcher of water
22. a cup of coffee with steam on a saucer
23. a slice of cake with a strawberry
24. a boiled egg in an egg cup
```

| # | fichier |
|---|---|
| 1 | objets/sac-a-dos.png |
| 2 | objets/regle.png |
| 3 | objets/ciseaux.png |
| 4 | objets/ordinateur.png |
| 5 | objets/telephone.png |
| 6 | objets/montre.png |
| 7 | objets/lunettes.png |
| 8 | objets/parapluie.png |
| 9 | voyage/train.png |
| 10 | voyage/billet.png |
| 11 | voyage/passeport.png |
| 12 | voyage/hotel.png |
| 13 | voyage/carte.png |
| 14 | voyage/voiture.png |
| 15 | voyage/velo.png |
| 16 | voyage/appareil-photo.png |
| 17 | nourriture/pain.png |
| 18 | nourriture/fromage.png |
| 19 | nourriture/pomme.png |
| 20 | nourriture/carotte.png |
| 21 | nourriture/eau.png |
| 22 | nourriture/cafe.png |
| 23 | nourriture/gateau.png |
| 24 | nourriture/oeuf.png |

### Sheet R2

```
Make one image, 1536×1024 landscape, containing exactly 24 icons in a 6-column × 4-row grid, evenly spaced, on a plain solid near-black indigo background (#0b0b1e).
Match the style of the attached reference image exactly: each icon is a single object inside its own glowing violet circle, painted in a soft, rich, painterly illustration style with warm lamp-like light, deep violet and indigo tones, gentle highlights, a few golden sparkles and soft bokeh. Cosy twilight mood, elegant, not childish, no faces on objects. Identical circle size, lighting and level of detail for all 24.
Absolutely no text, letters, numbers or labels. Circles never touch. Follow this exact order, left to right, top row first:

1. a globe on a stand
2. a small island with one palm tree
3. a ringed planet
4. a school backpack with a notebook and pencil peeking out
5. a small teddy bear
6. an elegant woman's silhouette, no face details
7. a man's silhouette, no face details
8. an ID card with a photo silhouette
9. a driver's licence card with a tiny car
10. a passport page with a visa stamp
11. a stack of business cards
12. scales of justice
13. scissors crossed with a comb
14. a monitor showing code brackets </>
15. a stethoscope
16. a wrench crossed with a pipe
17. a police cap with a badge
18. a firefighter helmet
19. a small chalkboard with an apple
20. a paperclip on a sheet of paper
21. a document with a folded corner
22. comedy and tragedy theatre masks
23. a small tractor
24. a blueprint roll with a set square
```

| # | fichier |
|---|---|
| 1 | a1/monde.png |
| 2 | a1/ile.png |
| 3 | a1/planete.png |
| 4 | a1/etudiant.png |
| 5 | a1/enfant.png |
| 6 | a1/femme.png |
| 7 | a1/homme.png |
| 8 | a1/carte-d-identite.png |
| 9 | a1/permis-de-conduire.png |
| 10 | a1/visa.png |
| 11 | a1/carte-de-visite.png |
| 12 | a1/avocat.png |
| 13 | a1/coiffeur.png |
| 14 | a1/informaticien.png |
| 15 | a1/medecin.png |
| 16 | a1/plombier.png |
| 17 | a1/policier.png |
| 18 | a1/pompier.png |
| 19 | a1/professeur.png |
| 20 | a1/piece-jointe.png |
| 21 | a1/document.png |
| 22 | a1/acteur.png |
| 23 | a1/agriculteur.png |
| 24 | a1/architecte.png |

### Sheet R3

```
Make one image, 1536×1024 landscape, containing exactly 24 icons in a 6-column × 4-row grid, evenly spaced, on a plain solid near-black indigo background (#0b0b1e).
Match the style of the attached reference image exactly: each icon is a single object inside its own glowing violet circle, painted in a soft, rich, painterly illustration style with warm lamp-like light, deep violet and indigo tones, gentle highlights, a few golden sparkles and soft bokeh. Cosy twilight mood, elegant, not childish, no faces on objects. Identical circle size, lighting and level of detail for all 24.
Absolutely no text, letters, numbers or labels. Circles never touch. Follow this exact order, left to right, top row first:

1. a paint palette with a brush
2. a baker's hat with a baguette
3. a chef's toque with a wooden spoon
4. a steering wheel
5. a dress form with a measuring tape
6. a mail bag with letters
7. a bouquet of flowers in paper
8. a hard hat with a gear
9. a microphone and a notepad
10. a fashion runway high-heel shoe and sunglasses
11. a vintage camera with a flash
12. a film clapperboard
13. a clothes hanger with a fabric swatch
14. a fishing rod with a fish
15. a pilot cap with golden wings
16. a price tag and a small shopping bag
17. a smartphone with floating hearts
18. a buffalo
19. an elephant
20. a gorilla
21. a black panther
22. a parrot
23. a monkey
24. a whale
```

| # | fichier |
|---|---|
| 1 | a1/artiste.png |
| 2 | a1/boulanger.png |
| 3 | a1/chef.png |
| 4 | a1/chauffeur.png |
| 5 | a1/couturier.png |
| 6 | a1/facteur.png |
| 7 | a1/fleuriste.png |
| 8 | a1/ingenieur.png |
| 9 | a1/journaliste.png |
| 10 | a1/mannequin.png |
| 11 | a1/photographe.png |
| 12 | a1/realisateur.png |
| 13 | a1/styliste.png |
| 14 | a1/pecheur.png |
| 15 | a1/pilote.png |
| 16 | a1/vendeur.png |
| 17 | a1/influenceur.png |
| 18 | a1/buffle.png |
| 19 | a1/elephant.png |
| 20 | a1/gorille.png |
| 21 | a1/panthere.png |
| 22 | a1/perroquet.png |
| 23 | a1/singe.png |
| 24 | a1/baleine.png |

