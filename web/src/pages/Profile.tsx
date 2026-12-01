import { Icon } from '@iconify/react'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { useAuth } from '../lib/auth'
import { GALLERY } from '../lib/data'
import type { Provider } from '../lib/types'
import { api } from '../lib/api'
import { LoginGate } from './Forms'

const TABS = ['About', 'Review', 'Services', 'Gallery'] as const

export default function Profile({ own = false }: { own?: boolean }) {
  const { user, setUser } = useAuth()
  const { state } = useLocation() as { state: Provider | null }
  const p: Provider = own ? { userName: user?.userName, userPhone: user?.userPhone, userEmail: user?.userEmail, profileImageUrl: user?.profileImageUrl } : state ?? {}
  const [tab, setTab] = useState<(typeof TABS)[number]>('About')
  const [edit, setEdit] = useState(false)
  const [form, setForm] = useState({ userName: p.userName ?? '', userEmail: p.userEmail ?? '' })
  const [msg, setMsg] = useState('')

  const save = async () => {
    if (!user) return
    try {
      await api.updateUser({ userId: user.userId, ...form })
      setUser({ ...user, ...form })
      setMsg('Profile updated')
      setEdit(false)
    } catch (e) {
      setMsg((e as Error).message)
    }
  }

  if (own && !user) {
    return (
      <>
        <PageHero title="My Profile" subtitle="Manage your Nirman Sahayak profile" crumbs={[{ label: 'Profile' }]} />
        <section className="container-page py-16"><LoginGate>{null}</LoginGate></section>
      </>
    )
  }

  return (
    <>
      <PageHero title={own ? 'My Profile' : p.userName ?? 'Profile'} subtitle={own ? 'Manage your Nirman Sahayak profile' : `${p.serviceName ?? 'Provider'} profile`} crumbs={[{ label: 'Profile' }]} />
      <section className="container-page py-16">
        <div className="flex flex-wrap items-center gap-6 rounded-2xl bg-gradient-to-r from-brand to-[#FFD66B] p-8">
          <div className="relative">
            <img src={p.profileImageUrl || '/assets/avatar.png'} alt="" className="h-24 w-24 rounded-full border-4 border-white object-cover" />
          </div>
          <div>
            <h2 className="font-dm text-2xl font-bold">{p.userName ?? 'Your Name'}</h2>
            {p.serviceName && <p className="text-sm">{p.serviceName}{p.experience ? ` • ${p.experience} years experience` : ''}</p>}
            <div className="mt-1 flex gap-1 text-navy">{Array.from({ length: 5 }).map((_, k) => <Icon key={k} icon={k < (p.rating ?? 0) ? 'mdi:star' : 'mdi:star-outline'} />)}</div>
          </div>
          {!own && p.userPhone && <a href={`tel:${p.userPhone}`} className="ml-auto rounded-lg bg-navy px-6 py-3 text-sm font-medium text-white">Contact Now</a>}
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-[240px_1fr]">
          <nav className="flex gap-2 lg:flex-col">
            {TABS.map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`rounded-lg px-5 py-3 text-left text-sm font-medium ${tab === t ? 'bg-brand' : 'bg-card hover:bg-brand-light'}`}>{t}</button>
            ))}
          </nav>
          <div className="rounded-2xl bg-white p-8 shadow-[0_4px_40px_rgba(0,0,0,0.08)]">
            {tab === 'About' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-dm text-xl font-bold">About</h3>
                  {own && !edit && <button onClick={() => setEdit(true)} className="btn-outline py-2 text-sm"><Icon icon="mdi:pencil" />Edit</button>}
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <div><p className="label">Full Name</p>{edit ? <input className="input" value={form.userName} onChange={(e) => setForm({ ...form, userName: e.target.value })} /> : <div className="input">{p.userName ?? '-'}</div>}</div>
                  <div><p className="label">Mobile Number</p><div className="input">{p.userPhone ?? '-'}</div></div>
                  <div><p className="label">Email</p>{edit ? <input className="input" value={form.userEmail} onChange={(e) => setForm({ ...form, userEmail: e.target.value })} /> : <div className="input">{p.userEmail ?? '-'}</div>}</div>
                  {!own && <div><p className="label">Address</p><div className="input">{p.completeAddress ?? '-'}</div></div>}
                  {!own && <div><p className="label">Delivered Projects</p><div className="input">{p.deliveredProjects ?? '-'}</div></div>}
                  {!own && <div><p className="label">Ongoing Projects</p><div className="input">{p.ongoingProjects ?? '-'}</div></div>}
                </div>
                <div>
                  <p className="label">Social Media</p>
                  <div className="flex gap-3">{['ri:facebook-fill', 'ri:instagram-line', 'ri:linkedin-fill', 'ri:whatsapp-line'].map((s) => <span key={s} className="grid h-10 w-10 place-items-center rounded-full bg-brand-light text-navy"><Icon icon={s} /></span>)}</div>
                </div>
                {edit && <button onClick={save} className="btn-yellow w-full">Save</button>}
                {msg && <p className="text-sm text-muted">{msg}</p>}
              </div>
            )}
            {tab === 'Review' && (
              <div className="py-10 text-center text-muted">
                <Icon icon="mdi:star-outline" width={40} className="mx-auto text-brand" />
                <p className="mt-2">No reviews yet.</p>
                <p className="mt-1 text-xs">Reviews are not supported by the backend API yet.</p>
              </div>
            )}
            {tab === 'Services' && (
              <div className="flex flex-wrap gap-3">
                {(p.serviceName ? [p.serviceName] : ['No services added yet']).map((s) => <span key={s} className="rounded-full bg-brand-light px-4 py-2 text-sm">{s}</span>)}
              </div>
            )}
            {tab === 'Gallery' && (
              <div className="grid gap-4 sm:grid-cols-3">
                {GALLERY.map((g) => <img key={g} src={g} alt="" className="h-44 w-full rounded-lg object-cover" />)}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
