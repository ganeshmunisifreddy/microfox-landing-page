import { FacetedFox } from '@/components/fox/FacetedFox';
import { Button } from '@/components/ui/Button';
import { hapo } from '@/content/site';
import styles from './Hapo.module.css';

export function Hapo() {
  return (
    <section id="hapo" className={styles.section} aria-labelledby="hapo-heading">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <h2 id="hapo-heading">{hapo.heading}</h2>
          {hapo.body.map((line) => (
            <p key={line}>{line}</p>
          ))}
          {hapo.url && (
            <div className={styles.cta}>
              <Button href={hapo.url} variant="ghost" withArrow>
                Visit Hapo
              </Button>
            </div>
          )}
        </div>
        <div className={styles.panel}>
          <FacetedFox label="Hapo, built by Microfox" className={styles.fox} />
        </div>
      </div>
    </section>
  );
}
