/* Wraps every page: the centred column with the menu on top.
   <PageShell>…</PageShell>        normal width (860px)
   <PageShell wide>…</PageShell>   wide pages like Vocabulaire (1080px)     */
import TopNav from "./TopNav";

export default function PageShell({ wide = false, className = "", children }) {
  return (
    <main className={`app home-main ${wide ? "vwide" : ""} ${className}`.replace(/\s+/g, " ").trim()}>
      <TopNav />
      {children}
    </main>
  );
}
