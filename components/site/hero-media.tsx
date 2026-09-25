'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

export function HeroMedia() {
  const layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const layer = layerRef.current
    if (!layer) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const update = () => {
      frame = 0
      const y = Math.min(window.scrollY, window.innerHeight)
      layer.style.transform = `translate3d(0, ${y * 0.18}px, 0)`
      layer.style.opacity = String(1 - (y / window.innerHeight) * 0.55)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div ref={layerRef} className="absolute inset-0 will-change-transform">
        <div className="absolute inset-y-0 right-0 w-full md:w-[82%] lg:w-[74%] [mask-image:linear-gradient(to_bottom,black_45%,transparent_92%)] md:[mask-image:linear-gradient(to_right,transparent_0%,black_28%,black_85%,transparent_100%),linear-gradient(to_bottom,black_70%,transparent_100%)] md:[mask-composite:intersect]">
          <div className="animate-camera-pullback absolute inset-0">
            <Image
              src="/images/hades-black-marble.jpg"
              alt="Bearded head of Lord Hades carved in veined black marble, eyes closed, dark tears running through the beard"
              fill
              priority
              sizes="(min-width: 1024px) 74vw, (min-width: 768px) 82vw, 100vw"
              className="object-cover object-[50%_40%] md:object-contain md:object-center"
            />
          </div>

          <div
            aria-hidden="true"
            className="animate-light-pass absolute -inset-1/4 mix-blend-soft-light [background:radial-gradient(40%_35%_at_45%_30%,rgb(232_228_220/0.35),transparent_70%)]"
          />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 [background:radial-gradient(60%_50%_at_58%_85%,rgb(58_17_24/0.35),transparent_70%)]"
      />
      <div aria-hidden="true" className="grain absolute inset-0 opacity-[0.07] mix-blend-overlay" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-night via-night/70 to-transparent"
      />
    </div>
  )
}
