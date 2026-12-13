import type { Metadata } from 'next';
import { SqsImage } from '@/components/SqsImage';

export const metadata: Metadata = {
  title: 'How to Help',
  description: 'Donate, volunteer, or become a corporate sponsor of Oinking Acres.',
};

export default function HowToHelpPage() {
  return (
    <>
      <div className="banner">
        <SqsImage path="1568415059523-ICUVVKJLQ6P9X3WE9342/IMG_9754.jpg" sizes="100vw" width={1125} height={1200} alt="A muddy gray pig standing in a puddle beside a wooden fence" priority />
        <div className="banner-text">
          <div className="wrap">
            <h1>How to Help</h1>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="wrap">
          <h2>Give</h2>
          <p>Donations are tax deductible and keep our barn doors open.</p>
          <ul className="ways">
            <li>
              <div>
                <h3>One-time donation</h3>
                <p>Give through Indianapolis Gives.</p>
              </div>
              <a className="button" href="https://www.indianapolisgives.org/organization/Oinkingacres">Donate today</a>
            </li>
            <li>
              <div>
                <h3>Monthly on Patreon</h3>
                <p>Steady support for the animals, with inside news from the farm for you.</p>
              </div>
              <a className="button" href="https://www.patreon.com/oinkingacres">Join on Patreon</a>
            </li>
            <li>
              <div>
                <h3>PayPal</h3>
                <p>Goes toward feed, supplies, and vet bills.</p>
              </div>
              <a className="button" href="https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&amp;hosted_button_id=RCQDGQB569K2L">Give with PayPal</a>
            </li>
            <li>
              <div>
                <h3>Venmo</h3>
                <p>Goes toward feed, supplies, and vet bills.</p>
              </div>
              <a className="button" href="https://venmo.com/oinkingacres">Give with Venmo</a>
            </li>
            <li>
              <div>
                <h3>Amazon wish list</h3>
                <p>Send an item we need.</p>
              </div>
              <a className="button" href="https://www.amazon.com/hz/wishlist/ls/3V73GXQZD44IE">Shop the Amazon list</a>
            </li>
            <li>
              <div>
                <h3>Chewy wish list</h3>
                <p>Send food or supplies.</p>
              </div>
              <a className="button" href="https://www.chewy.com/g/oinking-acres-farm-rescue-sanctuary_b116093925">Shop the Chewy list</a>
            </li>
          </ul>
        </div>
      </section>

      <section className="section tinted">
        <div className="wrap">
          <div className="split wide-text">
            <div>
              <h2>Volunteer</h2>
              <p>Running a sanctuary is hard work, and volunteers are a vital part of it. We need people who can help with daily farm life on a regular basis.</p>
              <ul>
                <li>You must be 18 or older.</li>
                <li>We ask for four shifts a month.</li>
              </ul>
              <p><a href="https://oinkingacres.org/s/Oinking-Acres-Volunteer-Requirements.docx">Read the volunteer guidelines and FAQ (Word document)</a></p>
              <a className="button" href="https://form.jotform.com/80356639266162">Apply to volunteer</a>
            </div>
            <SqsImage path="42d7b869-9a49-437a-afaf-5bc200d138a4/IMG_8196.jpg" sizes="(min-width: 52em) 33rem, 100vw" width={1125} height={1680} alt="A small white pig sitting on wood chips in a barn" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="prose">
            <h2>Become a corporate sponsor</h2>
            <p>Sponsors pay for animal care, rescues, education, and better facilities. Your company gets recognition online, at events, and at the farm, along with regular reports on what your support achieved.</p>
          </div>
          <div className="table-scroll" role="region" aria-labelledby="packages" tabIndex={0}>
            <table>
              <caption id="packages">Sponsorship packages</caption>
              <thead><tr><th scope="col">Package</th><th scope="col">Gift</th><th scope="col">What you receive</th></tr></thead>
              <tbody>
                <tr><th scope="row">Sanctuary Sustainer</th><td>$50,000+</td><td>Event or building naming rights, logo on all materials, VIP tours, monthly social media spotlight, and a VIP visit day for your company</td></tr>
                <tr><th scope="row">Platinum</th><td>$25,000+</td><td>Event or building naming rights, logo on all materials, VIP tours, and a monthly social media spotlight</td></tr>
                <tr><th scope="row">Gold</th><td>$10,000+</td><td>Logo on website and social media, quarterly social media features, and an animal sponsorship</td></tr>
                <tr><th scope="row">Silver</th><td>$5,000+</td><td>Logo on website, two social media mentions, and a group farm tour</td></tr>
                <tr><th scope="row">Bronze Plus</th><td>$2,500+</td><td>Name or logo on website, one social media mention, and a group farm tour</td></tr>
                <tr><th scope="row">Bronze</th><td>$1,000+</td><td>Social media thank-you, digital certificate, and your name on the sponsorship page</td></tr>
              </tbody>
            </table>
          </div>
          <p className="space-above-lg">Your support also makes community events possible, such as the Valenswine Party, Farm Yoga, and the Great Pumpkin Drop.</p>
          <p>To talk about a package, email Denelle Key, Community Relations Coordinator, at <a href="mailto:denelle@oinkingacres.org">denelle@oinkingacres.org</a>.</p>
        </div>
      </section>
    </>
  );
}
