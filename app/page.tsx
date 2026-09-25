import { Chapters } from '@/components/site/chapters'
import { Hero } from '@/components/site/hero'
import { Positioning } from '@/components/site/positioning'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { WorkIndex } from '@/components/site/work-index'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <WorkIndex />
        <Positioning />
        <Chapters />
      </main>
      <SiteFooter />
    </>
  )
}
