import { PageBanner } from '@/components/PageBanner';
import { SIZES, Photo, type PhotoSource } from '@/components/Photo';
import { pageMetadata } from '@/lib/pageMetadata';

const banner: PhotoSource = { path: '1627327005449-KJY4B197WNERJ9DNI6LY', width: 1125, height: 699, alt: 'A woman sitting on the grass petting two pigs' };

export const metadata = pageMetadata({ title: 'What We Do', description: 'The mission and achievements of Oinking Acres, and how to sponsor a barn sign.', image: banner });

export default function WhatWeDoPage() {
  return (
    <>
      <PageBanner title="What We Do" image={banner} />
      <section className="section">
        <div className="wrap">
          <div className="split split-wide">
            <div>
              <h2>Our mission</h2>
              <p>We rescue, rehabilitate, and speak up for pigs and other farm animals in our community who have been abandoned, neglected, abused, or are no longer wanted. Every animal we take in has permanent sanctuary.</p>
              <h2>What we have achieved</h2>
              <p>Since 2017 we have rescued thousands of farm animals.</p>
              <ul>
                <li>Rescued 500 pigs and placed more than 350 in homes.</li>
                <li>Turned a dairy barn from the 1910s into a safe haven, starting in 2017.</li>
                <li>Grew from space for 8 pigs to space for more than 100 within a year.</li>
                <li>Added fencing in 2018 so every pig can go outside. We are full again and need funds to fence the rest of our 36 acres.</li>
                <li>Helped with several hoarding and neglect cases, and taken in pigs from county and city shelters.</li>
              </ul>
            </div>
            <Photo path="1571252488607-C40EB4B33GUDEDFPQ1C4" sizes={SIZES.half} width={1085} height={1356} alt="A pale pink pig standing in a paddock in warm evening light" />
          </div>
        </div>
      </section>

      <section className="section tinted">
        <div className="wrap">
          <div className="prose">
            <h2>Sponsor a sign</h2>
            <p>We are making a sign for each resident with their name, photo, and rescue story. The signs will hang in our barns so visitors can learn who they are meeting. Sponsor one for $50 and your name will stay on it permanently.</p>
          </div>
          <ul className="cards">
            <li>
              <Photo path="c1249630-7edf-4777-9cfd-d8ff791dc767" sizes={SIZES.third} width={1587} height={2245} alt="Barn sign titled Meet Ripley, showing a woman sitting between two large pigs" />
              <h3>Ripley’s sign</h3>
              <p>Ripley jumped from a truck in 2024 and was picked up beside I-70 near Terre Haute. She recovered from a skull fracture.</p>
              <p><a className="action-link" href="https://oinkingacres.org/store/sponsor-ripleys-sign">Sponsor Ripley’s sign, $50</a></p>
            </li>
            <li>
              <Photo path="0629a73c-c70d-4fa7-ac59-6964252ef577" sizes={SIZES.third} width={1587} height={2245} alt="Barn sign titled Meet Elwyn, showing a woman crouching beside a young pig" />
              <h3>Elwyn’s sign</h3>
              <p>Elwyn, the runt of his litter, was three days old when he was surrendered to us after being used for a school show and tell.</p>
              <p><a className="action-link" href="https://oinkingacres.org/store/sponsor-ripleys-sign-dx7d2">Sponsor Elwyn’s sign, $50</a></p>
            </li>
            <li>
              <Photo path="d3dee8bb-eef7-4c2d-9988-2463c22310b2" sizes={SIZES.third} width={1587} height={2245} alt="Barn sign titled Meet Rebel, showing a woman kneeling beside a very large pig lying in straw" />
              <h3>Rebel’s sign</h3>
              <p>Already sponsored. Rebel weighs nearly 900 pounds and is best friends with Rogue and Theo.</p>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
