import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { enquiry } from '../../data/applicationTesting.js'
import { site } from '../../data/siteData.js'
import AtIcon from './atIcons.jsx'
import { Reveal, AtLabel, ease } from './atPrimitives.jsx'

const initialValues = {
  name: '',
  email: '',
  company: '',
  appType: '',
  services: [],
  description: '',
  contactMethod: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const buildMailto = (values) => {
  const subject = `Application testing enquiry${values.company ? ` — ${values.company}` : ''}`
  const lines = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Company: ${values.company || '—'}`,
    `Application type: ${values.appType}`,
    `Testing services: ${values.services.join(', ')}`,
    `Preferred contact: ${values.contactMethod}`,
    '',
    'Project description:',
    values.description,
  ]
  return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
}

const fieldBase =
  'w-full rounded-xl border bg-white px-3.5 py-2.5 text-[13.5px] text-graphite placeholder:text-smoke/60 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand/25'

export default function ProjectEnquiry() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [mailto, setMailto] = useState('')

  const setField = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
    if (status !== 'idle') setStatus('idle')
  }

  const toggleService = (service) => {
    setValues((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }))
    setErrors((prev) => ({ ...prev, services: undefined }))
    if (status !== 'idle') setStatus('idle')
  }

  const validate = (data) => {
    const next = {}
    if (!data.name.trim()) next.name = 'Enter your full name.'
    else if (data.name.trim().length < 2) next.name = 'Your name is too short.'

    if (!data.email.trim()) next.email = 'Enter your business email.'
    else if (!emailPattern.test(data.email.trim())) next.email = 'Enter a valid email address.'

    if (!data.company.trim()) next.company = 'Enter your company name.'

    if (!data.appType) next.appType = 'Choose an application type.'
    if (data.services.length === 0) next.services = 'Choose at least one testing service.'
    if (!data.contactMethod) next.contactMethod = 'Choose a preferred contact method.'

    if (!data.description.trim()) next.description = 'Describe the application briefly.'
    else if (data.description.trim().length < 20) next.description = 'Add a little more detail (at least 20 characters).'

    return next
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0]
      document.getElementById(`enquiry-${first}`)?.focus()
      return
    }

    const link = buildMailto(values)

    if (!enquiry.endpoint) {
      setMailto(link)
      setStatus('manual')
      return
    }

    setStatus('submitting')
    try {
      const response = await fetch(enquiry.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      if (!response.ok) throw new Error('Request failed')
      setStatus('sent')
      setValues(initialValues)
    } catch {
      setMailto(link)
      setStatus('error')
    }
  }

  return (
    <section id="enquiry" className="relative scroll-mt-24 overflow-hidden bg-mist py-20 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 at-grid-light [mask-image:radial-gradient(ellipse_at_70%_20%,black,transparent_70%)]" aria-hidden="true" />

      <div className="at-x relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <Reveal>
            <AtLabel tone="dark">{enquiry.eyebrow}</AtLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="at-title mt-5 text-[clamp(2rem,4.2vw,3.2rem)] text-graphite">{enquiry.title}</h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-smoke">{enquiry.text}</p>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="mt-9 space-y-2.5">
              <a
                href={site.contact.emailHref}
                className="group flex items-center gap-3.5 rounded-2xl border border-hairline bg-white px-4 py-3.5 transition-colors hover:border-brand/30"
              >
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand/12 text-moss">
                  <AtIcon name="Mail" className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[8.5px] tracking-[0.18em] text-smoke uppercase">Email</span>
                  <span className="block truncate text-[13.5px] font-medium text-graphite">{site.contact.email}</span>
                </span>
                <AtIcon name="ArrowUpRight" className="ml-auto h-4 w-4 text-hairline transition-all group-hover:-translate-y-0.5 group-hover:text-moss" />
              </a>

              <a
                href={site.contact.phoneHref}
                className="group flex items-center gap-3.5 rounded-2xl border border-hairline bg-white px-4 py-3.5 transition-colors hover:border-brand/30"
              >
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand/12 text-moss">
                  <AtIcon name="Phone" className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[8.5px] tracking-[0.18em] text-smoke uppercase">Phone</span>
                  <span className="block truncate text-[13.5px] font-medium text-graphite">{site.contact.phone}</span>
                </span>
                <AtIcon name="ArrowUpRight" className="ml-auto h-4 w-4 text-hairline transition-all group-hover:-translate-y-0.5 group-hover:text-moss" />
              </a>

              <div className="flex items-start gap-3.5 rounded-2xl border border-hairline bg-white px-4 py-3.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/12 text-moss">
                  <AtIcon name="MapPin" className="h-4 w-4" />
                </span>
                <span>
                  <span className="block font-mono text-[8.5px] tracking-[0.18em] text-smoke uppercase">Head office</span>
                  <span className="mt-0.5 block text-[13px] leading-relaxed text-graphite">
                    D-160, Sector-10, Gautam Budh Nagar,
                    <br />
                    Noida, UP 201301, India
                  </span>
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.28}>
            <p className="mt-6 flex items-center gap-2 font-mono text-[10px] tracking-wide text-smoke/80">
              <AtIcon name="Clock" className="h-3.5 w-3.5 text-moss" />
              Mon – Sat, {site.contact.hours} · {enquiry.responseNote}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form
            onSubmit={onSubmit}
            noValidate
            className="relative overflow-hidden rounded-[26px] border border-hairline bg-white p-5 shadow-[0_50px_90px_-60px_rgba(21,26,45,0.5)] sm:p-7"
            aria-describedby="enquiry-integration-note"
          >
            <div className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-brand/8 blur-3xl" aria-hidden="true" />

            <div className="relative grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="enquiry-name" className="mb-1.5 block text-[12px] font-semibold text-graphite">
                  Full Name <span className="text-moss">*</span>
                </label>
                <input
                  id="enquiry-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => setField('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                  placeholder="Your name"
                  className={`${fieldBase} ${errors.name ? 'border-[#e5586f]' : 'border-hairline'}`}
                />
                {errors.name ? (
                  <p id="enquiry-name-error" className="mt-1.5 text-[11.5px] text-[#d6455d]">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="enquiry-email" className="mb-1.5 block text-[12px] font-semibold text-graphite">
                  Business Email <span className="text-moss">*</span>
                </label>
                <input
                  id="enquiry-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => setField('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
                  placeholder="you@company.com"
                  className={`${fieldBase} ${errors.email ? 'border-[#e5586f]' : 'border-hairline'}`}
                />
                {errors.email ? (
                  <p id="enquiry-email-error" className="mt-1.5 text-[11.5px] text-[#d6455d]">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="enquiry-company" className="mb-1.5 block text-[12px] font-semibold text-graphite">
                  Company Name <span className="text-moss">*</span>
                </label>
                <input
                  id="enquiry-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={values.company}
                  onChange={(e) => setField('company', e.target.value)}
                  aria-invalid={Boolean(errors.company)}
                  aria-describedby={errors.company ? 'enquiry-company-error' : undefined}
                  placeholder="Company"
                  className={`${fieldBase} ${errors.company ? 'border-[#e5586f]' : 'border-hairline'}`}
                />
                {errors.company ? (
                  <p id="enquiry-company-error" className="mt-1.5 text-[11.5px] text-[#d6455d]">
                    {errors.company}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="enquiry-appType" className="mb-1.5 block text-[12px] font-semibold text-graphite">
                  Application Type <span className="text-moss">*</span>
                </label>
                <div className="relative">
                  <select
                    id="enquiry-appType"
                    name="appType"
                    value={values.appType}
                    onChange={(e) => setField('appType', e.target.value)}
                    aria-invalid={Boolean(errors.appType)}
                    aria-describedby={errors.appType ? 'enquiry-appType-error' : undefined}
                    className={`${fieldBase} appearance-none pr-9 ${errors.appType ? 'border-[#e5586f]' : 'border-hairline'}`}
                  >
                    <option value="">Select type</option>
                    {enquiry.applicationTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <AtIcon name="ChevronDown" className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-smoke" />
                </div>
                {errors.appType ? (
                  <p id="enquiry-appType-error" className="mt-1.5 text-[11.5px] text-[#d6455d]">
                    {errors.appType}
                  </p>
                ) : null}
              </div>

              <fieldset className="sm:col-span-2">
                <legend className="mb-2 text-[12px] font-semibold text-graphite">
                  Testing Services Required <span className="text-moss">*</span>
                </legend>
                <div
                  id="enquiry-services"
                  tabIndex={-1}
                  className="flex flex-wrap gap-1.5"
                  aria-describedby={errors.services ? 'enquiry-services-error' : undefined}
                >
                  {enquiry.serviceOptions.map((service) => {
                    const checked = values.services.includes(service)
                    return (
                      <label
                        key={service}
                        className={`cursor-pointer rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition-all duration-200 ${
                          checked
                            ? 'border-brand bg-brand text-midnight'
                            : 'border-hairline bg-white text-smoke hover:border-brand/40 hover:text-graphite'
                        }`}
                      >
                        <input
                          type="checkbox"
                          name="services"
                          value={service}
                          checked={checked}
                          onChange={() => toggleService(service)}
                          className="sr-only"
                        />
                        {service}
                      </label>
                    )
                  })}
                </div>
                {errors.services ? (
                  <p id="enquiry-services-error" className="mt-1.5 text-[11.5px] text-[#d6455d]">
                    {errors.services}
                  </p>
                ) : null}
              </fieldset>

              <div className="sm:col-span-2">
                <label htmlFor="enquiry-description" className="mb-1.5 block text-[12px] font-semibold text-graphite">
                  Project Description <span className="text-moss">*</span>
                </label>
                <textarea
                  id="enquiry-description"
                  name="description"
                  rows={4}
                  value={values.description}
                  onChange={(e) => setField('description', e.target.value)}
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={errors.description ? 'enquiry-description-error' : undefined}
                  placeholder="What does the application do, and what do you need tested?"
                  className={`${fieldBase} resize-y ${errors.description ? 'border-[#e5586f]' : 'border-hairline'}`}
                />
                {errors.description ? (
                  <p id="enquiry-description-error" className="mt-1.5 text-[11.5px] text-[#d6455d]">
                    {errors.description}
                  </p>
                ) : null}
              </div>

              <fieldset className="sm:col-span-2">
                <legend className="mb-2 text-[12px] font-semibold text-graphite">
                  Preferred Contact Method <span className="text-moss">*</span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {enquiry.contactMethods.map((method) => (
                    <label
                      key={method}
                      className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-[12px] font-medium transition-colors ${
                        values.contactMethod === method
                          ? 'border-brand/40 bg-brand/6 text-graphite'
                          : 'border-hairline text-smoke hover:border-brand/30'
                      }`}
                    >
                      <input
                        type="radio"
                        name="contactMethod"
                        value={method}
                        checked={values.contactMethod === method}
                        onChange={() => setField('contactMethod', method)}
                        aria-invalid={Boolean(errors.contactMethod)}
                        aria-describedby={errors.contactMethod ? 'enquiry-contactMethod-error' : undefined}
                        className="h-3.5 w-3.5 accent-[#8BC400]"
                      />
                      {method}
                    </label>
                  ))}
                </div>
                {errors.contactMethod ? (
                  <p id="enquiry-contactMethod-error" className="mt-1.5 text-[11.5px] text-[#d6455d]">
                    {errors.contactMethod}
                  </p>
                ) : null}
              </fieldset>
            </div>

            <div className="relative mt-6 flex flex-col gap-3 border-t border-hairline pt-5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-night px-6 py-3.5 text-[13.5px] font-semibold text-white transition-all duration-300 hover:bg-brand hover:text-midnight disabled:cursor-not-allowed disabled:opacity-60">
                {status === 'submitting' ? (
                  <>
                    <AtIcon name="Loader2" className="h-4 w-4 animate-spin" />
                    Checking form
                  </>
                ) : (
                  <>
                    Send Enquiry
                    <AtIcon name="Send" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
              <p className="font-mono text-[9.5px] leading-relaxed tracking-wide text-smoke/80">
                Fields marked * are required.
              </p>
            </div>

            <p id="enquiry-integration-note" className="relative mt-3 font-mono text-[9.5px] leading-relaxed text-smoke/70">
              {enquiry.endpoint
                ? 'This form posts to a configured endpoint.'
                : 'No form endpoint is configured on this build. Nothing is sent until an endpoint is set.'}
            </p>

            <AnimatePresence>
              {status !== 'idle' && status !== 'submitting' ? (
                <motion.div
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease }}
                  className={`relative mt-4 rounded-2xl border p-4 ${
                    status === 'sent'
                      ? 'border-[#12b981]/30 bg-[#12b981]/6'
                      : status === 'manual'
                        ? 'border-brand/25 bg-brand/5'
                        : 'border-[#e5586f]/30 bg-[#e5586f]/5'
                  }`}
                >
                  {status === 'sent' ? (
                    <div className="flex items-start gap-3">
                      <AtIcon name="CheckCircle2" className="mt-0.5 h-5 w-5 shrink-0 text-[#12b981]" />
                      <div>
                        <p className="text-[13.5px] font-semibold text-graphite">Enquiry sent.</p>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-smoke">
                          Your enquiry was accepted by the server. We will reply to your business email.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start gap-3">
                      <AtIcon name="AlertTriangle" className="mt-0.5 h-5 w-5 shrink-0 text-moss" />
                      <div>
                        <p className="text-[13.5px] font-semibold text-graphite">
                          {status === 'error' ? 'The request did not go through.' : 'Form checked. No message was sent.'}
                        </p>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-smoke">
                          {status === 'error'
                            ? 'The form endpoint returned an error. Send the same details by email instead.'
                            : 'This build has no connected backend, so nothing was submitted. Your details stay in this browser. Use one of the options below to reach MNB Soft.'}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <a
                            href={mailto}
                            className="inline-flex items-center gap-2 rounded-full bg-night px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-brand hover:text-midnight"
                          >
                            <AtIcon name="Mail" className="h-3.5 w-3.5" />
                            Open email draft
                          </a>
                          <a
                            href={site.contact.whatsapp}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-4 py-2 text-[12px] font-semibold text-graphite transition-colors hover:border-brand/40"
                          >
                            <AtIcon name="Phone" className="h-3.5 w-3.5" />
                            WhatsApp
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
