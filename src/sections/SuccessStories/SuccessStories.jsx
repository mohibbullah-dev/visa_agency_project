import { useCallback, useEffect, useId, useRef, useState } from "react";
import Reveal from "../../components/ui/Reveal";
import { useLanguage } from "../../i18n/LanguageContext.jsx";
import styles from "./SuccessStories.module.css";

function videoMime(src) {
  const s = (src || "").trim().toLowerCase();
  if (s.endsWith(".webm")) return "video/webm";
  if (s.endsWith(".ogv") || s.endsWith(".ogg")) return "video/ogg";
  return "video/mp4";
}

export default function SuccessStories() {
  const { bundle } = useLanguage();
  const cfg = bundle.successStories ?? {};
  const stories = cfg.stories ?? [];
  const headingId = useId();
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [spotlight, setSpotlight] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const safeIndex = Math.min(active, Math.max(0, stories.length - 1));
  const current = stories[safeIndex] ?? null;
  const hasVideo = Boolean(current?.videoSrc?.trim());
  const src = current?.videoSrc?.trim() ?? "";

  useEffect(() => {
    setPlaying(false);
    setSpotlight(false);
    setVideoError(false);
  }, [safeIndex]);

  const togglePlay = useCallback(() => {
    if (!current) return;
    if (hasVideo) {
      const v = videoRef.current;
      if (!v) return;
      if (playing) {
        v.pause();
        setPlaying(false);
      } else {
        setSpotlight(false);
        v.play()
          .then(() => setPlaying(true))
          .catch(() => setPlaying(false));
      }
      return;
    }
    setSpotlight((s) => !s);
  }, [current, hasVideo, playing]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnded = () => setPlaying(false);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    v.addEventListener("ended", onEnded);
    return () => {
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("ended", onEnded);
    };
  }, [current?.id, hasVideo]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.code !== "Space") return;
      if (!stageRef.current?.contains(document.activeElement)) return;
      e.preventDefault();
      togglePlay();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [togglePlay]);

  useEffect(() => {
    if (!spotlight) return;
    const onEsc = (e) => {
      if (e.key === "Escape") setSpotlight(false);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [spotlight]);

  if (!stories.length) return null;

  const posterStyle = (url) =>
    url ? { backgroundImage: `url(${url})` } : undefined;

  return (
    <section
      id="stories"
      className={styles.section}
      aria-labelledby={headingId}
    >
      <div className={styles.gridBg} aria-hidden />
      <div className={styles.vignette} aria-hidden />

      <div className={styles.inner}>
        <Reveal>
          <header className={styles.header}>
            <span className={styles.tagline}>{cfg.tagline}</span>
            <h2 id={headingId} className={styles.heading}>
              {cfg.heading}
            </h2>
            <p className={styles.lede}>{cfg.lede}</p>
          </header>
        </Reveal>

        <div className={styles.layout}>
          <div className={styles.stageCol}>
            <div
              ref={stageRef}
              className={`${styles.stage} ${hasVideo && playing ? styles.stagePlaying : ""}`}
              tabIndex={0}
              role="group"
              aria-label={current?.name ?? cfg.heading}
            >
              {hasVideo ? (
                <video
                  key={current.id}
                  ref={videoRef}
                  className={styles.video}
                  poster={current.posterUrl}
                  playsInline
                  controls={playing}
                  preload="metadata"
                  onError={() => setVideoError(true)}
                >
                  {current.videoSrcWebm?.trim() ? (
                    <source
                      src={current.videoSrcWebm.trim()}
                      type="video/webm"
                    />
                  ) : null}
                  <source src={src} type={videoMime(src)} />
                </video>
              ) : (
                <div
                  className={`${styles.posterFill} ${current?.posterUrl ? "" : styles.posterFallback}`}
                  style={posterStyle(current?.posterUrl)}
                />
              )}

              {videoError ? (
                <div className={styles.errorBanner} role="alert">
                  {cfg.videoError}
                </div>
              ) : null}

              <div className={styles.stageGrad} aria-hidden />
              <div className={styles.stageMeta}>
                <p className={styles.stageName}>{current.name}</p>
                <p className={styles.stageRole}>{current.role}</p>
                <blockquote className={styles.stageQuote}>
                  “{current.quote}”
                </blockquote>
              </div>

              {!(hasVideo && playing) ? (
                <button
                  type="button"
                  className={styles.playBtn}
                  onClick={togglePlay}
                  aria-pressed={hasVideo ? playing : spotlight}
                  aria-label={
                    hasVideo
                      ? playing
                        ? cfg.pause
                        : cfg.play
                      : spotlight
                        ? cfg.closeSpotlight
                        : cfg.play
                  }
                >
                  <span className={styles.playIcon} aria-hidden>
                    {hasVideo ? (playing ? "❚❚" : "▶") : spotlight ? "×" : "▶"}
                  </span>
                </button>
              ) : null}
            </div>

            {!hasVideo && spotlight && current?.highlights?.length ? (
              <div className={styles.spotlight}>
                <p className={styles.spotlightTitle}>{cfg.transcript}</p>
                <ul className={styles.spotlightList}>
                  {current.highlights.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
                <a href="#contact" className={styles.spotlightCta}>
                  {cfg.contactCta}
                </a>
              </div>
            ) : null}

            {cfg.filmedNote ? (
              <p className={styles.filmedNote}>{cfg.filmedNote}</p>
            ) : null}
          </div>

          <aside className={styles.playlist} aria-label={cfg.playlistLabel}>
            <ul className={styles.playlistUl}>
              {stories.map((s, i) => (
                <li key={s.id}>
                  <button
                    type="button"
                    className={`${styles.storyBtn} ${i === safeIndex ? styles.storyBtnActive : ""}`}
                    onClick={() => setActive(i)}
                    aria-current={i === safeIndex ? "true" : undefined}
                  >
                    <span
                      className={`${styles.storyThumb} ${s.posterUrl ? "" : styles.storyThumbFallback}`}
                      style={posterStyle(s.posterUrl)}
                    />
                    <span className={styles.storyText}>
                      <span className={styles.storyName}>{s.name}</span>
                      <span className={styles.storyRole}>{s.role}</span>
                      <span className={styles.storyWatch}>
                        {cfg.watch}
                        {!s.videoSrc?.trim() ? ` · ${cfg.textStory}` : ""}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
