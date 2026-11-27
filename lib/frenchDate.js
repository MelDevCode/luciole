/* Today's date written in French AND in IPA, e.g.
   "aujourd'hui c'est jeudi 26 novembre 2026." /o.ʒuʁ.dɥi sɛ ʒø.di vɛ̃t.si nɔ.vɑ̃bʁ dø mil vɛ̃t.sis/
   Plain JavaScript, no React: easy to test and reuse anywhere. */
const WEEKDAYS = [["dimanche", "di.mɑ̃ʃ"], ["lundi", "lœ̃.di"], ["mardi", "maʁ.di"], ["mercredi", "mɛʁ.kʁə.di"],
                  ["jeudi", "ʒø.di"], ["vendredi", "vɑ̃.dʁə.di"], ["samedi", "sam.di"]];
const MONTHS = [["janvier", "ʒɑ̃.vje"], ["février", "fe.vʁi.je"], ["mars", "maʁs"], ["avril", "a.vʁil"],
                ["mai", "mɛ"], ["juin", "ʒɥɛ̃"], ["juillet", "ʒɥi.jɛ"], ["août", "ut"], ["septembre", "sɛp.tɑ̃bʁ"],
                ["octobre", "ɔk.tɔbʁ"], ["novembre", "nɔ.vɑ̃bʁ"], ["décembre", "de.sɑ̃bʁ"]];
const UNITS = ["", "œ̃", "dø", "tʁwa", "katʁ", "sɛ̃k", "sis", "sɛt", "ɥit", "nœf", "dis",
               "ɔ̃z", "duz", "tʁɛz", "ka.tɔʁz", "kɛ̃z", "sɛz", "di.sɛt", "di.zɥit", "diz.nœf"];

/* Number 1–99 in IPA. The ending changes with what follows — the dix/six rule from class:
   "final"      six → /sis/   dix → /dis/   huit → /ɥit/
   "consonant"  six → /si/    dix → /di/    huit → /ɥi/     (six novembre)
   "vowel"      six → /si.z‿/ dix → /di.z‿/ huit → /ɥi.t‿/  (six‿avril)                  */
export function numberIPA(n, next = "final") {
  const T = { 20: "vɛ̃", 30: "tʁɑ̃t", 40: "ka.ʁɑ̃t", 50: "sɛ̃.kɑ̃t", 60: "swa.sɑ̃t" };
  let ipa, lastWord;                       // lastWord = the number the spoken word ends with
  if (n < 20) { ipa = UNITS[n]; lastWord = n; }
  else if (n < 70) {
    const t = n - n % 10, u = n % 10;
    if (u === 0) { ipa = T[t]; lastWord = t; }
    else if (u === 1) { ipa = T[t].replace(/t$/, "") + ".te.œ̃"; lastWord = 1; }      // vingt‿et un, trente⁀et un
    else { ipa = (t === 20 ? "vɛ̃t" : T[t]) + "." + UNITS[u]; lastWord = u; }          // vingt-deux /vɛ̃t.dø/
  } else {                                                                              // 70–99
    const base = n < 80 ? "swa.sɑ̃t" : "ka.tʁə.vɛ̃", rest = n - (n < 80 ? 60 : 80);
    if (rest === 0) { ipa = base; lastWord = 80; }
    else if (rest === 11 && n < 80) { ipa = "swa.sɑ̃.te.ɔ̃z"; lastWord = 11; }          // soixante‿et onze
    else { ipa = base + "." + UNITS[rest]; lastWord = rest; }
  }
  if (lastWord >= 17 && lastWord <= 19) lastWord -= 10;    // dix-sept, dix-huit, dix-neuf end like 7, 8, 9

  if (next === "consonant" && [6, 8, 10].includes(lastWord)) ipa = ipa.replace(/[st]$/, "");
  if (next === "vowel") {
    if ([6, 10].includes(lastWord)) ipa = ipa.replace(/s$/, "") + ".z‿";
    else if (lastWord === 8) ipa = ipa.replace(/t$/, "") + ".t‿";
    else if ([2, 3, 80].includes(lastWord)) ipa += ".z‿";      // deux‿, trois‿, quatre-vingts‿
    else if (lastWord === 20) ipa += ".t‿";                      // vingt‿avril
    else if (lastWord === 1) ipa += ".n‿";                       // un‿
  }
  return ipa;
}

export function todayLine(d = new Date()) {
  const [wd, wdIpa] = WEEKDAYS[d.getDay()];
  const [mo, moIpa] = MONTHS[d.getMonth()];
  const day = d.getDate(), year = d.getFullYear();
  const next = /^[aeiouy]/.test(mo) ? "vowel" : "consonant";
  let dayText = String(day), dayIpa;
  if (day === 1) { dayText = "1er"; dayIpa = next === "vowel" ? "pʁə.mje.ʁ‿" : "pʁə.mje"; }
  else dayIpa = numberIPA(day, next);
  const yy = year - 2000;                                       // deux mille vingt-six
  const yearIpa = "dø mil" + (yy > 0 && yy < 100 ? " " + numberIPA(yy, "final") : "");
  const join = (a, b) => a.endsWith("‿") ? a + b : a + " " + b;
  return {
    text: `aujourd'hui c'est ${wd} ${dayText} ${mo} ${year}.`,
    ipa: `o.ʒuʁ.dɥi sɛ ${wdIpa} ` + join(dayIpa, moIpa) + ` ${yearIpa}`,
  };
}

