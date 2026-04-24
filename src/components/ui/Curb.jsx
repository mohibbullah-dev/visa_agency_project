import styles from "./Curb.module.css";

const FILL = {
  obsidian: "var(--bg-obsidian)",
  surface: "var(--bg-surface)",
  alabaster: "var(--bg-alabaster)",
};

/**
 * Full-bleed curved divider. Transparent above the wave reveals the previous section;
 * filled area matches the *next* section background.
 */
export default function Curb({
  fill = "obsidian",
  flip = false,
  shadow = false,
  className = "",
}) {
  const fillValue = FILL[fill] ?? fill;
  const shadowClass =
    shadow === "strong"
      ? styles.shadowStrong
      : shadow === "soft"
        ? styles.shadow
        : "";

  return (
    <div
      className={`${styles.curb} ${flip ? styles.flip : ""} ${shadowClass} ${className}`.trim()}
      aria-hidden
    >
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          className={styles.path}
          style={{ fill: fillValue }}
          d="M0,100 L1440,100 L1440,42 C1200,88 960,12 720,48 C480,84 240,20 0,56 L0,100 Z"
        />
      </svg>
    </div>
  );
}
