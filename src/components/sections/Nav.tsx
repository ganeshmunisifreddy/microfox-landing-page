import { FoxMark } from '@/components/fox/FoxMark';
import { Button } from '@/components/ui/Button';
import { nav } from '@/content/site';
import styles from './Nav.module.css';

export function Nav() {
  return (
    <header id="top" className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <a href="#top" className={styles.brand} aria-label="Microfox home">
          <FoxMark className={styles.mark} />
          <span className={styles.word}>MICROFOX</span>
        </a>
        <nav aria-label="Main" className={styles.nav}>
          <ul className={styles.links}>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
          <Button href="#contact" size="sm">
            Contact us
          </Button>
        </nav>
      </div>
    </header>
  );
}
