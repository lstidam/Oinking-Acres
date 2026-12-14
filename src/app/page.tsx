import Link from 'next/link';
import { PageBanner } from '@/components/PageBanner';
import { PigCard } from '@/components/PigCard';
import { NextSection } from '@/components/NextSection';
import { SeasonNotice } from '@/components/SeasonNotice';
import { SIZES, Photo, type PhotoSource } from '@/components/Photo';
import { site } from '@/data/site';
import { pageMetadata } from '@/lib/pageMetadata';

const banner: PhotoSource = { path: '1590896665938-1JA7LKPF0A9D0N72U8F9', width: 1125, height: 838, alt: 'A gray pig looking at the camera from a field of orange wildflowers' };

export const metadata = pageMetadata({ description: 'A nonprofit farm animal rescue and lifetime sanctuary in Brownsburg, Indiana.', image: banner });

export default function HomePage() {
  return (
    <>
      <PageBanner home title="Rescue. Educate. Advocate." image={banner} className={site.closedForSeason ? undefined : 'bevel-bottom-on-scroll'}>
        <p>Lifetime sanctuary for farm animals in Brownsburg, Indiana.</p>
        <div className="button-row"><a className="button" href={site.donateUrl}>Donate today</a></div>
      </PageBanner>
      <NextSection sections={[{ id: 'welcome', label: 'Welcome' }, { id: 'about', label: 'About the farm' }, { id: 'take-action', label: 'Take action' }]} />
      {site.closedForSeason && (
        <div className="bevel-bottom-on-scroll bg-moss font-sans text-[0.95rem] font-medium text-white [&_a]:text-pig [&_p]:m-0 [&_p]:py-[0.65rem]"><div className="wrap"><p><SeasonNotice /></p></div></div>
      )}

      <section className="section section-screen" id="welcome">
        <div className="wrap split">
          <div className="prose">
            <h2>Welcome to Oinking Acres</h2>
            <p>We are a 501(c)(3) nonprofit in Brownsburg, Indiana. We rescue as many farm animals as we can, teach people why rescue matters, and give every animal we take in a safe home for life.</p>
          </div>
          <div className="gallery gallery-mosaic">
            <Photo path="1692407862014-0LHAP4E468RSWW5ZI3CT" sizes={SIZES.third} width={1669} height={2500} alt="A white duck with an orange bill standing on grass" />
            <Photo path="1692407825233-REWQ824XQ4755816BR1V" sizes={SIZES.third} width={2500} height={1876} alt="A woolly white sheep facing the camera with its flock behind it" />
            <Photo path="1692407941989-6OI9HNG0ZRY0DMOM6B37" sizes={SIZES.third} width={2500} height={2500} alt="A cream-colored cow resting in tall grass under a blue sky" />
          </div>
        </div>
      </section>

      <section className="section section-screen" id="about">
        <div className="wrap">
          <div className="split">
            <Photo path="1692408004252-2CKSQO5U69OM9PZWE8N7" sizes={SIZES.half} width={2500} height={1875} alt="A brown donkey with tall ears standing beside a hedge" />
            <div>
              <h2>About the farm</h2>
              <p>Read about our mission, how the farm grew, and what our rescue work has achieved since 2017.</p>
              <Link className="button" href="/what-we-do/">See what we do</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-screen" id="take-action">
        <div className="wrap">
          <div className="split split-match">
            <PigCard title="Take action">
              <p>We run entirely on donations. Give once, join monthly, or send something from our wish list.</p>
              <Link className="button" href="/take-action/">Find a way to give</Link>
            </PigCard>
            <Photo path="1692408096925-8WB8BCFA566ZU32JGPSO" sizes={SIZES.half} width={2500} height={1667} alt="Two brown and white goats side by side, one with its nose in the air" />
          </div>
        </div>
      </section>
    </>
  );
}
