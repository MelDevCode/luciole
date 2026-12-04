/* Les consonnes → /phonetique/consonnes  (page frame; the content is in Consonnes.js) */
import PageShell from "@/components/PageShell";
import Consonnes from "./Consonnes";

export const metadata = { title: "Les consonnes" };

export default function ConsonnesPage() {
  return (
    <PageShell wide>
      <Consonnes />
    </PageShell>
  );
}
