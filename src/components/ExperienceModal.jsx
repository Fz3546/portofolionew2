import { useRef } from 'react'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Download,
  Info,
  MapPin,
  Tag,
  Users,
} from 'lucide-react'
import ModalShell from './ModalShell'
import MediaGallery from './MediaGallery'
import { useTheme } from '../context/ThemeContext'
import { toMediaList } from '../data/portfolioData'

const isFilled = (entry) =>
  typeof entry === 'string' && entry.trim().length > 0 && entry.trim() !== '#'

export default function ExperienceModal({ data, onClose }) {
  const { t, lang } = useTheme()
  const lastItem = useRef(null)

  if (data?.item) lastItem.current = data.item

  const item = data?.item || lastItem.current
  const open = Boolean(data?.item)

  if (!item) {
    return <ModalShell open={open} onClose={onClose} titleId="experience-modal" />
  }

  const titleId = `experience-modal-${item.id}`
  const media = toMediaList(item)
  const jobDesk = (
    (lang === 'en' ? item.jobDeskEn || item.jobDesk : item.jobDesk) || []
  ).filter(isFilled)
  const overview = lang === 'en' ? item.shortDescEn || item.shortDesc : item.shortDesc
  const categoryLabel =
    item.category === 'profesional'
      ? t.experience.filters.professional
      : t.experience.filters.organization
  const hasCertificate = item.certificateUrl && item.certificateUrl !== '#'
  const hasExternal = item.detailUrl && item.detailUrl !== '#'

  return (
    <ModalShell open={open} onClose={onClose} titleId={titleId}>
      <div className="grid lg:grid-cols-[1.02fr_0.98fr]">
        <div className="border-b border-border p-4 pt-14 sm:p-5 sm:pt-14 lg:border-b-0 lg:border-r lg:pt-14">
          <MediaGallery
            key={item.id}
            media={media}
            title={lang === 'en' ? item.roleEn || item.role : item.role}
            aspectClass="aspect-[4/3] sm:aspect-[16/11]"
          />

          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-surface2 px-4 py-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.13em] text-text3">
              <MapPin className="h-3.5 w-3.5 text-gold" />
              {item.location || item.organization}
            </span>
            <span className="h-1 w-1 rounded-full bg-border-strong" />
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.13em] text-text3">
              <CalendarDays className="h-3.5 w-3.5 text-accent" />
              {lang === 'en' ? item.periodEn || item.period : item.period}
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-7 lg:pt-14">
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge">
              {item.category === 'profesional' ? (
                <BriefcaseBusiness className="h-3 w-3" />
              ) : (
                <Users className="h-3 w-3" />
              )}
              {categoryLabel}
            </span>
            {item.roleType ? (
              <span className="badge badge-gold">
                {lang === 'en' ? item.roleTypeEn || item.roleType : item.roleType}
              </span>
            ) : null}
          </div>

          <h2
            id={titleId}
            className="mt-4 font-outfit text-2xl font-semibold leading-tight text-text sm:text-[28px]"
          >
            {lang === 'en' ? item.roleEn || item.role : item.role}
          </h2>

          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.13em] text-text3">
            <Building2 className="h-3.5 w-3.5 text-gold" />
            <span>{item.organization}</span>
          </div>

          <div className="mt-6">
            <h3 className="font-mono text-[9px] uppercase tracking-[0.18em] text-text3">
              {t.common.overview}
            </h3>
            <p className="mt-2.5 text-[14px] leading-[1.8] text-text2">{overview}</p>
          </div>

          <div className="mt-6">
            <h3 className="font-mono text-[9px] uppercase tracking-[0.18em] text-text3">
              {t.common.jobDesk}
            </h3>
            {jobDesk.length > 0 ? (
              <ul className="mt-3 space-y-2.5">
                {jobDesk.map((entry, jobIndex) => (
                  <li
                    key={`${entry}-${jobIndex}`}
                    className="flex gap-3 text-[13.5px] leading-relaxed text-text2"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border-strong bg-accent-soft font-mono text-[8px] text-accent">
                      {String(jobIndex + 1).padStart(2, '0')}
                    </span>
                    {entry}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-3 flex items-start gap-3 rounded-2xl border border-dashed border-border-strong bg-surface2 p-4">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <p className="text-[12.5px] leading-relaxed text-text3">
                  {t.common.jobDeskEmpty}
                </p>
              </div>
            )}
          </div>

          <div className="mt-6">
            <div className="flex items-center gap-2 font-mono text-[8.5px] uppercase tracking-[0.15em] text-text3">
              <Tag className="h-3.5 w-3.5 text-accent" />
              {t.common.toolsUsed}
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {(item.skills || []).map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {hasCertificate || hasExternal ? (
            <div className="mt-6 flex flex-col gap-2 border-t border-border pt-5 sm:flex-row">
              {hasCertificate ? (
                <a
                  href={item.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1 !px-4 !py-2.5 text-xs"
                >
                  <Download className="h-4 w-4" />
                  {t.common.certificate}
                </a>
              ) : null}
              {hasExternal ? (
                <a
                  href={item.detailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline flex-1 !px-4 !py-2.5 text-xs"
                >
                  <ArrowUpRight className="h-4 w-4" />
                  {t.common.openLink}
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </ModalShell>
  )
}
