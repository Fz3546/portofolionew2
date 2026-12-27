import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Database,
  FileSpreadsheet,
  Images,
  LayoutDashboard,
  MoveHorizontal,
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
  LayoutDashboard,
}

const CARD_CLASS =
  'group glass relative flex cursor-pointer flex-col overflow-hidden rounded-3xl transition-all duration-500 hover:-translate-y-1.5 hover:border-border-strong hover:shadow-panel'

// Shared slide sizing so both carousels keep the same rhythm and peek.
const SLIDE_CARD_CLASS =
  'w-[82vw] max-w-[330px] shrink-0 snap-start select-none sm:w-[336px] sm:max-w-none lg:w-[356px]'

const easeOut = [0.16, 1, 0.3, 1]

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const localizeProject = (item, lang) => ({
  title: lang === 'en' ? item.titleEn || item.title : item.title,
  description: lang === 'en' ? item.shortDescEn || item.shortDesc : item.shortDesc,
})

/* ------------------------------------------------------------------ */
/*  Media helpers                                                      */
/* ------------------------------------------------------------------ */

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
        className="pointer-events-none h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]"
      />
    )
  }

  return (
    <img
      src={media.src}
      alt={media.alt || title}
      loading="lazy"
      draggable="false"
      className="pointer-events-none h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]"
    />
  )
}

/* ------------------------------------------------------------------ */
/*  Data & Risk cards (horizontal slider, no images)                   */
/* ------------------------------------------------------------------ */

function DataProjectCard({ item, title, description, labels, onSelect }) {
  const Icon = DATA_ICONS[item.icon] || FileSpreadsheet

  return (
    <article
      data-carousel-card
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
      className={`${CARD_CLASS} ${SLIDE_CARD_CLASS}`}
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
    </article>
  )
}

/* ------------------------------------------------------------------ */
/*  Graphic Design & Branding cards (horizontal slider)                */
/* ------------------------------------------------------------------ */

function DesignProjectCard({ item, index, title, description, labels, onSelect }) {
  const media = toMediaList(item)
  const first = media[0]

  return (
    <article
      data-carousel-card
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
      className={`${CARD_CLASS} ${SLIDE_CARD_CLASS}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface3">
        <MediaPreview media={first} title={title} poster="images/Frame 8 resize.png" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090e]/90 via-[#09090e]/15 to-transparent" />

        <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-white/85 backdrop-blur-md">
          <Sparkles className="h-3 w-3 text-gold-light" />
          {labels.design}
        </span>

        {media.length > 1 ? (
          <span className="pointer-events-none absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.12em] text-white/85 backdrop-blur-md">
            <Images className="h-3 w-3" />
            {media.length}
          </span>
        ) : first?.type === 'video' ? (
          <span className="pointer-events-none absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.12em] text-white/85 backdrop-blur-md">
            <Play className="h-3 w-3 fill-current" />
            Video
          </span>
        ) : null}

        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
          <div>
            <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-white/60">
              {item.period}
            </span>
            <span className="mt-1 block font-outfit text-[30px] font-semibold leading-none text-white/90">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
          <span className="inline-flex translate-y-1.5 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            {labels.viewDetail}
            <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="truncate font-mono text-[9px] uppercase tracking-[0.12em] text-text3">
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
    </article>
  )
}

/* ------------------------------------------------------------------ */
/*  Horizontal slider (used by Data & Risk and Design & Branding)      */
/* ------------------------------------------------------------------ */

function ProjectCarousel({ variant, items, labels, onSelect, t }) {
  const isData = variant === 'data'
  const title = isData ? t.projects.filters.data : t.projects.filters.design

  const scrollerRef = useRef(null)
  const dragRef = useRef({ active: false, moved: false, startX: 0, startLeft: 0, pointerId: null })
  const suppressClickRef = useRef(false)
  const snapTimerRef = useRef(0)

  const [dragging, setDragging] = useState(false)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(items.length > 1)
  const [edges, setEdges] = useState({ left: false, right: false })
  const [progress, setProgress] = useState({ thumb: 100, offset: 0 })
  const [active, setActive] = useState(0)

  const measure = useCallback(() => {
    const el = scrollerRef.current
    if (!el) return

    const max = Math.max(el.scrollWidth - el.clientWidth, 0)
    const left = Math.min(Math.max(el.scrollLeft, 0), max)
    const card = el.querySelector('[data-carousel-card]')
    const gap = parseFloat(window.getComputedStyle(el).columnGap) || 20
    const cardWidth = card ? card.getBoundingClientRect().width : 0
    const step = cardWidth > 0 ? cardWidth + gap : 340
    const thumb = el.scrollWidth > 0 ? Math.max((el.clientWidth / el.scrollWidth) * 100, 16) : 100
    const maxIndex = Math.max(items.length - 1, 0)

    // Only fade an edge when a card is actually cut off there.
    const leftRemainder = step > 0 ? left % step : 0
    const rightRemainder = step > 0 ? (left + el.clientWidth) % step : 0
    setEdges({
      left: left > 4 && leftRemainder > 2 && leftRemainder < cardWidth - 2,
      right: left < max - 4 && rightRemainder > 2 && rightRemainder < cardWidth - 2,
    })

    setCanPrev(left > 4)
    setCanNext(left < max - 4)
    setProgress({ thumb, offset: max > 0 ? (left / max) * (100 - thumb) : 0 })

    const atEnd = max > 4 && left >= max - 4
    setActive(
      atEnd
        ? maxIndex
        : step > 0
          ? Math.min(Math.max(Math.round(left / step), 0), maxIndex)
          : 0,
    )
  }, [items.length])

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return undefined

    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        measure()
      })
    }

    measure()
    el.addEventListener('scroll', onScroll, { passive: true })

    let observer
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(measure)
      observer.observe(el)
    }
    window.addEventListener('resize', measure)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      el.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
      if (observer) observer.disconnect()
    }
  }, [measure])

  useEffect(
    () => () => {
      window.clearTimeout(snapTimerRef.current)
    },
    [],
  )

  const getStep = useCallback(() => {
    const el = scrollerRef.current
    if (!el) return 340
    const card = el.querySelector('[data-carousel-card]')
    const gap = parseFloat(window.getComputedStyle(el).columnGap) || 20
    return card ? card.getBoundingClientRect().width + gap : 340
  }, [])

  const scrollByCard = useCallback(
    (direction) => {
      const el = scrollerRef.current
      if (!el) return
      const step = getStep()
      const max = Math.max(el.scrollWidth - el.clientWidth, 0)
      const target = Math.min(Math.max(el.scrollLeft + direction * step, 0), max)
      el.scrollTo({
        left: target,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      })
    },
    [getStep],
  )

  const restoreSnapLater = useCallback(() => {
    window.clearTimeout(snapTimerRef.current)
    snapTimerRef.current = window.setTimeout(() => {
      if (scrollerRef.current) scrollerRef.current.style.scrollSnapType = ''
    }, 460)
  }, [])

  const onPointerDown = (event) => {
    const el = scrollerRef.current
    if (!el || event.pointerType !== 'mouse' || event.button !== 0) return

    dragRef.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startLeft: el.scrollLeft,
      pointerId: event.pointerId,
    }
  }

  const onPointerMove = (event) => {
    const el = scrollerRef.current
    const drag = dragRef.current
    if (!el || !drag.active) return

    const delta = event.clientX - drag.startX
    if (!drag.moved) {
      if (Math.abs(delta) < 6) return
      drag.moved = true
      // Freeze snapping while dragging so the pointer fully controls the track.
      window.clearTimeout(snapTimerRef.current)
      el.style.scrollSnapType = 'none'
      setDragging(true)
      try {
        el.setPointerCapture(drag.pointerId)
      } catch {
        /* pointer capture may be unavailable */
      }
    }

    el.scrollLeft = drag.startLeft - delta
  }

  const endDrag = () => {
    const el = scrollerRef.current
    const drag = dragRef.current
    if (!el || !drag.active) return

    drag.active = false

    if (drag.pointerId !== null) {
      try {
        el.releasePointerCapture(drag.pointerId)
      } catch {
        /* already released */
      }
      drag.pointerId = null
    }

    if (!drag.moved) return
    drag.moved = false

    setDragging(false)
    suppressClickRef.current = true
    window.setTimeout(() => {
      suppressClickRef.current = false
    }, 80)

    const step = getStep()
    const max = Math.max(el.scrollWidth - el.clientWidth, 0)
    const target = Math.min(Math.max(Math.round(el.scrollLeft / step) * step, 0), max)
    el.scrollTo({
      left: target,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
    restoreSnapLater()
    measure()
  }

  const onClickCapture = (event) => {
    if (!suppressClickRef.current) return
    event.preventDefault()
    event.stopPropagation()
  }

  const isScrollable = items.length > 1

  return (
    <div role="region" aria-roledescription="carousel" aria-label={title} data-carousel={variant}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`font-mono text-[10px] font-medium uppercase tracking-[0.2em] ${
                isData ? 'text-gold' : 'text-accent'
              }`}
            >
              {title}
            </span>
            <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[9px] tracking-[0.12em] text-text3">
              {String(items.length).padStart(2, '0')} {t.projects.items}
            </span>
          </div>
          <p className="mt-1.5 flex items-center gap-2 text-xs text-text3">
            <MoveHorizontal className="h-3.5 w-3.5 shrink-0 text-gold" />
            {t.projects.dragHint}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="mr-1 font-mono text-[10px] tracking-[0.16em] text-text3">
            <span className="text-text">{String(active + 1).padStart(2, '0')}</span>
            {' / '}
            {String(items.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            aria-label={`${t.projects.prev} — ${title}`}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border-strong bg-surface text-text2 backdrop-blur-md transition-all duration-300 hover:border-accent hover:bg-accent-soft hover:text-accent disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-border-strong disabled:hover:bg-surface disabled:hover:text-text2"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            aria-label={`${t.projects.next} — ${title}`}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-transparent bg-gradient-to-br from-accent-bold to-accent text-white shadow-glow transition-all duration-300 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:brightness-100"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="relative mt-6">
        <div
          ref={scrollerRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onClickCapture={onClickCapture}
          onDragStart={(event) => event.preventDefault()}
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight') {
              event.preventDefault()
              scrollByCard(1)
            } else if (event.key === 'ArrowLeft') {
              event.preventDefault()
              scrollByCard(-1)
            }
          }}
          className={`carousel-scroll -my-3 flex snap-x snap-mandatory gap-5 overflow-x-auto overflow-y-hidden py-3 ${
            isScrollable
              ? dragging
                ? 'cursor-grabbing select-none'
                : 'cursor-grab'
              : ''
          }`}
        >
          {items.map((item, index) =>
            isData ? (
              <DataProjectCard
                key={item.id}
                item={item}
                title={item.displayTitle}
                description={item.displayDescription}
                labels={labels}
                onSelect={onSelect}
              />
            ) : (
              <DesignProjectCard
                key={item.id}
                item={item}
                index={index}
                title={item.displayTitle}
                description={item.displayDescription}
                labels={labels}
                onSelect={onSelect}
              />
            ),
          )}
        </div>

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-3 left-0 w-8 bg-gradient-to-r from-bg2 to-transparent transition-opacity duration-300 ${
            edges.left ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-3 right-0 w-10 bg-gradient-to-l from-bg2 to-transparent transition-opacity duration-300 ${
            edges.right ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      <div className="mt-5 flex items-center gap-4">
        <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-surface3">
          <span
            className="absolute top-0 h-full rounded-full bg-gradient-to-r from-accent to-gold transition-[left,width] duration-200 ease-out"
            style={{ width: `${progress.thumb}%`, left: `${progress.offset}%` }}
          />
        </div>
        <span className="shrink-0 font-mono text-[8.5px] uppercase tracking-[0.16em] text-text3">
          {t.projects.swipeHint}
        </span>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */

export default function Projects({ onSelect }) {
  const { t, lang } = useTheme()
  const [filter, setFilter] = useState('all')

  const dataProjects = useMemo(
    () => projectsData.filter((item) => item.category === 'data'),
    [],
  )
  const designProjects = useMemo(
    () => projectsData.filter((item) => item.category === 'design'),
    [],
  )
  const dataSlides = useMemo(
    () =>
      dataProjects.map((item) => {
        const { title, description } = localizeProject(item, lang)
        return { ...item, displayTitle: title, displayDescription: description }
      }),
    [dataProjects, lang],
  )
  const designSlides = useMemo(
    () =>
      designProjects.map((item) => {
        const { title, description } = localizeProject(item, lang)
        return { ...item, displayTitle: title, displayDescription: description }
      }),
    [designProjects, lang],
  )

  const showData = filter !== 'design'
  const showDesign = filter !== 'data'
  const visibleCount =
    (showData ? dataProjects.length : 0) + (showDesign ? designProjects.length : 0)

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
            {visibleCount} {t.projects.items}
          </span>
        </Reveal>

        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easeOut }}
          className="mt-10 space-y-14"
        >
          {showData && dataProjects.length > 0 ? (
            <ProjectCarousel
              variant="data"
              items={dataSlides}
              labels={labels}
              onSelect={onSelect}
              t={t}
            />
          ) : null}

          {showDesign && designProjects.length > 0 ? (
            <ProjectCarousel
              variant="design"
              items={designSlides}
              labels={labels}
              onSelect={onSelect}
              t={t}
            />
          ) : null}

          {visibleCount === 0 ? (
            <p className="py-8 text-center text-sm text-text3">{t.projects.empty}</p>
          ) : null}
        </motion.div>
      </div>
    </section>
  )
}
