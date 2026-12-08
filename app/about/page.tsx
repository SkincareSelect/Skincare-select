import Link from "next/link";
import { createPageMetadata } from "@/app/lib/seo";
import styles from "./about.module.css";

export const metadata = createPageMetadata(
  "About Zhurie & Co | Zambian Lifestyle Retail",
  "Meet Zhurie & Co, a premium lifestyle retail brand in Zambia. Discover our philosophy, considered collections and customer experience at zhurieandco.shop.",
  "/about",
);

export default function AboutPage() {
  return (
    <article className={styles.about} aria-labelledby="about-title">
      <header className={styles.header}>
        <p className={styles.eyebrow}>About Zhurie &amp; Co</p>
        <p className={styles.edition}>Our perspective</p>
      </header>

      <section className={styles.story}>
        <div className={styles.titleBlock}>
          <p className={styles.sectionLabel}>A Zambian lifestyle retail brand</p>
          <h1 className={styles.title} id="about-title">
            A life,
            <br />
            <em>well curated.</em>
          </h1>
          <span className={styles.rule} aria-hidden="true" />
        </div>

        <div className={styles.copy}>
          <p className={styles.lead}>
            Zhurie &amp; Co is a premium lifestyle retail brand in Zambia, guided by our philosophy: A Life, Well Curated.
          </p>
          <p>
            Our considered collections bring together fashion, fragrances, beauty, accessories, home and everyday
            essentials. Each piece is selected to complement modern living, with care given to both the products we
            offer and the experience of discovering them.
          </p>
          <p>
            Based in Zambia, Zhurie &amp; Co welcomes customers to shop online at{" "}
            <Link href="/" className="underline underline-offset-4">
              zhurieandco.shop
            </Link>
            . We aim to make thoughtful shopping feel clear, personal and considered, with customer care and delivery
            available across Zambia.
          </p>
          <p>We believe that the things we choose should reflect who we are and how we wish to live.</p>
        </div>
      </section>

      <footer className={styles.manifesto}>
        <p className={styles.manifestoText}>
          Every detail matters.
          <br />
          Every choice tells a story.
        </p>
        <p className={styles.signature}>
          <strong>ZHURIE &amp; CO — A LIFE, WELL CURATED.</strong>
        </p>
      </footer>
    </article>
  );
}
