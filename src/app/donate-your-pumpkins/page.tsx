import { PageBanner } from '@/components/PageBanner';
import { SIZES, Photo, type PhotoSource } from '@/components/Photo';
import { pageMetadata } from '@/lib/pageMetadata';

const banner: PhotoSource = { path: '1699291732812-CEAO19NW5PS0CBK90ALI', width: 1875, height: 2500, alt: 'A pile of orange, striped and green pumpkins and gourds' };

export const metadata = pageMetadata({ title: 'Donate Your Pumpkins', description: 'Drop off whole pumpkins for the pigs at Oinking Acres.', image: banner });

export default function DonateYourPumpkinsPage() {
  return (
    <>
      <PageBanner title="Donate Your Pumpkins" image={banner} />
      <section className="section">
        <div className="wrap">
          <div className="split split-wide">
            <div>
              <h2>Save your pumpkins for the pigs</h2>
              <p>From October 31, look for the crates by our sign. You can drop off pumpkins on any day, at any time.</p>
              <h3>Yes, please</h3>
              <ul><li>Whole, fresh pumpkins</li></ul>
              <h3>Sorry, we cannot take</h3>
              <ul>
                <li>Carved pumpkins</li>
                <li>Painted or bleached pumpkins</li>
                <li>Moldy pumpkins</li>
              </ul>
              <h3>Where to bring them</h3>
              <address>8420 North County Road 650 East<br />Brownsburg, IN 46112</address>
            </div>
            <Photo path="1699291335709-6RW5KDN8X97YNV6V7OJ0" sizes={SIZES.half} width={1667} height={2500} alt="Orange pumpkins piled on and around an old wooden wagon" />
          </div>
        </div>
      </section>
    </>
  );
}
