export type ContactField = 'name' | 'email' | 'message';
export type ContactValues = Record<ContactField, string>;
export type ContactErrorKey =
  'errorNameRequired' | 'errorEmailRequired' | 'errorEmailInvalid' | 'errorMessageRequired';

export const CONTACT_FIELD_ORDER: ContactField[] = ['name', 'email', 'message'];
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;

/** Pure field validation (returns a translation key, or undefined when valid). */
export function validateContactField(
  field: ContactField,
  values: ContactValues,
): ContactErrorKey | undefined {
  if (field === 'name') {
    return values.name.trim() ? undefined : 'errorNameRequired';
  }
  if (field === 'email') {
    const email = values.email.trim();
    if (!email) return 'errorEmailRequired';
    return EMAIL_PATTERN.test(email) ? undefined : 'errorEmailInvalid';
  }
  return values.message.trim() ? undefined : 'errorMessageRequired';
}

export type MailtoCopy = {
  /** Recipient email address. */
  to: string;
  subject: string;
  nameLine: string;
  emailLine: string;
};

/** Compose the `mailto:` draft URL (no network request is made by the site). */
export function buildMailtoDraft(values: ContactValues, copy: MailtoCopy): string {
  const message = values.message.trim();
  const body = `${copy.nameLine}\n${copy.emailLine}\n\n${message}`;
  return `mailto:${copy.to}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(body)}`;
}
