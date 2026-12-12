/* Luciole · what Méli says on the home page: the wish that fits the moment,
   « Bon week-end, Melissa ! ». A little pragmatics every day: WHEN do the
   French say what? The first wish that matches wins (see greetingFor).
   Safe on server and browser.                                             */

export const GREETINGS = {
  noel:      { fr: "Joyeux Noël",     pose: "noel" },     // Dec 24–25
  annee:     { fr: "Bonne année",     pose: "joie" },     // Jan 1–15
  nuit:      { fr: "Bonne nuit",      pose: "sommeil" },  // 11 pm – 5 am
  weekend:   { fr: "Bon week-end",    pose: "joie" },     // Friday from 2 pm, Saturday
  dimanche:  { fr: "Bon dimanche",    pose: "cafe" },     // Sunday
  semaine:   { fr: "Bonne semaine",   pose: "marche" },   // Monday morning
  journee:   { fr: "Bonne journée",   pose: "bonjour" },  // other mornings
  apresmidi: { fr: "Bon après-midi",  pose: "cafe" },     // noon – 6 pm
  soiree:    { fr: "Bonne soirée",    pose: "repos" },    // 6 pm – 11 pm
};

/** Which wish for this moment (your computer's clock) */
export function greetingFor(d = new Date()) {
  const m = d.getMonth() + 1, day = d.getDate(), h = d.getHours(), wd = d.getDay();   // wd: 0 = Sunday
  if (m === 12 && (day === 24 || day === 25)) return "noel";
  if (m === 1 && day <= 15) return "annee";
  if (h >= 23 || h < 5) return "nuit";
  if ((wd === 5 && h >= 14) || wd === 6) return "weekend";
  if (wd === 0) return "dimanche";
  if (wd === 1 && h < 12) return "semaine";
  if (h < 12) return "journee";
  if (h < 18) return "apresmidi";
  return "soiree";
}
