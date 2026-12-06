/* Phonétique → Transcrire (/phonetique/transcription)
   Type any French text: Luciole writes it in IPA, with the liaisons,
   enchaînements and silent letters, and explains each one.               */
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";
import Transcription from "./Transcription";

export const metadata = { title: "Transcrire en API" };

// ?text=… opens the page with that text (the translator links here)
export default async function TranscriptionPage({ searchParams }) {
  const { text } = await searchParams;
  return (
    <PageShell wide>
      <div className="page-head">
        <div>
          <h1 className="page-title">Transcrire en API</h1>
          <p className="page-lede">Écris en français : Luciole l&apos;écrit en API, avec les liaisons et les lettres muettes.</p>
        </div>
        <Meli pose="loupe" priority />
      </div>
      <Transcription initial={typeof text === "string" ? text.slice(0, 5000) : ""} />
    </PageShell>
  );
}
