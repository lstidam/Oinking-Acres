import type { Metadata } from 'next';
import type { PhotoSource } from '@/components/Photo';
import { site } from '@/data/site';

/** Title, description and share preview (Facebook, Messages, Slack…) for a page, using its banner photo. */
export function pageMetadata({ title, description, image }: { title?: string; description: string; image: PhotoSource }): Metadata {
  const width = Math.min(1440, image.width); // banners have a 1440px copy, capped at the original size
  return {
    ...(title && { title }),
    description,
    openGraph: {
      title: title ?? site.name,
      description,
      siteName: site.name,
      type: 'website',
      locale: 'en_US',
      // Relative to metadataBase (site.url), so it works under the GitHub Pages base path
      images: [{ url: `images/photos/${image.path}-1440.webp`, width, height: Math.round((width * image.height) / image.width), alt: image.alt }],
    },
    twitter: { card: 'summary_large_image' },
  };
}
