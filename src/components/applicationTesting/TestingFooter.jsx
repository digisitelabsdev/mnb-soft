import { Link } from 'react-router-dom'
import { site } from '../../data/siteData.js'
import AtIcon from './atIcons.jsx'

const columns = [
  {
    title: 'Application Testing',
    links: [
      { label: 'Overview', href: '#overview' },
      { label: 'Testing Services', href: '#services' },
      { label: 'Testing Process', href: '#process' },
      { label: 'Manual vs Automation', href: '#approach' },
      { label: 'Quality Dimensions', href: '#dimensions' },
      { label: 'Test Report', href: '#report' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Functional Testing', href: '#services' },
      { label: 'Automation Testing', href: '#services' },
      { label: 'Performance Testing', href: '#services' },
      { label: 'API Testing', href: '#services' },
      { label: 'Mobile Testing', href: '#services' },
      { label: 'Regression Testing', href: '#services' },
    ],
  },
  {
    title: 'Products',
    links: [
      { label: 'TaskFlier', href: 'https://taskflier.com/', external: true },
      { label: 'MParchi', href: 'https://mparchi.com/', external: true },
      { label: 'Host Guardians', href: 'https://www.hostguardians.com/', external: true },
      { label: 'MNB Mart', href: 'https://www.mnbmart.com/', external: true },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About MNB Soft', href: site.links.about, external: true },
      { label: 'Who We Are', href: site.links.whoWeAre, external: true },
      { label: 'Our Team', href: site.links.team, external: true },
      { label: 'Insights', href: site.links.blog, external: true },
      { label: 'Careers', href: site.links.careers, external: true },
      { label: 'Contact', href: site.links.contact, external: true },
    ],
  },
]

export default function TestingFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-night text-white">
      <div className="pointer-events-none absolute inset-0 at-grid-dark opacity-30" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-72 w-[700px] -translate-x-1/2 rounded-full bg-brand/12 blur-[120px]" aria-hidden="true" />

      {/* animated brand line */}
      <div className="relative h-px w-full overflow-hidden bg-white/10">
        <div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-brand to-transparent at-marquee-track" style={{ animationDuration: '9s' }} aria-hidden="true" />
      </div>

      <div className="at-x relative pt-14 pb-8">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_2fr]">
          <div>
            <Link to="/" className="inline-flex" aria-label="MNB Soft — home">
              <img src={site.logo.light} alt={site.logo.alt} width="180" height="66" className="h-8 w-auto" />
            </Link>
            <p className="mt-4 font-mono text-[10px] tracking-[0.22em] text-brand uppercase">{site.tagline}</p>
            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-white/45">
              {site.name} builds and maintains software products. Application testing is delivered as part of our
              engineering work, with scope agreed before a project starts.
            </p>

            <div className="mt-6 space-y-2.5 text-[13px]">
              <a href={site.contact.emailHref} className="flex items-center gap-2.5 text-white/65 transition-colors hover:text-white">
                <AtIcon name="Mail" className="h-3.5 w-3.5 text-brand-bright" />
                {site.contact.email}
              </a>
              <a href={site.contact.phoneHref} className="flex items-center gap-2.5 text-white/65 transition-colors hover:text-white">
                <AtIcon name="Phone" className="h-3.5 w-3.5 text-brand-bright" />
                {site.contact.phone}
              </a>
              <p className="flex items-start gap-2.5 text-white/45">
                <AtIcon name="MapPin" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-bright" />
                <span>
                  D-160, Sector-10, Gautam Budh Nagar,
                  <br />
                  Noida, UP 201301, India
                </span>
              </p>
              <p className="flex items-center gap-2.5 text-white/45">
                <AtIcon name="Clock" className="h-3.5 w-3.5 text-brand-bright" />
                Mon – Sat, {site.contact.hours}
              </p>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="font-mono text-[9.5px] tracking-[0.2em] text-white/30 uppercase">{column.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="text-[12.5px] text-white/55 transition-colors hover:text-brand-bright"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11.5px] text-white/35">© {year} {site.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] text-white/40">
            <a href={site.links.privacy} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
              Privacy Policy
            </a>
            <a href={site.links.terms} className="transition-colors hover:text-white">
              Terms of Use
            </a>
            <Link to="/home" className="transition-colors hover:text-white">
              MNB Soft company page
            </Link>
            <span className="hidden h-3 w-px bg-white/15 sm:block" aria-hidden="true" />
            <span className="font-mono text-[9.5px] tracking-[0.16em] text-white/25 uppercase">Technology @ Work</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
