import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import AtIcon from './atIcons.jsx'
import { ease } from './atPrimitives.jsx'

const stages = [
  { label: 'Functional', value: 100, icon: 'ClipboardCheck' },
  { label: 'API', value: 100, icon: 'Network' },
  { label: 'Performance', value: 72, icon: 'Gauge' },
  { label: 'Compatibility', value: 46, icon: 'Layers3' },
]

const cases = [
  { id: 'TC-1042', name: 'Checkout with saved card', state: 'pass' },
  { id: 'TC-1051', name: 'Order confirmation email', state: 'pass' },
  { id: 'TC-1043', name: 'Checkout with new card', state: 'fail' },
  { id: 'TC-1074', name: 'Session timeout behaviour', state: 'run' },
]

const stateStyle = {
  pass: { label: 'Pass', className: 'text-[#6ee7b7] bg-[#10b981]/12 border-[#10b981]/25', dot: 'bg-[#34d399]' },
  fail: { label: 'Fail', className: 'text-[#fda4af] bg-[#f43f5e]/12 border-[#f43f5e]/25', dot: 'bg-[#fb7185]' },
  run: { label: 'Running', className: 'text-brand-soft bg-brand-soft/10 border-brand-soft/25', dot: 'bg-brand-soft' },
}

const chart = 'M0 46 L26 38 L52 41 L78 27 L104 31 L130 18 L156 21 L182 9'

function SupportCard({ children, className = '' }) {
  return (
    <div className={`rounded-xl border border-white/10 bg-[#121a2e]/95 p-3 shadow-[0_20px_40px_-30px_rgba(0,0,0,0.9)] ${className}`}>
      {children}
    </div>
  )
}

export default function HeroDashboard() {
  const reduce = useReducedMotion()
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setTick((v) => v + 1), 2600)
    return () => clearInterval(id)
  }, [reduce])

  const runningIndex = 2 + (tick % 2)

  return (
    <div className="relative">
      {/* ambient ring */}
      <svg className="pointer-events-none absolute -inset-10 hidden lg:block" viewBox="0 0 600 600" aria-hidden="true" fill="none">
        <circle cx="300" cy="300" r="248" stroke="url(#ringGrad)" strokeWidth="1" opacity="0.22" strokeDasharray="4 10" />
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="600" y2="600">
            <stop stopColor="#A3D900" />
            <stop offset="1" stopColor="#D9EC9F" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* main console */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 26 }}
        animate={reduce ? {} : { opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease }}
        className="relative rounded-[20px] border border-white/12 bg-gradient-to-b from-[#141b31] to-[#0d1428] p-3.5 shadow-[0_50px_90px_-40px_rgba(0,0,0,0.95)] sm:p-5"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand/15 text-brand-bright">
              <AtIcon name="TestTubeDiagonal" className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[9px] tracking-[0.2em] text-white/35 uppercase">Test execution</p>
              <p className="truncate text-[12.5px] font-semibold text-white">Regression suite · build 2.14.0</p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#10b981]/25 bg-[#10b981]/10 px-2.5 py-1 font-mono text-[9px] tracking-wider text-[#6ee7b7] uppercase">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute h-full w-full animate-ping rounded-full bg-[#34d399] opacity-70" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-[#34d399]" />
            </span>
            Running
          </span>
        </div>

        {/* stage bars */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {stages.map((stage, i) => (
            <div key={stage.label} className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-2.5">
              <span className="flex items-center gap-1.5 text-[10px] font-medium text-white/55">
                <AtIcon name={stage.icon} className="h-3 w-3 shrink-0 text-white/30" />
                <span className="truncate">{stage.label}</span>
              </span>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/8">
                <motion.div
                  initial={reduce ? false : { width: 0 }}
                  animate={{ width: `${stage.value}%` }}
                  transition={{ duration: 1.4, delay: 0.5 + i * 0.12, ease }}
                  className={`h-full rounded-full ${
                    i < 2 ? 'bg-gradient-to-r from-[#34d399] to-[#10b981]' : 'bg-gradient-to-r from-brand to-brand-soft'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* case list */}
        <div className="mt-3.5 overflow-hidden rounded-xl border border-white/[0.07] bg-[#0a1020]/70">
          <div className="flex items-center justify-between border-b border-white/[0.06] px-3 py-2">
            <span className="font-mono text-[9px] tracking-[0.18em] text-white/30 uppercase">Test cases</span>
            <span className="font-mono text-[9px] text-white/25">illustrative</span>
          </div>
          <ul className="divide-y divide-white/[0.05]">
            {cases.map((testCase, i) => {
              const isRunning = i === runningIndex % cases.length
              const state = isRunning ? 'run' : testCase.state === 'run' ? 'pass' : testCase.state
              const style = stateStyle[state]
              return (
                <li key={testCase.id} className="flex items-center gap-2.5 px-3 py-[9px]">
                  <span className="hidden font-mono text-[9.5px] text-white/25 sm:block">{testCase.id}</span>
                  <span className="min-w-0 flex-1 truncate text-[11.5px] text-white/70">{testCase.name}</span>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-[3px] font-mono text-[8.5px] tracking-wider uppercase transition-colors duration-500 ${style.className}`}
                  >
                    <span className={`h-1 w-1 rounded-full ${style.dot}`} />
                    {style.label}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>

        {/* api row */}
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-white/[0.07] bg-[#0a1020]/70 px-3 py-2 font-mono text-[9.5px]">
          <span className="rounded bg-brand-soft/15 px-1.5 py-0.5 text-brand-soft">GET</span>
          <span className="truncate text-white/45">/api/v2/orders/summary</span>
          <span className="ml-auto shrink-0 text-[#6ee7b7]">200</span>
          <span className="shrink-0 text-white/25">142ms</span>
        </div>
      </motion.div>

      {/* supporting cards */}
      <div className="relative z-10 mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={reduce ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease }}
        >
          <SupportCard className="h-full">
            <span className="flex items-center gap-1.5 font-mono text-[8px] tracking-[0.16em] text-white/35 uppercase">
              <AtIcon name="Gauge" className="h-3 w-3" /> Performance
            </span>
            <p className="mt-1.5 text-[16px] leading-none font-semibold text-white">
              1.2<span className="ml-1 text-[9px] font-normal text-white/35">s p95</span>
            </p>
            <svg viewBox="0 0 182 56" className="mt-1.5 h-8 w-full" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="perfFill" x1="0" y1="0" x2="0" y2="1">
                  <stop stopColor="#D9EC9F" stopOpacity="0.3" />
                  <stop offset="1" stopColor="#D9EC9F" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={`${chart} L182 56 L0 56 Z`} fill="url(#perfFill)" />
              <motion.path
                d={chart}
                stroke="#D9EC9F"
                strokeWidth="1.6"
                strokeLinecap="round"
                initial={reduce ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.8, delay: 0.9, ease }}
              />
            </svg>
          </SupportCard>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={reduce ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.62, ease }}
        >
          <SupportCard className="h-full">
            <span className="flex items-center gap-1.5 font-mono text-[8px] tracking-[0.16em] text-white/35 uppercase">
              <AtIcon name="Smartphone" className="h-3 w-3" /> Compatibility
            </span>
            <div className="mt-2 flex items-end gap-1.5">
              <div className="h-11 w-6 rounded-[4px] border border-white/15 bg-gradient-to-b from-white/8 to-transparent p-[3px]">
                <div className="h-[3px] w-3 rounded-full bg-white/25" />
                <div className="mt-1 h-[3px] w-full rounded-full bg-brand/50" />
                <div className="mt-0.5 h-[3px] w-2/3 rounded-full bg-white/15" />
              </div>
              <div className="h-8 w-10 rounded-[4px] border border-white/15 bg-gradient-to-b from-white/8 to-transparent p-1">
                <div className="flex gap-1">
                  <div className="h-[3px] w-3 rounded-full bg-brand-soft/50" />
                  <div className="h-[3px] w-2 rounded-full bg-white/15" />
                </div>
                <div className="mt-1 grid grid-cols-3 gap-0.5">
                  {[0, 1, 2].map((n) => (
                    <div key={n} className="h-2 rounded-[2px] bg-white/[0.07]" />
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-2 flex items-center gap-1.5 font-mono text-[8px] text-white/30">
              <span className="h-1 w-1 rounded-full bg-[#34d399]" /> 6 targets
            </p>
          </SupportCard>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={reduce ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.74, ease }}
          className="col-span-2 sm:col-span-1"
        >
          <SupportCard className="h-full !border-white/[0.08] !bg-[#0a1020]">
            <span className="flex items-center gap-1.5 font-mono text-[8px] tracking-[0.16em] text-white/35 uppercase">
              <AtIcon name="Code2" className="h-3 w-3" /> Assertion
            </span>
            <pre className="mt-2 overflow-hidden font-mono text-[8.5px] leading-relaxed text-white/45">
              <code>
                <span className="text-brand-bright">test</span>(<span className="text-brand-soft/80">'checkout'</span>, async () =&gt; {'{'}
                {'\n'}  <span className="text-brand-bright">expect</span>(total).<span className="text-white/70">toBe</span>(399);
                {'\n'}{'}'});
              </code>
            </pre>
            <p className="mt-2 flex items-center gap-1.5 font-mono text-[8px] text-white/25">
              <AtIcon name="ShieldCheck" className="h-2.5 w-2.5 text-[#6ee7b7]" /> report ready
            </p>
          </SupportCard>
        </motion.div>
      </div>

      {/* corner brackets */}
      <span className="pointer-events-none absolute -top-3 -left-3 h-6 w-6 border-t border-l border-brand/40" aria-hidden="true" />
      <span className="pointer-events-none absolute -right-3 bottom-[26%] h-6 w-6 border-r border-b border-brand-soft/30" aria-hidden="true" />
    </div>
  )
}
