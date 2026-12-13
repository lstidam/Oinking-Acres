import { site } from '@/data/site';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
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
            <ul>
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href}>{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="fine">
          This is an unofficial redesign. The official site is <a href={site.officialUrl}>oinkingacres.org</a>.
        </p>
      </div>
    </footer>
  );
}
