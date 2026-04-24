import Reveal from "../../components/ui/Reveal";
import { useLanguage } from "../../i18n/LanguageContext.jsx";
import styles from "./FAQ.module.css";

export default function FAQ() {
  const { bundle } = useLanguage();
  const items = bundle.faq.items ?? [];

  return (
    <section id="faq" className={styles.section}>
      <div className={styles.curveTop} aria-hidden />
      <div className={styles.inner}>
        <Reveal>
          <header className={styles.header}>
            <span className={styles.tagline}>{bundle.faq.tagline}</span>
            <h2 className={styles.heading}>{bundle.faq.heading}</h2>
            <p className={styles.lede}>{bundle.faq.lede}</p>
          </header>
        </Reveal>

        <Reveal delay={80}>
          <div className={styles.list}>
            {items.map((item) => (
              <details key={item.id} className={styles.item}>
                <summary className={styles.summary}>
                  <span>{item.q}</span>
                  <span className={styles.icon} aria-hidden>
                    +
                  </span>
                </summary>
                <p className={styles.answer}>{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
