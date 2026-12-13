import type { Metadata } from 'next';
import { SqsImage } from '@/components/SqsImage';

export const metadata: Metadata = {
  title: 'Team and Residents',
  description: 'Meet the people who run Oinking Acres and some of the animals who live there.',
};

export default function WhoWeArePage() {
  return (
    <>
      <div className="banner">
        <SqsImage path="1611149430487-MM44QQAROCMG6A6N1U6P/7843.jpg" sizes="100vw" width={1125} height={765} alt="A fluffy white pig standing in the sun beside a barn" priority />
        <div className="banner-text">
          <div className="wrap">
            <h1>Team and Residents</h1>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="wrap">
          <h2>Our team</h2>
          <ul className="cards">
            <li>
              <SqsImage path="a61449b5-4d00-4b50-a5b4-1fbe04607708/Screenshot+2022-02-28+at+9.14.27+PM.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1125} height={1352} alt="Olivia Head smiling and holding a piglet" />
              <h3>Olivia Head</h3>
              <p className="meta">Founder</p>
              <p>Olivia adopted her first pig at 14. At 16, with help from her mom, Adele, she turned the family farm into a haven for unwanted pigs. She runs daily operations and social media, and knows every animal by name.</p>
            </li>
            <li>
              <SqsImage path="b6c6fe22-1efc-45eb-9c6d-8ab67036628c/E3FA5CCA-B02C-4BDD-9974-8775D2EC81E6.PNG" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1024} height={1536} alt="Denelle Key crouching next to a large pig in a barn" />
              <h3>Denelle Key</h3>
              <p className="meta">Community Relations Coordinator and Finance</p>
              <p>Denelle began volunteering in 2021 after hearing Theo’s story. With over 20 years in specialized banking, she looks after donors, events, and budgets. She lives in Indianapolis with four cats.</p>
            </li>
            <li>
              <SqsImage path="4815dca5-1eb9-46eb-9067-f7c67dbd3b07/IMG_20B90750885F-1.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1445} alt="Adele Head hugging a piglet on a grassy hill" />
              <h3>Adele Head</h3>
              <p className="meta">Team member</p>
              <p>Adele is a business owner and mother of four who rescued her first pig in 1997. She helped Olivia start the sanctuary and spends her free time caring for the animals.</p>
            </li>
            <li>
              <SqsImage path="fdef506b-c36f-444c-bf66-accc912ff825/Rupe+and+Mom.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={960} height={720} alt="Toni Howley kissing a black pig on the snout" />
              <h3>Toni Howley</h3>
              <p className="meta">Intake Coordinator</p>
              <p>Toni coordinates incoming animals. She worked in dog rescue until she adopted Rupert the pig, and now cares for some of our elderly and special-needs pigs at home.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="prose">
            <h2>The pigs</h2>
            <p>Several of our pigs escaped slaughter, most by jumping from trucks at about three weeks old. We call them “the ones that got away.” A $25 monthly sponsorship through Patreon helps feed and care for them, and lets us say yes to the next one.</p>
            <a className="button" href="https://www.patreon.com/oinkingacres">Sponsor a pig on Patreon</a>
          </div>
          <ul className="cards">
            <li>
              <SqsImage path="7aa8cb63-9112-405e-98fd-c08bb57617d1/IMG_8192.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1125} height={1370} alt="Theo, a pink pig with large upright ears, sitting in straw" />
              <h3>Theo</h3>
              <p>Theo was found in a ditch, burned and starved. After weeks of treatment at Purdue he made a full recovery. He is gentle and best friends with Rogue.</p>
            </li>
            <li>
              <SqsImage path="f5ec194b-9673-4b48-8b80-e6270749dbb1/IMG_EEB47FA05656-1.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1540} alt="Rogue, a large pink pig, standing in a barn doorway beside snow" />
              <h3>Rogue</h3>
              <p>Rogue leaped from a moving semi at three weeks old and was found lifeless on the roadside. A passerby brought her to us. She is goofy and sweet.</p>
            </li>
            <li>
              <SqsImage path="53b2da26-90ae-4f5d-8407-b0f092b708ba/IMG_2955F103D6A2-1.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1544} alt="Rebel, a large pink pig, looking out of a barn doorway in winter" />
              <h3>Rebel</h3>
              <p>Rebel was found on I-74, only a few miles from the farm. She is bold and loves being with Rogue and Theo.</p>
            </li>
            <li>
              <SqsImage path="2d76c4ef-9bf2-40f3-acc4-3b477d70dabb/IMG_CEC7D25A48BD-1+2.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1520} alt="Ripley, a large pink pig, standing in straw in a barn" />
              <h3>Ripley</h3>
              <p>Ripley arrived with road rash and skull fractures from hitting the pavement. Fully healed, she is curious and loves everyone.</p>
            </li>
            <li>
              <SqsImage path="a9d82bd8-d1d4-4e78-bfbd-0761fe9053ae/IMG_E411061D78EC-1.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1467} alt="Riot, a large pink pig, facing the camera in a barn" />
              <h3>Riot</h3>
              <p>Riot shattered a back leg landing on I-74 and needed surgery. She has recovered, and became instant friends with Ripley.</p>
            </li>
            <li>
              <SqsImage path="b34ca93b-4a70-41c4-8a22-24ad6bf0a9af/IMG_DF5AD43CCA74-1.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1548} alt="Reign, a pink pig, lifting her snout in the snow" />
              <h3>Reign</h3>
              <p>Reign broke her femur while being loaded for slaughter. We found her on Facebook Marketplace, and three pioneering surgeries put her back on her feet.</p>
            </li>
            <li>
              <SqsImage path="d1d8dda1-b1b5-4496-8ca6-edc4c73bbd5e/IMG_B3E03BD54447-1.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1550} alt="Toby, a young white pig, standing in front of a red shed" />
              <h3>Toby</h3>
              <p>Toby jumped from a semi near I-465 and escaped serious injury. He loves carrots and belly rubs.</p>
            </li>
            <li>
              <SqsImage path="dae1f67c-f1e5-4b78-a11b-d7d316f15a33/IMG_BD46B00B5BF1-1.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1517} alt="Turnip, a small white pig, standing in straw by a wooden shelter" />
              <h3>Turnip</h3>
              <p>Turnip was found days after Toby in the same area, so they may be related. He is the smallest truck jumper we have taken in.</p>
            </li>
            <li>
              <SqsImage path="f49030a0-87b9-4d38-bbab-19d63fba2e4a/IMG_1F6998FFB7F0-1.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1537} alt="Trixie, a pink pig, walking across straw and snow in sunlight" />
              <h3>Trixie</h3>
              <p>Trixie landed on I-65 and was hit by another vehicle. Her fractured pelvis healed with time and careful treatment.</p>
            </li>
            <li>
              <SqsImage path="3a10cf25-2233-4616-bfce-7c238d57eccb/IMG_FA3860F22F8D-1.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1465} alt="Regina, a pink pig, standing with her front feet up on a fence rail" />
              <h3>Regina</h3>
              <p>Regina was spared from slaughter and does everything at full speed. She loves snacks.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>The cows</h2>
          <ul className="cards">
            <li>
              <SqsImage path="1627327307629-ZMGLQSG3BWBHT5IJXP6O/IMG_8082.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1125} height={1387} alt="Bessy, a white cow with black ears and horns, walking through grass" />
              <h3>Bessy</h3>
              <p>Bessy was a stray picked up by Johnson County Animal Control. She enjoys apples, sunbathing, and neck scratches.</p>
            </li>
            <li>
              <SqsImage path="1627328942636-10TW9XG4EUXXSIA2LN38/82105.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1125} height={1384} alt="Buster, a young brown cow, eating from a person’s hand" />
              <h3>Buster</h3>
              <p>Call his name and Buster comes running across the pasture. He is closely bonded with Bessy.</p>
            </li>
          </ul>
          <div className="button-row"><a className="button" href="https://www.patreon.com/oinkingacres">Sponsor a cow on Patreon</a></div>
        </div>
      </section>

      <section className="section tinted">
        <div className="wrap">
          <div className="prose">
            <h2>And many more</h2>
            <p>Goats, sheep, donkeys, mini horses, and mules live here too. Joining Patreon at $10 a month helps care for our larger hoofed animals.</p>
          </div>
          <div className="gallery">
            <SqsImage path="6bad9672-1c55-4e1e-9c34-289192271a95/IMG_781F2718261C-1.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1412} alt="Two dark brown mules wearing halters outside a barn" />
            <SqsImage path="e4e9bd01-adc9-4e01-9b97-98598eb16578/IMG_8191.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1125} height={1380} alt="A reddish-brown donkey seen through a barn doorway" />
            <SqsImage path="b332d479-8fd2-418a-9974-aa357eb68f3c/Screenshot+2022-04-24+at+10.37.19+PM.png" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1125} height={1405} alt="A donkey and a black and white sheep sharing a tub of hay" />
          </div>
        </div>
      </section>
    </>
  );
}
