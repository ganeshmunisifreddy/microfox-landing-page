// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { ContactForm } from './ContactForm';
import type { ContactState } from '@/lib/contact/types';

// Mimic what Next passes to a client component for a 'use server' function: a server
// reference whose $$FORM_ACTION tells React how to render a no-JavaScript <form>, and
// whose bind() returns another server reference (React binds the previous state).
type Ref = ((...args: unknown[]) => Promise<ContactState>) & Record<string, unknown>;
function fakeServerAction(): Ref {
  const make = (): Ref => {
    const fn = (async () => ({ status: 'idle' }) as ContactState) as Ref;
    return Object.assign(fn, {
      $$typeof: Symbol.for('react.server.reference'),
      $$id: 'test-action-id',
      $$FORM_ACTION: () => ({ name: '$ACTION_ID_test-action-id', action: '', encType: 'multipart/form-data', method: 'POST', data: null }),
      bind: () => make(),
    });
  };
  return make();
}

describe('ContactForm without JavaScript', () => {
  it('server-renders a form that can be submitted with JavaScript off', () => {
    const html = renderToString(<ContactForm startedAt={0} action={fakeServerAction()} />);
    expect(html).not.toContain('javascript:throw');
    expect(html).toContain('name="$ACTION_ID_test-action-id"');
  });
});
