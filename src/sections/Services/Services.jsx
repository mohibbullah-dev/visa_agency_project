import Reveal from "../../components/ui/Reveal";
import { useLanguage } from "../../i18n/LanguageContext.jsx";
import styles from "./Services.module.css";

const variantClass = {
  tourist: styles.cardTourist,
  student: styles.cardStudent,
  business: styles.cardBusiness,
  work: styles.cardWork,
  express: styles.cardExpress,
};

export default function Services() {
  const { bundle } = useLanguage();
  const cards = bundle.services.cards ?? [];

  return (
    <section id="services" className={styles.bentoSection}>
      <Reveal>
        <div className={styles.sectionHeader}>
          <span className={styles.tagline}>{bundle.services.tagline}</span>
          <h2 className={styles.heading}>{bundle.services.heading}</h2>
          <p className={styles.lede}>{bundle.services.lede}</p>
        </div>
      </Reveal>

      <div className={styles.bentoGrid}>
        {cards.map((card, i) => (
          <Reveal
            key={card.key}
            delay={i * 70}
            className={`${styles.revealCell} ${variantClass[card.key]}`}
          >
            <article
              className={`${styles.bentoCard} ${card.key === "student" ? styles.studentTheme : ""} ${card.key === "express" ? styles.expressTheme : ""}`.trim()}
            >
              <span className={styles.cardIndex} aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
