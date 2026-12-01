import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Footer from './Footer'
import Header from './Header'
import LoginModal from './LoginModal'
import { DemoBanner } from './ui'

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <div className="flex min-h-screen flex-col">
      <Header showSearch={pathname !== '/'} />
      <main className="flex-1"><Outlet /></main>
      <Footer />
      <LoginModal />
      <DemoBanner />
    </div>
  )
}
