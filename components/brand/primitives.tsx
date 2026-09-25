import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type LinkProps = ComponentProps<typeof Link>

export function EditorialLink({
  className,
  children,
  trailing,
  ...props
}: LinkProps & { trailing?: ReactNode }) {
  return (
    <Link
      className={cn(
        'eyebrow group/link relative inline-flex items-center gap-3 py-2 text-bone/80 transition-colors duration-700 ease-(--ease-museum) hover:text-bone',
        className,
      )}
      {...props}
    >
      <span className="relative">
        {children}
        <span
          aria-hidden="true"
          className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-wine-line transition-transform duration-700 ease-(--ease-museum) group-hover/link:scale-x-100"
        />
      </span>
      {trailing ? (
        <span
          aria-hidden="true"
          className="inline-block transition-transform duration-700 ease-(--ease-museum) group-hover/link:translate-x-1"
        >
          {trailing}
        </span>
      ) : null}
    </Link>
  )
}

export function OutlineLink({ className, children, ...props }: LinkProps) {
  return (
    <Link
      className={cn(
        'eyebrow relative inline-flex h-11 items-center justify-center overflow-hidden border border-bone/25 px-6 text-bone transition-colors duration-700 ease-(--ease-museum) hover:border-bone/60',
        'before:absolute before:inset-0 before:origin-bottom before:scale-y-0 before:bg-wine before:transition-transform before:duration-700 before:ease-(--ease-museum) hover:before:scale-y-100',
        className,
      )}
      {...props}
    >
      <span className="relative">{children}</span>
    </Link>
  )
}

export function Divider({ accent = false, className }: { accent?: boolean; className?: string }) {
  return (
    <div role="presentation" className={cn('relative', className)}>
      <div className="hairline" />
      {accent ? <div className="absolute left-0 top-0 h-px w-16 bg-wine-line" /> : null}
    </div>
  )
}

export function SectionHeading({
  numeral,
  eyebrow,
  title,
  id,
  className,
}: {
  numeral: string
  eyebrow: string
  title: ReactNode
  id?: string
  className?: string
}) {
  return (
    <header className={cn('grid gap-8 md:grid-cols-12 md:gap-6', className)}>
      <div className="flex items-baseline gap-4 md:col-span-3">
        <span className="font-serif text-lg italic text-silver">{numeral}</span>
        <span className="h-px w-8 translate-y-[-0.3em] bg-wine-line" aria-hidden="true" />
        <span className="eyebrow text-ash">{eyebrow}</span>
      </div>
      <h2
        id={id}
        className="display text-balance text-5xl text-bone sm:text-6xl md:col-span-9 lg:text-7xl"
      >
        {title}
      </h2>
    </header>
  )
}
