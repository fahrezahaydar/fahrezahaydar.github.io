import { getTranslations } from 'next-intl/server';
import type { ContactContent } from '@/content/schema';
import { site } from '@/content/site';
import { SocialLink } from '@/components/ui/SocialLink';

/** Contact left column — Email, Elsewhere (socials) and Location blocks. */
export async function ContactDetails({ contact }: { contact: ContactContent }) {
  const [tFooter, tCommon] = await Promise.all([
    getTranslations('Footer'),
    getTranslations('Common'),
  ]);
  const newTab = ` ${tCommon('opensInNewTab')}`;

  return (
    <div className="flex flex-col">
      <div className="flex flex-col gap-2">
        <p className="text-label-caps text-text-muted uppercase">{contact.email.label}</p>
        <a
          href={`mailto:${site.email}`}
          className="w-fit font-display text-heading-h3 break-all text-accent-text underline-offset-4 hover:underline"
        >
          {site.email}
        </a>
        <p className="max-w-xs text-body-sm text-text-secondary">{contact.email.note}</p>
      </div>

      <div className="my-6 border-t border-border" />

      <div className="flex flex-col gap-2">
        <p className="text-label-caps text-text-muted uppercase">{contact.elsewhere.label}</p>
        <ul className="flex flex-col">
          <li>
            <SocialLink href={site.githubUrl} externalLabel={newTab}>
              {tFooter('socialGithub')}
            </SocialLink>
          </li>
          <li>
            <SocialLink href={site.linkedinUrl} externalLabel={newTab}>
              {tFooter('socialLinkedin')}
            </SocialLink>
          </li>
          <li>
            <SocialLink href={site.instagramUrl} externalLabel={newTab}>
              {tFooter('socialInstagram')}
            </SocialLink>
          </li>
        </ul>
      </div>

      <div className="my-6 border-t border-border" />

      <div className="flex flex-col gap-2">
        <p className="text-label-caps text-text-muted uppercase">{contact.location.label}</p>
        <p className="text-body-md text-text-secondary">{contact.location.value}</p>
      </div>
    </div>
  );
}
