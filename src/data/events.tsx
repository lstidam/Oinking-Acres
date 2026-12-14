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
    title: 'Piglet Yoga',
    ends: '2026-12-19',
    shortDates: 'December 19, 2026',
    poster: {
      path: '1796695111189-B980OJNJYG9Y3WVM9DDF',
      width: 1429,
      height: 2000,
      alt: 'Event poster: two watercolor piglets facing each other inside a green ribbon frame on gingham',
    },
    facts: [
      ['Date', <><time dateTime="2026-12-19">Saturday, December 19, 2026</time></>],
      ['Time', '10 to 11 a.m.'],
      ['Place', 'The barn loft at Oinking Acres, Brownsburg, Indiana'],
      ['Cost', '$25 per person, children included, bought in advance'],
    ],
    details: (
      <>
        <p>A beginners yoga class led by Chris Oz, with our piglets Earl and Elmer joining in. Bring your own mat. Afterward you can shop for merch, buy vegan snacks, and visit the Kitty Cuddle Cottage to meet kittens looking for homes ($5 donation per person, best for ages 8 and up).</p>
        <p><strong>Access:</strong> the loft is up a flight of stairs, with no elevator or ramp. It isn’t heated, but heaters will be running. Tickets cannot be refunded or transferred.</p>
      </>
    ),
    link: { href: 'https://www.tickettailor.com/events/oinkingacres/2574401', label: 'Buy Piglet Yoga tickets', button: true },
  },
  {
    title: 'Piglets and Pilates',
    ends: '2027-01-09',
    shortDates: 'January 9, 2027',
    poster: {
      path: '1796958264745-VBXFCPZTP0EEPVL715EM',
      width: 1500,
      height: 1941,
      alt: 'Event poster: two sketched piglets nose to nose on a cream panel framed by red and pink stripes',
    },
    facts: [
      ['Date', <><time dateTime="2027-01-09">Saturday, January 9, 2027</time></>],
      ['Time', '10 to 11 a.m.'],
      ['Place', 'The barn loft at Oinking Acres, Brownsburg, Indiana'],
      ['Cost', '$25 per person, children included, bought in advance'],
    ],
    details: (
      <>
        <p>Our first Piglets and Pilates: a beginners mat Pilates class led by Clara, with piglets Earl and Elmer. Bring your own mat. Afterward you can shop for merch, buy vegan snacks, and visit the Kitty Cuddle Cottage ($5 donation per person, best for ages 8 and up).</p>
        <p><strong>Access:</strong> the loft is up a flight of stairs, with no elevator or ramp. It isn’t heated, but heaters will be running. Tickets cannot be refunded or transferred.</p>
      </>
    ),
    link: { href: 'https://buytickets.at/oinkingacres/2580509', label: 'Buy Piglets and Pilates tickets', button: true },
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
