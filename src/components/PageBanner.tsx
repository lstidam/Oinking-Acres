import type { ReactNode } from 'react';
import { Photo, type PhotoSource } from '@/components/Photo';

/** Full-width photo with the page's one h1 over it. Children (a tagline, buttons) go under the title. */
export function PageBanner({ title, image, home = false, className, children }: { title: ReactNode; image: PhotoSource; home?: boolean; className?: string; children?: ReactNode }) {
  return (
    <div className={[home ? 'banner banner-home' : 'banner', className].filter(Boolean).join(' ')}>
      <Photo {...image} sizes="100vw" priority />
      <div className="banner-text">
        <div className="wrap">
          <h1>{title}</h1>
          {children}
        </div>
      </div>
    </div>
  );
}
