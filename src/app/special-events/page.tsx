import { EventSchedule } from '@/components/EventDates';
import { PageBanner } from '@/components/PageBanner';
import type { PhotoSource } from '@/components/Photo';
import { SeasonNotice } from '@/components/SeasonNotice';
import { pageMetadata } from '@/lib/pageMetadata';

const banner: PhotoSource = { path: '1692407825233-REWQ824XQ4755816BR1V', width: 2500, height: 1876, alt: 'A woolly white sheep facing the camera with its flock behind it' };

export const metadata = pageMetadata({ title: 'Special Events', description: 'Upcoming events at Oinking Acres in Brownsburg and Evermore in Lizton, Indiana.', image: banner });

export default function SpecialEventsPage() {
  return (
    <>
      <PageBanner title="Special Events" image={banner} />
      <EventSchedule
        lede={
          <p className="lede"><SeasonNotice link={false} /> Upcoming events are listed soonest first. Past events are listed separately at the bottom of this page.</p>
        }
      />
    </>
  );
}
