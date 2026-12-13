import type { Metadata } from 'next';
import { SqsImage } from '@/components/SqsImage';

export const metadata: Metadata = {
  title: 'Rent the Patio',
  description: 'Host a small gathering on the patio at Oinking Acres.',
};

export default function ThePatioPage() {
  return (
    <>
      <div className="banner">
        <SqsImage path="9b6a8b16-6482-49f7-b354-27fbd923a5ba/tempImagewd3Qhc.jpg" sizes="100vw" width={4032} height={3024} alt="People gathered at picnic tables under striped umbrellas on the farm patio" priority />
        <div className="banner-text">
          <div className="wrap">
            <h1>Rent the Patio</h1>
          </div>
        </div>
      </div>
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
              <a className="button" href="mailto:oinkingacres@gmail.com?subject=Patio%20rental">Email us to rent the patio</a>
            </div>
            <SqsImage path="cdfef0e8-3ca2-4e21-9205-3bfaa2871ef3/tempImageHAZMO1.jpg" sizes="(min-width: 52em) 33rem, 100vw" width={3024} height={4032} alt="Guests chatting around white picnic tables under patio umbrellas" />
          </div>
        </div>
      </section>
    </>
  );
}
