import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { Link } from 'react-router-dom'
import { navLinks } from '../../data/applicationTesting.js'
import { site } from '../../data/siteData.js'
import DropdownMenu from '../DropdownMenu.jsx'
import AtIcon from './atIcons.jsx'

const products = [
  { label: 'TaskFlier', href: 'https://taskflier.com/', note: 'CRM, projects and teams' },
  { label: 'MParchi', href: 'https://mparchi.com/', note: 'Billing and inventory' },
  { label: 'Host Guardians', href: 'https://www.hostguardians.com/', note: 'Cloud hosting and servers' },
  { label: 'MNB Mart', href: 'https://www.mnbmart.com/', note: 'eCommerce marketplace' },
]

const company = [
  { label: 'About Us', href: site.links.about, note: 'Company profile' },
  { label: 'Who We Are', href: site.links.whoWeAre, note: 'People and purpose' },
  { label: 'Our Team', href: site.links.team, note: 'The people behind the work' },
  { label: 'Insights', href: site.links.blog, note: 'News and updates' },
  { label: 'Careers', href: site.links.careers, note: 'Open roles' },
  { label: 'Contact Us', href: site.links.contact, note: 'Offices and enquiries' },
]

const sectionLinks = navLinks.filter((link) => link.label !== 'Overview' && link.label !== 'Report')

export default function TestingNavbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ${
          scrolled || open
            ? 'border-b border-white/10 bg-night/85 backdrop-blur-xl shadow-[0_20px_50px_-30px_rgba(0,0,0,0.9)]'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="at-x flex h-16 items-center justify-between gap-6 lg:h-[76px]" aria-label="Application testing">
          <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="MNB Soft — home">
            <img src={site.logo.light} alt={site.logo.alt} width="170" height="62" className="h-7 w-auto sm:h-8" />
            <span className="hidden h-5 w-px bg-white/20 sm:block" aria-hidden="true" />
            <span className="hidden font-mono text-[10px] tracking-[0.22em] text-white/45 uppercase sm:block">
              Quality Engineering
            </span>
          </Link>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {sectionLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="relative rounded-full px-3 py-2 text-[13px] font-medium text-white/65 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <DropdownMenu item={{ label: 'Products', children: products }} />
            <DropdownMenu item={{ label: 'Company', children: company }} />
          </ul>

          <div className="flex items-center gap-2.5">
            <a
              href="#enquiry"
              className="group hidden items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-[12.5px] font-bold text-midnight transition-colors hover:bg-brand-bright sm:inline-flex"
            >
              Request a Consultation
              <AtIcon name="ArrowRight" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="at-mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10 lg:hidden"
            >
              <AtIcon name={open ? 'X' : 'Menu'} className="h-5 w-5" />
            </button>
          </div>
        </nav>

        <motion.div
          style={{ scaleX: progress }}
          className="h-px origin-left bg-gradient-to-r from-brand via-brand-bright to-brand-soft"
          aria-hidden="true"
        />
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="at-mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-white/10 bg-night/97 backdrop-blur-xl lg:hidden"
          >
            <div className="at-x py-4">
              <p className="at-label mb-1 text-white/30">Testing</p>
              <ul className="space-y-0.5">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between border-b border-white/[0.07] py-3 text-[15px] font-medium text-white/85"
                    >
                      {link.label}
                      <AtIcon name="ArrowDown" className="h-3.5 w-3.5 -rotate-90 text-white/25" />
                    </a>
                  </li>
                ))}
              </ul>

              <p className="at-label mt-5 mb-1 text-white/30">MNB Soft</p>
              <ul className="space-y-0.5">
                {[...products, ...company].map((link) => (
                  <li key={`${link.label}-${link.href}`}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between border-b border-white/[0.07] py-3 text-[14px] text-white/70"
                    >
                      {link.label}
                      <AtIcon name="ArrowUpRight" className="h-3.5 w-3.5 text-white/25" />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-5 space-y-2.5">
                <a
                  href="#enquiry"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-brand px-5 py-3.5 text-[13.5px] font-bold text-midnight"
                >
                  Request a Consultation
                  <AtIcon name="ArrowRight" className="h-4 w-4" />
                </a>
                <Link
                  to="/home"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3.5 text-[13.5px] font-semibold text-white/80"
                >
                  MNB Soft company page
                </Link>
              </div>
              <div className="mt-5 flex flex-col gap-2 pb-2 text-[12.5px] text-white/50">
                <a href={site.contact.phoneHref} className="flex items-center gap-2">
                  <AtIcon name="Phone" className="h-3.5 w-3.5 text-brand" />
                  {site.contact.phone}
                </a>
                <a href={site.contact.emailHref} className="flex items-center gap-2">
                  <AtIcon name="Mail" className="h-3.5 w-3.5 text-brand" />
                  {site.contact.email}
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
