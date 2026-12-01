import { Icon } from '@iconify/react'
import { useMemo, useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { Card, Radio, SectionTitle, Stripes } from '../components/ui'
import { api } from '../lib/api'
import { useAuth } from '../lib/auth'
import { MACHINERIES, MATERIALS, SERVICES, WORK_CATEGORIES } from '../lib/data'

function FormShell({ title, subtitle, eyebrow, heading, children }: { title: string; subtitle: string; eyebrow: string; heading: string; children: ReactNode }) {
  return (
    <>
      <PageHero title={title} subtitle={subtitle} crumbs={[{ label: title }]} />
      <section className="relative py-16">
        <Stripes side="left" /><Stripes side="right" />
        <div className="container-page max-w-3xl">
          <SectionTitle eyebrow={eyebrow} title={heading} />
          <Card className="mt-10">{children}</Card>
        </div>
      </section>
    </>
  )
}

function ChipPicker({ options, value, onChange, multi = true }: { options: string[]; value: string[]; onChange: (v: string[]) => void; multi?: boolean }) {
  const [q, setQ] = useState('')
  const [all, setAll] = useState(false)
  const shown = options.filter((o) => o.toLowerCase().includes(q.toLowerCase()))
  const visible = all || q ? shown : shown.slice(0, 9)
  const toggle = (o: string) => onChange(multi ? (value.includes(o) ? value.filter((v) => v !== o) : [...value, o]) : [o])
  return (
    <div>
      <div className="mb-4 flex items-center gap-2 rounded-lg bg-card px-4">
        <Icon icon="mdi:magnify" className="text-muted" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search..." className="flex-1 bg-transparent py-3 text-sm outline-none" />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {visible.map((o) => (
          <label key={o} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 text-sm ${value.includes(o) ? 'border-brand bg-brand-light' : 'border-gray-200'}`}>
            <input type={multi ? 'checkbox' : 'radio'} checked={value.includes(o)} onChange={() => toggle(o)} className="accent-brand" />{o}
          </label>
        ))}
        {!all && !q && shown.length > 9 && (
          <button type="button" onClick={() => setAll(true)} className="rounded-lg border border-dashed border-brand px-3 py-2.5 text-sm font-medium text-brand-dark">More +</button>
        )}
      </div>
    </div>
  )
}

function Photos({ files, setFiles }: { files: File[]; setFiles: (f: File[]) => void }) {
  const urls = useMemo(() => files.map((f) => URL.createObjectURL(f)), [files])
  return (
    <div>
      <p className="label">Upload Photos</p>
      <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 bg-card py-8 text-sm text-muted hover:border-brand">
        <Icon icon="mdi:cloud-upload-outline" width={32} className="text-brand" />Click to upload images
        <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => setFiles([...files, ...Array.from(e.target.files ?? [])])} />
      </label>
      {urls.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-3">
          {urls.map((u, k) => (
            <div key={u} className="relative">
              <img src={u} alt="" className="h-20 w-20 rounded-lg object-cover" />
              <button type="button" aria-label="Remove photo" onClick={() => setFiles(files.filter((_, i) => i !== k))} className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-red-500 text-white"><Icon icon="mdi:close" width={14} /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function useSubmit() {
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const run = async (fn: () => Promise<unknown>, okText: string) => {
    setBusy(true); setMsg(null)
    try { await fn(); setMsg({ ok: true, text: okText }); return true } catch (e) { setMsg({ ok: false, text: (e as Error).message || 'Something went wrong' }); return false } finally { setBusy(false) }
  }
  const view = msg && <p className={`rounded-lg px-4 py-3 text-sm ${msg.ok ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>{msg.text}</p>
  return { busy, run, view }
}

function LoginGate({ children }: { children: ReactNode }) {
  const { user, openLogin } = useAuth()
  if (user) return <>{children}</>
  return (
    <div className="py-6 text-center">
      <Icon icon="mdi:lock-outline" width={40} className="mx-auto text-brand" />
      <p className="mt-3 text-muted">Please log in to continue.</p>
      <button onClick={openLogin} className="btn-yellow mt-5">Login / Sign Up</button>
    </div>
  )
}

export function WhoAreYou() {
  const { user } = useAuth()
  const nav = useNavigate()
  const [role, setRole] = useState('service')
  const [picked, setPicked] = useState<string[]>([])
  const [f, setF] = useState({ shopName: '', completeAddress: '', postalCode: '' })
  const { busy, run, view } = useSubmit()
  const opts = role === 'service' ? SERVICES : role === 'material' ? MATERIALS.map((m) => m.name) : MACHINERIES.map((m) => m.name)
  const label = role === 'service' ? 'Service Provider' : role === 'material' ? 'Material Vendor' : 'Machinery Vendor'

  const submit = () => run(async () => {
    const base = { shopName: f.shopName, completeAddress: f.completeAddress, postalCode: Number(f.postalCode) || undefined, userId: user?.userId }
    if (role === 'service') await api.saveServiceProvider({ ...base, serviceNames: picked.map((serviceName) => ({ serviceName })) })
    else if (role === 'material') await api.saveMaterialVendor({ ...base, materialNames: picked.map((materialName) => ({ materialName })) })
    else await api.saveMachineryVendor({ ...base, machineryNames: picked.map((machineryName) => ({ machineryName })) })
  }, 'Profile saved').then((ok) => ok && setTimeout(() => nav('/profile'), 800))

  return (
    <FormShell title="Who Are You?" subtitle="Tell us about yourself so customers can find you" eyebrow="Profile" heading="Let's Get to Know You">
      <LoginGate>
        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); submit() }}>
          <div>
            <p className="label">I am a</p>
            <div className="grid gap-3 sm:grid-cols-3">
              <Radio name="role" value="service" checked={role === 'service'} onChange={(v) => { setRole(v); setPicked([]) }} label="Service Provider" />
              <Radio name="role" value="material" checked={role === 'material'} onChange={(v) => { setRole(v); setPicked([]) }} label="Material Vendor" />
              <Radio name="role" value="machinery" checked={role === 'machinery'} onChange={(v) => { setRole(v); setPicked([]) }} label="Machinery Vendor" />
            </div>
          </div>
          <p className="rounded-lg bg-brand-light px-4 py-3 text-sm">You have selected <b>{label}</b></p>
          <ChipPicker options={opts} value={picked} onChange={setPicked} />
          <div className="grid gap-5 md:grid-cols-2">
            <div><label className="label">Shop / Business Name</label><input className="input" required value={f.shopName} onChange={(e) => setF({ ...f, shopName: e.target.value })} placeholder="Enter name" /></div>
            <div><label className="label">PIN Code</label><input className="input" inputMode="numeric" maxLength={6} required value={f.postalCode} onChange={(e) => setF({ ...f, postalCode: e.target.value.replace(/\D/g, '') })} placeholder="Enter PIN code" /></div>
            <div className="md:col-span-2"><label className="label">Complete Address</label><textarea className="input min-h-24" required value={f.completeAddress} onChange={(e) => setF({ ...f, completeAddress: e.target.value })} placeholder="Enter address" /></div>
          </div>
          {view}
          <button className="btn-yellow w-full" disabled={busy || picked.length === 0}>Save</button>
        </form>
      </LoginGate>
    </FormShell>
  )
}

export function Offer() {
  const items = [
    { to: '/offer/work', title: 'Work (Services)', img: '/assets/offer-construction.png', text: 'Post construction work and hire labour' },
    { to: '/offer/material', title: 'Material', img: '/assets/offer-brickwall.png', text: 'List building materials you sell' },
    { to: '/offer/machinery', title: 'Machinery', img: '/assets/offer-cement-mixer.png', text: 'Rent out your machinery' },
  ]
  return (
    <>
      <PageHero title="What Are You Offering?" subtitle="Post your work, materials or machineries" crumbs={[{ label: 'Post' }]} />
      <section className="relative py-16">
        <Stripes side="left" /><Stripes side="right" />
        <div className="container-page max-w-5xl">
          <SectionTitle eyebrow="Post Now" title="What Are You Offering?" text="Choose a category to get started." />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {items.map((i) => (
              <Link key={i.to} to={i.to} className="flex flex-col items-center gap-4 rounded-2xl bg-brand-light p-10 text-center transition hover:-translate-y-1 hover:shadow-lg">
                <img src={i.img} alt="" className="h-[85px] w-[85px] object-contain" />
                <h3 className="font-dm text-xl font-bold">{i.title}</h3>
                <p className="text-sm text-muted">{i.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

type AddKind = 'work' | 'material' | 'machinery'

export function AddListing({ kind }: { kind: AddKind }) {
  const { user } = useAuth()
  const nav = useNavigate()
  const [files, setFiles] = useState<File[]>([])
  const [type, setType] = useState<string[]>([])
  const [f, setF] = useState({ name: user?.userName ?? '', description: '', price: '', address: '', labours: '', shopName: '' })
  const { busy, run, view } = useSubmit()
  const opts = kind === 'work' ? WORK_CATEGORIES.map((c) => c.name) : kind === 'material' ? MATERIALS.map((m) => m.name) : MACHINERIES.map((m) => m.name)
  const title = kind === 'work' ? 'Add Work' : kind === 'material' ? 'Add Materials' : 'Add Machinery'

  const submit = () => run(async () => {
    const price = Number(f.price) || undefined
    if (kind === 'work') await api.saveWork({ name: f.name, typeOfWork: type[0], workDescription: f.description, workAddress: f.address, quotedPrice: price, noOfLabours: Number(f.labours) || undefined, userId: user?.userId }, files)
    else if (kind === 'material') await api.saveMaterial({ typeOfMaterial: type[0], materialDescription: f.description, quotedPrice: price, user: { userId: user?.userId } }, files)
    else await api.saveMachinery({ shopName: f.shopName, shopAddress: f.address, typeOfMachinery: type[0], machineryDescription: f.description, quotedPrice: price, userId: user?.userId }, files)
  }, 'Posted successfully').then((ok) => ok && setTimeout(() => nav('/activity'), 800))

  return (
    <FormShell title={title} subtitle="Fill in the details and publish your listing" eyebrow="Post" heading={title}>
      <LoginGate>
        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); submit() }}>
          <div>
            <p className="label">Type of {kind === 'work' ? 'Work' : kind === 'material' ? 'Material' : 'Machinery'}</p>
            <ChipPicker options={opts} value={type} onChange={setType} multi={false} />
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {kind === 'work' && <div><label className="label">Name</label><input className="input" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></div>}
            {kind === 'work' && <div><label className="label">Number of Labours</label><input className="input" inputMode="numeric" value={f.labours} onChange={(e) => setF({ ...f, labours: e.target.value.replace(/\D/g, '') })} /></div>}
            {kind === 'machinery' && <div><label className="label">Shop Name</label><input className="input" required value={f.shopName} onChange={(e) => setF({ ...f, shopName: e.target.value })} /></div>}
            <div><label className="label">Quoted Price (₹)</label><input className="input" inputMode="decimal" required value={f.price} onChange={(e) => setF({ ...f, price: e.target.value.replace(/[^\d.]/g, '') })} /></div>
            {kind !== 'material' && <div className="md:col-span-2"><label className="label">Address</label><input className="input" required value={f.address} onChange={(e) => setF({ ...f, address: e.target.value })} /></div>}
            <div className="md:col-span-2"><label className="label">Description</label><textarea className="input min-h-28" required value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></div>
          </div>
          <Photos files={files} setFiles={setFiles} />
          {view}
          <button className="btn-yellow w-full" disabled={busy || type.length === 0}>Submit</button>
        </form>
      </LoginGate>
    </FormShell>
  )
}

export function RequestSomething() {
  const { user } = useAuth()
  const nav = useNavigate()
  const [category, setCategory] = useState('Services')
  const [sub, setSub] = useState<string[]>([])
  const [f, setF] = useState({ name: user?.userName ?? '', phone: user?.userPhone ?? '', address: '', postalCode: '', description: '' })
  const { busy, run, view } = useSubmit()
  const opts = category === 'Services' ? SERVICES : category === 'Material' ? MATERIALS.map((m) => m.name) : MACHINERIES.map((m) => m.name)

  const submit = () => run(() => api.saveOpenRequest({
    name: f.name, phone: f.phone, category, subCategory: sub[0], description: f.description,
    completeAddress: f.address, postalCode: Number(f.postalCode) || undefined, user: user ? { userId: user.userId } : undefined,
  }), 'Request submitted').then((ok) => ok && setTimeout(() => nav('/requests'), 800))

  return (
    <FormShell title="Request Something" subtitle="Tell us what you need and nearby providers will contact you" eyebrow="Open Request" heading="Request What You Need">
      <LoginGate>
        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); submit() }}>
          <div>
            <p className="label">Select Category</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {['Services', 'Material', 'Machinery'].map((c) => <Radio key={c} name="cat" value={c} checked={category === c} onChange={(v) => { setCategory(v); setSub([]) }} label={c} />)}
            </div>
          </div>
          <p className="rounded-lg bg-brand-light px-4 py-3 text-sm">You have selected <b>{category}</b>{sub[0] && <> ({sub[0]})</>}</p>
          <ChipPicker options={opts} value={sub} onChange={setSub} multi={false} />
          <div className="grid gap-5 md:grid-cols-2">
            <div><label className="label">Name</label><input className="input" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></div>
            <div><label className="label">Phone</label><input className="input" required inputMode="numeric" maxLength={10} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value.replace(/\D/g, '') })} /></div>
            <div><label className="label">PIN Code</label><input className="input" required inputMode="numeric" maxLength={6} value={f.postalCode} onChange={(e) => setF({ ...f, postalCode: e.target.value.replace(/\D/g, '') })} /></div>
            <div><label className="label">Address</label><input className="input" required value={f.address} onChange={(e) => setF({ ...f, address: e.target.value })} /></div>
            <div className="md:col-span-2"><label className="label">Description</label><textarea className="input min-h-28" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></div>
          </div>
          {view}
          <button className="btn-yellow w-full" disabled={busy || sub.length === 0}>Submit</button>
        </form>
      </LoginGate>
    </FormShell>
  )
}
