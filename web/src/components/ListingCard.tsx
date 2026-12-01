import { Icon } from '@iconify/react'
import { useState } from 'react'

interface Props {
  images?: string[]
  price?: number
  unit?: string
  rows: { label: string; value?: string | number; highlight?: boolean }[]
  location?: string
  phone?: string
  onView: () => void
  onDelete?: () => void
}

export default function ListingCard({ images = [], price, unit = 'hour', rows, location, phone, onView, onDelete }: Props) {
  const [i, setI] = useState(0)
  const list = images.length ? images : ['/assets/work-1.jpg']
  const go = (d: number) => setI((v) => (v + d + list.length) % list.length)
  const [first, ...rest] = rows
  return (
    <article className="relative flex flex-col items-center gap-4 overflow-hidden sm:flex-row sm:gap-8 rounded-lg bg-card px-4 py-10 shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
      {price != null && (
        <span className="absolute right-0 top-0 rounded-bl-[40px] bg-brand-light py-2 pl-5 pr-4 text-[11px] text-navy/80">₹{price}/ {unit}</span>
      )}
      <div className="flex shrink-0 items-center gap-2">
        <button aria-label="Previous image" onClick={() => go(-1)} disabled={list.length < 2} className="grid h-4 w-4 place-items-center rounded-full border border-gray-400 text-gray-400 disabled:opacity-40"><Icon icon="mdi:chevron-left" width={12} /></button>
        <img src={list[i]} alt="" className="h-[162px] w-[175px] object-cover" />
        <button aria-label="Next image" onClick={() => go(1)} disabled={list.length < 2} className="grid h-4 w-4 place-items-center rounded-full border border-navy text-navy disabled:opacity-40"><Icon icon="mdi:chevron-right" width={12} /></button>
      </div>
      <div className="w-full min-w-0 flex-1 space-y-3 pr-2">
        {first && <p className="truncate text-lg font-medium text-black">{first.label} : {first.value ?? '-'}</p>}
        {rest.map((r) => (
          <p key={r.label} className="truncate text-[15px] text-navy/80">
            {r.label}: <span className={r.highlight ? 'ml-1 text-brand' : 'ml-1'}>{r.value ?? '-'}</span>
          </p>
        ))}
        {location && <p className="flex items-center gap-2 text-[15px] text-navy/80"><Icon icon="mdi:map-marker" className="shrink-0 text-[#C78A0B]" width={20} /><span className="truncate">{location}</span></p>}
        {phone && <p className="flex items-center gap-2 text-[15px] text-navy/80"><Icon icon="mdi:phone" className="text-[#C78A0B]" width={20} />+91 {phone}</p>}
        <div className="flex gap-3 pt-1">
          <button onClick={onView} className="flex-1 rounded-md bg-brand py-2 text-sm text-white hover:bg-brand-dark">View Details</button>
          {onDelete && <button onClick={onDelete} className="flex-1 rounded-md bg-[#E53935] py-2 text-sm text-white hover:bg-red-700">Delete</button>}
        </div>
      </div>
    </article>
  )
}
