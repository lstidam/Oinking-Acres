import Link from 'next/link';
import { PageBanner } from '@/components/PageBanner';
import type { PhotoSource } from '@/components/Photo';
import { site } from '@/data/site';
import { pageMetadata } from '@/lib/pageMetadata';

const banner: PhotoSource = { path: '1692725453302-Y874SMF06Q2QPI6Y6N6O', width: 2500, height: 1875, alt: 'A brown donkey with tall ears standing beside a hedge' };

export const metadata = pageMetadata({ title: 'Take Action', description: 'Ways to donate to Oinking Acres Farm Rescue and Sanctuary.', image: banner });

export default function TakeActionPage() {
  return (
    <>
      <PageBanner title="Take Action" image={banner} />
      <section className="section">
        <div className="wrap">
          <div className="prose">
            <h2>You make the rescues possible</h2>
            <p>We run solely on donations. Choose whichever way to give suits you.</p>
          </div>
          <ul className="ways">
            <li>
              <div>
                <h3>Patreon</h3>
                <p>Give every month and get the inside scoop on the farm.</p>
              </div>
              <a className="button" href={site.social.patreon.href}>Become a patron</a>
            </li>
            <li>
              <div>
                <h3>Venmo</h3>
                <p>Help pay for the pigs’ supplies.</p>
              </div>
              <a className="button" href="https://venmo.com/oinkingacres">Donate with Venmo</a>
            </li>
            <li>
              <div>
                <h3>PayPal</h3>
                <p>Help us care for our pigs and rescue more.</p>
              </div>
              <a className="button" href="https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&amp;hosted_button_id=RCQDGQB569K2L">Donate with PayPal</a>
            </li>
            <li>
              <div>
                <h3>Amazon wish list</h3>
                <p>Send supplies we can always use.</p>
              </div>
              <a className="button" href="https://www.amazon.com/hz/wishlist/ls/3V73GXQZD44IE">Shop our wish list</a>
            </li>
            <li>
              <div>
                <h3>Merch</h3>
                <p>Shirts, mugs, calendars, and more.</p>
              </div>
              <Link className="button" href="/merch/">Browse merch</Link>
            </li>
            <li>
              <div>
                <h3>Vet care</h3>
                <p>Our pigs are spayed or neutered at Purdue’s Large Animal Hospital. You can call and pay toward our account.</p>
              </div>
              <a className="button" href="https://vet.purdue.edu/vth/large-animal/index.php">Find Purdue’s number</a>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
