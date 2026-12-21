export const NAV_ITEMS = [
  { key: 'home', href: '/' },
  { key: 'about', href: '/about' },
  { key: 'projects', href: '/projects' },
  { key: 'experience', href: '/experience' },
  { key: 'resume', href: '/resume' },
  { key: 'contact', href: '/contact' },
] as const;

export type NavItem = (typeof NAV_ITEMS)[number];

/** Locale-less pathname from next-intl's usePathname() vs. logical nav href. */
export function isNavActive(pathname: string, href: string): boolean {
  const current = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (href === '/') return current === '/';
  return current === href || current.startsWith(`${href}/`);
}
