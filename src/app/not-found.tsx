import Link from 'next/link';
import { PigCard } from '@/components/PigCard';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap max-w-2xl">
        <PigCard pig="spotted" title="We can’t find that page" headingLevel="h1">
          <p>It may have moved when the site was redesigned. These pages are a good place to start:</p>
          <div className="button-row justify-center">
            <Link className="button button-blush" href="/">Home</Link>
            <Link className="button button-blush" href="/visit/">Plan your visit</Link>
            <Link className="button button-blush" href="/contact/">Contact us</Link>
          </div>
        </PigCard>
      </div>
    </section>
  );
}
