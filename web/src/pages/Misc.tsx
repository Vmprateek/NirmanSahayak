import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import ListingCard from '../components/ListingCard'
import PageHero from '../components/PageHero'
import { Empty, Loading, SectionTitle } from '../components/ui'
import { KIND_META, type Listing } from '../lib/adapters'
import { loadListings } from './Listings'

export function About() {
  return (
    <>
      <PageHero title="About Us" subtitle="Building connections for every construction need" crumbs={[{ label: 'About Us' }]} />
      <section className="container-page grid items-center gap-12 py-16 md:grid-cols-2">
        <img src="/assets/our-faqs-img-1.jpg" alt="" className="mx-auto max-h-96 rounded-2xl object-cover" />
        <div>
          <SectionTitle eyebrow="Who we are" title="Nirman Sahayak" center={false} />
          <p className="mt-4 leading-7 text-muted">Nirman Sahayak connects home owners, builders and contractors with nearby skilled workers, material suppliers and machinery owners. Post what you offer, find what you need, and contact people directly.</p>
          <Link to="/offer" className="btn-yellow mt-8">Post Now</Link>
        </div>
      </section>
    </>
  )
}

export function Search() {
  const [params] = useSearchParams()
  const q = (params.get('q') ?? '').toLowerCase()
  const nav = useNavigate()
  const [items, setItems] = useState<Listing[] | null>(null)
  useEffect(() => {
    setItems(null)
    Promise.all((['work', 'materials', 'machinery', 'requests'] as const).map((k) => loadListings(k))).then((r) =>
      setItems(r.flat().filter((l) => !q || [l.title, l.category, l.ownerName, l.address, l.description].some((v) => v?.toLowerCase().includes(q)))))
  }, [q])
  return (
    <>
      <PageHero title="Search Results" subtitle={q ? `Results for "${q}"` : 'All listings'} crumbs={[{ label: 'Search' }]} />
      <section className="container-page py-16">
        {items === null ? <Loading /> : items.length === 0 ? <Empty text="No results found." /> : (
          <div className="grid gap-6 lg:grid-cols-2">
            {items.map((l, k) => (
              <ListingCard key={k} images={l.images} price={l.price} unit={l.unit}
                rows={[{ label: 'Name', value: l.ownerName ?? l.title }, { label: KIND_META[l.kind].categoryLabel, value: l.category, highlight: true }]}
                location={l.address} phone={l.phone} onView={() => nav(`/${l.kind}/${l.id ?? k}`, { state: l })} />
            ))}
          </div>
        )}
      </section>
    </>
  )
}

export function NotFound() {
  return (
    <>
      <PageHero title="Page Not Found" />
      <section className="container-page py-20 text-center"><Link to="/" className="btn-yellow">Back to Home</Link></section>
    </>
  )
}
