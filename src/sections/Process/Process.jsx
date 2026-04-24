import { useEffect, useRef, useState } from "react";
import Reveal from "../../components/ui/Reveal";
import { useLanguage } from "../../i18n/LanguageContext.jsx";
import styles from "./Process.module.css";

export default function Process() {
  const { bundle } = useLanguage();
  const steps = bundle.process.steps ?? [];
  const timelineRef = useRef(null);
  const wrapRefs = useRef([]);
  const [lineOn, setLineOn] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const setWrapRef = (index) => (el) => {
    wrapRefs.current[index] = el;
  };

  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLineOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const nodes = wrapRefs.current.filter(Boolean);
    if (!nodes.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible?.target) return;
        const idx = nodes.indexOf(visible.target);
        if (idx >= 0) setActiveStep(idx);
      },
      { threshold: [0.2, 0.35, 0.5], rootMargin: "0px 0px -22% 0px" },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [steps.length]);

  return (
    <section id="process" className={styles.processSection}>
      <div className={styles.glow} aria-hidden />
      <div className={styles.rail} aria-hidden />
      <div className={styles.container}>
        <Reveal>
          <div className={styles.intro}>
            <span className={styles.tagline}>{bundle.process.tagline}</span>
            <h2 className={styles.heading}>{bundle.process.heading}</h2>
            <p className={styles.lede}>{bundle.process.lede}</p>
          </div>
        </Reveal>

        <div
          ref={timelineRef}
          className={`${styles.timeline} ${lineOn ? styles.timelineVisible : ""}`}
        >
          {steps.map((step, i) => (
            <Reveal key={`step-${step.n}`} delay={i * 90}>
              <div
                ref={setWrapRef(i)}
                className={`${styles.stepWrap} ${activeStep === i ? styles.stepWrapActive : ""}`}
              >
                <div className={styles.step}>
                  <div className={styles.stepNum}>{step.n}</div>
                  <h4>{step.title}</h4>
                  <p>{step.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
