'use client';

// Navigation bar: submenus that open on click or hover, and a small-screen Menu button that opens a full-screen panel.
// Uses the W3C "disclosure navigation" pattern, so Tab and Enter/Space work as usual,
// and Escape closes whatever is open and returns focus to its button.
import Link from 'next/link';
import { Pig } from '@/components/Pig';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { isMenu, nav } from '@/data/nav';
import { site } from '@/data/site';

// Top-level nav entry; .nav-link is also the hook the outside-click handler looks for
const navLink =
  'nav-link flex min-h-11 cursor-pointer items-center gap-[0.45rem] border-0 bg-transparent px-3 py-2 font-sans text-base leading-[1.3] font-semibold text-ink no-underline motion-safe:transition-colors motion-safe:duration-150 forced-colors:[&[aria-current]]:underline [&[aria-current]]:underline [&[aria-current]]:decoration-green [&[aria-current]]:decoration-3 [&[aria-current]]:underline-offset-[0.3em] nav:rounded-pill nav:hover:bg-blush nav:aria-expanded:rounded-t-[1.375rem] nav:aria-expanded:rounded-b-none nav:aria-expanded:bg-blush! nav:[&[aria-current]]:bg-pig max-nav:min-h-12 max-nav:w-full max-nav:justify-between max-nav:border-b max-nav:border-rule max-nav:px-2 max-nav:text-lg max-nav:hover:text-green max-nav:[&[aria-current]]:text-green';

export function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

  // Normalize so "/visit" and "/visit/" both match
  const current = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const isCurrent = (href: string) => href === current;

  // Close everything after navigating to another page
  const [shownPath, setShownPath] = useState(pathname);
  if (pathname !== shownPath) {
    setShownPath(pathname);
    setMenuOpen(false);
    setOpenSubmenu(null);
  }

  // Close an open submenu when focus or a click moves elsewhere
  useEffect(() => {
    const closeIfOutside = (event: Event) => {
      const item = (event.target as Element | null)?.closest?.('.nav-item');
      const button = item?.querySelector('button.nav-link');
      const keep = button?.getAttribute('aria-controls') ?? null;
      setOpenSubmenu((open) => (open === keep ? open : null));
    };
    // Escape also dismisses a hover-opened submenu while focus is elsewhere (WCAG 1.4.13); inside the header onKeyDown handles it
    const escapeOutside = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape' && !headerRef.current?.contains(document.activeElement)) setOpenSubmenu(null);
    };
    document.addEventListener('focusin', closeIfOutside);
    document.addEventListener('click', closeIfOutside);
    document.addEventListener('keydown', escapeOutside);
    return () => {
      document.removeEventListener('focusin', closeIfOutside);
      document.removeEventListener('click', closeIfOutside);
      document.removeEventListener('keydown', escapeOutside);
    };
  }, []);

  // Mouse users on the desktop bar also get open-on-hover
  const closeTimer = useRef<number | undefined>(undefined);
  const hoverBar = () => window.matchMedia('(hover: hover) and (min-width: 72em)') /* = --breakpoint-nav */.matches;
  const hoverOpen = (id: string) => {
    if (!hoverBar()) return;
    window.clearTimeout(closeTimer.current);
    setOpenSubmenu(id);
  };
  // Short delay so a pointer that slips off the edge doesn't snap the submenu shut (WCAG 1.4.13: hoverable)
  const hoverClose = (id: string) => {
    if (!hoverBar()) return;
    closeTimer.current = window.setTimeout(() => setOpenSubmenu((open) => (open === id ? null : open)), 300);
  };

  // Below the nav breakpoint the open menu covers the page: lock the page's scroll and keep
  // focus and screen readers out of the page behind it; widening past the breakpoint closes it
  useEffect(() => {
    if (!menuOpen) return;
    const narrow = window.matchMedia('(max-width: 71.99em)');
    if (!narrow.matches) return;
    const behind = document.querySelectorAll<HTMLElement>('main, footer');
    document.documentElement.style.overflow = 'hidden';
    behind.forEach((el) => (el.inert = true));
    const closeWhenWide = () => {
      if (narrow.matches) return;
      setMenuOpen(false);
      setOpenSubmenu(null);
    };
    narrow.addEventListener('change', closeWhenWide);
    return () => {
      document.documentElement.style.overflow = '';
      behind.forEach((el) => (el.inert = false));
      narrow.removeEventListener('change', closeWhenWide);
    };
  }, [menuOpen]);

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Escape') return;
    if (openSubmenu) {
      headerRef.current?.querySelector<HTMLButtonElement>(`[aria-controls="${openSubmenu}"]`)?.focus();
      setOpenSubmenu(null);
    } else if (menuOpen) {
      setMenuOpen(false);
      menuToggleRef.current?.focus();
    }
  };

  return (
    <header className="bevel-below sticky top-0 z-30 bg-cream" ref={headerRef} onKeyDown={onKeyDown}>
      <div className="wrap flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3 sm:gap-x-6">
        <Link className="flex items-center gap-2 py-[0.35rem] font-sans text-xl leading-[1.2] font-bold text-ink no-underline hover:text-green hover:underline sm:gap-3"
          href="/"
          // Closes the menu even when already on the home page (no page change to close it), and goes back to the top there
          onClick={() => {
            setMenuOpen(false);
            setOpenSubmenu(null);
            if (current === '/') window.scrollTo({ top: 0 });
          }}>
          <Pig kind="pink" loading="eager" className="w-11 flex-none max-[22.5em]:hidden sm:w-14" /* hidden on the narrowest phones so the Menu button stays on the first row */ />
          <span>
            Oinking Acres <span className="block text-[0.8rem] font-medium text-mud sm:text-[0.85rem]">Farm Rescue &amp; Sanctuary</span>
          </span>
        </Link>
        <button
          className="peer hidden min-h-11 cursor-pointer rounded-pill border-2 border-ink bg-cream px-3 py-2 font-sans text-base sm:px-[1.1rem] leading-[1.3] font-semibold text-ink js:max-nav:flex js:max-nav:items-center js:max-nav:gap-2"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          ref={menuToggleRef}
          onClick={() => {
            setMenuOpen((open) => !open);
            setOpenSubmenu(null);
          }}
        >
          Menu
          <svg className="size-5 max-sm:hidden" /* hidden on phones so the header stays one row */ viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <path d={menuOpen ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} />
          </svg>
        </button>
        <nav
          // Small screens: a panel from the header's bottom edge to the bottom of the screen (100% = the header's height), scrolling on its own; padding matches .wrap
          className="max-nav:w-full js:max-nav:peer-aria-[expanded=false]:hidden js:max-nav:absolute js:max-nav:inset-x-0 js:max-nav:top-full js:max-nav:z-10 js:max-nav:h-[calc(100dvh-100%)] js:max-nav:overflow-y-auto js:max-nav:overscroll-contain js:max-nav:bg-cream js:max-nav:px-[clamp(1.25rem,2.5vw,3rem)]"
          id="site-nav"
          aria-label="Main"
          // Choosing a link closes everything right away, even for the current page or a slow page load
          onClick={(event) => {
            if (!(event.target as Element).closest('a')) return;
            setOpenSubmenu(null);
            setMenuOpen(false);
          }}>
          <ul className="m-0 flex list-none flex-wrap items-center gap-1 p-0 *:mt-0 max-nav:block max-nav:py-2">
            {nav.map((entry) =>
              isMenu(entry) ? (
                <li className="nav-item relative" key={entry.id} onMouseEnter={() => hoverOpen(entry.id)} onMouseLeave={() => hoverClose(entry.id)}>
                  <button
                    className={`peer ${navLink} after:-mt-1 after:size-2 after:rotate-45 after:border-r-2 after:border-b-2 after:border-current after:content-[''] aria-expanded:after:mt-1 aria-expanded:after:rotate-[225deg]`}
                    type="button"
                    aria-expanded={openSubmenu === entry.id}
                    aria-controls={entry.id}
                    aria-current={entry.items.some((item) => isCurrent(item.href)) ? 'true' : undefined}
                    // A mouse click on a submenu that hover already opened keeps it open instead of closing it
                    onClick={(event) => setOpenSubmenu((open) => (open === entry.id && !(event.detail > 0 && hoverBar()) ? null : entry.id))}
                  >
                    {entry.label}
                  </button>
                  <ul className="m-0 list-none p-0 *:mt-0 max-nav:my-2 max-nav:rounded-card max-nav:bg-blush max-nav:py-1 js:hidden js:peer-aria-expanded:block js:nav:absolute js:nav:top-full js:nav:left-0 js:nav:w-68 js:nav:overflow-hidden js:nav:rounded-card js:nav:rounded-tl-none js:nav:bg-blush js:nav:py-[0.4rem] js:nav:shadow-[0_12px_24px_-8px_rgb(43_29_26/0.25)]" id={entry.id}>
                    {entry.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          className="block min-h-11 px-4 py-[0.6rem] font-sans text-base leading-[1.45] font-medium text-ink no-underline hover:bg-cream hover:text-moss hover:underline focus-visible:relative motion-safe:transition-colors motion-safe:duration-150 aria-[current=page]:font-bold aria-[current=page]:text-green aria-[current=page]:not-focus-visible:shadow-[inset_4px_0_0_var(--color-green)] forced-colors:aria-[current=page]:underline"
                          href={item.href}
                          aria-current={isCurrent(item.href) ? 'page' : undefined}>
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li className="nav-item relative" key={entry.href}>
                  <Link className={navLink} href={entry.href} aria-current={isCurrent(entry.href) ? 'page' : undefined}>
                    {entry.label}
                  </Link>
                </li>
              ),
            )}
            <li className="ml-3 max-nav:mt-6 max-nav:mb-4 max-nav:ml-0 max-nav:[&>a]:block max-nav:[&>a]:text-center">
              <a className="button" href={site.donateUrl}>
                Donate
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
