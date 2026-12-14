'use client';

import { useEffect, useState } from 'react';

type Section = { id: string; label: string };

// Top of the visible page area: below the sticky header when there is one
const viewTop = () => (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0) + 8;

/** One floating arrow that always jumps to the next section, then back to the top. Focus follows the jump. */
export function NextSection({ sections }: { sections: Section[] }) {
  const [next, setNext] = useState(0); // index of the next section; -1 once the last one is reached

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setNext(sections.findIndex(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? 0) > viewTop()));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    return () => {
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [sections]);

  const atEnd = next === -1;

  const jump = () => {
    const target = atEnd ? document.querySelector('main') : document.getElementById(sections[next].id);
    const heading = target?.querySelector<HTMLElement>(atEnd ? 'h1' : 'h2');
    if (atEnd) scrollTo({ top: 0 });
    else target?.scrollIntoView();
    if (heading) {
      heading.tabIndex = -1; // lets keyboard and screen reader users continue from the section they jumped to
      heading.focus({ preventScroll: true });
    }
  };

  return (
    <button type="button" className="next-section" data-end={atEnd || undefined} onClick={jump}>
      <span className="next-section-label">{atEnd ? 'Back to top' : <><span className="sr-only">Next section: </span>{sections[next].label}</>}</span>
      <span className="next-section-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 5v14M6 13l6 6 6-6" />
        </svg>
      </span>
    </button>
  );
}
