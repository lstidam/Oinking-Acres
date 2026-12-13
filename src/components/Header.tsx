'use client';

// Navigation bar: click-to-open submenus and a small-screen Menu button.
// Uses the W3C "disclosure navigation" pattern, so Tab and Enter/Space work as usual,
// and Escape closes whatever is open and returns focus to its button.
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { isMenu, nav } from '@/data/nav';
import { site } from '@/data/site';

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
    <header className="site-header" ref={headerRef} onKeyDown={onKeyDown}>
      <div className="wrap header-inner">
        <Link className="brand" href="/">
          Oinking Acres <span>Farm Rescue &amp; Sanctuary</span>
        </Link>
        <button
          className="menu-toggle"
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
        <nav className="site-nav" id="site-nav" aria-label="Main">
          <ul className="nav-list">
            {nav.map((entry) =>
              isMenu(entry) ? (
                <li className="nav-item" key={entry.id}>
                  <button
                    className="nav-link"
                    type="button"
                    aria-expanded={openSubmenu === entry.id}
                    aria-controls={entry.id}
                    aria-current={entry.items.some((item) => isCurrent(item.href)) ? 'true' : undefined}
                    onClick={() => setOpenSubmenu((open) => (open === entry.id ? null : entry.id))}
                  >
                    {entry.label}
                  </button>
                  <ul className="submenu" id={entry.id}>
                    {entry.items.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li className="nav-item" key={entry.href}>
                  <Link className="nav-link" href={entry.href} aria-current={isCurrent(entry.href) ? 'page' : undefined}>
                    {entry.label}
                  </Link>
                </li>
              ),
            )}
            <li className="nav-donate">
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
