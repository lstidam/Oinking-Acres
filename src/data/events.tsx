import type { ReactNode } from 'react';
import type { PhotoSource } from '@/components/Photo';

export type SiteEvent = {
  title: string;
  /** Last day of the event, YYYY-MM-DD. After this date it counts as past. */
  ends: string;
  /** Short date line for the Visit page list, e.g. "December 5 and 6, 2026" */
  shortDates: string;
  /** Suffix after the title in the Visit page list, e.g. ", at Evermore" */
  shortSuffix?: string;
  poster?: PhotoSource;
  facts: [label: string, value: ReactNode][];
  details: ReactNode;
  link: { href: string; label: string; button: boolean };
};

/** Older events shown only as a short line under "Past events", most recent first */
export const earlierEvents: { dates: string; title: string }[] = [
  { dates: 'November 27 to 29, 2026', title: 'Thanksgiving Weekend Tours with Tanner, at Evermore' },
  { dates: 'October 31, 2026', title: 'Hoggy Halloween' },
];

// Listed soonest first.
export const events: SiteEvent[] = [
  {
    title: 'Christmas with the Cows',
    ends: '2026-12-06',
    shortDates: 'December 5 and 6, 2026',
    shortSuffix: ', at Evermore',
    poster: {
      path: '1795541182587-Z208R9IY7FYQ203OMCLM',
      width: 1429,
      height: 2000,
      alt: 'Event poster: a brown cow wearing a Christmas wreath',
    },
    facts: [
      ['Dates', <><time dateTime="2026-12-05">Saturday, December 5</time> and <time dateTime="2026-12-06">Sunday, December 6, 2026</time></>],
      ['Times', 'Tours at 12, 1, 2, and 3 p.m.'],
      ['Place', 'Evermore, Lizton, Indiana'],
      ['Cost', '$25 per person, bought in advance'],
    ],
    details: (
      <p>Ride around Evermore in a wagon dressed up as a Christmas sleigh, feed treats to our rescued cows, and warm up at the self-serve cider bar. Places on each tour are limited, and tickets cannot be refunded or transferred.</p>
    ),
    link: { href: 'https://www.tickettailor.com/events/oinkingacres/2516652', label: 'Buy Christmas with the Cows tickets', button: true },
  },
  {
    title: 'Bring a Pig a Present',
    ends: '2026-12-13',
    shortDates: 'December 12 and 13, 2026',
    poster: {
      path: '1793899766269-7HKAL5WUFKWHWWX0OO03',
      width: 1545,
      height: 1999,
      alt: 'Event poster: a pink pig framed by a red ribbon and evergreen sprigs',
    },
    facts: [
      ['Dates', <><time dateTime="2026-12-12">Saturday, December 12</time> and <time dateTime="2026-12-13">Sunday, December 13, 2026</time></>],
      ['Times', '11 a.m. to 2:30 p.m., last entry at 2 p.m.'],
      ['Place', 'Oinking Acres, Brownsburg, Indiana'],
      ['Cost', '$10 in advance, $12 at the gate, all ages'],
    ],
    details: (
      <>
        <p>Our 6th annual Christmas fundraiser. Take a self-guided tour of the decorated farm, shop in the loft, and try vegan sweets from Fig’s Farm.</p>
        <p><strong>Snacks the pigs can have:</strong> apples, carrots, cucumbers, grapes, and strawberries.</p>
        <p><strong>Gift ideas:</strong> gift cards for feed, building supplies, groceries, or gas; pig chow, rolled oats, canned cat food, blankets, towels, and laundry detergent.</p>
      </>
    ),
    link: { href: 'https://www.tickettailor.com/events/oinkingacres/2516273', label: 'Buy Bring a Pig a Present tickets', button: true },
  },
  {
    title: 'Valenswine Party',
    ends: '2027-02-14',
    shortDates: 'February 13 and 14, 2027',
    facts: [
      ['Dates', <><time dateTime="2027-02-13">Saturday, February 13</time> and <time dateTime="2027-02-14">Sunday, February 14, 2027</time></>],
      ['Place', 'Oinking Acres, Brownsburg, Indiana'],
    ],
    details: <p>Bring the pigs valentines and treats. Times and tickets will be announced closer to the date.</p>,
    link: { href: 'https://oinkingacres.org/special-events', label: 'Check the official calendar for Valenswine Party details', button: false },
  },
];
