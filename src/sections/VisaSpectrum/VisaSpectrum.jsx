import Reveal from "../../components/ui/Reveal";
import { useLanguage } from "../../i18n/LanguageContext.jsx";
import styles from "./VisaSpectrum.module.css";

export default function VisaSpectrum() {
  const { bundle } = useLanguage();
  const cards = bundle.visaSpectrum.cards ?? [];

  return (
    <section id="visas" className={styles.section}>
      <div className={styles.topGlow} aria-hidden />
      <div className={styles.inner}>
        <Reveal>
          <header className={styles.header}>
            <span className={styles.eyebrow}>{bundle.visaSpectrum.eyebrow}</span>
            <div className={styles.headRow}>
              <h2 className={styles.title}>{bundle.visaSpectrum.title}</h2>
              <p className={styles.intro}>{bundle.visaSpectrum.intro}</p>
            </div>
          </header>
        </Reveal>

        <Reveal delay={100}>
          <div className={styles.trackWrap}>
            <div className={styles.fadeLeft} aria-hidden />
            <div className={styles.fadeRight} aria-hidden />
            <ul className={styles.track} role="list">
              {cards.map((v) => (
                <li key={v.id} className={styles.card}>
                  <span className={styles.code}>{v.code}</span>
                  <span className={styles.name}>{v.name}</span>
                  <p className={styles.note}>{v.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={180}>
          <div className={styles.bottom}>
            <a href="#services" className={styles.link}>
              {bundle.visaSpectrum.link}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
