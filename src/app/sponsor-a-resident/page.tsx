import type { Metadata } from 'next';
import { SqsImage } from '@/components/SqsImage';

export const metadata: Metadata = {
  title: 'Sponsor a Resident',
  description: 'Sponsor a farm animal at Oinking Acres for $25 a month.',
};

export default function SponsorAResidentPage() {
  return (
    <>
      <div className="banner">
        <SqsImage path="a0ecb987-f788-42cb-ad37-720ca470a554/IMG_0738.jpg" sizes="100vw" width={1179} height={1432} alt="A large pale pig lying on wood chips and looking at the camera" priority />
        <div className="banner-text">
          <div className="wrap">
            <h1>Sponsor a Resident</h1>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="wrap">
          <div className="prose">
            <h2>$25 a month cares for an animal</h2>
            <p>More than 300 animals live here. Your monthly sponsorship pays for feed, medical care, and supplies. In return we send updates, photos, and a handwritten note every few months. To get the notes, choose to receive mail when you sign up.</p>
          </div>
          <ul className="cards">
            <li>
              <SqsImage path="fa6ff783-5ced-48a4-9e16-16c7e78caef6/View+recent+photos+40.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1547} alt="A brown mule with white lower legs standing in a pasture" />
              <h3>The mules</h3>
              <p>Mabel and Myrtle came from a hoarding case. Margaret was left behind when her owners moved.</p>
              <p><a href="https://www.patreon.com/oinkingacres">Sponsor a mule</a></p>
            </li>
            <li>
              <SqsImage path="c4561171-5086-40d6-9891-b5cf1a5cb398/IMG_0743+2.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1440} alt="A white cow with black ears and horns in a golden field" />
              <h3>The cows</h3>
              <p>Bessy and Buster were strays. Bette, Birdie, Bruce, and Benita came from cruelty, hoarding, and neglect cases.</p>
              <p><a href="https://www.patreon.com/oinkingacres">Sponsor a cow</a></p>
            </li>
            <li>
              <SqsImage path="7aa8cb63-9112-405e-98fd-c08bb57617d1/IMG_8192.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1125} height={1370} alt="A pink pig with large upright ears sitting in straw" />
              <h3>The ones that got away</h3>
              <p>These pigs escaped slaughter, most by jumping off trucks at three weeks old.</p>
              <p><a href="https://www.patreon.com/oinkingacres">Sponsor one that got away</a></p>
            </li>
            <li>
              <SqsImage path="a311454c-b022-445e-894a-111cd3629376/IMG_0988.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1717} alt="A white goat standing in tall green grass" />
              <h3>The goats</h3>
              <p>Most were strays picked up by animal control. Others came from hoarding or neglect cases.</p>
              <p><a href="https://www.patreon.com/oinkingacres">Sponsor a goat</a></p>
            </li>
            <li>
              <SqsImage path="0101ffa7-cd42-4bca-82ed-8da74a69abed/IMG_2C0E568E1668-1.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1319} alt="Two black pigs resting their heads in straw" />
              <h3>The pigs</h3>
              <p>Nearly 100 pigs live here, each with their own personality, friends, and family groups.</p>
              <p><a href="https://www.patreon.com/oinkingacres">Sponsor a pig</a></p>
            </li>
            <li>
              <SqsImage path="2e15bed1-410a-4d7f-8492-1936803e8ffd/IMG_9485.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1563} alt="A small chestnut horse and a dark brown horse wearing halters" />
              <h3>The mini horses</h3>
              <p>Pearl recovered after surgery. Butterscotch came from a cruelty case, barely able to walk, and is now healthy.</p>
              <p><a href="https://www.patreon.com/oinkingacres">Sponsor a horse</a></p>
            </li>
            <li>
              <SqsImage path="0139819f-5c23-4a54-a4a0-2d7b533efe18/IMG_0990.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1541} alt="A brown and white sheep standing under a tree" />
              <h3>The sheep</h3>
              <p>Our sheep were strays or came from hoarding and neglect cases.</p>
              <p><a href="https://www.patreon.com/oinkingacres">Sponsor a sheep</a></p>
            </li>
            <li>
              <SqsImage path="83dfe14e-e7e7-42da-b42d-429ea5dc5054/IMG_0992.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1735} alt="A brown donkey with tall ears standing in a green field" />
              <h3>The donkeys</h3>
              <p>Merlynn, Georgie, and Ernie lost their owner. Dumplin came from a hoarding case.</p>
              <p><a href="https://www.patreon.com/oinkingacres">Sponsor a donkey</a></p>
            </li>
            <li>
              <SqsImage path="2294c4f9-cc3d-4a1a-97da-c36c58718cde/tempImage0oU74p.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={3024} height={4032} alt="A woman sitting in a field with two white livestock guardian dogs" />
              <h3>The dogs</h3>
              <p>Annie, Ally, Bonnie, and Ruger live with the goats and sheep and take guarding them seriously.</p>
              <p><a href="https://www.patreon.com/oinkingacres">Sponsor a dog</a></p>
            </li>
            <li>
              <SqsImage path="1768412309449-HJ0XIZIKU0Q7GMCU7A4I/unsplash-image-GvyyGV2uWns.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1667} height={2500} alt="A peacock with its blue and green tail feathers spread" />
              <h3>The birds</h3>
              <p>Chickens, ducks, geese, turkeys, and peacocks, all rescued or picked up as strays.</p>
              <p><a href="https://www.patreon.com/oinkingacres">Sponsor a bird</a></p>
            </li>
            <li>
              <SqsImage path="7bb72265-2e73-42a7-93ca-e168a19754c5/IMG_0BF1F08395AE-1.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1169} alt="A person holding three kittens, two tabby and one orange" />
              <h3>Kitty Cuddle Cottage</h3>
              <p>A $25 pledge helps rescue cats and kittens and pays for their medical care, spaying or neutering, and food.</p>
              <p><a href="https://www.patreon.com/oinkingacres">Support the cottage</a></p>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
