import { ContactForm } from '@/components/contact/ContactForm';
import { contactCopy, site } from '@/content/site';
import { getContactConfig } from '@/lib/contact/config';
import styles from './Contact.module.css';

/** `startedAt`: when the page was rendered, used by the form's bot-timing check. */
export function Contact({ startedAt }: { startedAt: number }) {
  const configured = getContactConfig() !== null;

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-heading">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <h2 id="contact-heading">{contactCopy.heading}</h2>
          <p className={styles.promise}>{contactCopy.replyPromise}</p>
          <dl className={styles.details}>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
            </div>
            <div>
              <dt>Office</dt>
              <dd>{site.city}</dd>
            </div>
          </dl>
        </div>
        <div className={styles.panel}>
          {configured ? (
            <ContactForm startedAt={startedAt} />
          ) : (
            <div className={styles.fallback}>
              <p>{contactCopy.fallback}</p>
              <a href={`mailto:${site.email}`} className={styles.fallbackLink}>
                {site.email}
              </a>
              <p className={styles.fallbackNote}>{contactCopy.replyPromise}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
