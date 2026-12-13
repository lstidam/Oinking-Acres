import { site } from '@/data/site';

export function Footer() {
  return (
    <footer className="bg-ink pt-12 pb-8 text-[1.15rem] text-white [&_a]:text-teal-bright [&_a:hover]:text-white [&_h2]:text-[1.1rem]">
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
            <address className="not-italic">
              {site.address[0]}
              <br />
              {site.address[1]}
              <br />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </address>
          </div>
          <div>
            <h2>Follow the farm</h2>
            <ul className="m-0 list-none p-0">
              {site.social.map((s) => (
                <li key={s.href}>
                  <a className="inline-block py-[0.15rem]" href={s.href}>{s.label}</a>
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
