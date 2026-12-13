import Link from 'next/link';
import { site } from '@/data/site';

/** "Closed for the season" sentence, shown only while site.closedForSeason is true. Callers wrap it in their own block. */
export function SeasonNotice({ link = true }: { link?: boolean }) {
  if (!site.closedForSeason) return null;
  return <>The farm is closed for the season. You can visit only during {link ? <Link href="/special-events/">special events</Link> : 'special events'}.</>;
}
