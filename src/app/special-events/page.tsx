import type { Metadata } from 'next';
import Link from 'next/link';
import { EventSchedule } from '@/components/EventDates';
import { SqsImage } from '@/components/SqsImage';

export const metadata: Metadata = {
  title: 'Special Events',
  description: 'Upcoming events at Oinking Acres in Brownsburg and Evermore in Lizton, Indiana.',
};

export default function SpecialEventsPage() {
  return (
    <>
      <div className="banner">
        <SqsImage path="1692407825233-REWQ824XQ4755816BR1V/image-asset.jpeg" sizes="100vw" width={2500} height={1876} alt="A woolly white sheep facing the camera with its flock behind it" priority />
        <div className="banner-text">
          <div className="wrap">
            <h1>Special Events</h1>
          </div>
        </div>
      </div>
      <EventSchedule
        lede={
          <p className="lede">The farm is closed for the season. You can visit only during <Link href="/special-events/">special events</Link>. Upcoming events are listed soonest first. Past events are listed separately at the bottom of this page.</p>
        }
        earlierPast={
          <ul>
            <li><strong>November 27 to 29, 2026:</strong> Thanksgiving Weekend Tours with Tanner, at Evermore</li>
            <li><strong>October 31, 2026:</strong> Hoggy Halloween</li>
          </ul>
        }
      />
    </>
  );
}
