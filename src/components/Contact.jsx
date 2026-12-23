import { useState } from 'react'
import { ArrowUpRight, Loader2, Mail, MapPin, Send, User } from 'lucide-react'
import { links, personalInfo } from '../data/personalInfo'
import { LinkedinIcon, Reveal, SmartLink, WhatsappIcon } from './ui'

const businessTypes = ['Restaurant', 'Café / Coffee shop', 'Bakery', 'Hotel / Resort', 'Clinic / Dentist', 'Coaching centre', 'Other local business']
const initial = { name: '', email: '', business: '', message: '' }

export default function Contact() {
  const p = personalInfo
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', text: '' })
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Please enter a valid email.'
    if (!form.business) e.business = 'Please choose a business type.'
    if (form.message.trim().length < 10) e.message = 'Tell me a little more (10+ characters).'
    setErrors(e)
    return !Object.keys(e).length
  }

  const submit = async (ev) => {
    ev.preventDefault()
    if (!validate()) return

    // 1) A form service is configured: really send it.
    if (p.formEndpoint) {
      setStatus({ type: 'sending', text: '' })
      try {
        const res = await fetch(p.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        })
        if (!res.ok) throw new Error()
        setForm(initial)
        setStatus({ type: 'ok', text: 'Thanks! Your message was sent. I’ll reply soon.' })
      } catch {
        setStatus({ type: 'error', text: 'Sorry, the message could not be sent. Please use WhatsApp or email instead.' })
      }
      return
    }
    // 2) No service, but an email address: open the visitor's email app.
    if (p.email) {
      const body = `Name: ${form.name}\nEmail: ${form.email}\nBusiness type: ${form.business}\n\n${form.message}`
      window.location.href = `mailto:${p.email}?subject=${encodeURIComponent(`Website enquiry: ${form.business}`)}&body=${encodeURIComponent(body)}`
      setStatus({ type: 'info', text: 'Your email app should open with the message ready. Press send there to reach me.' })
      return
    }
    // 3) Nothing configured yet: say so honestly.
    setStatus({ type: 'error', text: 'The contact form isn’t connected yet. Please reach out on WhatsApp or LinkedIn for now.' })
  }

  const fieldErr = (k) =>
    errors[k] && (
      <p id={`${k}-err`} className="mt-1.5 text-xs text-red-700">
        {errors[k]}
      </p>
    )

  const options = [
    { label: 'WhatsApp Me', sub: 'Quickest reply', href: links.whatsapp(), Icon: WhatsappIcon, missing: 'WhatsApp number not added yet.', tone: 'bg-[#1f7a4d] text-white hover:bg-[#19663f]' },
    { label: 'Email Me', sub: p.email || 'Email not added yet', href: links.email(), Icon: Mail, missing: 'Email address not added yet.', tone: 'bg-ink text-white hover:bg-black' },
    { label: 'LinkedIn', sub: 'Connect with me', href: p.linkedin, Icon: LinkedinIcon, missing: 'LinkedIn link not added yet.', tone: 'bg-white text-ink border border-line hover:border-ink/30' },
  ]

  return (
    <section id="contact" className="border-t border-line bg-white/50 py-24 sm:py-28">
      <div className="wrap">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Contact</p>
          <h2 className="mt-3 font-serif text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            Have a Business? <em className="text-accent">Let’s Build</em> Your Website.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Whether you own a restaurant, café, hotel, clinic, coaching centre or small business, I’d love to help you create a professional website for your brand.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 grid gap-3 sm:grid-cols-3">
          {options.map(({ label, sub, href, Icon, missing, tone }) => (
            <SmartLink
              key={label}
              href={href}
              missing={missing}
              className={`group flex items-center gap-4 rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg ${tone}`}
            >
              <Icon className="size-6 shrink-0" />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{label}</span>
                <span className="block truncate text-xs opacity-70">{sub}</span>
              </span>
              <ArrowUpRight className="size-5 opacity-60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </SmartLink>
          ))}
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal delay={0.05} className="min-w-0">
            <dl className="divide-y divide-line rounded-2xl border border-line bg-white">
              {[
                [User, 'Name', p.name],
                [Mail, 'Email', p.email || 'Not added yet'],
                [WhatsappIcon, 'WhatsApp', p.whatsapp ? `+${p.whatsapp}`.replace(/^\+(\d{2})(\d{5})(\d{5})$/, "+$1 $2 $3") : 'Not added yet'],
                [MapPin, 'Location', p.country],
              ].map(([Icon, k, v]) => (
                <div key={k} className="flex items-center gap-4 p-5">
                  <Icon className="size-4 shrink-0 text-accent" />
                  <dt className="w-20 shrink-0 text-sm text-muted">{k}</dt>
                  <dd className="min-w-0 text-sm font-medium [overflow-wrap:anywhere]">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Tell me about your business and what you need. A new website, a redesign, an online menu or a booking page.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0">
            <form onSubmit={submit} noValidate className="rounded-3xl border border-line bg-white p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium">Name</label>
                  <input id="name" className="field" value={form.name} onChange={set('name')} autoComplete="name" placeholder="Your name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} />
                  {fieldErr('name')}
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium">Email</label>
                  <input id="email" type="email" className="field" value={form.email} onChange={set('email')} autoComplete="email" placeholder="you@business.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : undefined} />
                  {fieldErr('email')}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="business" className="mb-1.5 block text-sm font-medium">Business type</label>
                  <select id="business" className="field" value={form.business} onChange={set('business')} aria-invalid={!!errors.business} aria-describedby={errors.business ? 'business-err' : undefined}>
                    <option value="">Choose one…</option>
                    {businessTypes.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                  {fieldErr('business')}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Message</label>
                  <textarea id="message" rows={5} className="field resize-y" value={form.message} onChange={set('message')} placeholder="Tell me about your business and the website you have in mind…" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} />
                  {fieldErr('message')}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button type="submit" disabled={status.type === 'sending'} className="btn-dark disabled:opacity-60">
                  {status.type === 'sending' ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
                  Send Message
                </button>
                {status.text && (
                  <p role="status" className={`text-sm ${status.type === 'ok' ? 'text-emerald-700' : status.type === 'error' ? 'text-red-700' : 'text-muted'}`}>
                    {status.text}
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
