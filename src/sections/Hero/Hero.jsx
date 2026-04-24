import styles from "./Hero.module.css";
import { useLanguage } from "../../i18n/LanguageContext.jsx";

export default function Hero() {
  const { t, bundle } = useLanguage();
  const stats = bundle.hero.stats ?? [];
  const prefix = t("hero.titleAccentPrefix");

  return (
    <section className={styles.hero} id="home">
      <div className={styles.bg} aria-hidden>
        <div className={styles.mesh} />
        <div className={styles.orb} />
        <div className={styles.orbSecondary} />
        <div className={styles.arc} />
        <div className={styles.grid} />
        <div className={styles.grain} />
      </div>

      <div className={styles.shell}>
        <div className={styles.copy}>
          <div className={`${styles.metaRow} ${styles.animateIn}`}>
            <span className={styles.metaLoc}>{t("hero.metaLoc")}</span>
            <span className={styles.metaDot} aria-hidden>
              ·
            </span>
            <span className={styles.metaSince}>{t("hero.metaSince")}</span>
            <span className={styles.metaBadge}>{t("hero.metaBadge")}</span>
          </div>

          <span className={`${styles.tagline} ${styles.animateIn} ${styles.delay05}`}>
            {t("hero.tagline")}
          </span>

          <h1 className={`${styles.titleBlock} ${styles.animateIn} ${styles.delay1}`}>
            <span className={styles.titleLine}>{t("hero.titleLine")}</span>
            <span className={styles.titleAccent}>
              {prefix ? <span className={styles.titlePrefix}>{prefix}</span> : null}
              <i className={styles.accent}>{t("hero.accentWord")}</i>
            </span>
          </h1>

          <p
            className={`${styles.heroSubtitle} ${styles.animateIn} ${styles.delay2}`}
          >
            {t("hero.subtitle")}
          </p>

          <div
            className={`${styles.actions} ${styles.animateIn} ${styles.delay3}`}
          >
            <a href="#contact" className="btn btn-primary">
              {t("hero.ctaPrimary")}
            </a>
            <a href="#visas" className="btn btn-outline">
              {t("hero.ctaSecondary")}
            </a>
          </div>

          <dl className={`${styles.statRow} ${styles.animateIn} ${styles.delay4}`}>
            {stats.map((s) => (
              <div key={s.id} className={styles.stat}>
                <dt className={styles.statLabel}>{s.label}</dt>
                <dd className={styles.statValue}>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={`${styles.visual} ${styles.animateIn} ${styles.delay45}`}>
          <div className={styles.visualRing} aria-hidden />
          <div className={styles.docStack}>
            <div className={`${styles.docCard} ${styles.docBack}`} aria-hidden />
            <div className={`${styles.docCard} ${styles.docMid}`} aria-hidden />
            <div className={styles.docFront}>
              <div className={styles.docHeader}>
                <span className={styles.docChip}>{t("hero.docChip")}</span>
                <span className={styles.docId}>{t("hero.docId")}</span>
              </div>
              <div className={styles.docBody}>
                <span className={styles.docLabel}>{t("hero.docStatusLabel")}</span>
                <span className={styles.docStatus}>{t("hero.docStatus")}</span>
                <div className={styles.docBar} />
                <div className={styles.docBarShort} />
              </div>
              <div className={styles.docSeal} aria-hidden>
                <span>✦</span>
              </div>
              <div className={styles.scanSweep} aria-hidden />
            </div>
          </div>
          <div className={styles.visualCaption}>
            <span className={styles.captionKicker}>{t("hero.captionKicker")}</span>
            <span className={styles.captionText}>{t("hero.captionText")}</span>
          </div>
        </div>
      </div>

      <a
        href="#desk"
        className={styles.scrollCue}
        aria-label={t("hero.scrollAria")}
      >
        <span className={styles.scrollLine} />
        <span className={styles.scrollText}>{t("hero.scrollText")}</span>
      </a>
    </section>
  );
}
