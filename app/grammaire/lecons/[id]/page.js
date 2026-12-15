/* /grammaire/lecons/[id] · one grammar lesson, in the Les mots layout:
   the lessons in the side menu, each rule followed by its examples as word rows
   (French + IPA + English + 🔊; a click opens the word panel: Je sais / À revoir,
   a note, + Liste), the verb's conjugation table from the Dictionnaire, then the
   recall. Server: the IPA and the conjugation tables are computed here.        */
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import { conjugation } from "@/lib/dictionnaire/engine";
import { allTenses, futurProche } from "@/lib/dictionnaire/tenses";
import { LESSONS, RULES, RECALL, lessonById, roomById } from "../data";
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
  "etre": [["être", "present"]], "avoir": [["avoir", "present"]], "verbes-er": [["parler", "present"]],
  "aller-faire-prendre": [["aller", "present"], ["faire", "present"], ["prendre", "present"]],
  "venir": [["venir", "present"]], "passe-recent": [["venir", "present"]], "futur-proche": [["jouer", "proche"]],
  "modaux": [["pouvoir", "present"], ["vouloir", "present"], ["devoir", "present"], ["savoir", "present"]],
  "il-faut": [["falloir", "present"]], "pc-avoir": [["manger", "passe"]], "pc-etre": [["aller", "passe"]],
};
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
    const c = conjugation(v);
    if (!c) return null;
    return { verb: v, title: `${v} · ${LABEL[t]}`, forms: t === "proche" ? futurProche(c) : allTenses(c)[t] };
  }).filter(Boolean);
  const recall = (RECALL[id] || l.examples).map(e => ({ ...e, plain: plain(e.fr) }));
  const nav = LESSONS.map(x => ({ id: x.id, title: x.title, unit: x.unit, room: x.room }));

  return (
    <PageShell wide>
      <LeconView lesson={{ id: l.id, title: l.title, gist: l.gist, unit: l.unit, sound: l.sound, trap: l.trap, seeIn: l.seeIn, table: l.table }}
                 room={roomById(l.room)} rules={rules} tables={tables} recall={recall} nav={nav} />
    </PageShell>
  );
}
