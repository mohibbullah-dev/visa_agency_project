import Reveal from "../../components/ui/Reveal";
import { useLanguage } from "../../i18n/LanguageContext.jsx";
import styles from "./Reviews.module.css";

function ReviewCard({ review, bundle }) {
  return (
    <blockquote className={styles.reviewCard}>
      <div className={styles.stars} aria-label={bundle.reviews.starAria}>
        <span className={styles.star}>★</span>
        <span className={styles.star}>★</span>
        <span className={styles.star}>★</span>
        <span className={styles.star}>★</span>
        <span className={styles.star}>★</span>
      </div>
      <p className={styles.reviewText}>{review.text}</p>
      <footer className={styles.reviewer}>
        <div className={styles.reviewerAvatar}>{review.initial}</div>
        <div className={styles.reviewerInfo}>
          <cite className={styles.reviewerName}>{review.name}</cite>
          <p className={styles.reviewerMeta}>
            {bundle.reviews.googlePrefix}
            {review.time}
          </p>
        </div>
      </footer>
    </blockquote>
  );
}

export default function Reviews() {
  const { bundle } = useLanguage();
  const list = bundle.reviews.list ?? [];
  const loop = [...list, ...list];

  return (
    <section id="reviews" className={styles.reviewsSection}>
      <div className={styles.ribbon} aria-hidden />
      <div className={styles.container}>
        <Reveal>
          <div className={styles.sectionHeader}>
            <span className={styles.tagline}>{bundle.reviews.tagline}</span>
            <h2 className={styles.heading}>{bundle.reviews.heading}</h2>
            <p className={styles.lede}>{bundle.reviews.lede}</p>
          </div>
        </Reveal>

        <div
          className={styles.marqueeViewport}
          aria-label={bundle.reviews.heading}
        >
          <div className={styles.marqueeFadeLeft} aria-hidden />
          <div className={styles.marqueeFadeRight} aria-hidden />
          <div className={styles.marqueeTrack}>
            {loop.map((review, i) => (
              <div
                key={`${review.id}-${i}`}
                className={styles.marqueeItem}
              >
                <ReviewCard review={review} bundle={bundle} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
