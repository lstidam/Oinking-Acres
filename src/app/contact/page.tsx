import Link from 'next/link';
import { PageBanner } from '@/components/PageBanner';
import { SIZES, Photo, type PhotoSource } from '@/components/Photo';
import { site } from '@/data/site';
import { pageMetadata } from '@/lib/pageMetadata';

const banner: PhotoSource = { path: '1590897001926-KNRW1M4NDWARPIRYCDTI', width: 1125, height: 792, alt: 'A black pig standing in long dry grass' };

export const metadata = pageMetadata({ title: 'Contact', description: 'Email Oinking Acres Farm Rescue and Sanctuary in Brownsburg, Indiana.', image: banner });

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact" image={banner} />
      <section className="section">
        <div className="wrap">
          <div className="split split-wide">
            <div>
              <h2>Get in touch</h2>
              <p>Email is the best way to reach us: <a href={`mailto:${site.email}`}>{site.email}</a></p>
              <address>Oinking Acres<br />{site.address[0]}<br />{site.address[1]}</address>
              <p className="mt-[1.1em]"><Link className="action-link" href="/visit/">Check when you can visit</Link></p>
              <h2>Surrendering an animal</h2>
              <p>Email us and we will reply as soon as we can. We receive far more requests than we can meet, so we usually cannot take animals from their owners.</p>
              <p>We are a farm animal rescue. We are not licensed for wildlife such as wild ducks, wild rabbits, or raccoons, and we are not set up to accept surrendered dogs or cats.</p>
            </div>
            <Photo path="1568599893902-O601W7JEBN72AGW124JA" sizes={SIZES.half} width={2500} height={3333} alt="Two black pigs walking across a dirt paddock at sunset" />
          </div>
        </div>
      </section>
    </>
  );
}
