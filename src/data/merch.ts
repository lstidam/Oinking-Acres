import type { PhotoSource } from '@/components/Photo';

export type Product = { name: string; /** US dollars */ price: number; href: string; image: PhotoSource };

/** Featured items on the Merch page, in display order. Each links to the official store. */
export const products: Product[] = [
  { name: 'Winter Evermore Teal Crewneck', price: 50, href: 'https://oinkingacres.org/store/winter-evermore-teal-crewneck', image: { path: '5c09ca26-d336-4dea-865c-738d26bb0133', width: 3024, height: 4032, alt: 'Dark teal crewneck with an Evermore pig design on the chest' } },
  { name: 'Elwyn’s Christmas Cuddle Bundle', price: 35, href: 'https://oinkingacres.org/store/elwyns-christmas-cuddle-bundle', image: { path: '0d4a3a82-c032-4753-b25f-08f7a9f4fc97', width: 1500, height: 1500, alt: 'Pink plush pig with a red bow inside a striped Christmas label' } },
  { name: 'Winter Evermore Burgundy Long Sleeve T-Shirt', price: 30, href: 'https://oinkingacres.org/store/winter-evermore-burgundy-long-sleeve-t-shirt', image: { path: '8062fc87-1c91-4f33-aad3-5e67f66f7741', width: 3024, height: 4032, alt: 'Burgundy long sleeve shirt with an Evermore pig design on the chest' } },
  { name: '2027 Oinking Acres Calendar', price: 26, href: 'https://oinkingacres.org/store/2027-oinking-acres-calendar', image: { path: 'cb60b233-2804-4358-9a87-20a3a2d1ab91', width: 876, height: 670, alt: 'Calendar cover showing a gray pig named Toad in a field of yellow flowers' } },
  { name: '2027 Cowlendar', price: 26, href: 'https://oinkingacres.org/store/2027-cowlendar', image: { path: '83a1030e-f725-47cd-86ad-120858badece', width: 1131, height: 865, alt: 'Calendar cover showing a man with a herd of cows at the edge of a wood' } },
  { name: 'Pumpkin Donation Cards', price: 10, href: 'https://oinkingacres.org/store/pumpkin-donation-cards', image: { path: 'fc1bf1f3-32e6-4f2c-bf3b-3145c27eb793', width: 3024, height: 4032, alt: 'Orange pumpkin-shaped card with a pig’s face' } },
  { name: 'Pink OA crewneck', price: 45, href: 'https://oinkingacres.org/store/pink-oa-crewneck', image: { path: '669ba8e9-72b0-4a8a-9631-e72b616d4a7c', width: 3024, height: 4032, alt: 'Bright pink crewneck with a white pig face logo' } },
  { name: 'Evermore T-Shirts', price: 25, href: 'https://oinkingacres.org/store/evermore-t-shirts', image: { path: 'ebe9cdbb-5e77-425a-862d-cb3a511ead47', width: 3024, height: 4032, alt: 'Dark gray T-shirt with a floral Evermore pig design' } },
  { name: 'Show Me Your Piggies Ladies Cut V-Neck', price: 30, href: 'https://oinkingacres.org/store/show-me-your-piggies-ladies-cut-v-neck', image: { path: '67955196-f0fa-4869-95e8-4b4ab256f6fc', width: 3024, height: 4032, alt: 'Gray V-neck T-shirt with two small pink pig faces on the chest' } },
  { name: 'Show Me Your Piggies T-Shirt', price: 30, href: 'https://oinkingacres.org/store/show-me-your-piggies-t-shirt', image: { path: 'a8fe25ef-d841-47ff-beaa-3e163890640c', width: 3024, height: 4032, alt: 'Gray crew neck T-shirt with two small pink pig faces on the chest' } },
  { name: 'Blue OA Crewneck', price: 45, href: 'https://oinkingacres.org/store/blue-oa-crewneck', image: { path: 'c5c5ac94-2562-44c8-957a-461aeda66fea', width: 3024, height: 4032, alt: 'Blue crewneck with a white pig face logo' } },
  { name: 'Red Oinking Acres Shirt', price: 25, href: 'https://oinkingacres.org/store/red-oinking-acres-shirt', image: { path: '498b8e8e-be64-4eba-bb35-e94c94636873', width: 3024, height: 4032, alt: 'Red T-shirt with a white pig face in a circle of text' } },
];
