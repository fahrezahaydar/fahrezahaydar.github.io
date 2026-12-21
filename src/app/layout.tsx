import type { ReactNode } from 'react';
import './globals.css';

/**
 * Root layout is a pass-through: the real <html>/<body> document is rendered
 * by `app/[locale]/layout.tsx` (and by the standalone root redirect / 404
 * documents). Required by next-intl when a root redirect page exists at `/`.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
