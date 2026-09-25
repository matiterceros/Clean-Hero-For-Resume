import { SectionHeading } from '@/components/brand/primitives'
import { Reveal } from '@/components/brand/reveal'
import { disciplineIndex } from '@/lib/site'

export function WorkIndex() {
  return (
    <section id="work" aria-labelledby="work-title" className="py-(--section-y)">
      <div className="frame">
        <Reveal>
          <SectionHeading
            id="work-title"
            numeral="I"
            eyebrow="Selected Work"
            title={
              <span className="text-polished-silver">
                Ideas with <span className="italic">commercial</span> weight and artistic
                consequence.
              </span>
            }
          />
        </Reveal>

        <ol className="mt-20 grid gap-px bg-bone/[0.08] sm:grid-cols-2 lg:grid-cols-5 md:mt-28">
          {disciplineIndex.map((item, i) => (
            <li key={item.numeral} className="bg-night">
              <Reveal delay={i * 90} className="h-full">
                <article className="group/card relative isolate flex h-full min-h-72 flex-col justify-between overflow-hidden p-7 lg:min-h-96">
                  <span
                    aria-hidden="true"
                    className="marble absolute inset-0 -z-10 opacity-0 transition-opacity duration-1000 ease-(--ease-museum) group-hover/card:opacity-100"
                    style={{ backgroundPosition: `0 0, 0 0, ${i * -280}px ${i * -190}px` }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-wine-line transition-transform duration-1000 ease-(--ease-museum) group-hover/card:scale-x-100"
                  />
                  <span className="font-serif text-sm italic text-ash">{item.numeral}</span>
                  <div>
                    <h3 className="font-serif text-3xl font-light leading-tight text-bone">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ash">{item.note}</p>
                    <p className="eyebrow mt-8 text-bone/40 transition-colors duration-1000 group-hover/card:text-bone/70">
                      Case study in preparation
                    </p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
