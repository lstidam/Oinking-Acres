import { PageBanner } from '@/components/PageBanner';
import { SIZES, Photo, type PhotoSource } from '@/components/Photo';
import { products } from '@/data/merch';
import { pageMetadata } from '@/lib/pageMetadata';

const banner: PhotoSource = { path: '863eb74d-fd0a-4047-b692-e5eeab500109', width: 1125, height: 1387, alt: 'A pink pig and a peacock standing near each other in a yard' };

export const metadata = pageMetadata({ title: 'Merch', description: 'Shirts, calendars, and gifts that support the animals at Oinking Acres.', image: banner });

export default function MerchPage() {
  return (
    <>
      <PageBanner title="Merch" image={banner} />
      <section className="section">
        <div className="wrap">
          <div className="prose">
            <h2>Shop for the animals</h2>
            <p>Every purchase helps care for our residents. Each item opens on the official store, where you can choose a size and check out.</p>
            <a className="button" href="https://oinkingacres.org/merch">See the full store</a>
          </div>
          <ul className="cards">
            {products.map((product) => (
              <li key={product.href}>
                <Photo {...product.image} sizes={SIZES.third} />
                <h3><a href={product.href}>{product.name}</a></h3>
                <p className="meta">${product.price}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
