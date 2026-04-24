import Reveal from "../../components/ui/Reveal";
import { useLanguage } from "../../i18n/LanguageContext.jsx";
import styles from "./Pricing.module.css";

export default function Pricing() {
  const { bundle } = useLanguage();
  const plans = bundle.pricing.plans ?? [];

  return (
    <section id="pricing" className={styles.pricingSection}>
      <div className={styles.ambient} aria-hidden />
      <div className={styles.container}>
        <Reveal>
          <div className={styles.sectionHeader}>
            <span className={styles.tagline}>{bundle.pricing.tagline}</span>
            <h2 className={styles.heading}>{bundle.pricing.heading}</h2>
            <p className={styles.lede}>{bundle.pricing.lede}</p>
          </div>
        </Reveal>

        <div className={styles.pricingGrid}>
          {plans.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 75}>
              <article
                className={`${styles.priceCard} ${plan.featured ? styles.featured : ""}`}
              >
                {plan.featured ? (
                  <div className={styles.featuredGlow} aria-hidden />
                ) : null}
                {plan.featured ? (
                  <div className={styles.priceBadge}>
                    {bundle.pricing.popularBadge}
                  </div>
                ) : null}

                <span className={styles.planTag}>{plan.tag}</span>
                <h3>{plan.title}</h3>

                <div className={styles.priceAmount}>
                  <sup>৳</sup>
                  {plan.price}
                </div>
                <div className={styles.priceDuration}>{plan.duration}</div>

                <ul className={styles.featureList}>
                  {plan.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`btn ${plan.featured ? "btn-primary" : "btn-outline"} ${styles.cta}`}
                >
                  {bundle.pricing.cta}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
