import type { Metadata } from 'next';
import Link from 'next/link';
import { SqsImage } from '@/components/SqsImage';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Email Oinking Acres Farm Rescue and Sanctuary in Brownsburg, Indiana.',
};

export default function ContactPage() {
  return (
    <>
      <div className="banner">
        <SqsImage path="1590897001926-KNRW1M4NDWARPIRYCDTI/IMG_1612.jpg" sizes="100vw" width={1125} height={792} alt="A black pig standing in long dry grass" priority />
        <div className="banner-text">
          <div className="wrap">
            <h1>Contact</h1>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="wrap">
          <div className="split wide-text">
            <div>
              <h2>Get in touch</h2>
              <p>Email is the best way to reach us: <a href="mailto:oinkingacres@gmail.com">oinkingacres@gmail.com</a></p>
              <address>Oinking Acres<br />8420 North County Road 650 East<br />Brownsburg, IN 46112</address>
              <p className="space-above"><Link href="/visit/">Check when you can visit</Link></p>
              <h2>Surrendering an animal</h2>
              <p>Email us and we will reply as soon as we can. We receive far more requests than we can meet, so we usually cannot take animals from their owners.</p>
              <p>We are a farm animal rescue. We are not licensed for wildlife such as wild ducks, wild rabbits, or raccoons, and we are not set up to accept surrendered dogs or cats.</p>
            </div>
            <SqsImage path="1568599893902-O601W7JEBN72AGW124JA/IMG_8835.JPG" sizes="(min-width: 52em) 33rem, 100vw" width={2500} height={3333} alt="Two black pigs walking across a dirt paddock at sunset" />
          </div>
        </div>
      </section>
    </>
  );
}
