import { useLanguage } from "../../i18n/LanguageContext.jsx";
import styles from "./Footer.module.css";

const FOOTER_NAV = [
  { href: "#services", key: "services" },
  { href: "#desk", key: "desk" },
  { href: "#visas", key: "visas" },
  { href: "#process", key: "process" },
  { href: "#pricing", key: "pricing" },
  { href: "#trust", key: "trust" },
  { href: "#stories", key: "stories" },
  { href: "#reviews", key: "reviews" },
  { href: "#faq", key: "faq" },
  { href: "#contact", key: "contact" },
];

export default function Footer() {
  const { t, bundle } = useLanguage();
  const contact = bundle.contact ?? {};

  return (
    <footer className={styles.footer}>
      <div className={styles.topAccent} aria-hidden />
      <div className={styles.mesh} aria-hidden />

      <div className={styles.inner}>
        <div className={`${styles.col} ${styles.colBrand}`}>
          <a href="#home" className={styles.logo}>
            <span className={styles.logoMark} aria-hidden>
              ✦
            </span>
            <span className={styles.logoText}>{t("footer.brand")}</span>
          </a>
          <p className={styles.tagline}>{t("footer.tagline")}</p>
          <div className={styles.brandRule} aria-hidden />
          <p className={styles.brandMeta}>
            {[t("footer.addressLine1"), t("footer.addressLine2")].join(" · ")}
          </p>
        </div>

        <div className={`${styles.col} ${styles.colNav}`}>
          <span className={styles.label}>{t("footer.navigate")}</span>
          <nav aria-label="Footer">
            <ul className={styles.list}>
              {FOOTER_NAV.map(({ href, key }) => (
                <li key={href}>
                  <a href={href} className={styles.footerLink}>
                    <span className={styles.linkDot} aria-hidden />
                    {t(`nav.links.${key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className={`${styles.col} ${styles.colVisit}`}>
          <span className={styles.label}>{t("footer.visit")}</span>
          <div className={styles.visitCard}>
            <p className={styles.address}>
              {t("footer.addressLine1")}
              <br />
              {t("footer.addressLine2")}
            </p>
            {contact.email ? (
              <a className={styles.contactLink} href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            ) : null}
            {contact.phone ? (
              <span className={styles.contactMuted}>{contact.phone}</span>
            ) : null}
            <a href="#contact" className={styles.ctaPill}>
              {t("footer.cta")}
            </a>
          </div>
        </div>
      </div>

      <div className={styles.lower}>
        <div className={styles.bar}>
          <p className={styles.copy}>
            <span className={styles.copyYear}>© {new Date().getFullYear()}</span>
            <span className={styles.copyName}>{t("footer.copyright")}</span>
          </p>
          <div className={styles.ratingPill}>
            <span className={styles.stars} aria-hidden>
              ★★★★★
            </span>
            <span className={styles.ratingText}>{t("footer.google")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
