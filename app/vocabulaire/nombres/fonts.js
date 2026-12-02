/* The playful font of the Nombres theme, loaded only on the Vocabulaire page
   (not in the root layout). Fredoka: rounded, friendly. */
import { Fredoka } from "next/font/google";

export const fredoka = Fredoka({ weight: ["500", "600", "700"], subsets: ["latin"], variable: "--font-fredoka", display: "swap" });
