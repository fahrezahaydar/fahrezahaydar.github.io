import { assetPath } from '@/lib/assets';
import { cn } from '@/lib/cn';

export type CaptureKey =
  'nextnutri-home' | 'nextnutri-pricing' | 'svelte-home' | 'svelte-team' | 'jaspr-home';

const WIDTHS = [480, 800, 1200] as const;

type ProjectScreenshotProps = {
  name: CaptureKey;
  alt: string;
  sizes: string;
  className?: string;
  loading?: 'lazy' | 'eager';
};

/**
 * Responsive screenshot (`<picture>`): AVIF + WebP sources at 480/800/1200,
 * WebP fallback `<img>` with explicit 1440×1100 dimensions, per-locale alt.
 */
export function ProjectScreenshot({
  name,
  alt,
  sizes,
  className,
  loading = 'lazy',
}: ProjectScreenshotProps) {
  const srcSet = (format: 'avif' | 'webp') =>
    WIDTHS.map(
      (width) =>
        `${assetPath(`/images/projects/nutritionist/${name}-${width}.${format}`)} ${width}w`,
    ).join(', ');

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      <img
        src={assetPath(`/images/projects/nutritionist/${name}-800.webp`)}
        alt={alt}
        width={1440}
        height={1100}
        loading={loading}
        decoding="async"
        className={cn('block h-auto w-full', className)}
      />
    </picture>
  );
}
