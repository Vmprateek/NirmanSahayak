import { Icon } from '@iconify/react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LocationSelect } from '../components/Header'
import { SectionTitle } from '../components/ui'
import { useAuth } from '../lib/auth'
import { FIND_SERVICES, MACHINERIES, MATERIALS, asset } from '../lib/data'

const TOP_CARDS = [
  { label: 'Work', icon: 'mdi:account-hard-hat-outline', to: '/work' },
  { label: 'Material', icon: 'mdi:wall', to: '/materials' },
  { label: 'Machinery', icon: 'mdi:excavator', to: '/machinery' },
  { label: 'Open Request', icon: 'mdi:clipboard-text-search-outline', to: '/requests' },
]

const FIND_BLOCKS = [
  { title: 'Find Services', items: FIND_SERVICES, to: '/services' },
  { title: 'Find Materials', items: MATERIALS, to: '/materials' },
  { title: 'Find Machineries', items: MACHINERIES, to: '/machinery' },
]

const TESTIMONIALS = [
  { name: 'Ramesh Gowda', role: 'Home Owner', text: 'Found a reliable electrician and all the cement I needed within a day. Nirman Sahayak made my house construction stress-free.' },
  { name: 'Shilpa Rao', role: 'Contractor', text: 'I get new work posts near my site every week. Renting a JCB through the app took minutes instead of days.' },
  { name: 'Imran Khan', role: 'Material Vendor', text: 'Listing my shop helped me reach many more builders in my area. The open requests feature brings direct leads.' },
]

const FAQS = [
  ['What is Nirman Sahayak?', 'Nirman Sahayak is a marketplace that connects people building homes or projects with nearby workers, material suppliers, machinery owners and service providers.'],
  ['How do I post my work, material or machinery?', 'Log in with your mobile number, choose "Post Now", pick what you are offering and fill in the details with photos.'],
  ['Is it free to use?', 'Browsing listings and posting requests is free. You contact the owner directly with the phone number shown on the listing.'],
  ['What is an Open Request?', 'If you cannot find what you need, post an open request. Vendors and workers near your location can see it and contact you.'],
  ['How do I contact a vendor?', 'Open any listing and tap "View Details" or "Contact Owner" to see the phone number and email.'],
]

export default function Home() {
  const nav = useNavigate()
  const { user, openLogin } = useAuth()
  const [q, setQ] = useState('')
  const [faq, setFaq] = useState(0)
  const [t, setT] = useState(0)
  const requireLogin = (to: string) => (user ? nav(to) : openLogin())

  return (
    <>
      <section className="relative h-[650px] overflow-visible">
        <img src="/assets/hero-home.jpg" alt="" className="absolute inset-0 h-full w-full object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/40 to-navy/70" />
        <div className="container-page relative flex h-full flex-col items-center justify-center pb-24 pt-24 text-center">
          <p className="font-inter text-lg font-semibold tracking-[0.2em] text-brand">WELCOME TO NIRMAN SHAYAK</p>
          <h1 className="mt-4 max-w-4xl font-inter text-4xl font-bold leading-tight text-white md:text-[56px]">
            Your One-Stop Platform for Construction Needs
          </h1>
          <p className="mt-4 max-w-2xl text-white/85">Find work, materials, machineries and trusted service providers near you.</p>
          <form onSubmit={(e) => { e.preventDefault(); nav(`/search?q=${encodeURIComponent(q)}`) }}
            className="mt-8 flex w-full max-w-3xl items-center gap-3 rounded-xl bg-white p-2 pl-4 shadow-xl">
            <LocationSelect dark />
            <span className="h-6 w-px bg-gray-300" />
            <Icon icon="mdi:magnify" className="text-muted" width={20} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search for work, materials, machinery..."
              className="flex-1 py-2 text-sm outline-none" />
            <button className="btn-yellow py-2.5">Search</button>
          </form>
        </div>
        <div className="container-page absolute inset-x-0 -bottom-16 grid grid-cols-2 gap-6 md:grid-cols-4">
          {TOP_CARDS.map((c) => (
            <Link key={c.label} to={c.to} className="group flex flex-col items-center gap-3 rounded-xl bg-white py-7 shadow-[0_10px_40px_rgba(0,0,0,0.12)] transition hover:-translate-y-1">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-light text-brand-dark group-hover:bg-brand group-hover:text-navy">
                <Icon icon={c.icon} width={30} />
              </span>
              <span className="font-poppins font-semibold">{c.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page pb-20 pt-36">
        <SectionTitle eyebrow="Our Services" title="Find What You Need" text="Browse services, materials and machineries available around your location." />
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {FIND_BLOCKS.map((b) => (
            <div key={b.title} className="overflow-hidden rounded-2xl bg-white shadow-[0_4px_40px_rgba(0,0,0,0.08)]">
              <div className="flex items-center justify-between bg-brand px-6 py-4">
                <h3 className="font-dm text-xl font-bold">{b.title}</h3>
                <Link to={b.to} className="text-sm font-medium hover:underline">View All</Link>
              </div>
              <div className="grid grid-cols-3 gap-4 p-6">
                {b.items.map((it) => (
                  <Link key={it.name} to={`${b.to}?type=${encodeURIComponent(it.name)}`} className="flex flex-col items-center gap-2 rounded-lg p-2 text-center text-xs hover:bg-brand-light">
                    <img src={asset(it.icon)} alt="" className="h-12 w-12 object-contain" />
                    {it.name}
                  </Link>
                ))}
                <Link to={b.to} className="flex flex-col items-center justify-center gap-2 rounded-lg p-2 text-xs hover:bg-brand-light">
                  <span className="grid h-12 w-12 place-items-center rounded-full border-2 border-dashed border-brand text-brand"><Icon icon="mdi:plus" width={22} /></span>
                  More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#F3F4F6] py-16">
        <div className="container-page grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow">Open Request</p>
            <h2 className="h2 mt-2">Can't Find What You're Looking For?</h2>
            <p className="mt-4 text-muted">Post an open request with what you need and where. Workers, vendors and machinery owners near you will reach out directly.</p>
            <button onClick={() => requireLogin('/request')} className="btn-yellow mt-8">Request Something <Icon icon="mdi:arrow-right" /></button>
          </div>
          <img src="/assets/cta-box-img.png" alt="" className="mx-auto max-h-96 rounded-2xl object-contain" />
        </div>
      </section>

      <section className="bg-navy py-16 text-white">
        <div className="container-page flex flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <h2 className="font-dm text-3xl font-bold md:text-4xl">Post Your Work, Materials & Machineries</h2>
            <p className="mt-3 text-white/70">Reach thousands of builders, contractors and home owners in your city.</p>
          </div>
          <button onClick={() => requireLogin('/offer')} className="btn-yellow shrink-0 px-10">Post Now <Icon icon="mdi:arrow-right" /></button>
        </div>
      </section>

      <section className="container-page py-20">
        <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-brand md:grid-cols-2">
          <div className="p-10 md:p-14">
            <p className="font-dm font-bold uppercase tracking-wide text-navy/70">Download our app</p>
            <h2 className="mt-2 font-dm text-3xl font-bold md:text-4xl">Nirman Sahayak in your pocket</h2>
            <p className="mt-4 text-navy/80">Get notified about new work, requests and offers near you. Post and manage listings on the go.</p>
            <div className="mt-8 flex gap-3">
              <a href="#" className="flex items-center gap-2 rounded-lg bg-navy px-4 py-2 text-white"><Icon icon="logos:google-play-icon" width={22} /><span className="text-left text-[10px] leading-tight">GET IT ON<br /><b className="text-sm">Google Play</b></span></a>
              <a href="#" className="flex items-center gap-2 rounded-lg bg-navy px-4 py-2 text-white"><Icon icon="mdi:apple" width={24} /><span className="text-left text-[10px] leading-tight">Download on the<br /><b className="text-sm">App Store</b></span></a>
            </div>
          </div>
          <img src="/assets/app-phone.png" alt="Nirman Sahayak app" className="h-full max-h-[420px] w-full object-cover object-left" />
        </div>
      </section>

      <section className="bg-[#F8F8F8] py-20">
        <div className="container-page">
          <SectionTitle eyebrow="Testimonials" title="What Our Users Say" />
          <div className="mx-auto mt-12 max-w-3xl rounded-2xl bg-white p-10 text-center shadow-[0_4px_40px_rgba(0,0,0,0.06)]">
            <Icon icon="mdi:format-quote-open" className="mx-auto text-brand" width={48} />
            <p className="mt-4 text-lg leading-8 text-navy/80">{TESTIMONIALS[t].text}</p>
            <div className="mt-6 flex justify-center gap-1 text-brand">{Array.from({ length: 5 }).map((_, k) => <Icon key={k} icon="mdi:star" />)}</div>
            <p className="mt-3 font-semibold">{TESTIMONIALS[t].name}</p>
            <p className="text-sm text-muted">{TESTIMONIALS[t].role}</p>
            <div className="mt-6 flex justify-center gap-3">
              <button aria-label="Previous testimonial" onClick={() => setT((t + 2) % 3)} className="grid h-10 w-10 place-items-center rounded-full border border-brand hover:bg-brand"><Icon icon="mdi:arrow-left" /></button>
              <button aria-label="Next testimonial" onClick={() => setT((t + 1) % 3)} className="grid h-10 w-10 place-items-center rounded-full bg-brand"><Icon icon="mdi:arrow-right" /></button>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="bg-[#EEF3FB] py-20">
        <div className="container-page grid items-center gap-12 md:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            <img src="/assets/our-faqs-img-1.jpg" alt="" className="h-56 w-full rounded-2xl object-cover" />
            <img src="/assets/our-faqs-img-2.jpg" alt="" className="mt-6 h-52 w-full rounded-2xl object-cover" />
            <img src="/assets/our-faqs-img-3.jpg" alt="" className="h-56 w-full rounded-2xl object-cover" />
            <img src="/assets/our-faqs-img-4.jpg" alt="" className="h-52 w-full rounded-2xl object-cover" />
          </div>
          <div>
            <SectionTitle eyebrow="FAQs" title="Frequently Asked Questions" center={false} />
            <div className="mt-8 space-y-3">
              {FAQS.map(([qq, a], k) => (
                <div key={qq} className="overflow-hidden rounded-xl bg-white">
                  <button onClick={() => setFaq(faq === k ? -1 : k)} className={`flex w-full items-center justify-between px-5 py-4 text-left font-medium ${faq === k ? 'bg-brand' : ''}`}>
                    {qq}<Icon icon={faq === k ? 'mdi:minus' : 'mdi:plus'} />
                  </button>
                  {faq === k && <p className="px-5 py-4 text-sm leading-6 text-muted">{a}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
