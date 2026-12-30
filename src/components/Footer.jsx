import { Link } from 'react-router-dom'
import { footerNav, site } from '../data/siteData.js'
import Icon from './ui/icons.jsx'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-midnight text-white">
      <div className="absolute inset-0 surface-grid opacity-25" aria-hidden="true" />

      <div className="container-x relative pt-14 pb-8 sm:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <a href="#home" aria-label="MNB Soft — home" className="inline-flex">
              <img src={site.logo.light} alt={site.logo.alt} width="170" height="62" className="h-8 w-auto" />
            </a>
            <p className="mt-4 font-mono text-[10px] tracking-[0.22em] text-brand uppercase">{site.tagline}</p>
            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-white/55">
              MNB Soft Solution Private Limited is an IT organisation in Noida, India. We build software products
              and technology solutions for business operations, automation and cloud infrastructure.
            </p>

            <div className="mt-6 space-y-2 text-[13px]">
              <a href={site.contact.phoneHref} className="flex items-center gap-2.5 text-white/70 hover:text-white">
                <Icon name="Phone" className="h-3.5 w-3.5 text-brand" />
                {site.contact.phone}
              </a>
              <a href={site.contact.emailHref} className="flex items-center gap-2.5 text-white/70 hover:text-white">
                <Icon name="Mail" className="h-3.5 w-3.5 text-brand" />
                {site.contact.email}
              </a>
              <p className="flex items-start gap-2.5 text-white/55">
                <Icon name="MapPin" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                <span>
                  D-160, Sector-10, Gautam Budh Nagar,
                  <br />
                  Noida, UP 201301, India
                </span>
              </p>
              <p className="flex items-center gap-2.5 text-white/55">
                <Icon name="Clock" className="h-3.5 w-3.5 text-brand" />
                Mon – Sat, {site.contact.hours}
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={site.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[11.5px] font-bold text-white/80 transition-colors hover:border-brand/50 hover:text-white"
              >
                WhatsApp
                <Icon name="ArrowUpRight" className="h-3 w-3" />
              </a>
              <a
                href={site.links.contact}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[11.5px] font-bold text-white/80 transition-colors hover:border-brand/50 hover:text-white"
              >
                Contact page
                <Icon name="ArrowUpRight" className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {footerNav.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="font-mono text-[10px] tracking-[0.2em] text-white/35 uppercase">{column.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.internal ? (
                        <Link
                          to={link.href}
                          className="text-[13px] text-white/60 transition-colors hover:text-brand-bright"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          className="text-[13px] text-white/60 transition-colors hover:text-brand-bright"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11.5px] text-white/40">
            © {year} {site.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] text-white/45">
            <a href={site.links.privacy} className="transition-colors hover:text-white">
              Privacy Policy
            </a>
            <a href={site.links.terms} className="transition-colors hover:text-white">
              Terms of Service
            </a>
            <a
              href={site.links.careers}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Careers
            </a>
            <span className="hidden h-3 w-px bg-white/15 sm:block" aria-hidden="true" />
            <span className="font-mono text-[10px] tracking-[0.16em] text-white/30 uppercase">
              {site.positioning}
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
