import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ListingCard from '../components/ListingCard'
import PageHero from '../components/PageHero'
import { Empty, Loading, SectionTitle } from '../components/ui'
import { fromMachinery, fromMaterial, fromRequest, fromWork, KIND_META, type Listing } from '../lib/adapters'
import { api } from '../lib/api'
import { useAuth } from '../lib/auth'
import type { Machinery, Material, OpenRequest, Work } from '../lib/types'

const TABS = ['All', 'Work', 'Materials', 'Machinery', 'Requests'] as const

export default function Activity() {
  const { user, openLogin } = useAuth()
  const nav = useNavigate()
  const [items, setItems] = useState<Listing[] | null>(null)
  const [sample, setSample] = useState(false)
  const [tab, setTab] = useState<(typeof TABS)[number]>('All')

  useEffect(() => {
    if (!user) return
    api.activity(user.userId).then((a) => { setSample(!!a.sample); setItems([
      ...a.work.map((w) => fromWork(w as Work)),
      ...a.material.map((m) => fromMaterial(m as Material)),
      ...a.machinery.map((m) => fromMachinery(m as Machinery)),
      ...a.openRequests.map((r) => fromRequest(r as OpenRequest)),
    ]) })
  }, [user])

  const del = async (l: Listing) => {
    if (l.id == null || !confirm('Delete this post?')) return
    const fn = { work: api.deleteWork, materials: api.deleteMaterial, machinery: api.deleteMachinery, requests: api.deleteOpenRequest }[l.kind]
    if (!sample) {
      try { await fn(l.id) } catch (e) { alert((e as Error).message); return }
    }
    setItems((it) => it?.filter((x) => x !== l) ?? null)
  }

  const shown = (items ?? []).filter((l) => tab === 'All' || KIND_META[l.kind].label.startsWith(tab === 'Requests' ? 'Open' : tab))

  return (
    <>
      <PageHero title="My Activity" subtitle="Everything you have posted on Nirman Sahayak" crumbs={[{ label: 'My Activity' }]} />
      <section className="container-page py-16">
        <SectionTitle eyebrow="My Activity" title="Your Posts" />
        {!user ? (
          <div className="mt-10 text-center"><button onClick={openLogin} className="btn-yellow">Login to see your activity</button></div>
        ) : (
          <>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {TABS.map((t) => <button key={t} onClick={() => setTab(t)} className={`rounded-full px-5 py-2 text-sm ${tab === t ? 'bg-brand font-medium' : 'bg-card'}`}>{t}</button>)}
            </div>
            <div className="mt-10">
              {items === null ? <Loading /> : shown.length === 0 ? <Empty text="You haven't posted anything yet." /> : (
                <div className="grid gap-6 lg:grid-cols-2">
                  {shown.map((l, k) => (
                    <ListingCard key={`${l.kind}-${l.id ?? k}`} images={l.images} price={l.price} unit={l.unit}
                      rows={[{ label: 'Name', value: l.ownerName ?? l.title }, { label: KIND_META[l.kind].categoryLabel, value: l.category, highlight: true }]}
                      location={l.address} phone={l.phone}
                      onView={() => nav(`/${l.kind}/${l.id ?? k}`, { state: l })} onDelete={() => del(l)} />
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </section>
    </>
  )
}
