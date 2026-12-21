import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/Button';
import { BrandMark } from './BrandMark';
import { DesktopNav } from './DesktopNav';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileNav } from './MobileNav';
import { ThemeToggle } from './ThemeToggle';

export async function SiteHeader() {
  const t = await getTranslations('Nav');

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex h-16 w-full max-w-site items-center justify-between gap-3 px-5 md:px-10 xl:px-0">
        <BrandMark />
        <DesktopNav />
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <ThemeToggle />
          <LanguageSwitcher />
          <div className="hidden lg:block">
            <Button href="/contact" variant="primary">
              {t('contactCta')}
            </Button>
          </div>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
