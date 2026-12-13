import type { Metadata } from 'next';
import { PageBanner } from '@/components/PageBanner';
import { SqsImage } from '@/components/SqsImage';

export const metadata: Metadata = {
  title: 'Buy an Animal a Present',
  description: 'Buy feed, straw, or shavings for the animals at Oinking Acres.',
};

export default function BuyAnAnimalAPresentPage() {
  return (
    <>
      <PageBanner title="Buy an Animal a Present" image={{ path: '58b47b26-904b-4c0c-abb0-6c4d84234e97/Screenshot+2022-04-24+at+10.49.25+PM.png', width: 1125, height: 1373, alt: 'A pink pig with a gray patch on its head standing on wood chips' }} />
      <section className="section">
        <div className="wrap">
          <div className="prose">
            <h2>Pick a gift and we will collect it</h2>
            <p>Your payment goes toward that item on our weekly feed run. It is the most practical and economical way to keep everyone fed and warm. Links lead to checkout on the official site.</p>
          </div>
          <ul className="cards cards-contain">
            <li>
              <SqsImage path="ee539e5e-9eb2-4f57-88f0-7ff0de9b2058/IMG_5717.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1504} alt="A bag of DuMOR hog grower feed" />
              <h3>Pig feed</h3>
              <p>We go through more than 2,000 pounds of feed every week.</p>
              <p><a className="action-link" href="https://oinkingacres.org/buy-an-animal-a-present">Buy a bag of pig feed</a></p>
            </li>
            <li>
              <SqsImage path="76dd98dc-29ba-4c04-82ee-78f6de0198dc/IMG_5718.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1460} alt="A bag of pine shavings" />
              <h3>Shavings</h3>
              <p>Keeps the barn fresh and clean.</p>
              <p><a className="action-link" href="https://oinkingacres.org/buy-an-animal-a-present">Buy a bag of shavings</a></p>
            </li>
            <li>
              <SqsImage path="1733709675199-8BL898QFVA6CO5QWF5CC/unsplash-image-xtoxMDfqdyA.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={2500} height={1875} alt="Stacked bales of straw" />
              <h3>Straw</h3>
              <p>Keeps the animals warm.</p>
              <p><a className="action-link" href="https://oinkingacres.org/buy-an-animal-a-present">Buy a bale of straw</a></p>
            </li>
            <li>
              <SqsImage path="5bae446f-c589-4269-b98c-1f50a8d11b3d/IMG_35E4B95453ED-1.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1438} alt="A bag of DuMOR all flock pellets" />
              <h3>Bird feed</h3>
              <p>All-flock feed for our chickens, ducks, geese, and turkeys.</p>
              <p><a className="action-link" href="https://oinkingacres.org/buy-an-animal-a-present">Buy a bag of bird feed</a></p>
            </li>
            <li>
              <SqsImage path="6b171ccc-c7e4-4f4a-a794-665b126d1ff5/IMG_EEBCA1C547D9-1.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1542} alt="A bag of Purina Equine Senior feed" />
              <h3>Senior horse feed</h3>
              <p>For the donkeys.</p>
              <p><a className="action-link" href="https://oinkingacres.org/buy-an-animal-a-present">Buy a bag of donkey feed</a></p>
            </li>
            <li>
              <SqsImage path="8e5a3ee9-6108-4282-a795-4234ee5b836f/IMG_6EAD3F19D998-1.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1651} alt="A bag of DuMOR goat sweet feed" />
              <h3>Goat feed</h3>
              <p>For Sully and his friends.</p>
              <p><a className="action-link" href="https://oinkingacres.org/buy-an-animal-a-present">Buy a bag of goat feed</a></p>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
