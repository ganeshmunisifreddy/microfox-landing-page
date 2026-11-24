import { howWeWork, steps, techLine } from '@/content/site';
import styles from './HowWeWork.module.css';

export function HowWeWork() {
  return (
    <section id="how-we-work" className={styles.section} aria-labelledby="how-heading">
      <div className={`container ${styles.inner}`}>
        <h2 id="how-heading">{howWeWork.heading}</h2>
        <ol className={styles.steps}>
          {steps.map((step, i) => (
            <li key={step.name} className={styles.step}>
              <span className={styles.num} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{step.name}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
        <p className={styles.tech}>
          <span>{howWeWork.techLabel}</span> {techLine}
        </p>
      </div>
    </section>
  );
}
