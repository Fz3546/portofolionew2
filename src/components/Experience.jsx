import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  BarChart3,
  Building2,
  CalendarDays,
  ClipboardCheck,
  Megaphone,
  Palette,
  PenTool,
  Share2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { useTheme } from '../context/ThemeContext'
import { experiencesData } from '../data/portfolioData'

const FILTERS = ['all', 'profesional', 'organisasi']

const EXP_ICONS = {
  ShieldCheck,
  ClipboardCheck,
  BarChart3,
  Palette,
  PenTool,
  Megaphone,
  Share2,
}

export default function Experience({ onSelect }) {
  const { t, lang } = useTheme()
  const [filter, setFilter] = useState('all')

  const filtered = useMemo(
    () =>
      filter === 'all'
        ? experiencesData
        : experiencesData.filter((item) => item.category === filter),
    [filter],
  )

  const filterLabel = (key) => {
    if (key === 'all') return t.experience.filters.all
    if (key === 'profesional') return t.experience.filters.professional
    return t.experience.filters.organization
  }

  const categoryLabel = (category) =>
    category === 'profesional'
      ? t.experience.filters.professional
      : t.experience.filters.organization

  return (
    <section id="experience" className="section-pad relative">
      <div className="section-shell">
        <SectionHeading
          label={t.experience.label}
          title={t.experience.title}
          description={t.experience.desc}
        />

        <Reveal delay={0.08} className="mt-9 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-border bg-surface p-1.5 backdrop-blur-md">
            {FILTERS.map((key) => {
              const active = filter === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`relative rounded-xl px-4 py-2 font-mono text-[9.5px] uppercase tracking-[0.13em] transition-colors duration-300 ${
                    active ? 'text-white' : 'text-text3 hover:text-text'
                  }`}
                  aria-pressed={active}
                >
                  {active ? (
                    <motion.span
                      layoutId="experience-filter"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent-bold to-accent shadow-glow"
                      transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                    />
                  ) : null}
                  <span className="relative z-10">{filterLabel(key)}</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <motion.div layout className="mt-10 flex flex-col gap-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => {
              const Icon = EXP_ICONS[item.icon] || Sparkles
              const isProfessional = item.category === 'profesional'

              return (
                <motion.article
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.15) }}
                  onClick={() => onSelect(item)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      onSelect(item)
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${lang === 'en' ? item.roleEn || item.role : item.role} — ${
                    item.organization
                  }`}
                  className="group glass relative cursor-pointer overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-panel"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-accent to-gold opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div className="flex items-start gap-4 p-4 sm:items-center sm:gap-5 sm:p-5">
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border shadow-sm transition-transform duration-500 group-hover:scale-105 sm:h-14 sm:w-14 ${
                        isProfessional
                          ? 'border-border-strong bg-accent-soft text-accent'
                          : 'border-border-glow bg-gold-soft text-gold'
                      }`}
                    >
                      <Icon className="h-5 w-5 sm:h-[22px] sm:w-[22px]" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-outfit text-[15.5px] font-semibold leading-snug text-text sm:text-[17px]">
                        {lang === 'en' ? item.roleEn || item.role : item.role}
                      </h3>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono text-[9px] uppercase tracking-[0.12em] text-text3">
                        <Building2 className="h-3 w-3 shrink-0 text-gold" />
                        <span className="line-clamp-1 min-w-0">{item.organization}</span>
                        <span className="text-gold/70">•</span>
                        <span className="text-text2">
                          {lang === 'en' ? item.roleTypeEn || item.roleType : item.roleType}
                        </span>
                      </div>

                      <div className="mt-2 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2.5">
                        <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-text3">
                          <CalendarDays className="h-3 w-3 text-accent" />
                          {lang === 'en' ? item.periodEn || item.period : item.period}
                        </span>
                        <span className="hidden h-1 w-1 shrink-0 rounded-full bg-border-strong sm:block" />
                        <p className="line-clamp-1 text-[12.5px] leading-relaxed text-text3">
                          {lang === 'en' ? item.shortDescEn || item.shortDesc : item.shortDesc}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <span
                        className={`badge hidden md:inline-flex ${
                          isProfessional ? '' : 'badge-gold'
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        {categoryLabel(item.category)}
                      </span>

                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface2 text-text3 transition-all duration-300 group-hover:border-accent group-hover:bg-accent-soft group-hover:text-accent">
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>

                  <span className="pointer-events-none absolute bottom-2.5 right-4 hidden font-mono text-[8.5px] tracking-[0.14em] text-text3/50 sm:block">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 ? (
          <p className="mt-12 text-center text-sm text-text3">{t.experience.empty}</p>
        ) : null}
      </div>
    </section>
  )
}
