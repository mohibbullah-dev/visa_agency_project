import { useEffect, useId, useRef, useState } from "react";
import { useLanguage } from "../../i18n/LanguageContext.jsx";
import LanguageSwitcher from "./LanguageSwitcher.jsx";
import styles from "./Navbar.module.css";

const NAV_PRIMARY = [
  { href: "#services", key: "services" },
  { href: "#desk", key: "desk" },
  { href: "#visas", key: "visas" },
  { href: "#process", key: "process" },
  { href: "#pricing", key: "pricing" },
];

const NAV_MORE = [
  { href: "#trust", key: "trust" },
  { href: "#stories", key: "stories" },
  { href: "#reviews", key: "reviews" },
  { href: "#faq", key: "faq" },
];

const NAV_DRAWER = [...NAV_PRIMARY, ...NAV_MORE];

export default function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreWrapRef = useRef(null);
  const moreMenuId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!moreOpen) return;
    const onScroll = () => setMoreOpen(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [moreOpen]);

  useEffect(() => {
    if (!moreOpen) return;
    const onDoc = (e) => {
      const w = moreWrapRef.current;
      if (w && !w.contains(e.target)) setMoreOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setMoreOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [moreOpen]);

  return (
    <>
      <header className={styles.header}>
        <nav
          className={`${styles.nav} ${scrolled ? styles.navScrolled : ""}`}
          aria-label="Primary"
        >
          <a href="#home" className={styles.brand}>
            <span className={styles.brandMark} aria-hidden>
              ✦
            </span>
            <span className={styles.brandText}>{t("nav.brand")}</span>
          </a>

          <ul className={styles.links}>
            {NAV_PRIMARY.map(({ href, key }) => (
              <li key={href}>
                <a href={href} className={styles.link}>
                  {t(`nav.links.${key}`)}
                </a>
              </li>
            ))}
            <li className={styles.dropdown} ref={moreWrapRef}>
              <button
                type="button"
                id={`${moreMenuId}-btn`}
                className={`${styles.link} ${styles.dropdownBtn}`}
                aria-expanded={moreOpen}
                aria-haspopup="true"
                aria-controls={moreMenuId}
                aria-label={t("nav.moreAria")}
                onClick={() => setMoreOpen((v) => !v)}
              >
                <span>{t("nav.more")}</span>
                <span
                  className={`${styles.dropdownChevron} ${moreOpen ? styles.dropdownChevronOpen : ""}`}
                  aria-hidden
                />
              </button>
              <div
                id={moreMenuId}
                className={`${styles.dropdownPanel} ${moreOpen ? styles.dropdownPanelOpen : ""}`}
                role="menu"
                aria-labelledby={`${moreMenuId}-btn`}
                aria-hidden={!moreOpen}
                inert={!moreOpen}
              >
                <ul className={styles.dropdownList}>
                  {NAV_MORE.map(({ href, key }) => (
                    <li key={href} role="none">
                      <a
                        role="menuitem"
                        href={href}
                        className={styles.dropdownLink}
                        onClick={() => setMoreOpen(false)}
                      >
                        {t(`nav.links.${key}`)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ul>

          <div className={styles.actions}>
            <LanguageSwitcher compact />
            <a href="#contact" className={`btn btn-primary ${styles.cta}`}>
              {t("nav.cta")}
            </a>
            <button
              type="button"
              className={`${styles.menuBtn} ${open ? styles.menuBtnOpen : ""}`}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              <span className={styles.srOnly}>{t("nav.menu")}</span>
              <span className={styles.menuBar} />
              <span className={styles.menuBar} />
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-nav"
        className={`${styles.drawer} ${open ? styles.drawerOpen : ""}`}
        aria-hidden={!open}
      >
        <div className={styles.drawerLang}>
          <LanguageSwitcher />
        </div>
        <ul className={styles.drawerList}>
          {NAV_DRAWER.map(({ href, key }, i) => (
            <li
              key={href}
              className={styles.drawerItem}
              style={{ "--i": i }}
            >
              <a
                href={href}
                className={styles.drawerLink}
                onClick={() => setOpen(false)}
              >
                {t(`nav.links.${key}`)}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className={`btn btn-primary ${styles.drawerCta}`}
          onClick={() => setOpen(false)}
        >
          {t("nav.cta")}
        </a>
      </div>
      {open ? (
        <button
          type="button"
          className={styles.backdrop}
          aria-label={t("nav.closeMenu")}
          onClick={() => setOpen(false)}
        />
      ) : null}
    </>
  );
}
