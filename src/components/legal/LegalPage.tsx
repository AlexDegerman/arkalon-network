import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Header } from '@/components/layout/Header'

interface LegalPageProps {
  title: string
  updated: string
  children: React.ReactNode
}

export function LegalPage({ title, updated, children }: LegalPageProps) {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pt-3 pb-8 sm:pt-5 min-h-screen flex flex-col">
      <Header />
      <article className="w-full max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[0.8125rem] transition-colors duration-150 hover:text-text-primary"
          style={{ color: 'var(--text-secondary)' }}
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Back to the directory
        </Link>
        <h2 className="mt-4 text-[1.5rem] sm:text-[1.75rem] font-bold tracking-wide">
          {title}
        </h2>
        <p
          className="mt-1 text-[0.8125rem]"
          style={{ color: 'var(--text-muted)' }}
        >
          Last updated: {updated}
        </p>
        <div className="mt-6 flex flex-col gap-8">{children}</div>
      </article>
    </main>
  )
}

export function LegalSection({
  title,
  children
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-[1.0625rem] sm:text-[1.125rem] font-semibold">
        {title}
      </h3>
      {children}
    </section>
  )
}

export function LegalSubheading({ children }: { children: React.ReactNode }) {
  return (
    <h4
      className="mt-1 text-[0.9375rem] font-semibold"
      style={{ color: 'var(--text-label)' }}
    >
      {children}
    </h4>
  )
}

export function LegalText({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-[0.9375rem] leading-relaxed"
      style={{ color: 'var(--text-secondary)' }}
    >
      {children}
    </p>
  )
}

export function LegalList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul
      className="list-disc pl-5 flex flex-col gap-1.5 text-[0.9375rem] leading-relaxed"
      style={{ color: 'var(--text-secondary)' }}
    >
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  )
}

export function LegalTable({
  head,
  rows
}: {
  head: string[]
  rows: string[][]
}) {
  return (
    <div
      className="arkalon-scroll overflow-x-auto rounded-md border"
      style={{ borderColor: 'var(--border-default)' }}
    >
      <table className="w-full text-left text-[0.875rem] border-collapse">
        <thead style={{ backgroundColor: 'var(--bg-surface)' }}>
          <tr>
            {head.map((h) => (
              <th
                key={h}
                className="px-3 py-2 font-semibold whitespace-nowrap"
                style={{ color: 'var(--text-label)' }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row[0]}
              className="border-t"
              style={{ borderColor: 'var(--border-default)' }}
            >
              {row.map((cell, i) => (
                <td
                  key={i}
                  className="px-3 py-2 align-top"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function LegalLink({
  href,
  children
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      className="underline underline-offset-2 transition-opacity duration-150 hover:opacity-80"
      style={{ color: 'var(--accent-network)' }}
    >
      {children}
    </a>
  )
}
