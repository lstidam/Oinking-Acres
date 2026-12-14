// Photos are self-hosted WebP copies in public/images/photos, made by scripts/add-photo.mjs.
// Static export cannot run next/image's optimizer, so a plain <img> with srcset is used.
/* eslint-disable @next/next/no-img-element */
import { asset } from '@/lib/asset';

/** A photo: everything except how it is laid out on the page. */
export type PhotoSource = {
  /** File name stem in public/images/photos, e.g. "1692407825233-REWQ824XQ4755816BR1V" */
  path: string;
  alt: string;
  width: number;
  height: number;
};

/** `sizes` presets matching the shared layouts in globals.css: half = .split, third = .gallery and .cards */
export const SIZES = {
  half: '(min-width: 48em) 45vw, 100vw',
  third: '(min-width: 62em) 30vw, (min-width: 40em) 45vw, 100vw',
} as const;

type Props = PhotoSource & {
  sizes: string;
  /** The page banner: load it eagerly and first. Banners also have a 1440px copy for full-width screens. */
  priority?: boolean;
  className?: string;
};

export function Photo({ path, alt, width, height, sizes, priority = false, className }: Props) {
  const url = (w: number) => asset(`/images/photos/${path}-${w}.webp`);
  const widths = priority ? [480, 960, 1440] : [480, 960];
  return (
    <img
      src={url(960)}
      srcSet={widths.map((w) => `${url(w)} ${w}w`).join(', ')}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      className={className}
      {...(priority ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
    />
  );
}
