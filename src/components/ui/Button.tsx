import type { ReactNode } from 'react';
import styles from './Button.module.css';

type Props = {
  href: string;
  variant?: 'primary' | 'ghost';
  size?: 'md' | 'sm';
  withArrow?: boolean;
  className?: string;
  children: ReactNode;
};

export function Button({ href, variant = 'primary', size = 'md', withArrow, className, children }: Props) {
  const cls = [styles.btn, styles[variant], size === 'sm' && styles.sm, className].filter(Boolean).join(' ');
  return (
    <a href={href} className={cls}>
      {children}
      {withArrow && (
        <svg className={styles.arrow} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      )}
    </a>
  );
}
