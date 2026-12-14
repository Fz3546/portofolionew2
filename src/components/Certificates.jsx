import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Languages,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { useTheme } from '../context/ThemeContext'
import { certificatesData } from '../data/portfolioData'

const FILTERS = ['all', 'professional', 'academic']
const PAGE_SIZE = 6

const CATEGORY_META = {
  professional: { icon: ShieldCheck, tone: 'accent' },
  academic: { icon: Languages, tone: 'gold' },
}

export default function Certificates() {
  const { t, lang } = useTheme()
  const [filter, setFilter] = useState('all')
  const [page, setPage] = useState(1)

  const filtered = useMemo(
    () =>
      filter === 'all'
        ? certificatesData
        : certificatesData.filter((item) => item.category === filter),
    [filter],
  )

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const filterLabel = (key) => t.certificates.filters[key]

  const selectFilter = (key) => {
    setFilter(key)
    setPage(1)
  }

  return (
    <section id="certificates" className="section-pad relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-32 h-[380px] w-[380px] rounded-full bg-gold-soft blur-[130px]"
      />
      <div className="section-shell relative">
        <SectionHeading
          label={t.certificates.label}
          title={t.certificates.title}
          description={t.certificates.desc}
        />

        <Reveal delay={0.08} className="mt-9 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-border bg-surface p-1.5 backdrop-blur-md">
            {FILTERS.map((key) => {
              const active = filter === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => selectFilter(key)}
                  aria-pressed={active}
                  className={`relative rounded-xl px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors duration-300 sm:px-4 ${
                    active ? 'text-white' : 'text-text3 hover:text-text'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="certificates-filter"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-gold to-accent-bold shadow-gold"
                      transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                    />
                  ) : null}
                  <span className="relative z-10">{filterLabel(key)}</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${filter}-${safePage}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visible.map((certificate, index) => {
              const meta =
                CATEGORY_META[certificate.category] || CATEGORY_META.professional
              const Icon = meta.icon
              const hasCredential =
                certificate.credentialUrl && certificate.credentialUrl !== '#'
              const title =
                lang === 'en' ? certificate.titleEn || certificate.title : certificate.title

              const content = (
                <>
                  <div aria-hidden="true" className="certificate-lines absolute inset-0" />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent via-gold to-accent opacity-80"
                  />
                  <div className="relative flex flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.12em] ${
                          meta.tone === 'gold'
                            ? 'border-border-glow bg-gold-soft text-gold'
                            : 'border-border-strong bg-accent-soft text-accent'
                        }`}
                      >
                        <Icon className="h-3 w-3" />
                        {filterLabel(certificate.category)}
                      </span>
                      <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-text3">
                        Credential
                      </span>
                    </div>

                    <div className="mt-5 flex items-start gap-4">
                      <div className="seal-ring flex h-14 w-14 shrink-0 items-center justify-center rounded-full p-[1.5px]">
                        <div className="flex h-full w-full items-center justify-center rounded-full bg-bg2">
                          <Award className="h-6 w-6 text-gold" />
                        </div>
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.1em] text-text3">
                          {certificate.issuer}
                        </div>
                        <h3 className="mt-1.5 font-serif text-[22px] font-semibold leading-[1.15] text-text">
                          {title}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-4 line-clamp-2 text-[12px] leading-relaxed text-text3">
                      {certificate.note}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
                      <div className="flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-text2">
                        <BadgeCheck className="h-3.5 w-3.5 text-gold" />
                        {lang === 'en' ? certificate.periodEn || certificate.period : certificate.period}
                      </div>
                      {hasCredential ? (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-accent transition-colors group-hover:text-gold">
                          {t.certificates.view}
                          <ArrowUpRight className="h-3 w-3" />
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-text3">
                          <Sparkles className="h-3 w-3" />
                          {t.certificates.verified}
                        </span>
                      )}
                    </div>
                  </div>
                </>
              )

              return hasCredential ? (
                <motion.a
                  key={certificate.id}
                  href={certificate.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  aria-label={`${t.certificates.view}: ${title}`}
                  className="certificate-surface group relative flex min-h-[250px] flex-col overflow-hidden rounded-3xl border border-border transition-all duration-500 hover:-translate-y-1.5 hover:border-border-glow hover:shadow-gold"
                >
                  {content}
                </motion.a>
              ) : (
                <motion.div
                  key={certificate.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="certificate-surface group relative flex min-h-[250px] flex-col overflow-hidden rounded-3xl border border-border transition-all duration-500 hover:-translate-y-1 hover:border-border-strong"
                >
                  {content}
                </motion.div>
              )
            })}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 ? (
          <p className="mt-12 text-center text-sm text-text3">{t.certificates.empty}</p>
        ) : null}

        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            disabled={safePage <= 1}
            className="icon-button h-9 w-9 disabled:cursor-not-allowed disabled:opacity-35"
            aria-label={t.common.previous}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
            <button
              key={pageNumber}
              type="button"
              onClick={() => setPage(pageNumber)}
              aria-current={safePage === pageNumber ? 'page' : undefined}
              className={`h-9 min-w-9 rounded-full border px-3 font-mono text-[10px] transition-all ${
                safePage === pageNumber
                  ? 'border-accent bg-accent-soft text-accent'
                  : 'border-border bg-surface text-text3 hover:border-border-strong hover:text-text'
              }`}
            >
              {pageNumber}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
            disabled={safePage >= totalPages}
            className="icon-button h-9 w-9 disabled:cursor-not-allowed disabled:opacity-35"
            aria-label={t.common.next}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-3 text-center font-mono text-[8.5px] uppercase tracking-[0.16em] text-text3">
          {t.certificates.page} {safePage} {t.common.pageOf} {totalPages}
        </p>
      </div>
    </section>
  )
}
