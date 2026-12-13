import { PageBanner } from '@/components/PageBanner';
import { SIZES, Photo, type PhotoSource } from '@/components/Photo';
import { site } from '@/data/site';
import { pageMetadata } from '@/lib/pageMetadata';

const banner: PhotoSource = { path: '9b6a8b16-6482-49f7-b354-27fbd923a5ba', width: 4032, height: 3024, alt: 'People gathered at picnic tables under striped umbrellas on the farm patio' };

export const metadata = pageMetadata({ title: 'Rent the Patio', description: 'Host a small gathering on the patio at Oinking Acres.', image: banner });

export default function ThePatioPage() {
  return (
    <>
      <PageBanner title="Rent the Patio" image={banner} />
      <section className="section">
        <div className="wrap">
          <div className="split split-wide split-top">
            <div>
              <h2>Have your event at the farm</h2>
              <p>Our patio suits birthdays, showers, and other small gatherings, and your booking supports the sanctuary. It has picnic tables and umbrellas.</p>
              <dl className="facts">
                <dt>Space for</dt><dd>Up to 20 guests</dd>
                <dt>Rental</dt><dd>$125 for 2 hours</dd>
                <dt>Each guest</dt><dd>$15, including a 30-minute tour to meet the animals</dd>
                <dt>Extras</dt><dd>Additional table, $20. Pop-up tent, $20.</dd>
                <dt>Food</dt><dd>Bring your own. Out of respect for the animals, please keep it plant-based.</dd>
              </dl>
              <a className="button" href={`mailto:${site.email}?subject=Patio%20rental`}>Email us to rent the patio</a>
            </div>
            <Photo path="cdfef0e8-3ca2-4e21-9205-3bfaa2871ef3" sizes={SIZES.half} width={3024} height={4032} alt="Guests chatting around white picnic tables under patio umbrellas" />
          </div>
        </div>
      </section>
    </>
  );
}
