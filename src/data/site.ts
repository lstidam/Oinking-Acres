export const site = {
  name: 'Oinking Acres Farm Rescue & Sanctuary',
  legalName: 'Oinking Acres Farm Rescue & Sanctuary, Inc.',
  taxId: '84-2947410',
  email: 'oinkingacres@gmail.com',
  address: ['8420 North County Road 650 East', 'Brownsburg, IN 46112'],
  /** Where this site is published; share previews and absolute links resolve against it */
  url: 'https://lstidam.github.io/Oinking-Acres/',
  officialUrl: 'https://oinkingacres.org/',
  donateUrl: 'https://www.indianapolisgives.org/organization/Oinkingacres',
  /** Set to false when the farm reopens: hides the "closed for the season" notices on Home, Visit and Special Events */
  closedForSeason: true,
  officialEventsUrl: 'https://oinkingacres.org/special-events',
  social: {
    instagram: { label: 'Instagram', href: 'https://www.instagram.com/oinkingacresfarm/' },
    facebook: { label: 'Facebook', href: 'https://www.facebook.com/oinkingacres' },
    youtube: { label: 'YouTube', href: 'https://www.youtube.com/channel/UCVf9fjFwZwexL7xDyph75fg' },
    patreon: { label: 'Patreon', href: 'https://www.patreon.com/oinkingacres' },
  },
} as const;
