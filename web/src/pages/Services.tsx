import { Icon } from '@iconify/react'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { Empty, Loading, Pagination, SectionTitle, usePaged } from '../components/ui'
import { api } from '../lib/api'
import { MACHINERIES, MATERIALS, SERVICES } from '../lib/data'
import { useLocationCtx } from '../lib/location'
import type { Provider } from '../lib/types'

export type VendorKind = 'services' | 'material-vendors' | 'machinery-vendors'

const META: Record<VendorKind, { title: string; list: string[]; fetch: (n: string, pin?: number, city?: string) => Promise<Provider[]> }> = {
  services: { title: 'Service Providers', list: SERVICES, fetch: (n, pin, city) => api.serviceProviders(n, pin, city) },
  'material-vendors': { title: 'Material Vendors', list: MATERIALS.map((m) => m.name), fetch: (n, pin) => api.materialVendors(n, pin) },
  'machinery-vendors': { title: 'Machinery Vendors', list: MACHINERIES.map((m) => m.name), fetch: (n, pin) => api.machineryVendors(n, pin) },
}

export default function Services({ kind = 'services' }: { kind?: VendorKind }) {
  const meta = META[kind]
  const [params, setParams] = useSearchParams()
  const selected = params.get('type') ?? meta.list[3] ?? meta.list[0]
  const { city, pincode } = useLocationCtx()
  const nav = useNavigate()
  const [items, setItems] = useState<Provider[] | null>(null)
  const { page, pages, setPage, slice } = usePaged(items ?? [], 9)

  useEffect(() => {
    setItems(null)
    meta.fetch(selected, pincode, city).then(setItems)
  }, [selected, pincode, city, meta])

  return (
    <>
      <PageHero title={`${selected} ${kind === 'services' ? 'Experts' : 'Vendors'}`} subtitle={`Find trusted ${selected.toLowerCase()} ${kind === 'services' ? 'experts' : 'vendors'} near ${city}`}
        image={kind === 'services' ? '/assets/hero-carpenter.jpg' : '/assets/hero-inner.jpg'} crumbs={[{ label: meta.title }, { label: selected }]} />
      <section className="container-page grid gap-10 py-16 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-6">
          <div className="overflow-hidden rounded-xl bg-card">
            <h3 className="bg-navy px-5 py-4 font-dm text-lg font-bold text-white">{meta.title}</h3>
            <ul className="p-3">
              {meta.list.map((s) => (
                <li key={s}>
                  <button onClick={() => setParams({ type: s })}
                    className={`flex w-full items-center justify-between rounded-lg px-4 py-3 text-left text-sm ${s === selected ? 'bg-brand font-medium' : 'hover:bg-white'}`}>
                    {s}<Icon icon="mdi:chevron-right" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-navy p-6 text-white">
            <Icon icon="mdi:headset" width={36} className="text-brand" />
            <h4 className="mt-3 font-dm text-xl font-bold">Can't Find What You're Looking For?</h4>
            <p className="mt-2 text-sm text-white/70">Post an open request and let providers reach you.</p>
            <Link to="/request" className="btn-yellow mt-5 w-full py-2.5 text-sm">Request Something</Link>
          </div>
        </aside>
        <div>
          <SectionTitle eyebrow="Our Experts" title={`Available ${selected}`} center={false} />
          <div className="mt-8">
            {items === null ? <Loading /> : items.length === 0 ? <Empty /> : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {slice.map((p, k) => (
                  <button key={k} onClick={() => nav('/provider', { state: { ...p, serviceName: p.serviceName ?? selected } })}
                    className="overflow-hidden rounded-xl bg-card text-left transition hover:-translate-y-1 hover:shadow-lg">
                    <img src={p.profileImageUrl || `/assets/our-faqs-img-${(k % 4) + 1}.jpg`} alt="" className="h-52 w-full object-cover" />
                    <div className="space-y-1.5 p-4">
                      <p className="font-dm text-lg font-bold">{p.userName ?? p.shopName}</p>
                      <p className="flex items-center gap-1 text-sm text-muted">Exp: {p.experience ?? '-'} years <Icon icon="mdi:check-decagram" className="text-green-600" /></p>
                      <p className="flex items-center gap-1 text-sm text-muted"><Icon icon="mdi:map-marker-outline" className="text-brand" />{p.district ?? p.completeAddress ?? city}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
            <Pagination page={page} pages={pages} onChange={setPage} />
          </div>
        </div>
      </section>
    </>
  )
}
