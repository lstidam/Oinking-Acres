import type { Metadata } from 'next';
import { SqsImage } from '@/components/SqsImage';

export const metadata: Metadata = {
  title: 'Sponsor a Turkey',
  description: 'Sponsor a rescued turkey at Oinking Acres for $25.',
};

export default function SponsorATurkeyPage() {
  return (
    <>
      <div className="banner">
        <SqsImage path="1692407941989-6OI9HNG0ZRY0DMOM6B37/image-asset.jpeg" sizes="100vw" width={2500} height={2500} alt="A cream-colored cow resting in tall grass under a blue sky" priority />
        <div className="banner-text">
          <div className="wrap">
            <h1>Sponsor a Turkey</h1>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="wrap">
          <div className="split split-wide">
            <div>
              <h2>Start a kinder tradition</h2>
              <p>This year, celebrate a turkey’s life instead of eating one. Over 46 million turkeys are killed each year for Thanksgiving. The ones who live with us were rescued from that fate.</p>
              <p>Turkeys are social, emotional birds with personalities all their own. A $25 sponsorship helps us care for them and reach other animals who need help.</p>
              <h3>Choose who to sponsor</h3>
              <ul>
                <li>Lurkey Turkey</li>
                <li>Junior</li>
                <li>Jerry</li>
                <li>June</li>
                <li>A donation in honor of Jeb</li>
              </ul>
              <a className="button" href="https://oinkingacres.org/sponsor-a-turkey">Sponsor a turkey on the official site</a>
            </div>
            <SqsImage path="1699285742364-HYRHU5P2798ROL7A96W9/image-asset.jpeg" sizes="(min-width: 52em) 33rem, 100vw" width={1667} height={2500} alt="A turkey with a red head and fanned white-tipped tail feathers" />
          </div>
        </div>
      </section>
    </>
  );
}
