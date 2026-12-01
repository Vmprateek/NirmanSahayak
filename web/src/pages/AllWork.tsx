import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { SearchBar, SectionTitle } from '../components/ui'
import { WORK_CATEGORIES, asset } from '../lib/data'

export default function AllWork() {
  const [q, setQ] = useState('')
  const [applied, setApplied] = useState('')
  const cats = WORK_CATEGORIES.filter((c) => c.name.toLowerCase().includes(applied.toLowerCase()))
  return (
    <>
      <PageHero title="All Posted Work" subtitle="Explore posted work opportunities and find the right fit" image="/assets/hero-blueprint.jpg" crumbs={[{ label: 'Work' }]} />
      <section className="container-page py-16">
        <SectionTitle eyebrow="Posted Work" title="Choose a Work Category" text="Select a category to see all work posted near your location." />
        <div className="mt-8"><SearchBar value={q} onChange={setQ} onSubmit={() => setApplied(q)} placeholder="Search work category..." /></div>
        <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
          {cats.map((c) => (
            <Link key={c.name} to={`/work/list?type=${encodeURIComponent(c.name)}`}
              className="flex h-[200px] flex-col items-center justify-center gap-5 rounded-xl bg-card p-4 text-center transition hover:-translate-y-1 hover:shadow-lg">
              <span className="grid h-20 w-20 place-items-center rounded-xl bg-brand-light"><img src={asset(c.icon)} alt="" className="h-10 w-10 object-contain" /></span>
              <span className="font-medium">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
