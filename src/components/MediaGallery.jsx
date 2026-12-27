import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ImageOff, Images, Play } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

function MediaFrame({ media, title, fallbackLabel }) {
  const [failed, setFailed] = useState(false)

  if (media.type === 'video') {
    return (
      <video
        src={media.src}
        controls
        autoPlay
        muted
        loop
        playsInline
        aria-label={media.alt || title}
        className="h-full w-full object-contain"
      />
    )
  }

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border-strong bg-surface2 p-6 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-accent-soft text-accent">
          <ImageOff className="h-5 w-5" />
        </span>
        <p className="max-w-[28ch] text-[12px] leading-relaxed text-text3">{fallbackLabel}</p>
      </div>
    )
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      <img
        src={media.src}
        alt=""
        aria-hidden="true"
        onError={() => setFailed(true)}
        className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-35 blur-3xl saturate-150"
      />
      <img
        src={media.src}
        alt={media.alt || title}
        onError={() => setFailed(true)}
        className="relative h-full w-full object-contain"
        draggable="false"
      />
    </div>
  )
}

export default function MediaGallery({
  media = [],
  title,
  aspectClass = 'aspect-[16/10]',
  className = '',
}) {
  const { t } = useTheme()
  const [index, setIndex] = useState(0)
  const count = media.length
  const current = media[Math.min(index, Math.max(count - 1, 0))]

  useEffect(() => {
    if (count < 2) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'ArrowRight') setIndex((value) => (value + 1) % count)
      if (event.key === 'ArrowLeft') setIndex((value) => (value - 1 + count) % count)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [count])

  if (count === 0) {
    return (
      <div
        className={`flex ${aspectClass} flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border-strong bg-surface2 p-6 text-center ${className}`}
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-accent-soft text-accent">
          <ImageOff className="h-5 w-5" />
        </span>
        <p className="max-w-[26ch] text-[12px] leading-relaxed text-text3">
          {t.common.galleryEmpty}
        </p>
      </div>
    )
  }

  return (
    <div className={className}>
      <div
        className={`relative ${aspectClass} overflow-hidden rounded-2xl border border-border bg-[#05050a]`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${current.src}-${index}`}
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.01 }}
            transition={{ duration: 0.26 }}
            className="absolute inset-0 flex items-center justify-center p-2 sm:p-3"
          >
            <MediaFrame
              key={`${current.src}-${index}`}
              media={current}
              title={title}
              fallbackLabel={t.common.imageSoon}
            />
          </motion.div>
        </AnimatePresence>

        {count > 1 ? (
          <>
            <button
              type="button"
              onClick={() => setIndex((value) => (value - 1 + count) % count)}
              className="absolute left-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-black/70"
              aria-label={t.common.previous}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((value) => (value + 1) % count)}
              className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-black/70"
              aria-label={t.common.next}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[9px] tracking-[0.14em] text-white/80 backdrop-blur-md">
              {index + 1} / {count}
            </span>
          </>
        ) : null}

        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.12em] text-white/75 backdrop-blur-md">
          <Images className="h-3 w-3" />
          {t.common.gallery}
        </span>
      </div>

      {count > 1 ? (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {media.map((entry, mediaIndex) => (
            <button
              key={`${entry.src}-${mediaIndex}`}
              type="button"
              onClick={() => setIndex(mediaIndex)}
              className={`relative h-14 w-16 shrink-0 overflow-hidden rounded-lg border transition-all ${
                mediaIndex === index
                  ? 'border-gold opacity-100'
                  : 'border-white/10 opacity-60 hover:opacity-100'
              }`}
              aria-label={`${t.common.gallery} ${mediaIndex + 1}`}
              aria-current={mediaIndex === index}
            >
              {entry.type === 'video' ? (
                <>
                  <video src={entry.src} muted className="h-full w-full object-cover" />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                    <Play className="h-4 w-4 fill-white text-white" />
                  </span>
                </>
              ) : (
                <img src={entry.src} alt="" className="h-full w-full object-cover" />
              )}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
