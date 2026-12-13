import type { ReactNode } from 'react';
import { Pig } from '@/components/Pig';

/**
 * The farm's signature card: soft Pig Pink panel, a pig head
 * peeking over the top edge (the row above it needs room for the pig: put it in `split split-match`), and a berry heart divider (from its own printed cards).
 */
export function PigCard({ pig = 'pink', title, headingLevel: H = 'h2', children }: { pig?: 'pink' | 'spotted'; title: ReactNode; headingLevel?: 'h1' | 'h2'; children: ReactNode }) {
  return (
    <div className="pig-card relative flex flex-col justify-center rounded-card bg-pig px-6 pt-24 pb-10 text-center text-ink sm:px-10 [&_.button]:self-center [&_p]:mx-auto [&_p]:max-w-[34rem]">
      <Pig kind={pig} className="absolute top-0 left-1/2 w-44 -translate-x-1/2 -translate-y-[62%] sm:w-52" />
      <H className="mb-3">{title}</H>
      <div className="mx-auto mb-6 flex w-full max-w-xs items-center gap-3 text-berry" aria-hidden="true">
        <span className="h-px flex-1 bg-current" />
        <svg className="size-4 flex-none" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.7 1.1 5.3 3 1.6-1.9 3.2-3 5.3-3 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z" /></svg>
        <span className="h-px flex-1 bg-current" />
      </div>
      {children}
    </div>
  );
}
