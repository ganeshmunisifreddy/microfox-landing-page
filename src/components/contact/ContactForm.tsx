'use client';

import { Component, Fragment, useActionState, useEffect, useRef, type FormEvent, type ReactNode } from 'react';
import { sendEnquiry } from '@/app/actions/contact';
import { contactCopy, services, site, somethingElse } from '@/content/site';
import type { ContactState, EnquiryField, EnquiryValues } from '@/lib/contact/types';
import { readValues } from '@/lib/contact/validate';
import styles from './ContactForm.module.css';

type Action = (prev: ContactState, form: FormData) => Promise<ContactState>;
type Props = { startedAt: number; action?: Action };
type Snapshot = { current: EnquiryValues | null };

const EMPTY: EnquiryValues = { name: '', email: '', company: '', service: '', message: '' };
const IDLE: ContactState = { status: 'idle' };

/**
 * The server action is handed to the form untouched so React can render a form that
 * still submits with JavaScript off. A request that fails outright (dropped connection,
 * timeout, stale deploy) rejects the action and is caught here instead: the form comes
 * back in its error state with the text the visitor had typed.
 */
class RecoverOnFailure extends Component<
  { snapshotRef: Snapshot; children: (initial: ContactState) => ReactNode },
  { failed: boolean; recoveries: number }
> {
  state = { failed: false, recoveries: 0 };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error('[contact] Enquiry request failed:', error);
    this.setState((s) => ({ failed: false, recoveries: s.recoveries + 1 }));
  }

  render() {
    const recovered = this.state.failed || this.state.recoveries > 0;
    const initial: ContactState = recovered ? { status: 'error', values: this.props.snapshotRef.current ?? EMPTY } : IDLE;
    return <Fragment key={this.state.recoveries}>{this.props.children(initial)}</Fragment>;
  }
}

export function ContactForm({ startedAt, action }: Props) {
  const snapshotRef = useRef<EnquiryValues | null>(null);
  return (
    <RecoverOnFailure snapshotRef={snapshotRef}>
      {(initial) => <ContactFormInner startedAt={startedAt} action={action ?? sendEnquiry} initial={initial} snapshotRef={snapshotRef} />}
    </RecoverOnFailure>
  );
}

function ContactFormInner({
  startedAt,
  action,
  initial,
  snapshotRef,
}: {
  startedAt: number;
  action: Action;
  initial: ContactState;
  snapshotRef: Snapshot;
}) {
  const [state, formAction, isPending] = useActionState(action, initial);
  // Remember what was typed (JS only; doesn't stop the submit) in case the request fails.
  const remember = (e: FormEvent<HTMLFormElement>) => {
    snapshotRef.current = readValues(new FormData(e.currentTarget));
  };

  const wrapRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLParagraphElement>(null);

  // Put keyboard and screen-reader focus where the result is.
  useEffect(() => {
    if (state.status === 'invalid') {
      wrapRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    } else if (state.status === 'error' || state.status === 'success') {
      messageRef.current?.focus();
    }
  }, [state]);

  const values = state.status === 'invalid' || state.status === 'error' ? state.values : EMPTY;
  const errors = state.status === 'invalid' ? state.errors : {};

  const field = (name: EnquiryField) => ({
    id: `contact-${name}`,
    name,
    defaultValue: values[name],
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  });
  const errorFor = (name: EnquiryField) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className={styles.error}>
        {errors[name]}
      </p>
    ) : null;

  return (
    <div ref={wrapRef} className={styles.wrap}>
      {state.status !== 'success' && (
        // Re-key on each returned state so the fields re-seed from the values the visitor typed.
        <form key={JSON.stringify(values)} action={formAction} onSubmit={remember} className={styles.form} noValidate>
          <input type="hidden" name="startedAt" value={startedAt} />
          <div className={styles.trap} aria-hidden="true">
            <label>
              Leave this empty
              <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
            </label>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="contact-name">Name</label>
              <input {...field('name')} type="text" autoComplete="name" required maxLength={100} />
              {errorFor('name')}
            </div>
            <div className={styles.field}>
              <label htmlFor="contact-email">Work email</label>
              <input {...field('email')} type="email" autoComplete="email" inputMode="email" required />
              {errorFor('email')}
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="contact-company">
                Company <span className={styles.optional}>(optional)</span>
              </label>
              <input {...field('company')} type="text" autoComplete="organization" maxLength={100} />
              {errorFor('company')}
            </div>
            <div className={styles.field}>
              <label htmlFor="contact-service">
                What do you need? <span className={styles.optional}>(optional)</span>
              </label>
              <div className={styles.selectWrap}>
                <select {...field('service')}>
                  <option value="">Choose one</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                  <option value={somethingElse}>{somethingElse}</option>
                </select>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 6l4 4 4-4" />
                </svg>
              </div>
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-message">Message</label>
            <textarea {...field('message')} rows={6} required minLength={20} maxLength={5000} />
            {errorFor('message')}
          </div>

          <div className={styles.submitRow}>
            <button type="submit" className={styles.submit} disabled={isPending}>
              {isPending ? 'Sending…' : 'Send message'}
            </button>
            <p className={styles.privacy}>{contactCopy.privacy}</p>
          </div>
        </form>
      )}

      {/* Always mounted, so screen readers announce what changes inside it. */}
      <div role="status" aria-live="polite" className={styles.status}>
        {state.status === 'success' && (
          <div className={styles.done}>
            <svg className={styles.doneMark} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M4 12.5l5 5L20 6.5" />
            </svg>
            <p ref={messageRef} tabIndex={-1}>
              Thanks, {state.name}. We&apos;ll reply to {state.email} within one business day.
            </p>
          </div>
        )}
        {state.status === 'error' && (
          <p ref={messageRef} tabIndex={-1} className={styles.formError}>
            Couldn&apos;t send your message. Please email <a href={`mailto:${site.email}`}>{site.email}</a> directly.
          </p>
        )}
      </div>
    </div>
  );
}
