import { site } from '../data/siteData.js'
import Icon from './ui/icons.jsx'

export default function AnnouncementBar() {
  return (
    <div className="bg-ink text-white">
      <div className="container-x flex h-9 items-center justify-between gap-4 sm:h-10">
        <p className="flex items-center gap-2 truncate text-[11px] font-medium tracking-wide text-white/75 sm:text-xs">
          <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
          </span>
          <span className="truncate">{site.announcement.text}</span>
        </p>

        <div className="flex shrink-0 items-center gap-4">
          <a
            href={site.contact.phoneHref}
            className="hidden items-center gap-1.5 text-[11px] font-medium text-white/70 transition-colors hover:text-white sm:flex"
          >
            <Icon name="Phone" className="h-3 w-3" />
            {site.contact.phone}
          </a>
          <a
            href={site.announcement.href}
            className="group hidden items-center gap-1.5 text-[11px] font-bold text-brand transition-colors hover:text-brand-bright min-[420px]:flex"
          >
            {site.announcement.linkLabel}
            <Icon name="ArrowUpRight" className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </div>
  )
}
