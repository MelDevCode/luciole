"use client";
/* « ✓ faite » on a lesson tile, once its Trouve l'erreur is finished */
import { useFaite } from "./faites";

export default function Faite({ id, className }) {
  return useFaite(id) ? <span className={className}>✓ faite</span> : null;
}
