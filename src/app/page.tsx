import type { Metadata } from 'next';
import Link from 'next/link';
import { SqsImage } from '@/components/SqsImage';

export const metadata: Metadata = {
  description: 'A nonprofit farm animal rescue and lifetime sanctuary in Brownsburg, Indiana.',
};

export default function HomePage() {
  return (
    <>
      <div className="banner banner-home">
        <SqsImage path="1590896665938-1JA7LKPF0A9D0N72U8F9/IMG_1437.jpg" sizes="100vw" width={1125} height={838} alt="A gray pig looking at the camera from a field of orange wildflowers" priority />
        <div className="banner-text">
          <div className="wrap">
            <h1>Rescue. Educate. Advocate.</h1>
            <p>Lifetime sanctuary for farm animals in Brownsburg, Indiana.</p>
            <div className="button-row"><a className="button" href="https://www.indianapolisgives.org/organization/Oinkingacres">Donate today</a></div>
          </div>
        </div>
      </div>
      <div className="bg-teal-deep font-sans text-[0.95rem] font-medium text-white [&_a]:text-white [&_p]:m-0 [&_p]:py-[0.65rem]"><div className="wrap"><p>The farm is closed for the season. You can visit only during <Link href="/special-events/">special events</Link>.</p></div></div>

      <section className="section">
        <div className="wrap">
          <div className="prose">
            <h2>Welcome to Oinking Acres</h2>
            <p>We are a 501(c)(3) nonprofit in Brownsburg, Indiana. We rescue as many farm animals as we can, teach people why rescue matters, and give every animal we take in a safe home for life.</p>
          </div>
          <div className="gallery">
            <SqsImage path="1692407862014-0LHAP4E468RSWW5ZI3CT/image-asset.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1669} height={2500} alt="A white duck with an orange bill standing on grass" />
            <SqsImage path="1692407825233-REWQ824XQ4755816BR1V/image-asset.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={2500} height={1876} alt="A woolly white sheep facing the camera with its flock behind it" />
            <SqsImage path="1692407941989-6OI9HNG0ZRY0DMOM6B37/image-asset.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={2500} height={2500} alt="A cream-colored cow resting in tall grass under a blue sky" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split">
            <SqsImage path="1692408004252-2CKSQO5U69OM9PZWE8N7/image-asset.jpeg" sizes="(min-width: 52em) 33rem, 100vw" width={2500} height={1875} alt="A brown donkey with tall ears standing beside a hedge" />
            <div>
              <h2>About the farm</h2>
              <p>Read about our mission, how the farm grew, and what our rescue work has achieved since 2017.</p>
              <a className="button" href="/what-we-do/">See what we do</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split">
            <div>
              <h2>Take action</h2>
              <p>We run entirely on donations. Give once, join monthly, or send something from our wish list.</p>
              <a className="button" href="/take-action/">Find a way to give</a>
            </div>
            <SqsImage path="1692408096925-8WB8BCFA566ZU32JGPSO/image-asset.jpeg" sizes="(min-width: 52em) 33rem, 100vw" width={2500} height={1667} alt="Two brown and white goats side by side, one with its nose in the air" />
          </div>
        </div>
      </section>
    </>
  );
}
