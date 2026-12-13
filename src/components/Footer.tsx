import { Pig } from '@/components/Pig';
import { SocialIcon } from '@/components/SocialIcon';
import { site } from '@/data/site';

export function Footer() {
  return (
    <footer className="relative mt-20 bg-ink pt-12 pb-8 text-[1.15rem] text-white [&_a]:text-white [&_a]:decoration-teal-bright [&_a:hover]:text-teal-bright [&_h2]:text-[1.1rem]">
      {/* The pig peeks over the footer edge, as on the farm's own cards */}
      <div className="wrap relative">
        <Pig kind="pink" className="absolute right-0 bottom-full w-28 sm:w-36" />
      </div>
      <div className="wrap">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] gap-x-12 gap-y-8">
          <div>
            <h2>{site.legalName}</h2>
            <p>
              501(c)(3) nonprofit
              <br />
              Tax ID: {site.taxId}
            </p>
          </div>
          <div>
            <h2>Find us</h2>
            <address>
              {site.address[0]}
              <br />
              {site.address[1]}
              <br />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </address>
          </div>
          <div>
            <h2>Follow the farm</h2>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0 *:mt-0">
              {Object.entries(site.social).map(([network, { label, href }]) => (
                <li key={network}>
                  <a
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/35 px-4 font-sans text-base font-semibold no-underline hover:border-teal-bright hover:bg-white/10 motion-safe:transition-colors motion-safe:duration-150"
                    href={href}>
                    <SocialIcon network={network as keyof typeof site.social} />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-8 mb-0 border-t border-[#555] pt-5 text-[1.05rem]">
          This is an unofficial redesign. The official site is <a href={site.officialUrl}>oinkingacres.org</a>.
        </p>
      </div>
    </footer>
  );
}
