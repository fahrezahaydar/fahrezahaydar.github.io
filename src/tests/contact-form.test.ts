import { describe, expect, it } from 'vitest';
import {
  buildMailtoDraft,
  EMAIL_PATTERN,
  validateContactField,
  type ContactValues,
} from '@/app/[locale]/contact/_components/contactForm';

const valid: ContactValues = {
  name: 'Test Person',
  email: 'test@example.com',
  message: 'Hello, I would like to work together.',
};

describe('contact form validation', () => {
  it('requires name, email and message (trimmed)', () => {
    const empty: ContactValues = { name: '   ', email: '', message: '\n' };
    expect(validateContactField('name', empty)).toBe('errorNameRequired');
    expect(validateContactField('email', empty)).toBe('errorEmailRequired');
    expect(validateContactField('message', empty)).toBe('errorMessageRequired');
  });

  it('validates email format and accepts valid values', () => {
    for (const bad of ['not-an-email', 'a@b', 'a@b.', 'a b@c.com', 'a@b..com']) {
      expect(validateContactField('email', { ...valid, email: bad }), bad).toBe(
        'errorEmailInvalid',
      );
    }
    expect(EMAIL_PATTERN.test('test@example.com')).toBe(true);
    expect(validateContactField('name', valid)).toBeUndefined();
    expect(validateContactField('email', valid)).toBeUndefined();
    expect(validateContactField('message', valid)).toBeUndefined();
  });

  it('builds an encoded mailto draft with trimmed values', () => {
    const href = buildMailtoDraft(
      { name: '  Test Person  ', email: ' test@example.com ', message: '  Hello & bye  ' },
      {
        to: 'fahrezahaydar@gmail.com',
        subject: 'Portfolio contact from Test Person',
        nameLine: 'Name: Test Person',
        emailLine: 'Email: test@example.com',
      },
    );
    expect(href.startsWith('mailto:fahrezahaydar@gmail.com?subject=')).toBe(true);
    const [subjectPart, bodyPart] = href.split('&body=');
    expect(decodeURIComponent(subjectPart.split('subject=')[1])).toBe(
      'Portfolio contact from Test Person',
    );
    expect(decodeURIComponent(bodyPart)).toBe(
      'Name: Test Person\nEmail: test@example.com\n\nHello & bye',
    );
    // Special characters are URL-encoded, never raw in the query.
    expect(bodyPart).not.toContain('&');
    expect(bodyPart).not.toContain(' ');
  });
});
