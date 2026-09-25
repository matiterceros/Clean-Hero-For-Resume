import { Divider, EditorialLink, OutlineLink } from '@/components/brand/primitives'
import { Reveal } from '@/components/brand/reveal'
import { chapters, site } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-night">
      <div
        aria-hidden="true"
        className="absolute inset-0 [background:radial-gradient(50%_60%_at_50%_100%,rgb(58_17_24/0.28),transparent_70%)]"
      />
      <div className="frame relative pb-10 pt-(--section-y)">
        <Reveal className="flex flex-col items-start gap-12">
          <p className="eyebrow flex items-center gap-4 text-ash">
            <span className="font-serif text-lg normal-case italic tracking-normal text-silver">
              V
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-wine-line" />
            Contact
          </p>
          <h2
            id="contact-title"
            className="display text-polished-silver max-w-5xl text-balance pb-[0.08em] text-[clamp(3rem,8vw,8.5rem)]"
          >
            {"Let's"} build something <span className="italic">monumental.</span>
          </h2>
          <div className="flex flex-wrap items-center gap-8">
            <OutlineLink href="/#work">Explore the work</OutlineLink>
            <p className="max-w-xs text-sm leading-relaxed text-ash">
              Project inquiries and direct contact open with the full portfolio.
            </p>
          </div>
        </Reveal>

        <Divider accent className="mt-28" />

        <div className="flex flex-col gap-8 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="eyebrow text-ash">
            {site.name} <span className="mx-2 text-wine-line">/</span> {site.persona}
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {chapters.map((c) => (
                <li key={c.id}>
                  <EditorialLink href={`/#${c.id}`} className="text-ash">
                    {c.label}
                  </EditorialLink>
                </li>
              ))}
            </ul>
          </nav>
          <p className="font-serif text-sm italic text-ash">{site.statement}</p>
        </div>
      </div>
    </footer>
  )
}
