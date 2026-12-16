/* A round illustrated icon with its day twin.
   <ThemeIcon src="/img/icons/phonetique.png" className="ico-img" width={256} height={256} />
   renders the night drawing (src) and the "dawn" day drawing (/img/icons/jour/…, same name).
   ThemeIcon.module.css hides the one that doesn't match <html data-theme>.
   Without the day theme the night icon is always the one shown.
   Pass day="…" to name the day file yourself (vocabulary icons), or day="" when there is none. */
import Image from "next/image";
import styles from "./ThemeIcon.module.css";

export default function ThemeIcon({ src, day, className = "", alt = "", ...rest }) {
  if (day === undefined) day = src.replace("/img/icons/", "/img/icons/jour/");
  if (!day) return <Image className={className || undefined} src={src} alt={alt} {...rest} />;
  // The hidden twin is display:none, so screen readers only ever meet one alt.
  return (
    <>
      <Image className={`${className} ${styles.nuit}`} src={src} alt={alt} {...rest} />
      <Image className={`${className} ${styles.jour}`} src={day} alt={alt} {...rest} />
    </>
  );
}
