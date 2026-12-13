export type NavLink = { label: string; href: string };
export type NavMenu = { label: string; id: string; items: NavLink[] };
export type NavEntry = NavLink | NavMenu;

export const isMenu = (entry: NavEntry): entry is NavMenu => 'items' in entry;

export const nav: NavEntry[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    id: 'menu-about',
    items: [
      { label: 'What We Do', href: '/what-we-do/' },
      { label: 'Team and Residents', href: '/who-we-are/' },
      { label: 'Evermore', href: '/evermore/' },
    ],
  },
  {
    label: 'Visit',
    id: 'menu-visit',
    items: [
      { label: 'Plan Your Visit', href: '/visit/' },
      { label: 'Special Events', href: '/special-events/' },
      { label: 'Kitty Cuddle Cottage', href: '/kitty-cuddle-cottage/' },
      { label: 'Rent the Patio', href: '/the-patio/' },
    ],
  },
  {
    label: 'Sponsor',
    id: 'menu-sponsor',
    items: [
      { label: 'Sponsor a Resident', href: '/sponsor-a-resident/' },
      { label: 'Sponsor a Turkey', href: '/sponsor-a-turkey/' },
      { label: 'Buy an Animal a Present', href: '/buy-an-animal-a-present/' },
    ],
  },
  {
    label: 'Get Involved',
    id: 'menu-get-involved',
    items: [
      { label: 'How to Help', href: '/how-to-help/' },
      { label: 'Take Action', href: '/take-action/' },
      { label: 'Donate Your Pumpkins', href: '/donate-your-pumpkins/' },
      { label: 'Stay Connected', href: '/stay-connected/' },
    ],
  },
  { label: 'Merch', href: '/merch/' },
  { label: 'Contact', href: '/contact/' },
];
