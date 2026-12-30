import { useState } from 'react'
import { site } from '../data/siteData.js'
import { products } from '../data/products.js'
import { solutions } from '../data/services.js'
import Icon from './ui/icons.jsx'
import { Reveal, Eyebrow } from './ui/Primitives.jsx'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const serviceOptions = [
  ...products.map((product) => ({ label: product.name, value: `Product: ${product.name}` })),
  ...solutions.items.map((item) => ({ label: item.title, value: `Solution: ${item.title}` })),
  ...solutions.support.map((item) => ({ label: item.title, value: `Support: ${item.title}` })),
]

const emptyForm = { name: '', email: '', company: '', service: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    if (status === 'ready') setStatus('idle')
  }

  const validate = () => {
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Enter your name.'
    if (!emailPattern.test(form.email.trim())) next.email = 'Enter a valid email address.'
    if (!form.service) next.service = 'Select a product or service.'
    if (form.message.trim().length < 10) next.message = 'Tell us a little more (at least 10 characters).'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus('invalid')
      return
    }
    setStatus('ready')
  }

  const mailtoHref = `mailto:${site.contact.email}?subject=${encodeURIComponent(
    `Website enquiry — ${form.service || 'General'}`,
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || '—'}\nInterest: ${
      form.service || '—'
    }\n\n${form.message}`,
  )}`

  const inputClass = (field) =>
    `w-full rounded-xl border bg-white px-3.5 py-3 text-[14px] text-ink transition-colors placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-brand/60 ${
      errors[field] ? 'border-[#c2410c]' : 'border-line focus:border-brand'
    }`

  return (
    <section id="contact" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow>Contact</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.9rem,4.4vw,3rem)] leading-[1.08] font-extrabold text-ink">
                Let&apos;s connect and build something great.
              </h2>
              <p className="mt-5 max-w-md text-[14.5px] leading-relaxed text-muted">
                Tell us about your requirement. Our team will help you find the right product or technology
                solution, from the first conversation to implementation and support.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-8 space-y-3">
                <a
                  href={site.contact.phoneHref}
                  className="group flex items-center gap-4 rounded-2xl border border-line p-4 transition-colors hover:border-brand/50 hover:bg-paper"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-paper text-[#5d8300] ring-1 ring-line">
                    <Icon name="Phone" className="h-4.5 w-4.5" />
                  </span>
                  <span>
                    <span className="block font-mono text-[9px] tracking-[0.16em] text-muted uppercase">Phone</span>
                    <span className="block text-[14px] font-bold text-ink">{site.contact.phone}</span>
                  </span>
                  <Icon
                    name="ArrowUpRight"
                    className="ml-auto h-4 w-4 text-muted/40 transition-transform group-hover:-translate-y-0.5 group-hover:text-brand"
                  />
                </a>

                <a
                  href={site.contact.emailHref}
                  className="group flex items-center gap-4 rounded-2xl border border-line p-4 transition-colors hover:border-brand/50 hover:bg-paper"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-paper text-[#5d8300] ring-1 ring-line">
                    <Icon name="Mail" className="h-4.5 w-4.5" />
                  </span>
                  <span>
                    <span className="block font-mono text-[9px] tracking-[0.16em] text-muted uppercase">Email</span>
                    <span className="block text-[14px] font-bold text-ink">{site.contact.email}</span>
                  </span>
                  <Icon
                    name="ArrowUpRight"
                    className="ml-auto h-4 w-4 text-muted/40 transition-transform group-hover:-translate-y-0.5 group-hover:text-brand"
                  />
                </a>

                <div className="rounded-2xl border border-line p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] tracking-[0.16em] text-muted uppercase">Working hours</span>
                    <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#5d8300]">
                      <Icon name="Clock" className="h-3 w-3" />
                      {site.contact.hours}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-8">
                <h3 className="flex items-center gap-2 text-[13px] font-bold text-ink">
                  <Icon name="MapPin" className="h-4 w-4 text-brand" />
                  Offices
                </h3>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {site.contact.offices.map((office) => (
                    <li key={office.city} className="py-3">
                      <p className="text-[12.5px] font-bold text-ink">{office.city}</p>
                      {office.lines.map((line) => (
                        <p key={line} className="text-[12px] leading-relaxed text-muted">
                          {line}
                        </p>
                      ))}
                      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                        {office.phone ? (
                          <a
                            href={office.phoneHref}
                            className="text-[11.5px] font-semibold text-ink/70 hover:text-[#5d8300]"
                          >
                            {office.phone}
                          </a>
                        ) : null}
                        {office.email ? (
                          <a
                            href={office.emailHref}
                            className="text-[11.5px] font-semibold text-ink/70 hover:text-[#5d8300]"
                          >
                            {office.email}
                          </a>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-[28px] border border-line bg-paper p-5 sm:p-8">
              <h3 className="text-lg font-extrabold text-ink">Send us a message</h3>
              <p className="mt-1.5 text-[12.5px] text-muted">
                Fields marked with an asterisk are required.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-[12px] font-bold text-ink">
                      Name <span className="text-[#5d8300]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={update('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your full name"
                      className={inputClass('name')}
                    />
                    {errors.name ? (
                      <p id="contact-name-error" role="alert" className="mt-1.5 text-[11.5px] font-medium text-[#c2410c]">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-[12px] font-bold text-ink">
                      Email <span className="text-[#5d8300]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={update('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@company.com"
                      className={inputClass('email')}
                    />
                    {errors.email ? (
                      <p id="contact-email-error" role="alert" className="mt-1.5 text-[11.5px] font-medium text-[#c2410c]">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-company" className="mb-1.5 block text-[12px] font-bold text-ink">
                      Company
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={form.company}
                      onChange={update('company')}
                      placeholder="Company name"
                      className={inputClass('company')}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-service" className="mb-1.5 block text-[12px] font-bold text-ink">
                      Product or service <span className="text-[#5d8300]">*</span>
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={form.service}
                      onChange={update('service')}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'contact-service-error' : undefined}
                      className={inputClass('service')}
                    >
                      <option value="">Select an option</option>
                      {serviceOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {errors.service ? (
                      <p id="contact-service-error" role="alert" className="mt-1.5 text-[11.5px] font-medium text-[#c2410c]">
                        {errors.service}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block text-[12px] font-bold text-ink">
                    Message <span className="text-[#5d8300]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    value={form.message}
                    onChange={update('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Tell us about your project or requirement."
                    className={`${inputClass('message')} resize-y`}
                  />
                  {errors.message ? (
                    <p id="contact-message-error" role="alert" className="mt-1.5 text-[11.5px] font-medium text-[#c2410c]">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-midnight sm:w-auto"
                >
                  Send Message
                  <Icon name="ArrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>

                <div role="status" aria-live="polite" className="text-[12px]">
                  {status === 'invalid' ? (
                    <p className="rounded-xl border border-[#f0c9b0] bg-[#fdf1e9] px-3.5 py-3 text-[#8a3b0d]">
                      Please correct the highlighted fields.
                    </p>
                  ) : null}

                  {status === 'ready' ? (
                    <div className="rounded-xl border border-line bg-white px-3.5 py-3">
                      <p className="flex items-start gap-2 font-semibold text-ink">
                        <Icon name="CheckCircle2" className="mt-0.5 h-4 w-4 shrink-0 text-[#5d8300]" />
                        Form checked. No message was sent.
                      </p>
                      <p className="mt-1.5 leading-relaxed text-muted">
                        This page has no form server connected yet. Send the same details by email, or call us
                        directly.
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-3">
                        <a
                          href={mailtoHref}
                          className="rounded-full bg-ink px-4 py-2 text-[11.5px] font-bold text-white hover:bg-midnight"
                        >
                          Open in email app
                        </a>
                        <a
                          href={site.contact.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-line px-4 py-2 text-[11.5px] font-bold text-ink hover:border-ink/40"
                        >
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  ) : null}

                  {status === 'idle' ? (
                    <p className="text-[11px] leading-relaxed text-muted/70">
                      Form delivery is integration-pending. Values stay in your browser.
                    </p>
                  ) : null}
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
