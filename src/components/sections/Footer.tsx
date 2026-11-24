import { FoxMark } from '@/components/fox/FoxMark';
import { nav, site } from '@/content/site';
import styles from './Footer.module.css';

export function Footer({ year }: { year: number }) {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.company}>
          <FoxMark className={styles.mark} />
          <p className={styles.legal}>
            © {year} {site.legalName}
          </p>
          <p className={styles.cin}>CIN: {site.cin}</p>
        </div>
        <div className={styles.address}>
          <p className={styles.label}>Office</p>
          <address>{site.officeAddress}</address>
        </div>
        <div className={styles.links}>
          <p className={styles.label}>Contact</p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
