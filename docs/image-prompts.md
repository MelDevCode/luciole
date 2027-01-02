# Luciole: image prompts

Only what is still to send. Sent sheets are in [image-prompts-archive.md](image-prompts-archive.md), newest first.

**Status:** 🟡 to send · 🔜 planned (prompt not written yet) · 💡 idea, waiting for a decision · ✅ done (in the archive) · 🗄 not used

| Sheet | What | Date | Status |
|---|---|---|---|
| G23 | day and night · une pièce de théâtre (le théâtre keeps the building) | Jan 1 | 🟡 to send |
| G13 to G22 | day and night · 108 vocabulary icons, same drawings recoloured without glow, one file for both themes | Jan 1 | ✅ done (in the app) |
| G12 | night · 9 icons remade (Transcrire, Mon carnet, Traduire, 4 Les sons, bus, théâtre) | Dec 16 | 🟡 to send |
| G10 | night · the 18 navigation and Accueil icons, one cohesive set | Dec 16 | ✅ done (in the app) |
| G11 | night · the 12 Les sons icons, same set as G10 | Dec 16 | ✅ done (in the app) |
| Méli de jour | the seahorse day mascot, 4 sheets of 6 poses | Dec 16 | ✅ done (in the app) |
| Jour redo | dawn icons with circles matching the day page | Dec 14 | 🔜 next |
| G1b | night · the new Dictionnaire (3 ideas) | Dec 11 | 💡 pick one |
| G3 to G9 | 9 app icons (night + dawn), all 118 missing vocabulary icons | Dec 13–14 | ✅ done |
| G1, G2 | new menu (night), the dawn icons | Dec 11 | ✅ done |
| Sheets 1–5, Méli | the first vocabulary icons and Méli | Nov 30 – Dec 7 | ✅ done |
| R1–R3 | restyle in the ChatGPT style | Nov 30 – Dec 7 | 🗄 not used |

## Rules for every sheet

**Vocabulary icons (1 Jan, from G13 on):** one drawing for both themes, natural colours, dark indigo outline, no glow and no circle. Attach `docs/style-reference-etincelles.png`. This replaces the glowing style below for vocabulary icons.

**The twinkle (1 Jan, every future icon; model: les noix):** two flat warm-gold four-point stars (#F6BA5C), one larger and one about half its size, close together on one side, and two or three small flat dusty-pink dots (#DCC3DC) on the other sides. Small, crisp, never glowing, never touching the subject. Copy the "THE TWINKLE" block from G23 into every new prompt, and never write "no sparkles".

**House style (7 Dec):** the **Gemini** style for every icon and for Méli: a glowing neon-pastel subject in a slate-indigo circle (night), redrawn on a violet circle for the day theme ("dawn").
**One request = one sheet of at most 24 icons** (6 × 4). More than ~24 and both free tools start skipping or repeating objects.
**Reference to attach:** night → `docs/style-reference-gemini-nuit-2.jpg` (Dec 13, the brighter one); dawn → `docs/style-reference-gemini-aube.png`; Méli → two Méli PNGs.
**Colour:** the Dec 11 batch came out a little muted, so the prompts ask for the saturation of the new reference and name the mistake to avoid.
**Vocabulary icons are night only** (the night drawings show in both themes); app and section icons get a night and a dawn version.
Send the results back and Claude cuts them into files with the names the app expects.
Regenerate the list of words that still need an icon with `node scripts/vocab-icons-todo.mjs`.

## 🟡 To send

### 🟡 G23 · day and night · une pièce de théâtre · 1 icon · Jan 1

Le théâtre (the place) keeps its building. « Une pièce de théâtre » gets its own drawing: a play on stage.

**Attach:** `docs/style-reference-etincelles.png`

```
Create ONE image, square 1:1, with exactly ONE icon, centred on a completely flat, plain pale-lavender background (#ECE8FA). Match the style of the attached reference sheet exactly: same artist, same outline, same shading, same twinkle.

THE SUBJECT: A PLAY ON STAGE, seen from the front. A small wooden theatre stage with deep-red velvet curtains tied open on both sides with gold cords, and a red valance with gold fringe along the top. On the stage, a simple painted set: a plum night sky panel with a cream crescent moon, a small wooden balcony on the left and one green tree on the right. No people, no masks, no building, no columns.

THE STYLE:
- a crisp, continuous DARK INDIGO outline (#2A2350) all the way round the outer edge, with slightly thinner dark lines inside
- real, natural colours, rich and solid, with soft painted shading and a few small clean highlights
- NO GLOW OF ANY KIND on or around the subject: no neon, no halo, no bright rim. The background touching the outline stays pure flat #ECE8FA
- it must read equally well on pale lavender and on deep navy, and still be clear at 48 px

THE TWINKLE, in the empty space beside the subject, like the walnuts in the reference:
- two four-point stars in flat warm gold (#F6BA5C), one larger and one about half its size, close together on one side
- two or three small plain round dots in flat dusty pink (#DCC3DC), spread out on the other sides
- stars and dots are flat and crisp, small, never glowing, and never touch the subject or each other

NO circle, badge or frame behind the icon, no ground shadow. The subject is complete, nothing cut off, and fills about 65% of the image. NO text, letters or numbers.
```

File: `a1/piece-de-theatre` (new)

### ✅ G13 to G22 · day and night · 108 icons, same drawings recoloured without glow · Jan 1

One drawing per icon now serves both themes. **The drawings stay the same: Gemini only changes the colouring and removes the glow.** Only G18 is new drawings. Each sheet comes back once, on flat pale lavender with no circles. Claude cuts it out for the day icon and puts the same cut-out on the navy circle for the night icon.

Use a new Gemini chat for each sheet, and attach the images in the order given. If a drawing changed, reply: "You redrew number X. Put back the exact drawing from image 1 and change only its colours." If there is still a glow, reply: "Same image, but remove every glow and bright rim. Keep the dark indigo outlines."

#### ✅ G13 · Animals and nature · 12 icons, recoloured

**Attach, in this order:** 1. `docs/icon-remake/dessins-G13.png` · 2. `docs/style-reference-jour-nuit.png`

```
RECOLOUR the attached drawings. Do NOT redraw them.

Image 1 is my sheet of 12 drawings. Image 2 shows the colouring style I want. Take only the STYLE from image 2, never its subjects.

KEEP FROM IMAGE 1, exactly: every subject, its shape, pose, angle, proportions, details, size and place in the grid (4 columns × 3 rows). Add no new objects and remove none, except where the list below says so. Leave out any tiny loose golden specks.

CHANGE ONLY THE COLOURING:
- every subject has a crisp, continuous DARK INDIGO outline (#2A2350) all the way round its outer edge, with slightly thinner dark lines inside. Same line weight everywhere
- fills are the subject's REAL, natural colours, rich and solid, with soft painted shading and a few small clean highlights, like the olives and grapes in the reference
- NO GLOW OF ANY KIND: no neon, no halo, no aura, no bright or coloured rim around the subject. The background touching the outline stays pure flat #ECE8FA
- every subject must read equally well on pale lavender and on deep navy: no pale shape without a dark outline, no large area that is almost black without lighter highlights
- replace the neon pastel colours with the colours in the list

LAYOUT: landscape 4:3, one completely flat, plain pale-lavender background (#ECE8FA). NO circles, badges, frames or panels behind the icons, no scenery, no shadows on the background, no sparkles.
NO text, letters or numbers.

The colours, left to right, top row first:

ROW 1
1. CAT: warm grey-violet fur, cream chest, green eyes
2. BUFFALO: rich brown coat, darker mane, cream horns
3. ELEPHANT: slate grey-blue skin, pink inner ear, ivory tusks
4. GORILLA: charcoal-violet fur, lighter silver back, warm grey face

ROW 2
5. PANTHER: plum-black coat with lighter violet highlights on the muscles, amber eye
6. PARROT: scarlet body, yellow and blue wing feathers, cream beak, brown branch
7. MONKEY: chestnut-brown fur, peach face and belly
8. WHALE: deep ocean blue, pale grooved belly

ROW 3
9. DOLPHIN: steel blue, pale belly, blue splash under it
10. ISLAND: golden sand, brown trunk, green palm leaves, a thin line of turquoise water
11. PLANET: amber, rust and cream bands, lavender-grey ring
12. CLOUD: white with soft blue-grey shading
```

Files: 1 `themes/animaux` · 2 `a1/buffle` · 3 `a1/elephant` · 4 `a1/gorille` · 5 `a1/panthere` · 6 `a1/perroquet` · 7 `a1/singe` · 8 `a1/baleine` · 9 `a1/dauphin` · 10 `a1/ile` · 11 `a1/planete` · 12 `a1/nuage`

#### ✅ G14 · Transport · 12 icons, recoloured

**Attach, in this order:** 1. `docs/icon-remake/dessins-G14.png` · 2. `docs/style-reference-jour-nuit.png`

```
RECOLOUR the attached drawings. Do NOT redraw them.

Image 1 is my sheet of 12 drawings. Image 2 shows the colouring style I want. Take only the STYLE from image 2, never its subjects.

KEEP FROM IMAGE 1, exactly: every subject, its shape, pose, angle, proportions, details, size and place in the grid (4 columns × 3 rows). Add no new objects and remove none, except where the list below says so. Leave out any tiny loose golden specks.

CHANGE ONLY THE COLOURING:
- every subject has a crisp, continuous DARK INDIGO outline (#2A2350) all the way round its outer edge, with slightly thinner dark lines inside. Same line weight everywhere
- fills are the subject's REAL, natural colours, rich and solid, with soft painted shading and a few small clean highlights, like the olives and grapes in the reference
- NO GLOW OF ANY KIND: no neon, no halo, no aura, no bright or coloured rim around the subject. The background touching the outline stays pure flat #ECE8FA
- every subject must read equally well on pale lavender and on deep navy: no pale shape without a dark outline, no large area that is almost black without lighter highlights
- replace the neon pastel colours with the colours in the list

LAYOUT: landscape 4:3, one completely flat, plain pale-lavender background (#ECE8FA). NO circles, badges, frames or panels behind the icons, no scenery, no shadows on the background, no sparkles.
NO text, letters or numbers. The only text allowed is TAXI on the taxi roof sign.

The colours, left to right, top row first:

ROW 1
1. BUS: rich teal body, blue-tinted windows, dark wheels
2. METRO: teal and white train, blue-tinted windows, grey stone tunnel arch. Give the arch a clean, complete lower edge
3. TRAM: warm orange-red and cream body, brown details, grey track. Draw the overhead pole thicker
4. TRAIN: silver-white body, indigo stripe, dark-blue windscreen. The back is cut off: finish it with a clean rounded end

ROW 2
5. CAR: coral-red body, chrome bumper, blue-tinted windows, dark tyres
6. BICYCLE: forest-green frame, dark tyres, tan saddle and wicker basket
7. SCOOTER: mint-teal body, brown seat, dark tyres
8. KICK SCOOTER: blue frame, dark-grey handles and wheels

ROW 3
9. TAXI: bright yellow body, blue-tinted windows, dark tyres. The roof sign reads exactly TAXI, and the doors have a plain black and white checked stripe with no letters
10. PLANE: white body, violet tail, wing tips and engines, blue windows
11. SAILBOAT: cream sails, red-brown wooden hull, blue water line
12. TRUCK: teal cab, cream cargo box, dark wheels
```

Files: 1 `a1/bus` · 2 `a1/metro` · 3 `a1/tramway` · 4 `voyage/train` · 5 `voyage/voiture` · 6 `voyage/velo` · 7 `a1/scooter` · 8 `a1/trottinette` · 9 `a1/taxi` · 10 `a1/avion` · 11 `a1/bateau` · 12 `a1/camion`

#### ✅ G15 · Jobs 1 · 12 icons, recoloured

**Attach, in this order:** 1. `docs/icon-remake/dessins-G15.png` · 2. `docs/style-reference-jour-nuit.png`

```
RECOLOUR the attached drawings. Do NOT redraw them.

Image 1 is my sheet of 12 drawings. Image 2 shows the colouring style I want. Take only the STYLE from image 2, never its subjects.

KEEP FROM IMAGE 1, exactly: every subject, its shape, pose, angle, proportions, details, size and place in the grid (4 columns × 3 rows). Add no new objects and remove none, except where the list below says so. Leave out any tiny loose golden specks.

CHANGE ONLY THE COLOURING:
- every subject has a crisp, continuous DARK INDIGO outline (#2A2350) all the way round its outer edge, with slightly thinner dark lines inside. Same line weight everywhere
- fills are the subject's REAL, natural colours, rich and solid, with soft painted shading and a few small clean highlights, like the olives and grapes in the reference
- NO GLOW OF ANY KIND: no neon, no halo, no aura, no bright or coloured rim around the subject. The background touching the outline stays pure flat #ECE8FA
- every subject must read equally well on pale lavender and on deep navy: no pale shape without a dark outline, no large area that is almost black without lighter highlights
- replace the neon pastel colours with the colours in the list

LAYOUT: landscape 4:3, one completely flat, plain pale-lavender background (#ECE8FA). NO circles, badges, frames or panels behind the icons, no scenery, no shadows on the background, no sparkles.
NO text, letters or numbers. The only text allowed is the symbol </> on the laptop.

The colours, left to right, top row first:

ROW 1
1. SCALES: brass, with a dark wooden base
2. SCISSORS AND COMB: steel scissors, violet comb
3. LAPTOP: dark-grey body, navy screen, the symbol </> in mint
4. STETHOSCOPE: dark-blue tubing, silver chest piece. Draw the tubing thicker

ROW 2
5. WRENCH AND PIPE: red wrench, copper pipe
6. POLICE CAP: navy blue, gold badge, black visor
7. FIRE HELMET: bright red, gold badge
8. CHALKBOARD: green board, brown wooden frame, red apple with a green leaf

ROW 3
9. THEATRE MASKS: the smiling one gold, the sad one violet
10. TRACTOR: red body, dark tyres, yellow hubs, blue-tinted window
11. BLUEPRINT: blue paper with white plan lines, honey-brown wooden set square
12. PALETTE: light brown wood, paint dabs in red, yellow, blue and green, brush with a wooden handle
```

Files: 1 `a1/avocat` · 2 `a1/coiffeur` · 3 `a1/informaticien` · 4 `a1/medecin` · 5 `a1/plombier` · 6 `a1/policier` · 7 `a1/pompier` · 8 `a1/professeur` · 9 `a1/acteur` · 10 `a1/agriculteur` · 11 `a1/architecte` · 12 `a1/artiste`

#### ✅ G16 · Jobs 2 · 12 icons, recoloured

**Attach, in this order:** 1. `docs/icon-remake/dessins-G16.png` · 2. `docs/style-reference-jour-nuit.png`

```
RECOLOUR the attached drawings. Do NOT redraw them.

Image 1 is my sheet of 12 drawings. Image 2 shows the colouring style I want. Take only the STYLE from image 2, never its subjects.

KEEP FROM IMAGE 1, exactly: every subject, its shape, pose, angle, proportions, details, size and place in the grid (4 columns × 3 rows). Add no new objects and remove none, except where the list below says so. Leave out any tiny loose golden specks.

CHANGE ONLY THE COLOURING:
- every subject has a crisp, continuous DARK INDIGO outline (#2A2350) all the way round its outer edge, with slightly thinner dark lines inside. Same line weight everywhere
- fills are the subject's REAL, natural colours, rich and solid, with soft painted shading and a few small clean highlights, like the olives and grapes in the reference
- NO GLOW OF ANY KIND: no neon, no halo, no aura, no bright or coloured rim around the subject. The background touching the outline stays pure flat #ECE8FA
- every subject must read equally well on pale lavender and on deep navy: no pale shape without a dark outline, no large area that is almost black without lighter highlights
- replace the neon pastel colours with the colours in the list

LAYOUT: landscape 4:3, one completely flat, plain pale-lavender background (#ECE8FA). NO circles, badges, frames or panels behind the icons, no scenery, no shadows on the background, no sparkles.
NO text, letters or numbers.

The colours, left to right, top row first:

ROW 1
1. BAKER'S HAT AND LOAF: white hat with grey-violet shading, golden-brown loaf
2. CHEF'S HAT AND SPOONS: white hat with grey-violet shading, brown wooden spoons
3. STEERING WHEEL: dark-grey leather, silver centre
4. DRESS FORM: beige fabric, wooden stand, yellow measuring tape

ROW 2
5. POSTAL BAG: brown leather, white and blue envelopes
6. BOUQUET: pink and yellow flowers, green leaves, brown paper, violet ribbon
7. HARD HAT AND GEAR: yellow hat, steel-grey gear
8. MICROPHONE AND NOTEPAD: dark microphone with a silver head, cream pad with grey lines

ROW 3
9. SHOE AND SUNGLASSES: red shoe, black sunglasses with violet lenses
10. CAMERA WITH FLASH: black and tan camera, silver flash
11. CLAPPERBOARD: black and white, grey lines
12. HANGER WITH FABRIC: wooden hanger, violet fabric
```

Files: 1 `a1/boulanger` · 2 `a1/chef` · 3 `a1/chauffeur` · 4 `a1/couturier` · 5 `a1/facteur` · 6 `a1/fleuriste` · 7 `a1/ingenieur` · 8 `a1/journaliste` · 9 `a1/mannequin` · 10 `a1/photographe` · 11 `a1/realisateur` · 12 `a1/styliste`

#### ✅ G17 · Jobs 3, documents and the globe · 12 icons, recoloured

**Attach, in this order:** 1. `docs/icon-remake/dessins-G17.png` · 2. `docs/style-reference-jour-nuit.png`

```
RECOLOUR the attached drawings. Do NOT redraw them.

Image 1 is my sheet of 12 drawings. Image 2 shows the colouring style I want. Take only the STYLE from image 2, never its subjects.

KEEP FROM IMAGE 1, exactly: every subject, its shape, pose, angle, proportions, details, size and place in the grid (4 columns × 3 rows). Add no new objects and remove none, except where the list below says so. Leave out any tiny loose golden specks.

CHANGE ONLY THE COLOURING:
- every subject has a crisp, continuous DARK INDIGO outline (#2A2350) all the way round its outer edge, with slightly thinner dark lines inside. Same line weight everywhere
- fills are the subject's REAL, natural colours, rich and solid, with soft painted shading and a few small clean highlights, like the olives and grapes in the reference
- NO GLOW OF ANY KIND: no neon, no halo, no aura, no bright or coloured rim around the subject. The background touching the outline stays pure flat #ECE8FA
- every subject must read equally well on pale lavender and on deep navy: no pale shape without a dark outline, no large area that is almost black without lighter highlights
- replace the neon pastel colours with the colours in the list

LAYOUT: landscape 4:3, one completely flat, plain pale-lavender background (#ECE8FA). NO circles, badges, frames or panels behind the icons, no scenery, no shadows on the background, no sparkles.
NO text, letters or numbers.

The colours, left to right, top row first:

ROW 1
1. FISHING ROD AND FISH: brown wooden rod, grey reel, silver-blue fish. Draw the rod and line thicker
2. PILOT'S CAP: navy blue, gold wings and band, black visor
3. PRICE TAG AND SHOPPING BAG: cream tag, red bag
4. PHONE WITH HEARTS: dark phone, blue screen, red hearts, white bubbles

ROW 2
5. ID CARD: pale-blue card, grey portrait, dark-blue clip and lines
6. PASSPORT: burgundy cover, gold globe and emblem. Remove the words
7. DRIVING LICENCE: soft-pink card, red car, violet band and lines
8. VISA PAGE: cream pages, burgundy cover edge, one green stamp, one red stamp, one blue stamp

ROW 3
9. BUSINESS CARD: cream card, violet logo, grey lines
10. PAPER WITH CLIP: white paper with grey-violet shading, steel-blue clip
11. DOCUMENT: white paper with grey-violet shading, blue lines
12. GLOBE: blue oceans, green continents, brass stand
```

Files: 1 `a1/pecheur` · 2 `a1/pilote` · 3 `a1/vendeur` · 4 `a1/influenceur` · 5 `a1/carte-d-identite` · 6 `voyage/passeport` · 7 `a1/permis-de-conduire` · 8 `a1/visa` · 9 `a1/carte-de-visite` · 10 `a1/piece-jointe` · 11 `a1/document` · 12 `a1/monde`

#### ✅ G18 · NEW drawings: buildings, and words that shared an icon · 12 icons

**Attach:** `docs/style-reference-jour-nuit.png`

```
Create ONE image, landscape 4:3, with exactly 12 separate icons in a grid of 4 columns × 3 rows, evenly spaced, on one completely flat, plain pale-lavender background (#ECE8FA). Match the style of the attached reference sheet exactly: same artist, same outline, same shading.

THE STYLE:
- every subject has a crisp, continuous DARK INDIGO outline (#2A2350) all the way round its outer edge, with slightly thinner dark lines inside. Same line weight everywhere
- fills are the subject's REAL, natural colours, rich and solid, with soft painted shading and a few small clean highlights, like the olives and grapes in the reference
- NO GLOW OF ANY KIND: no neon, no halo, no aura, no bright or coloured rim around the subject. The background touching the outline stays pure flat #ECE8FA
- every subject must read equally well on pale lavender and on deep navy: no pale shape without a dark outline, no large area that is almost black without lighter highlights

THE LAYOUT:
- NO circle, badge, frame or panel behind any icon. No scenery, no shadows on the background, no sparkles
- each icon is one complete subject, centred in its cell, nothing cut off, filling about 70% of the cell, with wide empty space all round. Icons never touch
- simple, clear shapes that still read at 48 px
- NO text, letters or numbers anywhere. The only text allowed is the word BAR on icon 1 and the word CAFÉ on icon 2.

Draw exactly these 12 icons, in this order, left to right, top row first:

ROW 1
1. a BAR seen from the front as a small building: dark-green wooden front, warm lit window with bottles and glasses on a shelf, a hanging sign reading exactly BAR
2. a French CAFÉ seen from the front as a small building: burgundy awning, lit windows, two round terrace tables with chairs outside, a sign reading exactly CAFÉ
3. a RESTAURANT seen from the front as an elegant small building: navy front, tall lit windows showing set tables, a round sign with a fork and knife, no words
4. a SUPERMARKET seen from the front as a wide low building: glass doors, green and white striped band, a red shopping cart parked in front, no words

ROW 2
5. a UNIVERSITY seen from the front as a grand stone building: wide steps, columns, a small dome, a violet banner with a graduation cap on it
6. METRO TICKET: one small rectangular cardboard ticket, violet and cream, with a dark magnetic stripe and a tiny metro train symbol, no words
7. TRAIN TICKET: a long orange and white ticket with a small train symbol, a punched hole and simple lines, no words
8. BANKNOTE: a small fan of three green banknotes, each with a plain oval portrait silhouette, no words or numbers

ROW 3
9. PHONE CALL: a red classic telephone handset with three short curved solid blue sound lines beside the earpiece
10. FRUIT: a wooden bowl with a red apple, a banana, an orange and purple grapes
11. VEGETABLES: a wicker basket with a carrot, a green broccoli, a red tomato and a leek
12. HOTEL ROOM: a neatly made double bed with white sheets and a teal blanket, a bedside table with a lamp, and a brass key with a tag lying on the blanket
```

Files: 1 `a1/bar` · 2 `a1/cafe-lieu` (new) · 3 `a1/restaurant` · 4 `a1/supermarche` · 5 `a1/universite` · 6 `a1/ticket` (new) · 7 `a1/billet-de-train` (new) · 8 `a1/billet-de-banque` (new) · 9 `a1/appel-telephonique` (new) · 10 `a1/fruits` (new) · 11 `a1/legumes` (new) · 12 `a1/chambre-d-hotel` (new)

#### ✅ G19 · Everyday objects · 12 icons, recoloured

**Attach, in this order:** 1. `docs/icon-remake/dessins-G19.png` · 2. `docs/style-reference-jour-nuit.png`

```
RECOLOUR the attached drawings. Do NOT redraw them.

Image 1 is my sheet of 12 drawings. Image 2 shows the colouring style I want. Take only the STYLE from image 2, never its subjects.

KEEP FROM IMAGE 1, exactly: every subject, its shape, pose, angle, proportions, details, size and place in the grid (4 columns × 3 rows). Add no new objects and remove none, except where the list below says so. Leave out any tiny loose golden specks.

CHANGE ONLY THE COLOURING:
- every subject has a crisp, continuous DARK INDIGO outline (#2A2350) all the way round its outer edge, with slightly thinner dark lines inside. Same line weight everywhere
- fills are the subject's REAL, natural colours, rich and solid, with soft painted shading and a few small clean highlights, like the olives and grapes in the reference
- NO GLOW OF ANY KIND: no neon, no halo, no aura, no bright or coloured rim around the subject. The background touching the outline stays pure flat #ECE8FA
- every subject must read equally well on pale lavender and on deep navy: no pale shape without a dark outline, no large area that is almost black without lighter highlights
- replace the neon pastel colours with the colours in the list

LAYOUT: landscape 4:3, one completely flat, plain pale-lavender background (#ECE8FA). NO circles, badges, frames or panels behind the icons, no scenery, no shadows on the background, no sparkles.
NO text, letters or numbers.

The colours, left to right, top row first:

ROW 1
1. JUG OF WATER: clear glass, blue water
2. GLASSES: tortoiseshell-brown frames, pale-blue lenses
3. SCISSORS: steel blades, red handles
4. WATCH: brown leather strap, gold case, cream dial

ROW 2
5. LAPTOP: silver body, blue screen
6. PHONE: dark frame, blue-violet screen
7. CAMERA: black and silver body, blue lens
8. SOCKET: white plate with soft grey shading, dark slots

ROW 3
9. BREAD: golden-brown crust, cream scores
10. EGG: cream-brown egg, blue egg cup
11. BALLOONS: red, yellow and blue, grey strings, solid confetti in the same colours. Draw the strings thicker
12. PLANE TICKET: cream and blue paper, dark-blue plane and stars
```

Files: 1 `nourriture/eau` · 2 `objets/lunettes` · 3 `objets/ciseaux` · 4 `objets/montre` · 5 `objets/ordinateur` · 6 `objets/telephone` · 7 `voyage/appareil-photo` · 8 `a1/prise` · 9 `nourriture/pain` · 10 `nourriture/oeuf` · 11 `a1/fete` · 12 `voyage/billet`

#### ✅ G20 · Food, places and bags · 12 icons, recoloured

**Attach, in this order:** 1. `docs/icon-remake/dessins-G20.png` · 2. `docs/style-reference-jour-nuit.png`

```
RECOLOUR the attached drawings. Do NOT redraw them.

Image 1 is my sheet of 12 drawings. Image 2 shows the colouring style I want. Take only the STYLE from image 2, never its subjects.

KEEP FROM IMAGE 1, exactly: every subject, its shape, pose, angle, proportions, details, size and place in the grid (4 columns × 3 rows). Add no new objects and remove none, except where the list below says so. Leave out any tiny loose golden specks.

CHANGE ONLY THE COLOURING:
- every subject has a crisp, continuous DARK INDIGO outline (#2A2350) all the way round its outer edge, with slightly thinner dark lines inside. Same line weight everywhere
- fills are the subject's REAL, natural colours, rich and solid, with soft painted shading and a few small clean highlights, like the olives and grapes in the reference
- NO GLOW OF ANY KIND: no neon, no halo, no aura, no bright or coloured rim around the subject. The background touching the outline stays pure flat #ECE8FA
- every subject must read equally well on pale lavender and on deep navy: no pale shape without a dark outline, no large area that is almost black without lighter highlights
- replace the neon pastel colours with the colours in the list

LAYOUT: landscape 4:3, one completely flat, plain pale-lavender background (#ECE8FA). NO circles, badges, frames or panels behind the icons, no scenery, no shadows on the background, no sparkles.
NO text, letters or numbers.

The colours, left to right, top row first:

ROW 1
1. APPLE: glossy red, green leaf, brown stem
2. CARROT: bright orange, green leaves
3. CHEESE: butter yellow, darker rind
4. CAKE SLICE: golden sponge, pink cream, red strawberry

ROW 2
5. CUP OF COFFEE: white cup and saucer with a blue rim, dark-brown coffee
6. DOOR AND KEY: blue door, white frame, brass handles, brass key, green bushes
7. DISCO BALL: silver, with solid violet, pink and blue facets
8. PHARMACY CROSS: solid emerald green, white inner line

ROW 3
9. SCHOOL BACKPACK: blue bag, red pocket, green notebook, yellow pencil
10. RULER: honey-brown wood, dark marks
11. UMBRELLA: red fabric, brown wooden handle
12. BACKPACK: forest-green canvas, tan leather straps
```

Files: 1 `nourriture/pomme` · 2 `nourriture/carotte` · 3 `nourriture/fromage` · 4 `nourriture/gateau` · 5 `nourriture/cafe` · 6 `a1/appartement` · 7 `a1/boite-de-nuit` · 8 `a1/pharmacie` · 9 `a1/etudiant` · 10 `objets/regle` · 11 `objets/parapluie` · 12 `objets/sac-a-dos`

#### ✅ G21 · The other glowing icons · 9 icons, recoloured

**Attach, in this order:** 1. `docs/icon-remake/dessins-G21.png` · 2. `docs/style-reference-jour-nuit.png`

```
RECOLOUR the attached drawings. Do NOT redraw them.

Image 1 is my sheet of 9 drawings. Image 2 shows the colouring style I want. Take only the STYLE from image 2, never its subjects.

KEEP FROM IMAGE 1, exactly: every subject, its shape, pose, angle, proportions, details, size and place in the grid (3 columns × 3 rows). Add no new objects and remove none, except where the list below says so. Leave out any tiny loose golden specks.

CHANGE ONLY THE COLOURING:
- every subject has a crisp, continuous DARK INDIGO outline (#2A2350) all the way round its outer edge, with slightly thinner dark lines inside. Same line weight everywhere
- fills are the subject's REAL, natural colours, rich and solid, with soft painted shading and a few small clean highlights, like the olives and grapes in the reference
- NO GLOW OF ANY KIND: no neon, no halo, no aura, no bright or coloured rim around the subject. The background touching the outline stays pure flat #ECE8FA
- every subject must read equally well on pale lavender and on deep navy: no pale shape without a dark outline, no large area that is almost black without lighter highlights
- replace the neon pastel colours with the colours in the list

LAYOUT: square 1:1, one completely flat, plain pale-lavender background (#ECE8FA). NO circles, badges, frames or panels behind the icons, no scenery, no shadows on the background, no sparkles.
NO text, letters or numbers.

The colours, left to right, top row first:

ROW 1
1. MAP: cream paper, green land, blue river, red pin
2. KEY WITH TAG: brass key and ring, burgundy tag
3. BOTTLE OF MILK: clear glass, white milk, blue cap

ROW 2
4. COLD DRINK: clear glass, pale-blue water, ice, orange slice, red and white straw
5. CROISSANT AND APPLE: golden-brown croissant, red apple, green leaf
6. SWEATER: mustard-yellow wool

ROW 3
7. BIRTHDAY CAKE: pink icing, golden sponge, white plate, candles in different colours, small solid orange flames
8. CHARM BRACELET: gold chain, gold moon and star, blue gem
9. PEARL NECKLACE: cream pearls with grey-violet shading, gold clasp
```

Files: 1 `voyage/carte` · 2 `voyage/hotel` · 3 `a1/lait` · 4 `themes/boissons` · 5 `themes/nourriture` · 6 `themes/vetements` · 7 `a1/anniversaire` · 8 `a1/bracelet` · 9 `a1/collier`

#### ✅ G22 · Homme, femme, enfant · 3 icons, recoloured

**Attach, in this order:** 1. `docs/icon-remake/dessins-G22.png` · 2. `docs/icon-remake/dessins-famille.png`

```
RECOLOUR the attached drawings. Do NOT redraw them.

Image 1 is my sheet of 3 drawings. Image 2 shows the colouring style I want. Take only the STYLE from image 2, never its subjects.

KEEP FROM IMAGE 1, exactly: every subject, its shape, pose, angle, proportions, details, size and place in the grid (3 columns × 1 row). Add no new objects and remove none, except where the list below says so. Leave out any tiny loose golden specks.

CHANGE ONLY THE COLOURING:
- paint them like the family in image 2: the same fine dark outline, the same soft painted shading, the same calm mood
- the man and the woman stay FACELESS, like image 2: a smooth skin-coloured face, NO eyes, nose or mouth. The teddy bear keeps its eyes and nose
- fills are the subject's REAL, natural colours, rich and solid, with soft painted shading and a few small clean highlights, as in image 2
- NO GLOW OF ANY KIND: no neon, no halo, no aura, no bright or coloured rim around the subject. The background touching the outline stays pure flat #ECE8FA
- every subject must read equally well on pale lavender and on deep navy: no pale shape without a dark outline, no large area that is almost black without lighter highlights
- replace the neon pastel colours with the colours in the list

LAYOUT: landscape 3:1, one completely flat, plain pale-lavender background (#ECE8FA). NO circles, badges, frames or panels behind the icons, no scenery, no shadows on the background, no sparkles.
NO text, letters or numbers.

The colours, left to right, top row first:

ROW 1
1. MAN: dark-brown hair, warm skin, blue sweater
2. WOMAN: chestnut hair, warm skin, rose dress with a white top
3. TEDDY BEAR: honey-brown fur, cream belly and muzzle
```

Files: 1 `a1/homme` · 2 `a1/femme` · 3 `a1/enfant`

### 🟡 G12 · night · 9 icons remade, magical and kawaii, same set as G10 · Dec 16

Why: Mel wants to remake 9 icons that don't read well: Transcrire, Mon carnet, Traduire, De la lettre au son, Liaison, Paires minimales, Ce qu'on écrit, le bus and le théâtre. Traduire and Ce qu'on écrit lose their arrows at small size, so they are redrawn with no arrows and new colours. This sheet is a little more magical and cute than G10: chunky rounded shapes, and a tiny firefly hidden in most icons.

Attach: **your finished G10 and G11 sheets** (so the set stays one family).

```
Create ONE image, square 1:1, with exactly 9 round app icons in a grid of 3 columns × 3 rows, evenly spaced, on a flat near-black navy background (#0B0B1E). These icons belong to the SAME set as the attached sheets: same artist, same look, same circle.

THE CIRCLE: each icon is ONE subject centred in its own circle filled with deep slate-navy (#2F305C, a touch lighter in the centre). Same circle colour and size for all 9. No border, no ring, no bokeh dots, no stars or sparkles inside the circle. Circles never touch.

THE STYLE (match the attached sheets: soft storybook illustration, not neon):
- every subject has a clean, even, dark-violet outline (#2A2350), the same line weight on all 9
- fills are soft gradients in clear, saturated pastels: lavender, aqua, mint, rose, coral peach, honey gold, sapphire blue, plum. Colourful and cheerful, never grey, dusty or beige
- KAWAII AND MAGICAL: chunky, rounded, slightly puffy shapes with soft corners, like precious little charms. Objects have no faces
- THE FIREFLY: where an icon says so, add ONE tiny firefly, the same in every icon: a small round dark-violet body, two tiny lavender wings, a warm honey-gold glowing tail, two dot eyes. It is small (about one tenth of the subject), never covers letters, and its tail is the only thing that glows more than the rest
- glow is RESTRAINED: only a thin soft rim of light hugging the subject's outline, never a big halo or light spilling across the circle
- each subject fills about 65% of its circle, centred, with clear space all round, so it can later be cut out of the circle cleanly
- simple, clear shapes that read at 48 px: one main subject, at most two small props. No clutter, no scenery, no ground, no shadows
- NO ARROWS anywhere on this sheet
- letters and phonetic symbols are drawn as thick, rounded, perfectly legible shapes, spelled EXACTLY as written below, nothing else. NO other text anywhere

Draw exactly these 9 icons, in this order, left to right, top row first:

ROW 1
1. TRANSCRIRE: a rounded lavender card, slightly tilted, with a short line of phonetic writing on it in white: ʒɑ̃.ti o ɡʁɑ̃ (exactly these characters, nothing else). A small dark-blue fountain pen with a gold nib rests across the bottom corner. The tiny firefly sits on the top corner of the card.
2. MON CARNET: a soft satchel bag in honey-amber with a rounded flap, seen from the front. Out of its open top sticks a deep-plum notebook, and out of the notebook peek three little paper notes in mint, rose and cream. The bag's clasp is the tiny firefly, glowing.
3. TRADUIRE: two rounded cards fanned out and overlapping, a sapphire-blue card behind with "EN" in white, and a coral-peach card in front with "FR" in white, both clearly readable. A tiny gold ribbon loops from one card to the other. The tiny firefly hovers above them.

ROW 2
4. DE LA LETTRE AU SON: a rounded cream card. On the left the word "eau" in dark-violet handwriting, crossed out with one clean rose-pink stroke, like a teacher's correction. On the right, written bigger in aqua: /o/ (with both slashes). Small, tidy and clear.
5. LIAISON: a rounded mint card with the words "un ami" in dark violet, and a small aqua liaison tie ‿ tucked low and tight UNDER the space between the n and the a, linking only those two letters. The tie is short and flat, sitting under the letters, never a wide curve. The tiny firefly sits at the end of the card.
6. PAIRES MINIMALES: a rounded lavender card with two little pears side by side, the same size and shape, almost twins: the left one honey gold, the right one rose, each with one small mint leaf. Like a spot-the-difference game.

ROW 3
7. CE QU'ON ÉCRIT: a cream sheet of paper with two short lines of dark-violet handwriting, standing slightly tilted, and a plum speech bubble overlapping its bottom-right corner, with three short curved gold sound lines inside the bubble. The tiny firefly sits on the top edge of the paper.
8. LE BUS: a chunky, rounded, sunny-yellow city bus seen from the side, round windows in soft aqua, two round dark wheels with lavender hubcaps, a little rounded front. The tiny firefly sits on the roof.
9. LE THÉÂTRE: a small theatre building seen from the front: a pale lavender facade with a triangular pediment, four round white columns, and deep rose-red velvet curtains half-open in the middle doorway. The tiny firefly glows like a lamp above the door.
```

Files (night): 1 `icons/app/transcrire` · 2 `icons/app/carnet` · 3 `icons/app/traduire` · 4 `icons/phonetique/lettre-au-son` · 5 `icons/phonetique/liaison` · 6 `icons/phonetique/paires-minimales` · 7 `icons/phonetique/ecrit-oral` · 8 `vocab/a1/bus` · 9 `vocab/a1/theatre`

Jour: send the same sheet back as a transparent PNG with no circles (as for G10/G11). Claude cuts it into `icons/jour/…` and `vocab/jour/a1/…`.


### ✅ G10 · night · the navigation and Accueil icons, one cohesive set · Dec 16

Why: the set was made over many sheets and no longer looks like one family. Keep the 7 Mel likes (Mes listes, Apprendre, Mon carnet, Outils, Grammaire, Dictionnaire, À revoir) but give them more colour and a different cover colour for each book. Redraw the rest more simply, with less glow. The glow should stay close to each subject so the jour version can be made by removing the circle, with no second, toned-down prompt.

Attach: `public/img/icons/app/apprendre.png`, `public/img/icons/app/mon-carnet.png`, `public/img/icons/app/dictionnaire.png` (the look to keep).

```
Create ONE image, landscape 3:2, with exactly 18 round app icons in a grid of 6 columns × 3 rows, evenly spaced, on a flat near-black navy background (#0B0B1E). This is one cohesive icon set for a calm French-learning app: every icon must look drawn by the same artist on the same day.

THE CIRCLE: each icon is ONE subject centred in its own circle filled with deep slate-navy (#2F305C, a touch lighter in the centre). Same circle colour and size for all 18. No border, no ring, no bokeh dots, no stars or sparkles inside the circle. Circles never touch.

THE STYLE (match the attached icons: soft storybook illustration, not neon):
- every subject has a clean, even, dark-violet outline (#2A2350), the same line weight on all 18
- fills are soft gradients in clear, saturated pastels: lavender, aqua, mint, rose, coral peach, honey gold, sapphire blue, plum. Colourful and cheerful, never grey, dusty or beige
- glow is RESTRAINED: only a thin soft rim of light hugging the subject's outline, never a big halo or light spilling across the circle. Only the things that really give light (the firefly's tail, the lantern, the sun, the moon) may glow a little more
- each subject fills about 65% of its circle, centred, with clear space all round, so it can later be cut out of the circle cleanly
- simple, clear shapes that read at 48 px: one main subject, at most two small props. No clutter, no scenery, no ground, no shadows
- elegant and calm, not childish, no faces on objects
- NO text anywhere except the letters and symbols named below (A, B, C · 1, 2, 3 · EN, FR · /ʒ/)

Draw exactly these 18 icons, in this order, left to right, top row first:

ROW 1
1. A firefly seen from the side, flying: small rounded dark-violet body, two translucent lavender wings, a warm honey-gold glowing tail (the only glowing part). Simple and friendly, no face.
2. An open spiral-bound notebook lying slightly tilted, cream lined pages, CORAL-PEACH cover edges showing, a small gold star charm hanging on a rose ribbon bookmark, a yellow pencil resting diagonally on the right page.
3. A zipped canvas pencil pouch in DUSTY ROSE, lying on its side and open at the top: out of it stick a round magnifying glass with a gold rim, a dark-blue fountain pen with a gold nib, and a small white index card.
4. A closed hardcover notebook in deep PLUM with a darker elastic band across it, a lavender ribbon bookmark hanging from the bottom, and a slim yellow pencil standing next to it.
5. A pair of soft rose-pink lips seen from the front, slightly parted, with three short curved aqua sound lines coming out to the right.
6. A simple sun: a round honey-gold disc with twelve short rounded peach rays, a gentle warm glow.

ROW 2
7. A simple crescent moon in pale gold, facing right, with two tiny four-point stars beside it, a gentle soft glow.
8. A closed planner notebook in MINT-TEAL with three small coloured tab dividers sticking out of the right edge (rose, gold, lavender), and a strap across it fastened by a small glowing firefly clasp.
9. A short aqua sound wave on the left flowing with a small curved arrow into a lavender rounded card on the right, the card showing the phonetic symbol /ʒ/ in white.
10. Three wooden toy blocks, two side by side and one stacked on top, in mint, coral peach and lavender, each with one big clear white letter: A, B, C.
11. Three foil balloons shaped like the digits 1, 2 and 3, in coral peach, aqua and rose, side by side, each with a thin curly string hanging down.
12. LES SONS (redesign, clean and memorable): a single spiral seashell (a conch) in lavender and pearly pink, opening to the right, with three short curved aqua sound lines coming out of its opening. Nothing else.

ROW 3
13. LES MOTS (redesign, clean and memorable): a single upright picture card with rounded corners, cream with a mint border, showing a shiny red apple with one green leaf in the upper part, and two short grey bars under the apple (like a word, but no letters). Nothing else.
14. Five small rounded cube blocks in mint, rose, lavender, honey gold and aqua, floating slightly apart in a gentle arc as if a sentence were being taken apart, joined by thin light threads.
15. An open book seen from the front, cream pages, HONEY-AMBER cover, with a small pale-gold crescent moon floating just above the pages.
16. A thick closed dictionary standing upright at a slight angle, SAPPHIRE BLUE cover with a gold spine band, small gold thumb-index tabs along the right edge, and a lavender ribbon bookmark.
17. Two small rounded cards side by side, the left one aqua with "EN" in white, the right one lavender with "FR" in white, with two curved arrows (one above, one below) circling between them.
18. Three flashcards fanned out like a hand of cards, in mint, coral peach and lilac, with one smooth circular arrow sweeping around them (meaning: review again).
```

Files (night, `public/img/icons/`): 1 luciole · 2 app/apprendre · 3 app/outils · 4 app/carnet · 5 app/voix · 6 app/soleil · 7 app/lune · 8 app/mon-carnet · 9 app/transcrire · 10 phonetique/alphabet · 11 app/nombres · 12 phonetique · 13 vocabulaire · 14 grammaire · 15 app/lire · 16 app/dictionnaire · 17 app/traduire · 18 app/a-revoir

Jour: the same 18 drawings with the circle removed (Claude cuts them), into `public/img/icons/jour/` with the same names.

Covers: Apprendre coral, Mon carnet plum, Mes listes mint-teal, Lire amber, Dictionnaire sapphire, Outils pouch dusty rose, so no two books look alike.

### ✅ G11 · night · the Les sons icons, same set as G10 · Dec 16

Companion to G10, with the same rules, so the Les sons rooms match the navigation. L'alphabet is already in G10. Faux amis (in Les mots) is added to fill the sheet.

Attach: **your finished G10 sheet** (best, so the two sheets match). If it isn't back yet, attach the same 3 icons as G10.

```
Create ONE image, landscape 4:3, with exactly 12 round app icons in a grid of 4 columns × 3 rows, evenly spaced, on a flat near-black navy background (#0B0B1E). These icons belong to the SAME set as the attached sheet: same artist, same day, same look.

THE CIRCLE: each icon is ONE subject centred in its own circle filled with deep slate-navy (#2F305C, a touch lighter in the centre). Same circle colour and size for all 12. No border, no ring, no bokeh dots, no stars or sparkles inside the circle. Circles never touch.

THE STYLE (match the attached sheet: soft storybook illustration, not neon):
- every subject has a clean, even, dark-violet outline (#2A2350), the same line weight on all 12
- fills are soft gradients in clear, saturated pastels: lavender, aqua, mint, rose, coral peach, honey gold, sapphire blue, plum. Colourful and cheerful, never grey, dusty or beige
- glow is RESTRAINED: only a thin soft rim of light hugging the subject's outline, never a big halo or light spilling across the circle
- each subject fills about 65% of its circle, centred, with clear space all round, so it can later be cut out of the circle cleanly
- simple, clear shapes that read at 48 px: one main subject, at most two small props. No clutter, no scenery, no ground, no shadows
- letters and phonetic symbols are drawn as thick, rounded, perfectly legible shapes, exactly as written below, nothing else
- elegant and calm, not childish, no faces on objects
- NO other text anywhere

Draw exactly these 12 icons, in this order, left to right, top row first:

ROW 1
1. A small closed pocket guidebook in LAVENDER, spiral-bound on the left, with a small gold seashell emblem on its cover and a rose ribbon bookmark hanging from the bottom.
2. A round lavender speech bubble with the phonetic symbol [y] inside it in white, including the square brackets.
3. A rounded-square mint tile with the phonetic symbol [ʃ] on it in white, including the square brackets.
4. A big aqua letter é on the left, a small gold arrow pointing right, and three short curved aqua sound lines on the right.

ROW 2
5. Two small speech bubbles side by side, mint on the left and aqua on the right, joined underneath by one smooth curved honey-gold arc, like a little bridge from one to the other.
6. On the left a small cream sheet of paper with one short handwritten ink squiggle on it; a small curved gold arrow leads to the right, to a coral-peach speech bubble with three short sound lines inside it.
7. Two short sound waves facing each other, aqua on the left and rose on the right, with a gold "≠" sign between them.
8. The letters "eau" in a flowing lavender handwritten script, joined in one continuous line, with a small soft curved underline beneath them.

ROW 3
9. A big rose-pink letter ç, with a dark-blue fountain pen with a gold nib touching its cedilla as if it had just drawn it.
10. A big aqua letter s that fades away on its right side into a few small scattered dots, as if it were going silent.
11. A thin flowing honey-gold line from the left that ends in a big honey-gold letter r, with one tiny spark where the line meets the letter.
12. Two speech bubbles overlapping, mint on the left and coral peach on the right, with a small lavender masquerade mask peeking out from behind them.
```

Files (night, `public/img/icons/phonetique/`): 1 guide · 2 voyelles · 3 consonnes · 4 lettre-au-son · 5 liaison · 6 ecrit-oral (new, replaces the app/voix placeholder on the Les sons page) · 7 paires-minimales · 8 groupes · 9 accents · 10 lettres-muettes · 11 consonnes-finales · 12 faux-amis

Jour: the same 12 with the circle removed, into `public/img/icons/jour/phonetique/`.

### ✅ Méli de jour · seahorse · 4 sheets of 6 · Dec 16

The day mascot is now a small seahorse (Mel's sheet of Dec 16, saved as `docs/style-reference-hippocampe.png`). That sheet already gives 5 day poses: **repos** (1), **joie** (2), **ecoute** (3), **sommeil** (5), **lecture** (6). Pose 4 (facing right, no prop) matches no pose yet.

The 25 other poses: sheets A–C are the 18 the app shows today, sheet D has pinceau (used) and 5 that the code doesn't use yet. `grammaire` is unused too and left out.

**Attach to every sheet:** `docs/style-reference-hippocampe.png`.

**Common text** (paste first, then the sheet's 6 poses):

```
Using the attached image as the character reference, draw NEW poses of this exact character: Méli, a small cute seahorse (same body shape, same pastel lilac, mint and pearly iridescent colours, same spiky crest, curled tail, mint fins, soft pink blush, big dark eye, same clean dark-violet outline and soft storybook style as the reference). Keep her identical in every pose: same size, same proportions, same line weight, same lighting.
ONE image, landscape 3:2, a grid of 3 columns × 2 rows = 6 poses, each Méli centred in her own cell with plenty of empty space around her, never touching another cell, on a transparent background. No circles, no frames, no ground, no shadows, no text, no letters, no numbers, no labels under the poses.
She has no arms: she holds small objects with a side fin or wraps them in her curled tail. Keep props small and simple, in the same pastel palette.
The 6 poses, left to right, top row first:
```

**Sheet A · everyday and feedback**

```
1. waving hello with her side fin, warm open smile
2. thinking: head tilted, one fin under her snout, a small question mark floating beside her
3. celebrating: big happy smile, golden sparkles and a little confetti around her
4. oops: sheepish smile, one fin touching the top of her head (a wrong answer)
5. confused: head tilted, eyebrows raised, a small question mark floating beside her
6. cosy café: holding a warm cup of coffee with a curl of steam, eyes half closed happily
```

Files: 1 bonjour · 2 reflexion · 3 bravo · 4 oups · 5 confuse · 6 cafe

**Sheet B · tools and notebook**

```
1. holding a long checklist scroll and a small pencil
2. looking through a round magnifying glass, one eye big behind the lens
3. translating: two small empty speech bubbles beside her, one lavender and one peach
4. on the phone: holding a vintage telephone receiver
5. at the market: a small wicker basket with a baguette and an apple, hooked on her tail
6. Christmas: a red Santa hat, holding a tiny wrapped gift, a few snowflakes
```

Files: 1 liste · 2 loupe · 3 traduction · 4 telephone · 5 marche · 6 noel

**Sheet C · Les sons**

```
1. three soft glowing letters A, B, C floating around her, delighted expression
2. two soft glowing letters r and c floating beside her, curious expression
3. wearing small round headphones, eyes closed, enjoying the sound, two little music notes
4. two seahorses holding fins, joined by a thin glowing line between them (a link)
5. reading a small open guidebook with a little moon on the cover, wearing tiny round glasses
6. shh: one fin to her snout, a soft glowing letter s fading away beside her
```

Files: 1 alphabet · 2 consonnes · 3 casque · 4 liaison · 5 guide · 6 chut

**Sheet D · extras (pinceau is in use, the rest for later)**

```
1. holding a small paintbrush, drawing a glowing accent mark in the air
2. birthday: a party hat, holding a small cake with one candle
3. winter: a cosy knitted scarf and earmuffs, a few snowflakes falling
4. rainy day: holding a small umbrella, a few raindrops
5. surprised: big round eye, little "oh" mouth
6. travelling: a tiny suitcase, a passport tucked in her fin
```

Files: 1 pinceau · 2 anniversaire · 3 hiver · 4 pluie · 5 surprise · 6 voyage

All files go to `public/img/meli/jour/` with these names (Claude cuts them). After each new drawing, re-run the script that fills `GEO` in `components/Meli.js`.

## 🔜 Planned

### 🔜 Jour redo · Dec 14

The dawn icons look fine but their strong violet circles (#5B45B0) stand out unnaturally against the light lavender day page. Plan: redraw the jour icons with circles in the day page's own background colour so they blend in. Prompts to be written next (G7–G9 are done); it will take several sheets over several days. (Also in the Carnet d'idées backlog.)

## 💡 Waiting for a decision

### 💡 G1b · night · Dictionnaire ideas · Dec 11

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

Note: icon 4 (Lire) is already done (G3, Dec 13); send only the dictionary you pick, together with the next sheet.
