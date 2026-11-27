/* Root layout: wraps EVERY page of Luciole.
   - loads the three fonts once (next/font downloads them at build time and
     serves them from your own site: no request to Google when you browse)
   - imports the global Heure bleue styles
   - draws the sky ambience behind all pages                                 */
import { Zen_Maru_Gothic, Cormorant_Garamond, Gentium_Book_Plus } from "next/font/google";
import Ambiance from "@/components/Ambiance";
import "./globals.css";

const zen = Zen_Maru_Gothic({
  weight: ["400", "500", "700"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-zen",
  display: "swap",
});
const cormorant = Cormorant_Garamond({
  weight: ["500", "600"],
  style: ["italic"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-cormorant",
  display: "swap",
});
const gentium = Gentium_Book_Plus({        // the IPA font
  weight: ["400", "700"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-gentium",
  display: "swap",
});

export const metadata = {
  title: { default: "Luciole", template: "%s · Luciole" },
  description: "Mon carnet de français : phonétique, vocabulaire, grammaire et dictionnaire, toujours avec l'API.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${zen.variable} ${cormorant.variable} ${gentium.variable}`}>
      {/* suppressHydrationWarning: browser extensions (e.g. Grammarly in Edge) add their own
          attributes to <body> before React loads. This only silences that one warning,
          for <body> itself, not for anything inside it. */}
      <body suppressHydrationWarning>
        <Ambiance />
        {children}
      </body>
    </html>
  );
}
