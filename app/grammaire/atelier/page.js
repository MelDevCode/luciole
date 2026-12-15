/* Prototype 4 · L'Atelier → /grammaire/atelier */
import PageShell from "@/components/PageShell";
import Atelier from "./Atelier";

export const metadata = { title: "Grammaire · L'Atelier" };

export default function Page() {
  return (
    <PageShell wide>
      <Atelier />
    </PageShell>
  );
}
