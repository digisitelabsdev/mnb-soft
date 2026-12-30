import { motion, useReducedMotion } from 'motion/react'
import AtIcon from './atIcons.jsx'

export const ease = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 24, className = '', as = 'div' }) {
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
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </MotionTag>
  )
}

export function AtLabel({ children, tone = 'light', className = '' }) {
  const color = tone === 'light' ? 'text-brand-bright' : 'text-moss'
  return (
    <span className={`at-label inline-flex items-center gap-2.5 ${color} ${className}`}>
      <span className="inline-block h-1.5 w-1.5 rounded-[2px] bg-current" aria-hidden="true" />
      {children}
    </span>
  )
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  tone = 'light',
  align = 'left',
  className = '',
  max = 'max-w-3xl',
}) {
  const isCenter = align === 'center'
  return (
    <div className={`${isCenter ? `mx-auto ${max} text-center` : max} ${className}`}>
      {eyebrow ? <AtLabel tone={tone}>{eyebrow}</AtLabel> : null}
      <h2
        className={`at-title mt-5 text-[clamp(1.9rem,4.2vw,3.35rem)] ${
          tone === 'light' ? 'text-white' : 'text-graphite'
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={`mt-5 text-[15px] leading-relaxed sm:text-[16.5px] ${
            tone === 'light' ? 'text-white/55' : 'text-smoke'
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  )
}

export function BtnPrimary({ href, children, className = '', icon = 'ArrowRight', ...rest }) {
  return (
    <a
      href={href}
      className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-brand px-6 py-3.5 text-[13.5px] font-bold text-midnight shadow-[0_18px_40px_-18px_rgba(139,196,0,0.65)] transition-all duration-300 hover:bg-brand-bright hover:shadow-[0_22px_50px_-16px_rgba(163,217,0,0.6)] ${className}`}
      {...rest}
    >
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" aria-hidden="true" />
      <span className="relative">{children}</span>
      <AtIcon
        name={icon}
        className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
      />
    </a>
  )
}

export function BtnGhost({ href, children, className = '', tone = 'light', ...rest }) {
  const styles =
    tone === 'light'
      ? 'border-white/15 text-white/85 hover:border-white/35 hover:bg-white/5 hover:text-white'
      : 'border-hairline text-graphite hover:border-graphite/25 hover:bg-mist'
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3.5 text-[13.5px] font-semibold backdrop-blur-sm transition-all duration-300 ${styles} ${className}`}
      {...rest}
    >
      <span>{children}</span>
      <AtIcon
        name="ArrowUpRight"
        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  )
}

export function Glow({ className = '' }) {
  return <div className={`pointer-events-none absolute rounded-full blur-[120px] ${className}`} aria-hidden="true" />
}

export function Disclaimer({ children, tone = 'light', className = '' }) {
  return (
    <p
      className={`font-mono text-[10.5px] leading-relaxed tracking-wide ${
        tone === 'light' ? 'text-white/30' : 'text-smoke/80'
      } ${className}`}
    >
      {children}
    </p>
  )
}
