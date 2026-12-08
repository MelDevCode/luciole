/* A round illustrated icon with its day twin.
   <ThemeIcon src="/img/icons/phonetique.png" className="ico-img" width={256} height={256} />
   renders the night drawing (src) and the "dawn" day drawing (/img/icons/jour/…, same name).
   ThemeIcon.module.css hides the one that doesn't match <html data-theme>.
   Without the day theme the night icon is always the one shown.                */
import Image from "next/image";
import styles from "./ThemeIcon.module.css";

export default function ThemeIcon({ src, className = "", alt = "", ...rest }) {
  const day = src.replace("/img/icons/", "/img/icons/jour/");
  return (
    <>
      <Image className={`${className} ${styles.nuit}`} src={src} alt={alt} {...rest} />
      <Image className={`${className} ${styles.jour}`} src={day} alt="" aria-hidden="true" {...rest} />
    </>
  );
}
