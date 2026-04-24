import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Reveal from "../../components/ui/Reveal";
import { useLanguage } from "../../i18n/LanguageContext.jsx";
import styles from "./Trust.module.css";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

function canAnimateStat(raw) {
  return typeof raw === "string" && /^[0-9]+(\.[0-9]+)?\+?$/.test(raw.trim());
}

function parseStat(raw) {
  const s = raw.trim();
  const plus = s.endsWith("+");
  const core = plus ? s.slice(0, -1) : s;
  if (core.includes(".")) {
    return {
      target: parseFloat(core),
      decimals: 1,
      suffix: plus ? "+" : "",
      raw: s,
    };
  }
  return {
    target: parseInt(core, 10),
    decimals: 0,
    suffix: plus ? "+" : "",
    raw: s,
  };
}

function formatStat(value, { decimals, suffix }) {
  if (decimals === 1) return `${value.toFixed(1)}${suffix}`;
  return `${Math.round(value)}${suffix}`;
}

function StatCounter({ value, label }) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);
  const parsed = useMemo(() => {
    if (!canAnimateStat(value)) return null;
    return parseStat(value);
  }, [value]);

  const [display, setDisplay] = useState(value);
  const [started, setStarted] = useState(false);

  useLayoutEffect(() => {
    if (!parsed || reduced) {
      setDisplay(value);
      return;
    }
    setDisplay(formatStat(0, parsed));
    setStarted(false);
  }, [value, parsed, reduced]);

  useEffect(() => {
    if (!parsed || reduced || !ref.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true);
      },
      { threshold: 0.35, rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [parsed, reduced]);

  useEffect(() => {
    if (!parsed || reduced || !started) return;
    const duration = 1250;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - (1 - p) ** 3;
      const cur = parsed.target * eased;
      setDisplay(formatStat(cur, parsed));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setDisplay(parsed.raw);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [parsed, started, reduced]);

  return (
    <div ref={ref} className={styles.stat}>
      <div className={styles.statValue}>{display}</div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  );
}

export default function Trust() {
  const { bundle } = useLanguage();
  const stats = bundle.trust.stats ?? [];
  const pillars = bundle.trust.pillars ?? [];

  return (
    <section id="trust" className={styles.section}>
      <div className={styles.mesh} aria-hidden />
      <div className={styles.inner}>
        <Reveal>
          <header className={styles.header}>
            <span className={styles.tagline}>{bundle.trust.tagline}</span>
            <h2 className={styles.heading}>{bundle.trust.heading}</h2>
            <p className={styles.lede}>{bundle.trust.lede}</p>
          </header>
        </Reveal>

        <div className={styles.stats}>
          {stats.map((s, i) => (
            <Reveal key={s.id} delay={i * 60}>
              <StatCounter value={s.value} label={s.label} />
            </Reveal>
          ))}
        </div>

        <div className={styles.pillars}>
          {pillars.map((p, i) => (
            <Reveal key={p.id} delay={80 + i * 70}>
              <article className={styles.pillar}>
                <span className={styles.pillarIndex} aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
