import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { navigation, site } from '../data/siteData.js'
import DropdownMenu from './DropdownMenu.jsx'
import Icon from './ui/icons.jsx'

function MobileGroup({ item, isOpen, onToggle }) {
  const links = item.menu ? item.menu.flatMap((group) => group.items) : item.children

  return (
    <li className="border-b border-white/10">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between py-4 text-left text-[15px] font-semibold text-white"
      >
        {item.label}
        <Icon
          name="ChevronDown"
          className={`h-4 w-4 text-white/50 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            {links.map((link) => (
              <li key={`${item.label}-${link.label}`}>
                <a
                  href={link.href}
                  {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="flex items-center justify-between rounded-lg py-2.5 pl-1 text-[14px] text-white/65 active:text-white"
                >
                  {link.label}
                  <Icon name="ArrowUpRight" className="h-3.5 w-3.5 text-white/25" />
                </a>
              </li>
            ))}
            <li className="h-2" aria-hidden="true" />
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </li>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div
      className={`transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-white/10 bg-midnight shadow-[0_18px_40px_-30px_rgba(0,0,0,0.9)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between gap-6 lg:h-[74px]" aria-label="Main">
        <a href="#home" className="flex shrink-0 items-center" aria-label="MNB Soft — home">
          <img
            src={site.logo.light}
            alt={site.logo.alt}
            width="160"
            height="60"
            className="h-7 w-auto sm:h-8"
          />
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {navigation.map((item) =>
            item.children || item.menu ? (
              <DropdownMenu key={item.label} item={item} />
            ) : (
              <li key={item.label}>
                {item.internal ? (
                  <Link
                    to={item.href}
                    className="rounded-full px-3 py-2 text-[13px] font-semibold text-white/80 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    className="rounded-full px-3 py-2 text-[13px] font-semibold text-white/80 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ),
          )}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-[13px] font-bold text-midnight transition-colors hover:bg-brand-bright sm:inline-flex"
          >
            Talk to Our Team
            <Icon name="ArrowRight" className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            <Icon name={mobileOpen ? 'X' : 'Menu'} className="h-5 w-5" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-midnight lg:hidden"
          >
            <div className="container-x py-2">
              <ul>
                {navigation.map((item) =>
                  item.children || item.menu ? (
                    <MobileGroup
                      key={item.label}
                      item={item}
                      isOpen={openGroup === item.label}
                      onToggle={() => setOpenGroup(openGroup === item.label ? null : item.label)}
                    />
                  ) : (
                    <li key={item.label} className="border-b border-white/10">
                      {item.internal ? (
                        <Link
                          to={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center justify-between py-4 text-[15px] font-semibold text-white"
                        >
                          {item.label}
                          <Icon name="ArrowUpRight" className="h-4 w-4 text-brand" />
                        </Link>
                      ) : (
                        <a
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center justify-between py-4 text-[15px] font-semibold text-white"
                        >
                          {item.label}
                          <Icon name="ArrowUpRight" className="h-4 w-4 text-white/30" />
                        </a>
                      )}
                    </li>
                  ),
                )}
              </ul>

              <div className="space-y-3 py-6">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-brand px-5 py-3.5 text-sm font-bold text-midnight"
                >
                  Talk to Our Team
                  <Icon name="ArrowRight" className="h-4 w-4" />
                </a>
                <div className="flex flex-col gap-2 text-[13px] text-white/60">
                  <a href={site.contact.phoneHref} className="flex items-center gap-2">
                    <Icon name="Phone" className="h-3.5 w-3.5 text-brand" />
                    {site.contact.phone}
                  </a>
                  <a href={site.contact.emailHref} className="flex items-center gap-2">
                    <Icon name="Mail" className="h-3.5 w-3.5 text-brand" />
                    {site.contact.email}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
