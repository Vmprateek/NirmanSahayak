import { createContext, useContext, useState, type ReactNode } from 'react'

const Ctx = createContext<{ city: string; setCity: (c: string) => void; pincode?: number; setPincode: (p?: number) => void } | null>(null)

export function LocationProvider({ children }: { children: ReactNode }) {
  const [city, setCityState] = useState(() => localStorage.getItem('ns_city') ?? 'Bengaluru')
  const [pincode, setPincodeState] = useState<number | undefined>(() => Number(localStorage.getItem('ns_pincode')) || undefined)
  const setCity = (c: string) => { localStorage.setItem('ns_city', c); setCityState(c) }
  const setPincode = (p?: number) => { if (p) localStorage.setItem('ns_pincode', String(p)); else localStorage.removeItem('ns_pincode'); setPincodeState(p) }
  return <Ctx.Provider value={{ city, setCity, pincode, setPincode }}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLocationCtx() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useLocationCtx outside LocationProvider')
  return c
}
