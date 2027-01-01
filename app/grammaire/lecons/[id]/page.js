/* /grammaire/lecons/[id] · one grammar lesson, in the Les mots layout:
   the lessons in the side menu, each rule followed by its examples as word rows
   (French + IPA + English + 🔊; a click opens the word panel: Je sais / À revoir,
   a note, + Liste), the verb's conjugation table from the Dictionnaire, « Trouve
   l'erreur », then the recall. Server: the IPA and the conjugation tables are computed here.        */
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import { conjugation } from "@/lib/dictionnaire/engine";
import { allTenses, futurProche } from "@/lib/dictionnaire/tenses";
import { LESSONS, RULES, RECALL, lessonById, roomById } from "../data";
import { ERREURS } from "../erreurs";
import LeconView from "../LeconView";
import { exampleItem, plain } from "../items";

export function generateStaticParams() { return LESSONS.map(l => ({ id: l.id })); }

export async function generateMetadata({ params }) {
  const { id } = await params;
  const l = lessonById(id);
  return { title: l ? `Grammaire · ${l.title}` : "Grammaire" };
}

/* the verbs whose table a lesson shows: [verb, tense] (tense = a Dictionnaire tense, or "proche") */
const TABLES = {
  "etre": [["être", "present"]], "avoir": [["avoir", "present"]], "verbes-er": [["parler", "present"], ["manger", "present"]],
  "aller-faire-prendre": [["aller", "present"], ["faire", "present"], ["prendre", "present"]],
  "venir": [["venir", "present"], ["habiter", "present"]], "passe-recent": [["venir", "present"]],
  "futur-proche": [["jouer", "proche"], ["faire", "proche"], ["partir", "proche"]],
  "pronominaux": [["se lever", "present"]],
  "modaux": [["pouvoir", "present"], ["vouloir", "present"], ["devoir", "present"], ["savoir", "present"]],
  "pc-avoir": [["manger", "passe"]], "pc-etre": [["aller", "passe"], ["venir", "passe"], ["arriver", "passe"]],
};
const REFL = [["me", "mə"], ["te", "tə"], ["se", "sə"], ["nous", "nu"], ["vous", "vu"], ["se", "sə"]];
const LABEL = { present: "présent", passe: "passé composé", proche: "futur proche" };
// the verb a lesson's examples conjugate (for the panel's « Conjuguer » button)
const VERB_OF = { etre: "être", avoir: "avoir", "verbes-er": "parler", venir: "venir", "pc-avoir": "manger", "pc-etre": "aller" };


export default async function Page({ params }) {
  const { id } = await params;
  const l = lessonById(id);
  if (!l) notFound();
  const verb = VERB_OF[id];
  const item = (e, k) => exampleItem(e, k, { title: l.title, verb });
  const rules = (RULES[id] || l.rules.map(r => ({ ...r, ex: [] }))).map((r, i) => ({ fr: r.fr, en: r.en, ex: r.ex.map((e, j) => item(e, `${i}.${j}`)) }));
  const tables = (TABLES[id] || []).map(([v, t]) => {
    const refl = v.startsWith("se ");                         // se lever: the Dictionnaire has lever, the strip adds me, te, se…
    const c = conjugation(refl ? v.slice(3) : v);
    if (!c) return null;
    const forms = t === "proche" ? futurProche(c) : allTenses(c)[t];
    return { verb: v, dict: c.verb, title: `${v} · ${LABEL[t]}`,
             forms: refl ? forms.map((f, n) => f && [`${REFL[n][0]} ${f[0]}`, `${REFL[n][1]} ${f[1]}`]) : forms };
  }).filter(Boolean);
  const recall = (RECALL[id] || l.examples).map(e => ({ ...e, plain: plain(e.fr) }));
  const nav = LESSONS.map(x => ({ id: x.id, title: x.title, unit: x.unit, room: x.room }));

  return (
    <PageShell wide>
      <LeconView lesson={{ id: l.id, title: l.title, gist: l.gist, unit: l.unit, sound: l.sound, trap: l.trap, seeIn: l.seeIn, table: l.table }}
                 room={roomById(l.room)} rules={rules} tables={tables} recall={recall} erreurs={ERREURS[id] || []} nav={nav} />
    </PageShell>
  );
}
