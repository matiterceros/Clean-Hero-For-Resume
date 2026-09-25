import { Divider, EditorialLink } from '@/components/brand/primitives'
import { Reveal } from '@/components/brand/reveal'

const axes = ['Marketing', 'Commercial Strategy', 'Design', 'Art']

export function Positioning() {
  return (
    <section id="about" aria-labelledby="about-title" className="marble py-(--section-y)">
      <div className="frame">
        <Reveal>
          <p className="eyebrow flex items-center gap-4 text-ash">
            <span className="font-serif text-lg normal-case italic tracking-normal text-silver">
              II
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-wine-line" />
            The Strategist
          </p>
        </Reveal>

        <div className="mt-16 grid gap-16 md:grid-cols-12 md:gap-6">
          <Reveal className="md:col-span-8">
            <h2
              id="about-title"
              className="display text-polished-silver text-balance pb-[0.08em] text-[clamp(2.5rem,6vw,6rem)]"
            >
              The commercial value of an idea, and its <span className="italic">artistic</span>{' '}
              value — held in the same hand.
            </h2>
          </Reveal>

          <Reveal delay={200} className="flex flex-col justify-end gap-10 md:col-span-4">
            <p className="max-w-sm text-pretty leading-relaxed text-ash">
              Matias Terceros Pett works where strategy, commerce and culture overlap —
              translating market insight into brands, images and experiences with lasting
              presence. Lord Hades is the persona through which that work turns toward art.
            </p>
            <EditorialLink href="/#experience" trailing="→">
              Experience
            </EditorialLink>
          </Reveal>
        </div>

        <Divider accent className="mt-24" />

        <ul className="grid grid-cols-2 md:grid-cols-4" aria-label="Areas of practice">
          {axes.map((axis, i) => (
            <li
              key={axis}
              className="flex items-baseline gap-3 border-bone/[0.08] py-8 md:border-l md:pl-6 md:first:border-l-0 md:first:pl-0"
            >
              <span className="font-serif text-sm italic text-ash">{'×'}</span>
              <Reveal delay={i * 100} as="span" className="font-serif text-2xl font-light text-bone">
                {axis}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
