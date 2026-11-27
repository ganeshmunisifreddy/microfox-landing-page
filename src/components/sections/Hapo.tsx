import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { hapo } from '@/content/site';
import styles from './Hapo.module.css';

export function Hapo() {
  return (
    <section id="hapo" className={styles.section} aria-labelledby="hapo-heading">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.badge}>{hapo.badge}</p>
          <h2 id="hapo-heading">{hapo.heading}</h2>
          <p className={styles.lede}>{hapo.lede}</p>
          <ul role="list" aria-label={hapo.modulesLabel} className={styles.modules}>
            {hapo.modules.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <p className={styles.body}>{hapo.body}</p>
          <p className={styles.proof}>{hapo.proof}</p>
          {hapo.url && (
            <div className={styles.cta}>
              <Button href={hapo.url} variant="ghost" withArrow>
                Visit Hapo
              </Button>
            </div>
          )}
        </div>
        <div className={styles.panel}>
          <Image src="/hapo/hapo-logo-reverse.svg" alt="Hapo" width={308} height={128} className={styles.logo} />
          <p className={styles.tagline}>{hapo.tagline}</p>
        </div>
      </div>
    </section>
  );
}
