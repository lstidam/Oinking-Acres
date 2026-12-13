import Link from 'next/link';
import { Pig } from '@/components/Pig';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="prose">
          <h1>We can’t find that page</h1>
          <p>It may have moved when the site was redesigned. These pages are a good place to start:</p>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/visit/">Plan your visit</Link></li>
            <li><Link href="/special-events/">Special events</Link></li>
            <li><Link href="/contact/">Contact us</Link></li>
          </ul>
        </div>
        <Pig kind="spotted" className="w-48 justify-self-center md:w-72" />
      </div>
    </section>
  );
}
