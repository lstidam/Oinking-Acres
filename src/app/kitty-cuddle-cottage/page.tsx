import type { Metadata } from 'next';
import { SqsImage } from '@/components/SqsImage';

export const metadata: Metadata = {
  title: 'Kitty Cuddle Cottage',
  description: 'Meet adoptable cats and kittens at the Kitty Cuddle Cottage at Oinking Acres.',
};

export default function KittyCuddleCottagePage() {
  return (
    <>
      <div className="banner">
        <SqsImage path="1758134579719-L09TFAUUW5S702DBSVRW/unsplash-image-YCPkW_r_6uA.jpg" sizes="100vw" width={2500} height={1672} alt="Four kittens peeking out of a woven basket under lilac flowers" priority />
        <div className="banner-text">
          <div className="wrap">
            <h1>Kitty Cuddle Cottage</h1>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="wrap">
          <div className="split split-wide">
            <div>
              <h2>A place for cats who need one</h2>
              <p>We get an overwhelming number of calls about unwanted cats and kittens. The cottage is where we care for the ones we take in, and where you can spend time with those ready for a home.</p>
              <dl className="facts">
                <dt>Open</dt><dd>When the farm is open, if we have enough volunteers</dd>
                <dt>Donation</dt><dd>$5 per person</dd>
                <dt>Ages</dt><dd>Best for children over 8, with an adult</dd>
              </dl>
            </div>
            <SqsImage path="3cafa5fa-cce8-4870-a765-c1b8eeaccdc7/Screenshot+2025-09-17+at+2.38.45%E2%80%AFPM.jpeg" sizes="(min-width: 52em) 33rem, 100vw" width={1179} height={1462} alt="The Kitty Cuddle Cottage, a small wooden cabin with a red roof and front porch" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Cats looking for a home</h2>
          <ul className="cards">
            <li>
              <SqsImage path="33041804-ed9f-4c06-bc13-06ad34c1fccd/tempImagejByxev.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={3024} height={4032} alt="Maddox, a white kitten with gray-brown patches on his head, sitting on a ladder" />
              <h3>Maddox</h3>
              <p>16 weeks old, brown and white domestic shorthair, neutered male</p>
            </li>
            <li>
              <SqsImage path="f5163786-2a04-4417-95b7-9ce1b2f98c52/Screenshot+2026-10-08+at+1.36.31%E2%80%AFPM.jpeg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={1179} height={1412} alt="Lola, a white cat with gray patches, standing on a wooden step" />
              <h3>Lola</h3>
              <p>2 years old, gray and white domestic shorthair, spayed female</p>
            </li>
            <li>
              <SqsImage path="648093af-9842-4218-b735-4f75ef2d37c4/tempImage2ars6d.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={3024} height={4032} alt="Tiger, an orange tabby cat, lying on a shelf and tilting his head" />
              <h3>Tiger</h3>
              <p>7 years old, orange tabby domestic shorthair, neutered male</p>
            </li>
            <li>
              <SqsImage path="d55a2448-a2e7-40e8-9d91-d29a8e5cb725/tempImagefqXJNy.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={3024} height={4032} alt="Murdoch, a white kitten with a gray cap and dark tail, standing by a window" />
              <h3>Murdoch</h3>
              <p>16 weeks old, brown and white domestic shorthair, neutered male</p>
            </li>
            <li>
              <SqsImage path="d7c5178b-7a9a-4e59-87f3-bf198bf6831d/tempImageP3nksY.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={3024} height={4032} alt="Sushi, a white, orange and brown calico cat, crouching on a rug" />
              <h3>Sushi, or Momma Kitty</h3>
              <p>3 to 5 years old, calico domestic shorthair, female</p>
            </li>
            <li>
              <SqsImage path="830cda3b-aff6-4f53-b874-168226bc1c1e/tempImageN3iTL8.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={3024} height={4032} alt="Daisy, a gray kitten, standing beside a white ladder" />
              <h3>Daisy</h3>
              <p>6 months old, gray domestic shorthair, female</p>
            </li>
            <li>
              <SqsImage path="0fe17984-517b-4cca-85ba-ccb874b0c398/tempImage2jUrfg.jpg" sizes="(min-width: 62em) 22rem, (min-width: 40em) 45vw, 100vw" width={3024} height={4032} alt="Saturn, a brown tabby and white kitten, being held up in a person’s hands" />
              <h3>Saturn</h3>
              <p>16 weeks old, brown and white domestic shorthair, female</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section tinted">
        <div className="wrap">
          <div className="prose">
            <h2>How to adopt</h2>
            <ul>
              <li>Applying costs $10, which is not refundable.</li>
              <li>We check everything on the form, including vet references. If something is missing or cannot be verified, we move on to the next applicant.</li>
              <li>Applying does not guarantee approval, and we can decline any application.</li>
              <li>We do not do same-day adoptions.</li>
            </ul>
            <a className="button" href="https://form.jotform.com/92124071786155">Apply to adopt a cat</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Already adopted</h2>
          <p>These cats have found their families.</p>
          <ul className="name-list">
            <li>Agent Floof</li>
            <li>Apple</li>
            <li>Arthur</li>
            <li>Autumn and Mummy Cat</li>
            <li>Baby Corn</li>
            <li>Basil</li>
            <li>Beatrice</li>
            <li>Betsy</li>
            <li>Blossom</li>
            <li>Boots</li>
            <li>Cali</li>
            <li>Candy Corn</li>
            <li>Charlie</li>
            <li>Charlotte</li>
            <li>Clementine</li>
            <li>Cosmic Brownie</li>
            <li>Cotton</li>
            <li>Cougar</li>
            <li>Cutie</li>
            <li>Dahalia</li>
            <li>Daisy</li>
            <li>Darling</li>
            <li>Domino</li>
            <li>Dr. Pepper</li>
            <li>Fanta (Orange Kitten)</li>
            <li>Feta</li>
            <li>Garfield</li>
            <li>Ghost</li>
            <li>Gracie</li>
            <li>Green Bean</li>
            <li>Gretchen</li>
            <li>Gummy Bear</li>
            <li>Gus</li>
            <li>Hank</li>
            <li>Hansel</li>
            <li>Hazel</li>
            <li>Hiccup</li>
            <li>Hollie</li>
            <li>Honey, Henry, Marvel</li>
            <li>Ivy</li>
            <li>Jaguar</li>
            <li>Jason</li>
            <li>Jax</li>
            <li>Jesse</li>
            <li>Jewel</li>
            <li>Jingle</li>
            <li>Jolly</li>
            <li>Josephine</li>
            <li>Kai</li>
            <li>Katniss</li>
            <li>Lafayette</li>
            <li>Lana</li>
            <li>Leah</li>
            <li>Leo</li>
            <li>Levi</li>
            <li>Lewis</li>
            <li>Lil Bean</li>
            <li>Lilith</li>
            <li>Lima Bean</li>
            <li>Lindy</li>
            <li>Little Debbie</li>
            <li>Lizzie</li>
            <li>Loka</li>
            <li>Lovey</li>
            <li>Lucey</li>
            <li>Lulu</li>
            <li>Mama Tiger</li>
            <li>Mars</li>
            <li>Maverick</li>
            <li>Maxxine</li>
            <li>Mia</li>
            <li>Milo</li>
            <li>MoonPie</li>
            <li>Mother Maud</li>
            <li>Mr. Mayor</li>
            <li>Olive</li>
            <li>Opal</li>
            <li>Oscar</li>
            <li>Otis</li>
            <li>Ozzy</li>
            <li>Panther</li>
            <li>Parsley</li>
            <li>Peaches</li>
            <li>Pinto Bean</li>
            <li>Pluto</li>
            <li>Polka Dot</li>
            <li>Poppie</li>
            <li>Priah</li>
            <li>Pumpkin</li>
            <li>Ralph, also known as Big Chedda</li>
            <li>Rocky</li>
            <li>Rosemary</li>
            <li>Rosie</li>
            <li>Sadie</li>
            <li>Sawyer</li>
            <li>Shirley</li>
            <li>Shrew</li>
            <li>Skippy</li>
            <li>Skittles</li>
            <li>Sookie</li>
            <li>Spike</li>
            <li>Spinach</li>
            <li>Sprite (Gray Kitten)</li>
            <li>Squash</li>
            <li>Starry (Gray Kitten)</li>
            <li>Stormy</li>
            <li>String Bean</li>
            <li>SunKist</li>
            <li>Sunny</li>
            <li>Tara</li>
            <li>Tortellini</li>
            <li>Twix</li>
            <li>Venus</li>
            <li>Zebra Cake</li>
            <li>Zeke</li>
            <li>Zinger</li>
          </ul>
        </div>
      </section>
    </>
  );
}
