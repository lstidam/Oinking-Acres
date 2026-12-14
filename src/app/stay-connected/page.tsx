import { PageBanner } from '@/components/PageBanner';
import { SocialIcon } from '@/components/SocialIcon';
import { SIZES, Photo, type PhotoSource } from '@/components/Photo';
import { site } from '@/data/site';
import { pageMetadata } from '@/lib/pageMetadata';

const banner: PhotoSource = { path: '1544989103885-IRAEFWHYBLH1IVD1Z06D', width: 2500, height: 1875, alt: 'A white piglet with black spots standing in straw' };

export const metadata = pageMetadata({ title: 'Stay Connected', description: 'Follow Oinking Acres on Instagram, Facebook, and YouTube.', image: banner });

export default function StayConnectedPage() {
  return (
    <>
      <PageBanner title="Stay Connected" image={banner} />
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
              <a className="button inline-flex items-center justify-center gap-2" href={site.social.instagram.href}><SocialIcon network="instagram" />Follow on Instagram</a>
            </li>
            <li>
              <div>
                <h3>Facebook</h3>
                <p>News and events</p>
              </div>
              <a className="button inline-flex items-center justify-center gap-2" href={site.social.facebook.href}><SocialIcon network="facebook" />Like on Facebook</a>
            </li>
            <li>
              <div>
                <h3>YouTube</h3>
                <p>Videos from the farm</p>
              </div>
              <a className="button inline-flex items-center justify-center gap-2" href={site.social.youtube.href}><SocialIcon network="youtube" />Watch on YouTube</a>
            </li>
            <li>
              <div>
                <h3>Patreon</h3>
                <p>Sponsor a resident every month</p>
              </div>
              <a className="button inline-flex items-center justify-center gap-2" href={site.social.patreon.href}><SocialIcon network="patreon" />Join on Patreon</a>
            </li>
          </ul>
            </div>
            <Photo path="1621739342494-8DJFXJ2J2FKVFKWNLDV6" sizes={SIZES.half} width={1125} height={1447} alt="A black and white pig lying at the base of a tree" />
          </div>
        </div>
      </section>
    </>
  );
}
