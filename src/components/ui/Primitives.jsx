import { motion, useReducedMotion } from 'motion/react'
import Icon from './icons.jsx'

export const ease = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 26, className = '', as = 'div' }) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as] || motion.div

  if (reduce) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.65, delay, ease }}
    >
      {children}
    </MotionTag>
  )
}

export function Eyebrow({ children, tone = 'dark', className = '' }) {
  const color = tone === 'light' ? 'text-brand-bright' : 'text-muted'
  return (
    <span className={`eyebrow inline-flex items-center gap-2.5 ${color} ${className}`}>
      <span className="inline-block h-[6px] w-[6px] rounded-full bg-brand" aria-hidden="true" />
      {children}
    </span>
  )
}

export function SectionHeading({ eyebrow, title, intro, tone = 'dark', align = 'left', className = '' }) {
  const isCenter = align === 'center'
  return (
    <div className={` ${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <h2
        className={`mt-5 text-[clamp(1.9rem,4.4vw,3.1rem)] leading-[1.08] font-extrabold ${
          tone === 'light' ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p className={`mt-5 text-[15px] leading-relaxed sm:text-base ${tone === 'light' ? 'text-white/65' : 'text-muted'}`}>
          {intro}
        </p>
      ) : null}
    </div>
  )
}

export function ArrowLink({ href, children, tone = 'dark', className = '', external = false }) {
  const color = tone === 'light' ? 'text-white hover:text-brand-bright' : 'text-ink hover:text-[#5d8300]'
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group inline-flex items-center gap-2 text-sm font-bold ${color} transition-colors ${className}`}
    >
      <span>{children}</span>
      <Icon
        name="ArrowUpRight"
        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  )
}

export function PrimaryButton({ href, children, className = '', ...rest }) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-midnight transition-all duration-300 hover:bg-brand-bright hover:shadow-[0_16px_40px_-16px_rgba(139,196,0,0.7)] ${className}`}
      {...rest}
    >
      <span>{children}</span>
      <Icon name="ArrowRight" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  )
}

export function GhostButton({ href, children, className = '', tone = 'light', ...rest }) {
  const styles =
    tone === 'light'
      ? 'border-white/25 text-white hover:border-white/60 hover:bg-white/5'
      : 'border-line text-ink hover:border-ink/40 hover:bg-paper'
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3.5 text-sm font-bold transition-colors duration-300 ${styles} ${className}`}
      {...rest}
    >
      {children}
    </a>
  )
}
