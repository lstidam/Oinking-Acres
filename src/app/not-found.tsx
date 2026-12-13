import Link from 'next/link';
import { Photo, SIZES } from '@/components/Photo';
import { PigCard } from '@/components/PigCard';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="split split-match">
          <PigCard pig="spotted" title="We can’t find that page" headingLevel="h1">
            <p>It may have moved when the site was redesigned. These pages are a good place to start:</p>
            <div className="button-row justify-center">
              <Link className="button" href="/">Home</Link>
              <Link className="button" href="/visit/">Plan your visit</Link>
              <Link className="button" href="/contact/">Contact us</Link>
            </div>
          </PigCard>
          <Photo path="1590896665938-1JA7LKPF0A9D0N72U8F9" sizes={SIZES.half} width={1125} height={838} alt="A gray pig looking at the camera from a field of orange wildflowers" />
        </div>
      </div>
    </section>
  );
}
