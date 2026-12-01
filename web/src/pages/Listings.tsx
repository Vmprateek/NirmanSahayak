import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import ListingCard from '../components/ListingCard'
import PageHero from '../components/PageHero'
import { Empty, Loading, Pagination, SearchBar, SectionTitle, usePaged } from '../components/ui'
import { fromMachinery, fromMaterial, fromRequest, fromWork, KIND_META, type Kind, type Listing } from '../lib/adapters'
import { api } from '../lib/api'
import { useLocationCtx } from '../lib/location'

// eslint-disable-next-line react-refresh/only-export-components
export async function loadListings(kind: Kind, type?: string, postalCode?: number): Promise<Listing[]> {
  switch (kind) {
    case 'work': return (await api.works(postalCode, type)).map(fromWork)
    case 'materials': return (await api.materials(postalCode, type)).map(fromMaterial)
    case 'machinery': return (await api.machinery(postalCode, type)).map(fromMachinery)
    case 'requests': return (await api.openRequests(postalCode)).map(fromRequest)
  }
}

export default function Listings({ kind }: { kind: Kind }) {
  const meta = KIND_META[kind]
  const nav = useNavigate()
  const [params, setParams] = useSearchParams()
  const type = params.get('type') ?? ''
  const { pincode } = useLocationCtx()
  const [q, setQ] = useState(type)
  const [items, setItems] = useState<Listing[] | null>(null)
  const { page, pages, setPage, slice } = usePaged(items ?? [], 6)

  useEffect(() => {
    setItems(null)
    loadListings(kind, type || undefined, pincode).then(setItems)
  }, [kind, type, pincode])
  useEffect(() => setQ(type), [type])

  const filtered = (l: Listing) => kind !== 'requests' || !type || (l.category ?? '').toLowerCase().includes(type.toLowerCase())

  return (
    <>
      <PageHero title={meta.title} subtitle="Explore listings posted near your location and connect directly with the owner." crumbs={[{ label: meta.label }]} image={meta.image} />
      <section className="container-page py-16">
        <SectionTitle eyebrow={meta.label} title={type ? `${type}` : `All ${meta.label}`} />
        <div className="mt-8"><SearchBar value={q} onChange={setQ} onSubmit={() => setParams(q ? { type: q } : {})} placeholder={`Search ${meta.categoryLabel.toLowerCase()}...`} /></div>
        <div className="mt-12">
          {items === null ? <Loading /> : items.filter(filtered).length === 0 ? <Empty /> : (
            <div className="grid gap-6 lg:grid-cols-2">
              {slice.filter(filtered).map((l, k) => (
                <ListingCard key={l.id ?? k}
                  images={l.images} price={l.price} unit={l.unit}
                  rows={kind === 'requests'
                    ? [{ label: 'Name', value: l.ownerName }, { label: meta.categoryLabel, value: l.category, highlight: true }]
                    : [{ label: 'Name', value: l.ownerName ?? l.title }, { label: meta.categoryLabel, value: l.category, highlight: true }]}
                  location={l.address} phone={l.phone}
                  onView={() => nav(`/${kind}/${l.id ?? k}`, { state: l })} />
              ))}
            </div>
          )}
          <Pagination page={page} pages={pages} onChange={setPage} />
        </div>
      </section>
    </>
  )
}
