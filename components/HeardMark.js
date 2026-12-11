"use client";
/* A small ♪ after a word you have already listened to (see lib/heard.js) */
import { heardKey, useHeard } from "@/lib/heard";

export default function HeardMark({ word, className = "" }) {
  const heard = useHeard();
  if (!heard.has(heardKey(word))) return null;
  return (
    <span className={`heard ${className}`} title="Déjà écouté">
      <span aria-hidden="true">♪</span><span className="sr">, déjà écouté</span>
    </span>
  );
}
