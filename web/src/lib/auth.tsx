import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import type { SessionUser } from './types'

interface AuthCtx {
  user: SessionUser | null
  setUser: (u: SessionUser | null) => void
  loginOpen: boolean
  openLogin: () => void
  closeLogin: () => void
}

const Ctx = createContext<AuthCtx | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<SessionUser | null>(() => {
    try { return JSON.parse(localStorage.getItem('ns_user') ?? 'null') } catch { return null }
  })
  const [loginOpen, setLoginOpen] = useState(false)
  const setUser = useCallback((u: SessionUser | null) => {
    if (u) localStorage.setItem('ns_user', JSON.stringify(u))
    else localStorage.removeItem('ns_user')
    setUserState(u)
  }, [])
  return (
    <Ctx.Provider value={{ user, setUser, loginOpen, openLogin: () => setLoginOpen(true), closeLogin: () => setLoginOpen(false) }}>
      {children}
    </Ctx.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useAuth outside AuthProvider')
  return c
}
