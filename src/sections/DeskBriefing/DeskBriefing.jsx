import Reveal from "../../components/ui/Reveal";
import { useLanguage } from "../../i18n/LanguageContext.jsx";
import styles from "./DeskBriefing.module.css";

export default function DeskBriefing() {
  const { bundle } = useLanguage();
  const items = bundle.desk.items ?? [];

  return (
    <section id="desk" className={styles.section}>
      <div className={styles.noise} aria-hidden />
      <div className={styles.inner}>
        <Reveal>
          <header className={styles.header}>
            <span className={styles.eyebrow}>{bundle.desk.eyebrow}</span>
            <h2 className={styles.title}>{bundle.desk.title}</h2>
          </header>
        </Reveal>

        <div className={styles.grid}>
          {items.map((item, i) => (
            <Reveal key={item.id} delay={80 + i * 70}>
              <article className={styles.card}>
                <span className={styles.tag}>{item.tag}</span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardBody}>{item.body}</p>
                <span className={styles.corner} aria-hidden />
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={320}>
          <p className={styles.footnote}>
            {bundle.desk.footnotePrefix}{" "}
            <a href="#faq" className={styles.footLink}>
              {bundle.desk.faqLink}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
