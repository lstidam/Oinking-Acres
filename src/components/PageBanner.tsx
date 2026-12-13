import type { ReactNode } from 'react';
import { SqsImage, type SqsSource } from '@/components/SqsImage';

/** Full-width photo with the page's one h1 over it. Children (a tagline, buttons) go under the title. */
export function PageBanner({ title, image, home = false, children }: { title: ReactNode; image: SqsSource; home?: boolean; children?: ReactNode }) {
  return (
    <div className={home ? 'banner banner-home' : 'banner'}>
      <SqsImage {...image} sizes="100vw" priority />
      <div className="banner-text">
        <div className="wrap">
          <h1>{title}</h1>
          {children}
        </div>
      </div>
    </div>
  );
}
