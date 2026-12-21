import localFont from 'next/font/local';

export const inter = localFont({
  src: [{ path: '../fonts/inter-latin-var.woff2', weight: '400 500', style: 'normal' }],
  variable: '--font-inter',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

export const spaceGrotesk = localFont({
  src: [{ path: '../fonts/space-grotesk-latin-700.woff2', weight: '700', style: 'normal' }],
  variable: '--font-space-grotesk',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});
