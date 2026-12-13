import type { Metadata } from 'next';
import { SqsImage } from '@/components/SqsImage';

export const metadata: Metadata = {
  title: 'Merch',
  description: 'Shirts, calendars, and gifts that support the animals at Oinking Acres.',
};

export default function MerchPage() {
  return (
    <>
      <div className="banner">
        <SqsImage path="863eb74d-fd0a-4047-b692-e5eeab500109/Screenshot+2022-04-24+at+10.50.36+PM.png" sizes="100vw" width={1125} height={1387} alt="A pink pig and a peacock standing near each other in a yard" priority />
        <div className="banner-text">
          <div className="wrap">
            <h1>Merch</h1>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="wrap">
          <div className="prose">
            <h2>Shop for the animals</h2>
            <p>Every purchase helps care for our residents. Each item opens on the official store, where you can choose a size and check out.</p>
            <a className="button" href="https://oinkingacres.org/merch">See the full store</a>
          </div>
          <ul className="cards">
            <li>
              <SqsImage path="5c09ca26-d336-4dea-865c-738d26bb0133/tempImagewRCfBs.gif" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={3024} height={4032} alt="Dark teal crewneck with an Evermore pig design on the chest" />
              <h3><a href="https://oinkingacres.org/store/winter-evermore-teal-crewneck">Winter Evermore Teal Crewneck</a></h3>
              <p className="price">$50</p>
            </li>
            <li>
              <SqsImage path="0d4a3a82-c032-4753-b25f-08f7a9f4fc97/Pink+Red+Coquette+Whimsical+Merry+Christmas+Greeting+Card.png" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1500} height={1500} alt="Pink plush pig with a red bow inside a striped Christmas label" />
              <h3><a href="https://oinkingacres.org/store/elwyns-christmas-cuddle-bundle">Elwyn&#x27;s Christmas Cuddle Bundle</a></h3>
              <p className="price">$35</p>
            </li>
            <li>
              <SqsImage path="8062fc87-1c91-4f33-aad3-5e67f66f7741/tempImageCViWSf.gif" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={3024} height={4032} alt="Burgundy long sleeve shirt with an Evermore pig design on the chest" />
              <h3><a href="https://oinkingacres.org/store/winter-evermore-burgundy-long-sleeve-t-shirt">Winter Evermore Burgundy Long Sleeve T-Shirt</a></h3>
              <p className="price">$30</p>
            </li>
            <li>
              <SqsImage path="cb60b233-2804-4358-9a87-20a3a2d1ab91/IMG_5876.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={876} height={670} alt="Calendar cover showing a gray pig named Toad in a field of yellow flowers" />
              <h3><a href="https://oinkingacres.org/store/2027-oinking-acres-calendar">2027 Oinking Acres Calendar</a></h3>
              <p className="price">$26</p>
            </li>
            <li>
              <SqsImage path="83a1030e-f725-47cd-86ad-120858badece/IMG_6229.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1131} height={865} alt="Calendar cover showing a man with a herd of cows at the edge of a wood" />
              <h3><a href="https://oinkingacres.org/store/2027-cowlendar">2027 Cowlendar</a></h3>
              <p className="price">$26</p>
            </li>
            <li>
              <SqsImage path="fc1bf1f3-32e6-4f2c-bf3b-3145c27eb793/tempImagewXLxAS.gif" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={3024} height={4032} alt="Orange pumpkin-shaped card with a pig’s face" />
              <h3><a href="https://oinkingacres.org/store/pumpkin-donation-cards">Pumpkin Donation Cards</a></h3>
              <p className="price">$10</p>
            </li>
            <li>
              <SqsImage path="669ba8e9-72b0-4a8a-9631-e72b616d4a7c/tempImagexL18z9.gif" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={3024} height={4032} alt="Bright pink crewneck with a white pig face logo" />
              <h3><a href="https://oinkingacres.org/store/pink-oa-crewneck">Pink OA crewneck</a></h3>
              <p className="price">$45</p>
            </li>
            <li>
              <SqsImage path="ebe9cdbb-5e77-425a-862d-cb3a511ead47/tempImageKFrPTt.gif" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={3024} height={4032} alt="Dark gray T-shirt with a floral Evermore pig design" />
              <h3><a href="https://oinkingacres.org/store/evermore-t-shirts">Evermore T-Shirts</a></h3>
              <p className="price">$25</p>
            </li>
            <li>
              <SqsImage path="67955196-f0fa-4869-95e8-4b4ab256f6fc/tempImagePTIF6c.gif" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={3024} height={4032} alt="Gray V-neck T-shirt with two small pink pig faces on the chest" />
              <h3><a href="https://oinkingacres.org/store/show-me-your-piggies-ladies-cut-v-neck">Show Me Your Piggies Ladies Cut V-Neck</a></h3>
              <p className="price">$30</p>
            </li>
            <li>
              <SqsImage path="a8fe25ef-d841-47ff-beaa-3e163890640c/tempImageOPH4Hh.gif" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={3024} height={4032} alt="Gray crew neck T-shirt with two small pink pig faces on the chest" />
              <h3><a href="https://oinkingacres.org/store/show-me-your-piggies-t-shirt">Show Me Your Piggies T-Shirt</a></h3>
              <p className="price">$30</p>
            </li>
            <li>
              <SqsImage path="c5c5ac94-2562-44c8-957a-461aeda66fea/tempImageW1Eqh4.gif" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={3024} height={4032} alt="Blue crewneck with a white pig face logo" />
              <h3><a href="https://oinkingacres.org/store/blue-oa-crewneck">Blue OA Crewneck</a></h3>
              <p className="price">$45</p>
            </li>
            <li>
              <SqsImage path="498b8e8e-be64-4eba-bb35-e94c94636873/tempImageDjeGuo.gif" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={3024} height={4032} alt="Red T-shirt with a white pig face in a circle of text" />
              <h3><a href="https://oinkingacres.org/store/red-oinking-acres-shirt">Red Oinking Acres Shirt</a></h3>
              <p className="price">$25</p>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
