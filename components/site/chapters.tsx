import { Reveal } from '@/components/brand/reveal'
import { chapters } from '@/lib/site'

const upcoming = chapters.filter((c) => c.id === 'experience' || c.id === 'art')

export function Chapters() {
  return (
    <div className="py-(--section-y)">
      <div className="frame">
        {upcoming.map((chapter, i) => (
          <section
            key={chapter.id}
            id={chapter.id}
            aria-labelledby={`${chapter.id}-title`}
            className="group/chapter border-t border-bone/[0.08] last:border-b"
          >
            <Reveal delay={i * 120}>
              <div className="grid items-baseline gap-4 py-12 md:grid-cols-12 md:gap-6 md:py-16">
                <span className="font-serif text-lg italic text-ash md:col-span-2">
                  {chapter.numeral}
                </span>
                <h2
                  id={`${chapter.id}-title`}
                  className="display text-5xl text-bone transition-transform duration-1000 ease-(--ease-museum) group-hover/chapter:translate-x-2 md:col-span-6 md:text-7xl"
                >
                  {chapter.title}
                </h2>
                <div className="flex flex-col gap-2 md:col-span-4">
                  <p className="text-sm leading-relaxed text-ash">{chapter.summary}</p>
                  <p className="eyebrow text-bone/40">Chapter forthcoming</p>
                </div>
              </div>
            </Reveal>
          </section>
        ))}
      </div>
    </div>
  )
}
