import Reveal from "../../components/ui/Reveal";
import { useLanguage } from "../../i18n/LanguageContext.jsx";
import styles from "./Contact.module.css";

export default function Contact() {
  const { bundle } = useLanguage();
  const vo = bundle.contact.visaOptions ?? {};

  return (
    <section id="contact" className={styles.contactSection}>
      <div className={styles.bgOrb} aria-hidden />
      <div className={styles.contactGrid}>
        <Reveal>
          <div className={styles.copy}>
            <span className={styles.tagline}>{bundle.contact.tagline}</span>
            <h2 className={styles.heading}>{bundle.contact.heading}</h2>
            <p className={styles.intro}>{bundle.contact.intro}</p>

            <div className={styles.contactInfo}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>
                  {bundle.contact.labels.address}
                </span>
                <span className={styles.infoValue}>{bundle.contact.address}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>
                  {bundle.contact.labels.whatsapp}
                </span>
                <span className={styles.infoValue}>{bundle.contact.phone}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>
                  {bundle.contact.labels.email}
                </span>
                <span className={styles.infoValue}>{bundle.contact.email}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>
                  {bundle.contact.labels.officeHours}
                </span>
                <span className={styles.infoValue}>{bundle.contact.hours}</span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className={styles.contactFormWrapper}>
            <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="firstName">{bundle.contact.firstName}</label>
                  <input
                    id="firstName"
                    type="text"
                    className={styles.formControl}
                    required
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="phone">{bundle.contact.phoneLabel}</label>
                  <input
                    id="phone"
                    type="tel"
                    className={styles.formControl}
                    required
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="visaType">{bundle.contact.visaType}</label>
                <select
                  id="visaType"
                  className={styles.formControl}
                  required
                  defaultValue="tourist"
                >
                  <option value="tourist">{vo.tourist}</option>
                  <option value="student">{vo.student}</option>
                  <option value="business">{vo.business}</option>
                  <option value="work">{vo.work}</option>
                  <option value="other">{vo.other}</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">{bundle.contact.message}</label>
                <textarea
                  id="message"
                  className={styles.formControl}
                  placeholder={bundle.contact.messagePh}
                  rows={4}
                />
              </div>

              <button type="submit" className={`btn btn-primary ${styles.submit}`}>
                {bundle.contact.submit}
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
