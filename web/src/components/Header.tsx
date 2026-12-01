import { Icon } from '@iconify/react'
import { useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/auth'
import { CITIES } from '../lib/data'
import { useLocationCtx } from '../lib/location'

const FIND = [
  { to: '/work', label: 'Work' },
  { to: '/materials', label: 'Materials' },
  { to: '/machinery', label: 'Machineries' },
  { to: '/services', label: 'Services' },
  { to: '/requests', label: 'Open Requests' },
]

export function LocationSelect({ dark = false }: { dark?: boolean }) {
  const { city, setCity, pincode, setPincode } = useLocationCtx()
  const [pin, setPin] = useState(pincode ? String(pincode) : '')
  const onPin = (v: string) => {
    const digits = v.replace(/\D/g, '').slice(0, 6)
    setPin(digits)
    if (digits.length === 6) setPincode(Number(digits))
    else if (!digits) setPincode(undefined)
  }
  return (
    <label className={`flex items-center gap-1 text-sm ${dark ? 'text-navy' : 'text-white'}`}>
      <Icon icon="mdi:map-marker-outline" className="text-brand" width={18} />
      <select
        aria-label="Location"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="cursor-pointer bg-transparent outline-none [&>option]:text-navy"
      >
        {CITIES.map((c) => <option key={c}>{c}</option>)}
      </select>
      <input
        aria-label="PIN code"
        inputMode="numeric"
        placeholder="PIN"
        value={pin}
        onChange={(e) => onPin(e.target.value)}
        className={`ml-1 w-16 border-b bg-transparent text-sm outline-none ${dark ? 'border-navy/40 placeholder:text-navy/50' : 'border-white/50 placeholder:text-white/60'}`}
      />
    </label>
  )
}

export default function Header({ showSearch = true }: { showSearch?: boolean }) {
  const { user, openLogin, setUser } = useAuth()
  const [menu, setMenu] = useState(false)
  const [findOpen, setFindOpen] = useState(false)
  const findPointer = useRef('')
  const [q, setQ] = useState('')
  const nav = useNavigate()

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `font-poppins text-[15px] hover:text-brand ${isActive ? 'text-brand' : 'text-white'}`

  return (
    <header className="absolute inset-x-0 top-0 z-30 border-b border-white/20">
      <div className="container-page flex h-[94px] items-center gap-4 sm:gap-8">
        <Link to="/" className="shrink-0">
          <img src="/assets/logo.png" alt="Nirman Sahayak" className="h-[60px] w-[80px] object-contain sm:h-[84px] sm:w-[111px]" />
        </Link>
        <nav className="ml-auto flex items-center gap-4 sm:gap-9">
          <NavLink to="/" end className={(a) => `${linkCls(a)} hidden sm:inline`}>Home</NavLink>
          <NavLink to="/about" className={linkCls}>About Us</NavLink>
          <div className="relative" onMouseLeave={() => setFindOpen(false)}>
            <button
              className="flex items-center gap-1 text-[15px] text-white hover:text-brand"
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') setFindOpen(true) }}
              onPointerDown={(e) => { findPointer.current = e.pointerType }}
              onClick={() => {
                const mouse = findPointer.current === 'mouse'
                findPointer.current = ''
                setFindOpen((v) => mouse || !v)
              }}
            >
              Find <Icon icon="mdi:chevron-down" />
            </button>
            {findOpen && (
              <div className="absolute left-0 top-full w-48 pt-2">
                <div className="overflow-hidden rounded-lg bg-white py-2 shadow-xl">
                  {FIND.map((f) => (
                    <Link key={f.to} to={f.to} onClick={() => setFindOpen(false)}
                      className="block px-4 py-2 text-sm text-navy hover:bg-brand-light">{f.label}</Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>
        {showSearch && (
          <form
            onSubmit={(e) => { e.preventDefault(); nav(`/search?q=${encodeURIComponent(q)}`) }}
            className="hidden items-center gap-3 rounded-lg bg-white/90 px-3 py-2 lg:flex"
          >
            <LocationSelect dark />
            <span className="h-5 w-px bg-gray-300" />
            <Icon icon="mdi:magnify" className="text-brand" width={18} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search..."
              className="w-36 bg-transparent text-sm text-navy outline-none placeholder:text-muted" />
          </form>
        )}
        {user ? (
          <div className="relative flex items-center gap-4">
            <Link to="/notifications" aria-label="Notifications" className="text-white hover:text-brand">
              <Icon icon="mdi:bell-outline" width={24} />
            </Link>
            <button onClick={() => setMenu((v) => !v)} className="flex items-center gap-2 text-white">
              <img src={user.profileImageUrl || '/assets/avatar.png'} alt="" className="h-10 w-10 rounded-full border-2 border-brand object-cover" />
              <Icon icon="mdi:chevron-down" />
            </button>
            {menu && (
              <div className="absolute right-0 top-12 w-48 overflow-hidden rounded-lg bg-white py-2 shadow-xl" onMouseLeave={() => setMenu(false)}>
                <p className="truncate px-4 pb-2 text-xs text-muted">{user.userName || user.userPhone}</p>
                {[['/profile', 'Profile'], ['/activity', 'My Activity'], ['/offer', 'Post Something'], ['/request', 'Request Something']].map(([to, l]) => (
                  <Link key={to} to={to} onClick={() => setMenu(false)} className="block px-4 py-2 text-sm hover:bg-brand-light">{l}</Link>
                ))}
                <button onClick={() => { setUser(null); setMenu(false); nav('/') }} className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50">Logout</button>
              </div>
            )}
          </div>
        ) : (
          <button onClick={openLogin} className="shrink-0 whitespace-nowrap rounded-lg bg-brand px-3 py-2.5 text-sm font-medium text-navy hover:bg-brand-dark sm:px-5">
            Login / Sign Up
          </button>
        )}
      </div>
    </header>
  )
}
