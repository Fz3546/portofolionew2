import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Download,
  Loader2,
  Mail,
  MapPin,
  Palette,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Database,
} from 'lucide-react'
import Reveal from './Reveal'
import { BrandIcon } from './icons'
import { useTheme } from '../context/ThemeContext'
import { profile } from '../data/portfolioData'

const SERVICE_ICONS = [ShieldCheck, TrendingUp, Database, Palette]

export default function Contact() {
  const { t } = useTheme()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')
  const timerRef = useRef(null)

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    },
    [],
  )

  const updateField = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }))
    if (status === 'success') setStatus('idle')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (status === 'sending') return

    setStatus('sending')
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    }, 1100)
  }

  const contactCards = [
    {
      key: 'whatsapp',
      href: profile.whatsapp,
      label: t.contact.whatsapp,
      sub: t.contact.whatsappSub,
      icon: <BrandIcon name="whatsapp" className="h-5 w-5" />,
      tone: 'emerald',
    },
    {
      key: 'linkedin',
      href: profile.linkedin,
      label: t.contact.linkedin,
      sub: t.contact.linkedinSub,
      icon: <BrandIcon name="linkedin" className="h-5 w-5" />,
      tone: 'accent',
    },
    {
      key: 'email',
      href: `mailto:${profile.email}`,
      label: t.contact.email,
      sub: t.contact.emailSub,
      icon: <Mail className="h-5 w-5" />,
      tone: 'gold',
    },
  ]

  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 h-[420px] w-[420px] rounded-full bg-accent-soft blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-[380px] w-[380px] rounded-full bg-gold-soft blur-[130px]"
      />

      <div className="section-shell relative">
        <Reveal>
          <div className="section-label">{t.contact.label}</div>
          <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="section-title max-w-xl">
              {t.contact.titleA}{' '}
              <span className="font-serif italic text-accent">{t.contact.titleAccent}</span>
              {t.contact.titleB ? (
                <>
                  {' '}
                  <span className="font-serif italic text-gold">{t.contact.titleB}</span>
                </>
              ) : null}
            </h2>
            <p className="section-copy max-w-md lg:text-right">{t.contact.desc}</p>
          </div>
          <div className="gradient-rule mt-8" />
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="flex flex-col gap-5">
            <Reveal>
              <div>
                <h3 className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-text3">
                  {t.contact.directTitle}
                </h3>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                  {contactCards.map((card) => (
                    <a
                      key={card.key}
                      href={card.href}
                      target={card.key === 'email' ? undefined : '_blank'}
                      rel={card.key === 'email' ? undefined : 'noopener noreferrer'}
                      className="group glass flex items-center gap-3 rounded-2xl p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-panel sm:flex-col sm:items-start sm:gap-3"
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                          card.tone === 'emerald'
                            ? 'border-emerald-400/25 bg-emerald-400/10 text-emerald-400'
                            : card.tone === 'gold'
                              ? 'border-border-glow bg-gold-soft text-gold'
                              : 'border-border-strong bg-accent-soft text-accent'
                        }`}
                      >
                        {card.icon}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[8.5px] uppercase tracking-[0.15em] text-text3">
                            {card.label}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-text3 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                        </div>
                        <div className="mt-1 text-xs font-medium leading-snug text-text2">
                          {card.sub}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <form onSubmit={handleSubmit} className="glass rounded-3xl p-5 shadow-panel sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-outfit text-xl font-semibold text-text">
                      {t.contact.formTitle}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-text3">{t.contact.formSub}</p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-strong bg-accent-soft text-accent">
                    <Send className="h-4 w-4" />
                  </span>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="field-label">
                      {t.contact.name}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={updateField('name')}
                      placeholder={t.contact.namePlaceholder}
                      className="field"
                      autoComplete="name"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="field-label">
                      {t.contact.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={updateField('email')}
                      placeholder={t.contact.emailPlaceholder}
                      className="field"
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="contact-message" className="field-label">
                    {t.contact.message}
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={updateField('message')}
                    placeholder={t.contact.messagePlaceholder}
                    className="field resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-primary mt-5 w-full disabled:cursor-wait disabled:opacity-75"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {t.contact.sending}
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      {t.contact.send}
                    </>
                  )}
                </button>

                <AnimatePresence>
                  {status === 'success' ? (
                    <motion.div
                      initial={{ opacity: 0, y: 8, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: 'auto' }}
                      exit={{ opacity: 0, y: 8, height: 0 }}
                      className="overflow-hidden"
                      role="status"
                      aria-live="polite"
                    >
                      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-3 text-xs leading-relaxed text-emerald-400">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                        {t.contact.success}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </form>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-3xl border border-border-strong bg-gradient-to-br from-accent-soft via-surface to-gold-soft p-[1px] shadow-panel">
                <div className="rounded-[calc(1.5rem-1px)] bg-bg2 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-text3">
                      {t.contact.availability}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-emerald-400">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      </span>
                      Live
                    </span>
                  </div>

                  <h3 className="mt-4 font-outfit text-2xl font-semibold leading-tight text-text">
                    {t.contact.availableTitle}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-text3">
                    {t.contact.availableDesc}
                  </p>

                  <div className="mt-5 flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-3">
                    <Sparkles className="h-4 w-4 shrink-0 text-gold" />
                    <div>
                      <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-text3">
                        {t.contact.availabilityLabel}
                      </div>
                      <div className="text-xs font-medium text-text">
                        {t.contact.availabilityValue}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <h4 className="font-mono text-[9px] uppercase tracking-[0.18em] text-text3">
                      {t.contact.servicesTitle}
                    </h4>
                    <div className="mt-3 space-y-2">
                      {t.contact.services.map((service, index) => {
                        const Icon = SERVICE_ICONS[index] || Sparkles
                        return (
                          <div
                            key={service}
                            className="flex items-center gap-2.5 rounded-xl border border-border bg-surface2 px-3 py-2.5"
                          >
                            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-soft text-accent">
                              <Icon className="h-3.5 w-3.5" />
                            </span>
                            <span className="text-[12px] text-text2">{service}</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  <div className="mt-6 grid gap-2.5 border-t border-border pt-5 sm:grid-cols-2">
                    <div className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                      <div>
                        <div className="font-mono text-[7.5px] uppercase tracking-[0.12em] text-text3">
                          {t.contact.location}
                        </div>
                        <div className="mt-0.5 text-[11px] leading-snug text-text2">
                          {t.contact.locationValue}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock3 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                      <div>
                        <div className="font-mono text-[7.5px] uppercase tracking-[0.12em] text-text3">
                          {t.contact.response}
                        </div>
                        <div className="mt-0.5 text-[11px] leading-snug text-text2">
                          {t.contact.responseValue}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col gap-2">
                    <a href={`mailto:${profile.email}`} className="btn-primary w-full">
                      <Mail className="h-4 w-4" />
                      {profile.email}
                    </a>
                    <a
                      href={profile.cv}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline w-full"
                    >
                      <Download className="h-4 w-4" />
                      {t.hero.downloadCv}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
