import { services, servicesIntro } from '@/content/site';
import styles from './Services.module.css';

export function Services() {
  return (
    <section id="services" className={styles.section} aria-labelledby="services-heading">
      <div className={`container ${styles.inner}`}>
        <div className={styles.intro}>
          <h2 id="services-heading">{servicesIntro.heading}</h2>
          <p>{servicesIntro.body}</p>
        </div>
        <ul className={styles.index}>
          {services.map((s) => (
            <li key={s.id} className={styles.row}>
              <span className={styles.shard} aria-hidden="true" />
              <h3 className={styles.name}>
                {s.name}
                {s.tag && <span className={styles.tag}>{s.tag}</span>}
              </h3>
              <p className={styles.desc}>{s.description}</p>
            </li>
          ))}
          <li className={`${styles.row} ${styles.other}`}>
            <span className={styles.shard} aria-hidden="true" />
            <p className={styles.name}>{servicesIntro.otherRow.label}</p>
            <a href={servicesIntro.otherRow.href} className={styles.otherLink}>
              {servicesIntro.otherRow.action}
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
