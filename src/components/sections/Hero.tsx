import { FacetedFox } from '@/components/fox/FacetedFox';
import { Button } from '@/components/ui/Button';
import { hero, proof } from '@/content/site';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={`container ${styles.hero}`} aria-labelledby="hero-heading">
      <div className={styles.copy}>
        <h1 id="hero-heading" className={styles.title}>
          {hero.headingLead} <em>{hero.headingEmphasis}</em>
        </h1>
        <p className={styles.lede}>{hero.lede}</p>
        <div className={styles.ctas}>
          <Button href={hero.primaryCta.href} withArrow>
            {hero.primaryCta.label}
          </Button>
          <Button href={hero.secondaryCta.href} variant="ghost">
            {hero.secondaryCta.label}
          </Button>
        </div>
        <dl className={styles.proof}>
          {proof.map((p) => (
            <div key={p.label}>
              <dt>{p.label}</dt>
              <dd>{p.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className={styles.foxCol}>
        <FacetedFox label="Microfox faceted fox" interactive className={styles.fox} />
        <p className={styles.hint} aria-hidden="true">
          light follows your cursor
        </p>
      </div>
    </section>
  );
}
