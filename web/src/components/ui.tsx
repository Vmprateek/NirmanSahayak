import { Icon } from '@iconify/react'
import { useEffect, useState, type ReactNode } from 'react'
import { onDemoMode } from '../lib/api'

export function SectionTitle({ eyebrow, title, text, center = true }: { eyebrow?: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : ''}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="h2 mt-2">{title}</h2>
      {text && <p className="mt-3 text-muted">{text}</p>}
    </div>
  )
}

export function Carousel({ images, className = '' }: { images: string[]; className?: string }) {
  const [i, setI] = useState(0)
  const list = images.length ? images : ['/assets/work-1.jpg']
  const go = (d: number) => setI((v) => (v + d + list.length) % list.length)
  return (
    <div className={`group relative overflow-hidden rounded-lg bg-gray-200 ${className}`}>
      <img src={list[i]} alt="" className="h-full w-full object-cover" />
      {list.length > 1 && (
        <>
          <button aria-label="Previous image" onClick={() => go(-1)} className="absolute left-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-navy shadow">
            <Icon icon="mdi:chevron-left" />
          </button>
          <button aria-label="Next image" onClick={() => go(1)} className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-navy shadow">
            <Icon icon="mdi:chevron-right" />
          </button>
          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1">
            {list.map((_, k) => <span key={k} className={`h-1.5 w-1.5 rounded-full ${k === i ? 'bg-brand' : 'bg-white/80'}`} />)}
          </div>
        </>
      )}
    </div>
  )
}

export function Pagination({ page, pages, onChange }: { page: number; pages: number; onChange: (p: number) => void }) {
  if (pages <= 1) return null
  const nums = pages <= 6 ? Array.from({ length: pages }, (_, k) => k + 1) : [1, 2, -1, pages - 1, pages]
  const btn = 'grid h-10 min-w-10 place-items-center rounded-lg border px-3 text-sm'
  return (
    <div className="mt-12 flex items-center justify-center gap-2">
      <button aria-label="Previous page" disabled={page === 1} onClick={() => onChange(page - 1)} className={`${btn} border-gray-200 disabled:opacity-40`}><Icon icon="mdi:chevron-left" /></button>
      {nums.map((n, k) => n === -1 ? <span key={k} className="px-1">…</span> : (
        <button key={k} onClick={() => onChange(n)} className={`${btn} ${n === page ? 'border-brand bg-brand font-semibold' : 'border-gray-200 hover:border-brand'}`}>{n}</button>
      ))}
      <button aria-label="Next page" disabled={page === pages} onClick={() => onChange(page + 1)} className={`${btn} border-gray-200 disabled:opacity-40`}><Icon icon="mdi:chevron-right" /></button>
    </div>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePaged<T>(items: T[], size = 6) {
  const [page, setPage] = useState(1)
  const pages = Math.max(1, Math.ceil(items.length / size))
  useEffect(() => { if (page > pages) setPage(1) }, [page, pages])
  return { page, pages, setPage, slice: items.slice((page - 1) * size, page * size) }
}

export function SearchBar({ value, onChange, onSubmit, placeholder = 'Search...' }: { value: string; onChange: (v: string) => void; onSubmit: () => void; placeholder?: string }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit() }} className="mx-auto flex max-w-2xl overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <span className="grid place-items-center pl-4 text-muted"><Icon icon="mdi:magnify" width={20} /></span>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="min-w-0 flex-1 px-3 py-3 text-sm outline-none" />
      <button className="shrink-0 bg-brand px-4 text-sm font-medium hover:bg-brand-dark sm:px-8">Search</button>
    </form>
  )
}

export function Empty({ text = 'Nothing found for this location yet.' }: { text?: string }) {
  return <div className="rounded-xl bg-card py-16 text-center text-muted"><Icon icon="mdi:package-variant" width={40} className="mx-auto mb-2 text-brand" />{text}</div>
}

export function Loading() {
  return <div className="grid place-items-center py-20"><Icon icon="svg-spinners:ring-resize" width={36} className="text-brand" /></div>
}

export function DemoBanner() {
  const [demo, setDemo] = useState(false)
  useEffect(() => onDemoMode(setDemo), [])
  if (!demo) return null
  return (
    <div className="fixed bottom-4 left-4 z-50 flex max-w-sm items-start gap-2 rounded-lg bg-navy px-4 py-3 text-xs text-white shadow-xl">
      <Icon icon="mdi:information-outline" className="mt-0.5 shrink-0 text-brand" width={16} />
      Backend not reachable, so sample data is shown. Start the Spring Boot API on :8080 to see live data.
    </div>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl bg-white p-8 shadow-[0_4px_40px_rgba(0,0,0,0.08)] ${className}`}>{children}</div>
}

export function Stripes({ side }: { side: 'left' | 'right' }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute top-24 hidden h-[420px] w-40 xl:block ${side === 'left' ? 'left-0' : 'right-0'}`}
      style={{ background: 'repeating-linear-gradient(135deg,#FFB703 0 22px,#12223B 22px 44px)', clipPath: side === 'left' ? 'polygon(0 0,100% 30%,100% 70%,0 100%)' : 'polygon(0 30%,100% 0,100% 100%,0 70%)', opacity: 0.9 }} />
  )
}

export function Radio({ name, value, checked, onChange, label }: { name: string; value: string; checked: boolean; onChange: (v: string) => void; label: string }) {
  return (
    <label className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm ${checked ? 'border-brand bg-brand-light' : 'border-gray-200'}`}>
      <input type="radio" name={name} value={value} checked={checked} onChange={() => onChange(value)} className="h-4 w-4 accent-brand" />
      {label}
    </label>
  )
}
