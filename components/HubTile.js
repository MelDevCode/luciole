/* A big tile on a hub page (Apprendre, Outils, Mon carnet, Les sons…).
   <HubTile t={{ href, color, icon, step?, title, text, soon? }} />
   A tile without `href` shows « bientôt » and isn't a link.
   In `text`, the liaison ‿ and enchaînement ⁀ marks get their colours.   */
import Link from "next/link";
import Image from "next/image";
import ThemeIcon from "@/components/ThemeIcon";
import Meli from "@/components/Meli";

/* Colours the liaison ‿ and enchaînement ⁀ marks in a tile's subtext */
function withLinks(text) {
  return text.split(/([‿⁀])/).map((part, i) =>
    part === "‿" ? <span key={i} className="lz">‿</span>
    : part === "⁀" ? <span key={i} className="enc">⁀</span>
    : part);
}

function TileContent({ t }) {
  return (
    <>
      {t.thumb ? <Image className="thumb" src={t.thumb} width={240} height={165} alt="" />
        : t.icon ? <ThemeIcon className="ico-img" src={t.icon} width={256} height={256} alt="" />
        : t.pose ? <Meli pose={t.pose} className="tile-meli" />
        : <span className="ico" aria-hidden="true">{t.emoji}</span>}
      <span>
        {t.step && <em className="tile-step">{t.step}</em>}
        <b>{t.title}{!t.href && <span className="soon">bientôt</span>}</b>
        <small>{withLinks(t.text)}</small>
      </span>
    </>
  );
}

export default function HubTile({ t, featured = false }) {
  const cls = `tile ${t.color ?? ""} ${featured ? "featured" : ""}`.trim();
  const inner = <TileContent t={t} />;
  return t.href
    ? <Link className={cls} href={t.href}>{inner}</Link>
    : <div className={cls} aria-disabled="true">{inner}</div>;
}
