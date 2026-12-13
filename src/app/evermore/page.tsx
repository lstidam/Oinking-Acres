import type { Metadata } from 'next';
import { SqsImage } from '@/components/SqsImage';

export const metadata: Metadata = {
  title: 'Evermore',
  description: 'Evermore is a 78-acre expansion of Oinking Acres in Lizton, Indiana, for big pigs and large farm animals.',
};

export default function EvermorePage() {
  return (
    <>
      <div className="banner">
        <SqsImage path="1781639758899-KA5H3F27M9UBZSWL2UW1/unsplash-image-RTwXZuKcOtA.jpg" sizes="100vw" width={2500} height={1664} alt="A black and white spotted pig walking at the edge of a wood" priority />
        <div className="banner-text">
          <div className="wrap">
            <h1>Evermore</h1>
            <p>The next chapter of Oinking Acres, and a home for the ones that got away.</p>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="wrap">
          <div className="split split-wide split-top">
            <div>
              <h2>A second home for big animals</h2>
              <p>Evermore is 78 acres in Lizton, just 8 miles from our main sanctuary. Wooded, quiet, and crossed by a creek, it gives big pigs, cows, sheep, and other large animals more space than we can offer in Brownsburg.</p>
              <h2>Why we need it</h2>
              <p>Oinking Acres began with potbellied pigs, who often lose their homes because people underestimate the commitment. Then Theo and Rogue arrived. They showed us what large-breed pigs face: most are killed at five to six months old, and only a handful of places nationwide can take them in.</p>
              <p>Theo, Rogue, Rebel, Ripley, Riot, and Reign will be Evermore’s founding family of pigs.</p>
            </div>
            <SqsImage path="1781639945955-VHI989Y2JQQ6RJ6EM7L1/unsplash-image-nG_Y_TG3O-w.jpg" sizes="(min-width: 52em) 33rem, 100vw" width={2500} height={1667} alt="A pink pig grazing on a grassy hillside" />
          </div>
        </div>
      </section>

      <section className="section tinted">
        <div className="wrap">
          <div className="prose">
            <h2>The Brownsburg farm is staying</h2>
            <p>We are not moving. Our main sanctuary keeps its events and open hours, and most residents will stay where they are.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split split-top">
            <div>
              <h2>What is done</h2>
              <ul>
                <li>Bought the land, with help from a few generous donors and a short-term loan we are still repaying.</li>
                <li>Replaced sections of old fencing and cleared out the barns.</li>
                <li>Built a sheep area and moved the sheep in.</li>
                <li>Welcomed Cordelia, Sybil, and Flossie, three equines who survived severe neglect.</li>
              </ul>
            </div>
            <div>
              <h2>What comes next</h2>
              <p>Before the pigs can move to their woods, we need to build:</p>
              <ul>
                <li>a road</li>
                <li>secure fencing</li>
                <li>a barn or shelter</li>
                <li>a well</li>
              </ul>
              <p>The work will happen in phases as time and money allow.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="prose">
            <h2>Help build Evermore</h2>
            <p>Donors can walk the land with Olivia and Tanner while it is still taking shape.</p>
            <ul>
              <li><strong>$250 or more:</strong> a private 30-minute walking tour for you and one guest.</li>
              <li><strong>$500 or more:</strong> a private one-hour tour and buggy ride for you and up to three guests.</li>
            </ul>
            <p>To donate or set up a tour, email <a href="mailto:oinkingacres@gmail.com">oinkingacres@gmail.com</a>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
