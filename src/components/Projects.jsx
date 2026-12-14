import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  BadgeCheck,
  Database,
  FileSpreadsheet,
  Images,
  Play,
  Sparkles,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { useTheme } from '../context/ThemeContext'
import { projectsData, toMediaList } from '../data/portfolioData'

const FILTERS = ['all', 'data', 'design']

const DATA_ICONS = {
  FileSpreadsheet,
  BadgeCheck,
  Database,
}

const CARD_CLASS =
  'group glass relative flex cursor-pointer flex-col overflow-hidden rounded-3xl transition-all duration-500 hover:-translate-y-1.5 hover:border-border-strong hover:shadow-panel'

function MediaPreview({ media, title, poster }) {
  if (!media) return null

  if (media.type === 'video') {
    return (
      <video
        src={media.src}
        poster={poster}
        muted
        loop
        autoPlay
        playsInline
        preload="metadata"
        aria-label={media.alt || title}
        className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]"
      />
    )
  }

  return (
    <img
      src={media.src}
      alt={media.alt || title}
      loading="lazy"
      className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]"
    />
  )
}

function DataProjectCard({ item, index, title, description, labels, onSelect }) {
  const Icon = DATA_ICONS[item.icon] || FileSpreadsheet

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.98 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.2) }}
      onClick={() => onSelect(item)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onSelect(item)
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={title}
      className={CARD_CLASS}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-accent via-gold to-transparent opacity-70"
      />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border-glow bg-gold-soft text-gold transition-transform duration-500 group-hover:scale-105">
            <Icon className="h-5 w-5" />
          </span>
          <span className="badge badge-gold">{item.badge || labels.data}</span>
        </div>

        <div className="mt-5 font-mono text-[9px] uppercase tracking-[0.12em] text-text3">
          {item.organization}
        </div>
        <h3 className="mt-2 font-outfit text-[17px] font-semibold leading-snug text-text">
          {title}
        </h3>
        <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-text3">{description}</p>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap gap-1.5">
            {item.tools.map((tool) => (
              <span key={tool} className="chip">
                {tool}
              </span>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3">
            <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-text3">
              {item.period}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-accent transition-all duration-300 group-hover:gap-2.5">
              {labels.viewDetail}
              <ArrowUpRight className="h-3 w-3" />
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

function DesignProjectCard({ item, index, title, description, labels, onSelect }) {
  const media = toMediaList(item)
  const first = media[0]

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.98 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.2) }}
      onClick={() => onSelect(item)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onSelect(item)
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={title}
      className={CARD_CLASS}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface3">
        <MediaPreview media={first} title={title} poster="images/Frame 8 resize.png" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090e]/80 via-[#09090e]/10 to-transparent opacity-90" />

        <span className="badge badge-gold absolute left-4 top-4 backdrop-blur-md">
          <Sparkles className="h-3 w-3" />
          {labels.design}
        </span>

        {media.length > 1 ? (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.12em] text-white/80 backdrop-blur-md">
            <Images className="h-3 w-3" />
            {media.length}
          </span>
        ) : first?.type === 'video' ? (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.12em] text-white/80 backdrop-blur-md">
            <Play className="h-3 w-3 fill-current" />
            Video
          </span>
        ) : null}

        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
          <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-white/60">
            {String(index + 1).padStart(2, '0')} / {item.period}
          </span>
          <span className="inline-flex translate-y-2 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            {labels.viewDetail}
            <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="font-mono text-[9px] uppercase tracking-[0.12em] text-text3">
          {item.organization}
        </div>
        <h3 className="mt-2 font-outfit text-[17px] font-semibold leading-snug text-text">
          {title}
        </h3>
        <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-text3">{description}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {item.tools.slice(0, 3).map((tool) => (
            <span key={tool} className="chip">
              {tool}
            </span>
          ))}
          {item.tools.length > 3 ? (
            <span className="chip text-accent">+{item.tools.length - 3}</span>
          ) : null}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects({ onSelect }) {
  const { t, lang } = useTheme()
  const [filter, setFilter] = useState('all')

  const filtered = useMemo(
    () =>
      filter === 'all'
        ? projectsData
        : projectsData.filter((item) => item.category === filter),
    [filter],
  )

  const filterLabel = (key) => {
    if (key === 'all') return t.projects.filters.all
    if (key === 'data') return t.projects.filters.data
    return t.projects.filters.design
  }

  const labels = {
    data: t.projects.filters.data,
    design: t.projects.filters.design,
    viewDetail: t.projects.viewDetail,
  }

  return (
    <section id="projects" className="section-pad relative overflow-hidden bg-bg2">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 h-[420px] w-[420px] rounded-full bg-accent-soft blur-[130px]"
      />
      <div className="section-shell relative">
        <SectionHeading
          label={t.projects.label}
          title={t.projects.title}
          description={t.projects.desc}
        />

        <Reveal
          delay={0.08}
          className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-border bg-surface p-1.5 backdrop-blur-md">
            {FILTERS.map((key) => {
              const active = filter === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  aria-pressed={active}
                  className={`relative rounded-xl px-4 py-2 font-mono text-[9.5px] uppercase tracking-[0.12em] transition-colors duration-300 ${
                    active ? 'text-white' : 'text-text3 hover:text-text'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="projects-filter"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent-bold to-accent shadow-glow"
                      transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                    />
                  ) : null}
                  <span className="relative z-10">{filterLabel(key)}</span>
                </button>
              )
            })}
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-text3">
            {filtered.length} {t.projects.items}
          </span>
        </Reveal>

        <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => {
              const title = lang === 'en' ? item.titleEn || item.title : item.title
              const description =
                lang === 'en' ? item.shortDescEn || item.shortDesc : item.shortDesc
              const shared = { item, index, title, description, labels, onSelect }

              return item.category === 'data' ? (
                <DataProjectCard key={item.id} {...shared} />
              ) : (
                <DesignProjectCard key={item.id} {...shared} />
              )
            })}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 ? (
          <p className="mt-12 text-center text-sm text-text3">{t.projects.empty}</p>
        ) : null}
      </div>
    </section>
  )
}
