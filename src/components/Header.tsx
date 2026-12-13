'use client';

// Navigation bar: click-to-open submenus and a small-screen Menu button.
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
  'nav-link flex min-h-11 cursor-pointer items-center gap-[0.45rem] border-0 bg-transparent px-3 py-2 font-sans text-base leading-[1.3] font-semibold text-ink no-underline motion-safe:transition-colors motion-safe:duration-150 forced-colors:[&[aria-current]]:underline nav:rounded-pill nav:hover:bg-blush nav:aria-expanded:rounded-b-none nav:aria-expanded:bg-blush nav:[&[aria-current]]:bg-pig max-nav:w-full max-nav:justify-between max-nav:border-b max-nav:border-rule max-nav:px-2 max-nav:hover:text-green max-nav:[&[aria-current]]:text-green';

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
    document.addEventListener('focusin', closeIfOutside);
    document.addEventListener('click', closeIfOutside);
    return () => {
      document.removeEventListener('focusin', closeIfOutside);
      document.removeEventListener('click', closeIfOutside);
    };
  }, []);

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
    <header className="relative z-10 border-b border-rule bg-cream nav:sticky nav:top-0 nav:bg-cream/85 nav:backdrop-blur-md" ref={headerRef} onKeyDown={onKeyDown}>
      <div className="wrap flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3 sm:gap-x-6">
        <Link className="flex items-center gap-2 py-[0.35rem] font-sans text-xl leading-[1.2] font-bold text-ink no-underline hover:text-green hover:underline sm:gap-3" href="/">
          <Pig kind="pink" loading="eager" className="w-11 flex-none max-[22.5em]:hidden sm:w-14" /* hidden on the narrowest phones so the Menu button stays on the first row */ />
          <span>
            Oinking Acres <span className="block text-[0.8rem] font-medium text-mud sm:text-[0.85rem]">Farm Rescue &amp; Sanctuary</span>
          </span>
        </Link>
        <button
          className="peer hidden min-h-11 cursor-pointer rounded-pill border-2 border-ink bg-cream px-3 py-2 font-sans text-base sm:px-[1.1rem] leading-[1.3] font-semibold text-ink js:max-nav:block"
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
        </button>
        <nav
          className="max-nav:w-full js:max-nav:peer-aria-[expanded=false]:hidden"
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
                <li className="nav-item relative" key={entry.id}>
                  <button
                    className={`peer ${navLink} after:-mt-1 after:size-2 after:rotate-45 after:border-r-2 after:border-b-2 after:border-current after:content-[''] aria-expanded:after:mt-1 aria-expanded:after:rotate-[225deg]`}
                    type="button"
                    aria-expanded={openSubmenu === entry.id}
                    aria-controls={entry.id}
                    aria-current={entry.items.some((item) => isCurrent(item.href)) ? 'true' : undefined}
                    onClick={() => setOpenSubmenu((open) => (open === entry.id ? null : entry.id))}
                  >
                    {entry.label}
                  </button>
                  <ul className="m-0 list-none p-0 *:mt-0 max-nav:pl-3 js:hidden js:peer-aria-expanded:block js:nav:absolute js:nav:top-full js:nav:left-0 js:nav:w-68 js:nav:overflow-hidden js:nav:rounded-card js:nav:rounded-tl-none js:nav:bg-blush js:nav:py-[0.4rem] js:nav:shadow-[0_12px_24px_-8px_rgb(43_29_26/0.25)]" id={entry.id}>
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
            <li className="ml-3 max-nav:mt-5 max-nav:mb-2 max-nav:ml-0">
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
