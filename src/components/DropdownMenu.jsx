import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Icon from './ui/icons.jsx'

export default function DropdownMenu({ item }) {
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef(null)
  const closeTimer = useRef(null)

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      if (closeTimer.current) clearTimeout(closeTimer.current)
    }
  }, [])

  const openNow = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setOpen(true)
  }

  const closeSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setOpen(false), 120)
  }

  const isMega = Boolean(item.menu)

  return (
    <li
      ref={wrapperRef}
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
      onBlur={(event) => {
        if (!wrapperRef.current?.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        className={`flex items-center gap-1 rounded-full px-3 py-2 text-[13px] font-semibold transition-colors ${
          open ? 'text-brand-bright' : 'text-white/80 hover:text-white'
        }`}
      >
        {item.label}
        <Icon
          name="ChevronDown"
          className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute top-full left-0 pt-3 ${isMega ? 'w-[540px]' : 'w-[320px]'}`}
          >
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-midnight/95 p-2 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.8)] backdrop-blur-xl">
              {isMega ? (
                <div className="grid grid-cols-2 gap-1 p-2">
                  {item.menu.map((group) => (
                    <div key={group.title} className="p-2">
                      <p className="eyebrow mb-2 text-white/35">{group.title}</p>
                      <ul className="space-y-0.5">
                        {group.items.map((link) => (
                          <li key={link.label}>
                            <a
                              href={link.href}
                              onClick={() => setOpen(false)}
                              className="block rounded-lg px-2.5 py-2 text-[13px] font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                            >
                              {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="space-y-0.5">
                  {item.children.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={() => setOpen(false)}
                        {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="group flex items-start justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/[0.06]"
                      >
                        <span>
                          <span className="block text-[13px] font-semibold text-white/90 group-hover:text-white">
                            {link.label}
                          </span>
                          {link.note ? (
                            <span className="mt-0.5 block text-[11px] leading-snug text-white/40">{link.note}</span>
                          ) : null}
                        </span>
                        <Icon
                          name="ArrowUpRight"
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/25 transition-all group-hover:translate-x-0.5 group-hover:text-brand"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  )
}
