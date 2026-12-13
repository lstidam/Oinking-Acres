import type { Metadata } from 'next';
import { SqsImage } from '@/components/SqsImage';

export const metadata: Metadata = {
  title: 'Stay Connected',
  description: 'Follow Oinking Acres on Instagram, Facebook, and YouTube.',
};

export default function StayConnectedPage() {
  return (
    <>
      <div className="banner">
        <SqsImage path="1544989103885-IRAEFWHYBLH1IVD1Z06D/IMG_2882.jpg" sizes="100vw" width={2500} height={1875} alt="A white piglet with black spots standing in straw" priority />
        <div className="banner-text">
          <div className="wrap">
            <h1>Stay Connected</h1>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="wrap">
          <div className="split">
            <div>
              <h2>Keep up with the farm</h2>
              <p>We post rescue updates, event news, and last-minute closures on social media.</p>
          <ul className="ways">
            <li>
              <div>
                <h3>Instagram</h3>
                <p>Daily life and animal updates</p>
              </div>
              <a className="button" href="https://www.instagram.com/oinkingacresfarm/">Follow on Instagram</a>
            </li>
            <li>
              <div>
                <h3>Facebook</h3>
                <p>News and events</p>
              </div>
              <a className="button" href="https://www.facebook.com/oinkingacres">Like on Facebook</a>
            </li>
            <li>
              <div>
                <h3>YouTube</h3>
                <p>Videos from the farm</p>
              </div>
              <a className="button" href="https://www.youtube.com/channel/UCVf9fjFwZwexL7xDyph75fg">Watch on YouTube</a>
            </li>
          </ul>
            </div>
            <SqsImage path="1621739342494-8DJFXJ2J2FKVFKWNLDV6/IMG-8440.jpg" sizes="(min-width: 52em) 33rem, 100vw" width={1125} height={1447} alt="A black and white pig lying at the base of a tree" />
          </div>
        </div>
      </section>
    </>
  );
}
