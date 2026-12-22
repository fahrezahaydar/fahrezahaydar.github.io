'use client';

import { useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import { site } from '@/content/site';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

type FieldName = 'name' | 'email' | 'message';
type Values = Record<FieldName, string>;
type Touched = Partial<Record<FieldName, boolean>>;

const FIELD_ORDER: FieldName[] = ['name', 'email', 'message'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  'border-border bg-input-background text-text-primary placeholder:text-text-muted focus-visible:border-highlight aria-invalid:border-error w-full rounded-md border px-3.5 py-3 text-body-sm transition-colors';

/**
 * Contact form (M5b) — client-side validation + `mailto:` handoff.
 * No network request is made by the site; nothing is stored or transmitted.
 * Contract (G4): Name/Email/Message required, errors on blur/submit,
 * inline errors + role="alert" summary + focus to first invalid field,
 * aria-live status after composing the mailto draft.
 */
export function ContactForm() {
  const t = useTranslations('ContactForm');
  const id = useId();
  const [values, setValues] = useState<Values>({ name: '', email: '', message: '' });
  const [touched, setTouched] = useState<Touched>({});
  const [submitted, setSubmitted] = useState(false);
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const refs: Record<FieldName, React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>> = {
    name: nameRef,
    email: emailRef,
    message: messageRef,
  };

  const validate = (field: FieldName, current: Values): string | undefined => {
    if (field === 'name') {
      return current.name.trim() ? undefined : t('errorNameRequired');
    }
    if (field === 'email') {
      const email = current.email.trim();
      if (!email) return t('errorEmailRequired');
      return EMAIL_PATTERN.test(email) ? undefined : t('errorEmailInvalid');
    }
    return current.message.trim() ? undefined : t('errorMessageRequired');
  };

  const errors: Partial<Record<FieldName, string>> = {};
  for (const field of FIELD_ORDER) {
    if (touched[field]) {
      const message = validate(field, values);
      if (message) errors[field] = message;
    }
  }
  const visibleErrors = FIELD_ORDER.map((field) => errors[field]).filter(
    (message): message is string => Boolean(message),
  );

  const handleChange =
    (field: FieldName) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setValues((previous) => ({ ...previous, [field]: value }));
    };

  const handleBlur = (field: FieldName) => () => {
    setTouched((previous) => ({ ...previous, [field]: true }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);

    for (const field of FIELD_ORDER) {
      const message = validate(field, values);
      if (message) {
        setTouched({ name: true, email: true, message: true });
        setMailtoHref(null);
        refs[field].current?.focus();
        return;
      }
    }

    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();
    const subject = t('mailtoSubject', { name });
    const body = `${t('mailtoBodyName', { name })}\n${t('mailtoBodyEmail', { email })}\n\n${message}`;
    const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setMailtoHref(href);
    window.location.href = href;
  };

  const describedBy = (field: FieldName, error?: string) =>
    `${id}-${field}-hint${error ? ` ${id}-${field}-error` : ''}`;

  const fieldError = (field: FieldName) => (
    <p id={`${id}-${field}-error`} className="mt-1.5 text-caption text-error">
      {errors[field]}
    </p>
  );

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby={`${id}-title`}
      className="flex flex-col gap-5 rounded-xl border border-border bg-surface p-5 sm:p-7"
    >
      <h2 id={`${id}-title`} className="font-display text-heading-h3 text-text-primary">
        {t('title')}
      </h2>

      {submitted && visibleErrors.length > 0 ? (
        <div role="alert" className="rounded-md border border-error bg-surface-subtle px-4 py-3">
          <p className="text-body-sm font-medium text-error">{t('errorSummaryTitle')}</p>
          <ul className="mt-1 list-disc pl-5">
            {visibleErrors.map((message) => (
              <li key={message} className="text-caption text-error">
                {message}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${id}-name`} className="text-ui-label text-text-primary">
          {t('nameLabel')}
        </label>
        <input
          ref={nameRef}
          id={`${id}-name`}
          name="name"
          type="text"
          autoComplete="name"
          placeholder={t('namePlaceholder')}
          value={values.name}
          onChange={handleChange('name')}
          onBlur={handleBlur('name')}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={describedBy('name', errors.name)}
          className={inputClass}
        />
        <p id={`${id}-name-hint`} className="text-caption text-text-muted">
          {t('nameHint')}
        </p>
        {errors.name ? fieldError('name') : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${id}-email`} className="text-ui-label text-text-primary">
          {t('emailLabel')}
        </label>
        <input
          ref={emailRef}
          id={`${id}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder={t('emailPlaceholder')}
          value={values.email}
          onChange={handleChange('email')}
          onBlur={handleBlur('email')}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={describedBy('email', errors.email)}
          className={inputClass}
        />
        <p id={`${id}-email-hint`} className="text-caption text-text-muted">
          {t('emailHint')}
        </p>
        {errors.email ? fieldError('email') : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${id}-message`} className="text-ui-label text-text-primary">
          {t('messageLabel')}
        </label>
        <textarea
          ref={messageRef}
          id={`${id}-message`}
          name="message"
          rows={5}
          placeholder={t('messagePlaceholder')}
          value={values.message}
          onChange={handleChange('message')}
          onBlur={handleBlur('message')}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy('message', errors.message)}
          className={cn(inputClass, 'resize-y')}
        />
        <p id={`${id}-message-hint`} className="text-caption text-text-muted">
          {t('messageHint')}
        </p>
        {errors.message ? fieldError('message') : null}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="primary">
          {t('submit')}
        </Button>
        <p className="text-caption text-text-muted sm:text-right">{t('note')}</p>
      </div>

      <div aria-live="polite" className="empty:hidden">
        {mailtoHref ? (
          <div className="flex flex-col gap-1 rounded-md border border-border bg-surface-subtle px-4 py-3">
            <p className="text-body-sm text-text-primary">{t('statusMailtoOpened')}</p>
            <a
              href={mailtoHref}
              className="w-fit text-caption-medium text-accent-text underline-offset-4 hover:underline"
            >
              {t('directEmailLink')}
            </a>
          </div>
        ) : null}
      </div>
    </form>
  );
}
