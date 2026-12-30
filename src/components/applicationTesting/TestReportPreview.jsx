import { motion, useReducedMotion } from 'motion/react'
import { report } from '../../data/applicationTesting.js'
import AtIcon from './atIcons.jsx'
import { Reveal, SectionHead, Disclaimer, ease } from './atPrimitives.jsx'

const statusStyle = {
  Pass: 'text-[#6ee7b7] bg-[#10b981]/12 border-[#10b981]/25',
  Fail: 'text-[#fda4af] bg-[#f43f5e]/12 border-[#f43f5e]/25',
  Blocked: 'text-[#fcd34d] bg-[#f59e0b]/12 border-[#f59e0b]/25',
}

const priorityStyle = {
  Critical: 'text-[#fda4af]',
  High: 'text-[#fcd34d]',
  Medium: 'text-white/55',
  Low: 'text-white/35',
}

export default function TestReportPreview() {
  const reduce = useReducedMotion()
  const maxHistory = Math.max(...report.history.map((h) => h.pass + h.fail))

  return (
    <section id="report" className="relative scroll-mt-24 overflow-hidden bg-night py-20 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 at-grid-dark opacity-50" aria-hidden="true" />
      <div className="pointer-events-none absolute top-0 right-0 h-[460px] w-[460px] rounded-full bg-brand/18 blur-[140px]" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[380px] w-[380px] rounded-full bg-brand-soft/10 blur-[130px]" aria-hidden="true" />

      <div className="at-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead eyebrow={report.eyebrow} title={report.title} intro={report.intro} tone="light" max="max-w-2xl" />
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 font-mono text-[9px] tracking-[0.16em] text-white/40 uppercase">
            <AtIcon name="FileText" className="h-3 w-3 text-brand-soft" />
            {report.disclaimer}
          </span>
        </div>

        {/* report panel */}
        <Reveal delay={0.1}>
          <div className="mt-12 overflow-hidden rounded-[26px] border border-white/10 bg-[#0d1428]/90 shadow-[0_60px_120px_-60px_rgba(0,0,0,1)] backdrop-blur-md">
            {/* panel header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand/15 text-brand-bright">
                  <AtIcon name="ClipboardCheck" className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold text-white">Quality report · Release candidate</p>
                  <p className="font-mono text-[9px] tracking-wider text-white/30 uppercase">Sample data · illustrative only</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[9px] tracking-wider text-white/45 uppercase">
                  Sample report
                </span>
                <span className="hidden rounded-full bg-white/[0.06] px-3 py-1.5 font-mono text-[9px] tracking-wider text-white/30 uppercase sm:inline">
                  Read only
                </span>
              </div>
            </div>

            {/* summary tiles */}
            <div className="grid grid-cols-2 gap-px bg-white/[0.06] sm:grid-cols-4">
              {report.summary.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.07, ease }}
                  className="bg-[#0d1428] px-5 py-4"
                >
                  <p className="font-mono text-[9px] tracking-[0.16em] text-white/30 uppercase">{item.label}</p>
                  <p
                    className={`mt-1.5 font-display text-[26px] leading-none font-semibold ${
                      item.tone === 'pass'
                        ? 'text-[#6ee7b7]'
                        : item.tone === 'fail'
                          ? 'text-[#fda4af]'
                          : item.tone === 'blocked'
                            ? 'text-[#fcd34d]'
                            : 'text-white'
                    }`}
                  >
                    {item.value}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="grid gap-px bg-white/[0.06] lg:grid-cols-[1.55fr_1fr]">
              {/* cases table */}
              <div className="bg-[#0d1428] p-5">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[9px] tracking-[0.18em] text-white/30 uppercase">Test case list</p>
                  <span className="font-mono text-[9px] text-white/20">5 of 128</span>
                </div>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full min-w-[430px] border-collapse text-left">
                    <caption className="sr-only">Illustrative sample test case results</caption>
                    <thead>
                      <tr className="border-b border-white/[0.07]">
                        {['ID', 'Test case', 'Module', 'Status', 'Priority'].map((head) => (
                          <th
                            key={head}
                            scope="col"
                            className="pb-2 font-mono text-[8.5px] font-normal tracking-[0.14em] text-white/25 uppercase"
                          >
                            {head}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {report.cases.map((testCase) => (
                        <tr key={testCase.id} className="border-b border-white/[0.04] last:border-0">
                          <td className="py-2.5 pr-2 font-mono text-[9.5px] text-white/30">{testCase.id}</td>
                          <td className="py-2.5 pr-3 text-[11.5px] text-white/75">{testCase.title}</td>
                          <td className="py-2.5 pr-3 text-[11px] text-white/40">{testCase.module}</td>
                          <td className="py-2.5 pr-3">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-[3px] font-mono text-[8px] tracking-wider uppercase ${statusStyle[testCase.status]}`}
                            >
                              <span className="h-1 w-1 rounded-full bg-current" />
                              {testCase.status}
                            </span>
                          </td>
                          <td className={`py-2.5 font-mono text-[9px] tracking-wider uppercase ${priorityStyle[testCase.priority]}`}>
                            {testCase.priority}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* execution history */}
                <div className="mt-5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[9px] tracking-[0.18em] text-white/30 uppercase">Execution history</p>
                    <span className="flex items-center gap-3 font-mono text-[8px] text-white/25">
                      <span className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" /> pass
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#fb7185]" /> fail
                      </span>
                    </span>
                  </div>
                  <div className="mt-4 flex items-end gap-3">
                    {report.history.map((run, i) => (
                      <div key={run.label} className="flex-1">
                        <div className="flex h-16 items-end gap-[3px]">
                          <motion.span
                            initial={reduce ? false : { height: 0 }}
                            whileInView={{ height: `${(run.pass / maxHistory) * 100}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: i * 0.08, ease }}
                            className="w-full rounded-t-[3px] bg-gradient-to-t from-[#10b981]/50 to-[#34d399]"
                          />
                          <motion.span
                            initial={reduce ? false : { height: 0 }}
                            whileInView={{ height: `${(run.fail / maxHistory) * 100}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: i * 0.08 + 0.1, ease }}
                            className="w-full rounded-t-[3px] bg-gradient-to-t from-[#f43f5e]/40 to-[#fb7185]"
                          />
                        </div>
                        <p className="mt-2 text-center font-mono text-[8px] text-white/25">{run.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* side column */}
              <div className="space-y-px bg-white/[0.06]">
                <div className="bg-[#0d1428] p-5">
                  <p className="font-mono text-[9px] tracking-[0.18em] text-white/30 uppercase">Defect priority</p>
                  <ul className="mt-3 space-y-2.5">
                    {report.defects.map((defect) => (
                      <li key={defect.id} className="flex items-start gap-2.5">
                        <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-current ${priorityStyle[defect.priority]}`} />
                        <span className="min-w-0">
                          <span className="block text-[11.5px] leading-snug text-white/70">{defect.title}</span>
                          <span className="font-mono text-[8.5px] tracking-wider text-white/25 uppercase">
                            {defect.id} · {defect.priority}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#0d1428] p-5">
                  <p className="font-mono text-[9px] tracking-[0.18em] text-white/30 uppercase">Environment</p>
                  <dl className="mt-3 space-y-1.5">
                    {report.environment.map((row) => (
                      <div key={row.label} className="flex items-center justify-between gap-3">
                        <dt className="text-[10.5px] text-white/35">{row.label}</dt>
                        <dd className="font-mono text-[10px] text-white/65">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="bg-[#0d1428] p-5">
                  <p className="font-mono text-[9px] tracking-[0.18em] text-white/30 uppercase">Recommendations</p>
                  <ul className="mt-3 space-y-2">
                    {report.recommendations.map((rec) => (
                      <li key={rec} className="flex items-start gap-2">
                        <AtIcon name="Check" className="mt-[3px] h-3 w-3 shrink-0 text-brand-soft" />
                        <span className="text-[10.5px] leading-relaxed text-white/50">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] px-5 py-3">
              <p className="font-mono text-[8.5px] tracking-wider text-white/25">
                All values on this panel are demonstration data.
              </p>
              <span className="inline-flex items-center gap-1.5 font-mono text-[8.5px] tracking-wider text-white/25">
                <AtIcon name="ChartNoAxesCombined" className="h-3 w-3" />
                Report structure · editable
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
