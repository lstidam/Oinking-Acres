// Images are served by the Squarespace CDN, which resizes on request via ?format=.
// Static export cannot run next/image's optimizer, so a plain <img> is used.
/* eslint-disable @next/next/no-img-element */

const CDN = 'https://images.squarespace-cdn.com/content/v1/5bce2ea6ca525b74dd92bc37/';
const WIDTHS = [500, 750, 1000, 1500];

/** `sizes` presets matching the shared layouts in globals.css: half = .split, third = .gallery and .cards */
export const SIZES = {
  half: '(min-width: 48em) 45vw, 100vw',
  third: '(min-width: 62em) 30vw, (min-width: 40em) 45vw, 100vw',
} as const;

/** A Squarespace CDN image: everything except how it is laid out on the page. */
export type SqsSource = {
  /** Path after the account prefix, e.g. "1692407825233-REWQ…/image-asset.jpeg" */
  path: string;
  alt: string;
  width: number;
  height: number;
};

type Props = SqsSource & {
  sizes: string;
  /** The largest image above the fold: load it eagerly and first. */
  priority?: boolean;
};

export function SqsImage({ path, alt, width, height, sizes, priority = false }: Props) {
  const url = CDN + path;
  return (
    <img
      src={`${url}?format=750w`}
      srcSet={WIDTHS.map((w) => `${url}?format=${w}w ${w}w`).join(', ')}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      {...(priority ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
    />
  );
}
