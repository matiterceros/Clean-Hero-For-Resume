import { EditorialLink } from '@/components/brand/primitives'
import { site } from '@/lib/site'
import { HeroMedia } from './hero-media'

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-night"
    >
      <HeroMedia />

      <div
        aria-hidden="true"
        className="animate-draw-line-y absolute bottom-0 left-(--gutter) top-(--nav-h) hidden w-px bg-gradient-to-b from-transparent via-bone/10 to-transparent md:block"
        style={{ animationDelay: '600ms' }}
      />

      <div className="frame relative flex flex-1 flex-col justify-end pb-8 pt-[calc(var(--nav-h)+2rem)] md:pb-10">
        <p
          className="eyebrow animate-reveal-fade absolute right-(--gutter) top-[calc(var(--nav-h)+2rem)] hidden text-ash md:block [writing-mode:vertical-rl]"
          style={{ animationDelay: '1400ms' }}
        >
          Portfolio — Index 00
        </p>

        <div className="grid gap-10 md:grid-cols-12 md:items-end md:gap-6">
          <div className="md:col-span-7 md:pl-8 lg:col-span-6">
            <p
              className="animate-reveal-up mb-6 flex items-center gap-4 font-serif text-lg italic text-silver md:text-xl"
              style={{ animationDelay: '500ms' }}
            >
              <span aria-hidden="true" className="h-px w-10 bg-wine-line" />
              <span>
                <span className="sr-only">Also known as </span>
                {site.persona}
              </span>
            </p>
            <h1
              id="hero-title"
              className="display animate-reveal-up text-[clamp(3.25rem,9.5vw,9rem)]"
              style={{ animationDelay: '300ms' }}
            >
              <span className="text-polished-silver block pb-[0.08em]">Matias</span>
              <span className="text-polished-silver block pb-[0.08em]">
                Terceros <span className="italic">Pett</span>
              </span>
            </h1>
          </div>

          <div
            className="animate-reveal-up md:col-span-5 md:pb-3 lg:col-span-4 lg:col-start-8"
            style={{ animationDelay: '900ms' }}
          >
            <p className="font-serif text-[clamp(1.75rem,3.2vw,3rem)] font-light leading-[1.05] text-bone/90 text-balance">
              When strategy
              <br />
              meets <span className="italic">imagination</span>
            </p>
          </div>
        </div>

        <div
          className="animate-reveal-fade mt-12 md:mt-16"
          style={{ animationDelay: '1300ms' }}
        >
          <div className="relative">
            <div className="hairline" />
            <div
              className="animate-draw-line absolute left-0 top-0 h-px w-24 bg-wine-line"
              style={{ animationDelay: '1600ms' }}
            />
          </div>
          <div className="flex flex-col gap-5 pt-5 md:flex-row md:items-center md:justify-between">
            <p className="eyebrow text-ash">
              {site.disciplines.map((d, i) => (
                <span key={d} className="whitespace-nowrap">
                  {i > 0 ? (
                    <span aria-hidden="true" className="mx-3 text-wine-line">
                      ·
                    </span>
                  ) : null}
                  {d}
                </span>
              ))}
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-1 whitespace-nowrap">
              <EditorialLink href="/#about" trailing="→" className="text-bone/60">
                About Matias
              </EditorialLink>
              <EditorialLink href="/#work" trailing="↓">
                Explore the work
              </EditorialLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
