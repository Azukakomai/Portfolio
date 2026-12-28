import { brand, footer, site } from "@/lib/content";
import styles from "./Footer.module.css";

// The footer waits under the page (sticky to the bottom) and is uncovered as the white section scrolls away.
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <p>
          {footer.left[0]}
          <br />
          {footer.left[1]}
        </p>
        <a
          className={styles.markLink}
          href="#top"
          aria-label={`${brand.name} — back to top`}
        >
          <img
            className={styles.mark}
            src="/mark.svg"
            alt=""
            width="45"
            height="34"
          />
        </a>
        <p className={styles.end}>
          <a href={site.links.github} target="_blank" rel="noreferrer">
            {footer.right[0]}
          </a>
          <br />
          {footer.right[1]}
        </p>
      </div>
      <img
        className={styles.wordmark}
        src="/azka-wordmark.svg"
        alt={brand.word}
        width="1481"
        height="366"
      />
    </footer>
  );
}
