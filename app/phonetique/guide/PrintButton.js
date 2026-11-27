"use client";
/* 🖨️ opens the browser's print dialog (print, or "Save as PDF"). */
import styles from "./guide.module.css";

export default function PrintButton() {
  return (
    <button type="button" className={styles.print} onClick={() => window.print()}>
      🖨️ Imprimer / PDF
    </button>
  );
}
