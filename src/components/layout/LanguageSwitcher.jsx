import { LANGS, useLanguage } from "../../i18n/LanguageContext.jsx";
import styles from "./LanguageSwitcher.module.css";

export default function LanguageSwitcher({ compact = false }) {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={`${styles.wrap} ${compact ? styles.compact : ""}`}
      role="group"
      aria-label="Language"
    >
      {LANGS.map((lang) => (
        <button
          key={lang.id}
          type="button"
          className={`${styles.btn} ${language === lang.id ? styles.active : ""}`}
          onClick={() => setLanguage(lang.id)}
          aria-pressed={language === lang.id}
          title={lang.label}
        >
          <span className={styles.short}>{lang.short}</span>
          {!compact ? (
            <span className={styles.full}>{lang.label}</span>
          ) : null}
        </button>
      ))}
    </div>
  );
}
