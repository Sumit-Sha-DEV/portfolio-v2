import { useRef, useState } from 'react'

export interface GalleryImage {
  readonly src: string
  readonly alt: string
  readonly caption?: string
}

export interface ProjectGalleryProps {
  readonly projectName: string
  readonly screenshots: readonly GalleryImage[]
}

export function ProjectGallery({
  projectName,
  screenshots,
}: ProjectGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [failedSrcs, setFailedSrcs] = useState<readonly string[]>([])
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([])

  const visibleScreenshots = screenshots.filter(
    (shot) => !failedSrcs.includes(shot.src),
  )

  if (visibleScreenshots.length === 0) {
    return null
  }

  const safeIndex =
    selectedIndex < visibleScreenshots.length ? selectedIndex : 0
  const activeShot = visibleScreenshots[safeIndex] ?? visibleScreenshots[0]

  if (!activeShot) {
    return null
  }

  const handleImageError = (src: string) => {
    setFailedSrcs((prev) => (prev.includes(src) ? prev : [...prev, src]))
  }

  const selectByKeyboard = (nextIndex: number) => {
    setSelectedIndex(nextIndex)
    thumbRefs.current[nextIndex]?.focus()
  }

  const handleThumbnailKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const lastIndex = visibleScreenshots.length - 1
    if (lastIndex <= 0) {
      return
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault()
      selectByKeyboard(index === lastIndex ? 0 : index + 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      selectByKeyboard(index === 0 ? lastIndex : index - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      selectByKeyboard(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      selectByKeyboard(lastIndex)
    }
  }

  return (
    <div className="space-y-4">
      <figure className="overflow-hidden rounded-lg border border-border bg-elevated">
        <img
          src={activeShot.src}
          alt={activeShot.alt}
          loading="lazy"
          onError={() => handleImageError(activeShot.src)}
          className="aspect-[16/10] w-full object-cover object-top"
        />
        {activeShot.caption || visibleScreenshots.length > 1 ? (
          <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-4 py-3 text-xs leading-relaxed text-ink-muted">
            <span>{activeShot.caption ?? activeShot.alt}</span>
            {visibleScreenshots.length > 1 ? (
              <span className="font-mono text-ink-secondary">
                {safeIndex + 1} / {visibleScreenshots.length}
              </span>
            ) : null}
          </figcaption>
        ) : null}
      </figure>

      {visibleScreenshots.length > 1 ? (
        <div
          role="group"
          aria-label={`${projectName} screenshot selector`}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4"
        >
          {visibleScreenshots.map((shot, index) => {
            const isSelected = index === safeIndex
            return (
              <button
                key={shot.src}
                ref={(el) => {
                  thumbRefs.current[index] = el
                }}
                type="button"
                onClick={() => setSelectedIndex(index)}
                onKeyDown={(event) => handleThumbnailKeyDown(event, index)}
                aria-pressed={isSelected}
                aria-label={`View screenshot ${index + 1}: ${shot.alt}`}
                className={`overflow-hidden rounded-md border text-left transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? 'border-accent ring-2 ring-accent/20'
                    : 'border-border hover:border-border-strong'
                }`}
              >
                <img
                  src={shot.src}
                  alt=""
                  loading="lazy"
                  onError={() => handleImageError(shot.src)}
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </button>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}
