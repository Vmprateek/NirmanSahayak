import { Icon } from '@iconify/react'
import { useEffect, useState } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { Carousel, Empty, Loading } from '../components/ui'
import { KIND_META, type Kind, type Listing } from '../lib/adapters'
import { GALLERY } from '../lib/data'
import { loadListings } from './Listings'

function Field({ label, value, wide }: { label: string; value?: string | number; wide?: boolean }) {
  return (
    <div className={wide ? 'md:col-span-2' : ''}>
      <p className="label">{label}</p>
      <div className={`rounded-lg bg-card px-4 py-3 text-sm ${wide ? 'min-h-24' : ''}`}>{value ?? '-'}</div>
    </div>
  )
}

export default function Detail({ kind }: { kind: Kind }) {
  const meta = KIND_META[kind]
  const { id } = useParams()
  const { state } = useLocation() as { state: Listing | null }
  const [item, setItem] = useState<Listing | null>(state)
  const [missing, setMissing] = useState(false)
  const [showContact, setShowContact] = useState(false)

  useEffect(() => {
    if (state) return
    loadListings(kind).then((all) => {
      const found = all.find((l, k) => String(l.id ?? k) === id) ?? null
      setItem(found)
      setMissing(!found)
    })
  }, [kind, id, state])

  if (!item) return <><PageHero title="View Details" crumbs={[{ label: meta.label, to: `/${kind}` }, { label: 'Details' }]} />{missing ? <Empty text="This listing could not be found." /> : <Loading />}</>

  const gallery = item.images.length ? item.images : kind === 'requests' ? [] : GALLERY
  return (
    <>
      <PageHero title="View Details" subtitle={meta.title.replace(' Summary', '')} crumbs={[{ label: meta.label, to: `/${kind}` }, { label: 'Details' }]} />
      <section className="container-page py-16">
        <div className="overflow-hidden rounded-2xl shadow-[0_4px_40px_rgba(0,0,0,0.08)]">
          <div className="flex flex-wrap items-center gap-6 bg-gradient-to-r from-brand to-[#FFD66B] px-8 py-6">
            <img src={item.avatar || '/assets/avatar.png'} alt="" className="h-20 w-20 rounded-full border-4 border-white object-cover" />
            <div className="space-y-1">
              <h2 className="font-dm text-2xl font-bold">{item.ownerName ?? item.title}</h2>
              {item.phone && <p className="flex items-center gap-2 text-sm"><Icon icon="mdi:phone-outline" /> {item.phone}</p>}
              {item.email && <p className="flex items-center gap-2 text-sm"><Icon icon="mdi:email-outline" /> {item.email}</p>}
            </div>
            {item.price != null && <span className="ml-auto rounded-lg bg-white px-4 py-2 font-semibold">₹{item.price}/ {item.unit}</span>}
          </div>
          <div className="grid gap-6 bg-white p-8 md:grid-cols-2">
            <Field label={meta.categoryLabel} value={item.category} />
            {item.extra.map((e) => <Field key={e.label} label={e.label} value={e.value} />)}
            {kind !== 'requests' && <Field label="Quoted Price" value={item.price != null ? `₹${item.price}/ ${item.unit}` : undefined} />}
            <Field label="Address" value={item.address} wide />
            <Field label="Description" value={item.description} wide />
            <div className="md:col-span-2">
              <button onClick={() => setShowContact(true)} className="w-full rounded-lg bg-brand-light py-3 font-medium hover:bg-brand">
                {showContact && item.phone ? <a href={`tel:${item.phone}`}>Call {item.phone}</a> : 'Contact Owner'}
              </button>
            </div>
          </div>
        </div>
        {gallery.length > 0 && (
          <div className="mt-14">
            <h3 className="h2 mb-6 text-center">Gallery</h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((g, k) => <Carousel key={k} images={[g]} className="h-[230px]" />)}
            </div>
          </div>
        )}
      </section>
    </>
  )
}
