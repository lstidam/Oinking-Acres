import type { Metadata } from 'next';
import Link from 'next/link';
import { UpcomingDatesList } from '@/components/EventDates';
import { SqsImage } from '@/components/SqsImage';

export const metadata: Metadata = {
  title: 'Plan Your Visit',
  description: 'Tickets, tours, accessibility, and farm rules for visiting Oinking Acres in Brownsburg, Indiana.',
};

export default function VisitPage() {
  return (
    <>
      <div className="banner">
        <SqsImage path="1596211070713-A7Y9S6QDGU616W3R9UO4/IMG_3843.jpg" sizes="100vw" width={1125} height={715} alt="A woman sitting on the ground surrounded by a group of pigs" priority />
        <div className="banner-text">
          <div className="wrap">
            <h1>Plan Your Visit</h1>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="wrap">
          <div className="split wide-text top">
            <div>
              <h2>When you can visit</h2>
              <p>The farm is closed for the season. You can visit only during <Link href="/special-events/">special events</Link>.</p>
              <p>Upcoming dates:</p>
              <UpcomingDatesList />
              <p><Link href="/special-events/">See event details and times</Link></p>
              <h2>Tickets</h2>
              <dl className="facts">
                <dt>In advance</dt><dd>$10 per person, all ages</dd>
                <dt>At the door</dt><dd>$12 per person, all ages</dd>
                <dt>Last entry</dt><dd>30 minutes before closing</dd>
              </dl>
              <p>Online tickets are for a set time and cannot be refunded or transferred, so check your date before you buy. All proceeds go to the animals’ care.</p>
              <div className="button-row">
                <a className="button" href="https://www.tickettailor.com/events/oinkingacres/2516273">Buy tickets for December 12 and 13</a>
                <a className="button" href="https://www.tickettailor.com/events/oinkingacres/2496709">Book Tours with Tanner at Evermore</a>
              </div>
            </div>
            <SqsImage path="1692408278810-7H9MJQ6MDBYL6TF1CNWL/image-asset.jpeg" sizes="(min-width: 52em) 33rem, 100vw" width={1875} height={2500} alt="A white goat with small horns standing on a roof and looking down" />
          </div>
        </div>
      </section>

      <section className="section tinted">
        <div className="wrap">
          <div className="split top">
            <div>
              <h2>Accessibility</h2>
              <ul>
                <li>Most pathways are paved and wheelchair accessible.</li>
                <li>Two portable restrooms are available.</li>
                <li>Tours are self-guided, so you can go at your own pace. Volunteers around the farm can answer questions.</li>
              </ul>
              <p>Have a question about access? <Link href="/contact/">Contact us</Link> before your visit.</p>
            </div>
            <div>
              <h2>Farm rules</h2>
              <ul>
                <li>Respect the animals. Calm, gentle petting is welcome, but this is their home and not a petting zoo.</li>
                <li>No running or screaming in the barn.</li>
                <li>Tours suit children over 6. Please carry younger children in the barn so they are not stepped on.</li>
                <li>No strollers, wagons, or dogs.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split">
            <SqsImage path="1692408318373-KMC0WTT1YBIEE5CYNFVU/image-asset.jpeg" sizes="(min-width: 52em) 33rem, 100vw" width={2500} height={1667} alt="A woman crouching to feed a large pink pig by hand" />
            <div>
              <h2>While you are here</h2>
              <h3>Kitty Cuddle Cottage</h3>
              <p>Meet our adoptable cats for a $5 donation per person. <Link href="/kitty-cuddle-cottage/">About the cottage</Link></p>
              <h3>Back Forty General Store</h3>
              <p>Find vegan snacks, specialty sodas, pickles, jams, and jellies at the back of the sanctuary near the donkeys. The garden is a lovely spot for a picnic.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Group and private visits</h2>
          <ul className="ways">
            <li>
              <div>
                <h3>Field trips</h3>
                <p>Now booking for 2027. Send the form and a team member will contact you.</p>
              </div>
              <a className="button" href="https://form.jotform.com/240357072759159">Request a field trip</a>
            </li>
            <li>
              <div>
                <h3>Private tours</h3>
                <p>One hour around the sanctuary for up to 6 people, for a $150 donation.</p>
              </div>
              <a className="button" href="mailto:oinkingacres@gmail.com">Email about a private tour</a>
            </li>
            <li>
              <div>
                <h3>Patio rental</h3>
                <p>Host a birthday, shower, or other small gathering at the farm.</p>
              </div>
              <a className="button" href="the-patio.html">See patio details</a>
            </li>
          </ul>
          <p className="space-above-lg">We sometimes close for bad weather, rescues, or vet visits. Please check <Link href="/stay-connected/">our social media</Link> before you set out.</p>
        </div>
      </section>
    </>
  );
}
