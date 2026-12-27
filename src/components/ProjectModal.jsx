import { useRef } from 'react'
import {
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Building2,
  CalendarDays,
  Database,
  FileSpreadsheet,
  FolderOpen,
  Info,
  LayoutDashboard,
  Sparkles,
  Tag,
} from 'lucide-react'
import ModalShell from './ModalShell'
import MediaGallery from './MediaGallery'
import { useTheme } from '../context/ThemeContext'
import { toMediaList } from '../data/portfolioData'

const DATA_ICONS = {
  FileSpreadsheet,
  BadgeCheck,
  Database,
  LayoutDashboard,
  BarChart3,
}

const isFilled = (entry) =>
  typeof entry === 'string' && entry.trim().length > 0 && entry.trim() !== '#'

function DataIcon({ name }) {
  const Icon = DATA_ICONS[name] || FileSpreadsheet
  return <Icon className="h-6 w-6" />
}

function InfoPanel({ item, t, categoryLabel }) {
  const hasLink = isFilled(item.link)
  const isDrive = Boolean(item.drive) || /drive\.google\.com/i.test(item.link || '')

  return (
    <aside className="space-y-3">
      <div className="rounded-2xl border border-border bg-surface2 p-4">
        <div className="flex items-center gap-2 font-mono text-[8.5px] uppercase tracking-[0.15em] text-text3">
          <Tag className="h-3.5 w-3.5 text-accent" />
          {t.common.toolsUsed}
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {(item.tools || []).map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-surface2 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[8.5px] uppercase tracking-[0.15em] text-text3">
            {t.common.period}
          </span>
          <span className="font-mono text-[9px] text-text2">{item.period}</span>
        </div>
        <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-border pt-2.5">
          <span className="font-mono text-[8.5px] uppercase tracking-[0.15em] text-text3">
            {t.common.category}
          </span>
          <span className="font-mono text-[9px] text-text2">{categoryLabel}</span>
        </div>
      </div>

      {hasLink ? (
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline w-full !px-4 !py-2.5 text-xs"
        >
          {isDrive ? (
            <FolderOpen className="h-4 w-4" />
          ) : (
            <ArrowUpRight className="h-4 w-4" />
          )}
          {isDrive ? t.common.openDrive : t.common.projectLink}
        </a>
      ) : isDrive ? (
        <span
          aria-disabled="true"
          title={t.common.driveSoon}
          className="btn-outline pointer-events-none w-full !px-4 !py-2.5 text-xs opacity-45"
        >
          <FolderOpen className="h-4 w-4" />
          {t.common.openDrive}
        </span>
      ) : null}
    </aside>
  )
}

export default function ProjectModal({ data, onClose }) {
  const { t, lang } = useTheme()
  const lastItem = useRef(null)

  if (data?.item) lastItem.current = data.item

  const item = data?.item || lastItem.current
  const open = Boolean(data?.item)

  if (!item) {
    return <ModalShell open={open} onClose={onClose} titleId="project-modal" />
  }

  const titleId = `project-modal-${item.id}`
  const isData = item.category === 'data'
  const media = toMediaList(item)
  const title = lang === 'en' ? item.titleEn || item.title : item.title
  const overview =
    lang === 'en'
      ? item.descriptionEn || item.description || item.shortDescEn || item.shortDesc
      : item.description || item.shortDesc
  const workPoints = (
    (lang === 'en' ? item.jobDeskEn || item.jobDesk : item.jobDesk) || []
  ).filter(isFilled)

  return (
    <ModalShell open={open} onClose={onClose} titleId={titleId}>
      {isData ? (
        <>
          {media.length > 0 ? (
            <div className="relative overflow-hidden rounded-t-[1.75rem] border-b border-border bg-[#05050a] p-3 pt-14 sm:p-4 sm:pt-14">
              <MediaGallery
                key={item.id}
                media={media}
                title={title}
                aspectClass="aspect-[16/10] sm:aspect-[16/9]"
              />
            </div>
          ) : null}

          <div className={`p-5 sm:p-8 ${media.length > 0 ? '' : 'pt-16 sm:pt-16'}`}>
            <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-border-glow bg-gold-soft text-gold">
              <DataIcon name={item.icon} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge badge-gold">
                  <Sparkles className="h-3 w-3" />
                  {item.badge || t.projects.filters.data}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface3 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-text3">
                  <CalendarDays className="h-3 w-3" />
                  {item.period}
                </span>
              </div>
              <h2
                id={titleId}
                className="mt-3 font-outfit text-2xl font-semibold leading-tight text-text sm:text-[30px]"
              >
                {title}
              </h2>
              <div className="mt-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.13em] text-text3">
                <Building2 className="h-3.5 w-3.5 text-gold" />
                {item.organization}
              </div>
            </div>
          </div>

          <div className="mt-6 h-px w-full bg-gradient-to-r from-accent/40 via-border to-transparent" />

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
            <div className="space-y-6">
              <div>
                <h3 className="font-mono text-[9px] uppercase tracking-[0.18em] text-text3">
                  {t.common.overview}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.8] text-text2">{overview}</p>
              </div>

              <div>
                <h3 className="font-mono text-[9px] uppercase tracking-[0.18em] text-text3">
                  {t.common.workPoints}
                </h3>
                {workPoints.length > 0 ? (
                  <ul className="mt-3 space-y-2.5">
                    {workPoints.map((entry, pointIndex) => (
                      <li
                        key={`${entry}-${pointIndex}`}
                        className="flex gap-3 text-[13.5px] leading-relaxed text-text2"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border-strong bg-gold-soft font-mono text-[8px] text-gold">
                          {String(pointIndex + 1).padStart(2, '0')}
                        </span>
                        {entry}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-3 flex items-start gap-3 rounded-2xl border border-dashed border-border-strong bg-surface2 p-4">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <p className="text-[12.5px] leading-relaxed text-text3">
                      {t.common.workPointsEmpty}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <InfoPanel item={item} t={t} categoryLabel={t.projects.filters.data} />
          </div>
          </div>
        </>
      ) : (
        <>
          <div className="relative overflow-hidden rounded-t-[1.75rem] border-b border-border bg-[#05050a] p-3 pt-14 sm:p-4 sm:pt-14">
            <MediaGallery
              key={item.id}
              media={media}
              title={title}
              aspectClass="aspect-[16/10] sm:aspect-[16/8.5]"
            />
          </div>

          <div className="p-5 sm:p-7 lg:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge badge-gold">
                <Sparkles className="h-3 w-3" />
                {t.projects.filters.design}
              </span>
              <span className="badge badge-gold">
                <CalendarDays className="h-3 w-3" />
                {item.period}
              </span>
            </div>

            <h2
              id={titleId}
              className="mt-4 max-w-3xl font-outfit text-2xl font-semibold leading-tight text-text sm:text-3xl"
            >
              {title}
            </h2>
            <div className="mt-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.13em] text-text3">
              <Building2 className="h-3.5 w-3.5 text-gold" />
              {item.organization}
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
              <div className="space-y-6">
                <div>
                  <h3 className="font-mono text-[9px] uppercase tracking-[0.18em] text-text3">
                    {t.common.overview}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.8] text-text2">{overview}</p>
                </div>
              </div>

              <InfoPanel item={item} t={t} categoryLabel={t.projects.filters.design} />
            </div>
          </div>
        </>
      )}
    </ModalShell>
  )
}
