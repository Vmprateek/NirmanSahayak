import { Icon } from '@iconify/react'
import { Fragment } from 'react'
import { Link } from 'react-router-dom'

interface Props {
  title: string
  subtitle?: string
  image?: string
  crumbs?: { label: string; to?: string }[]
}

export default function PageHero({ title, subtitle, image = '/assets/hero-inner.jpg', crumbs }: Props) {
  return (
    <section className="relative h-[361px] overflow-hidden border-b-[14px] border-brand">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/30" />
      <div className="container-page relative flex h-full flex-col justify-center pt-20">
        {crumbs && (
          <nav className="mb-3 flex items-center gap-2 text-sm text-white/80">
            <Link to="/" className="hover:text-brand">Home</Link>
            {crumbs.map((c) => (
              <Fragment key={c.label}>
                <Icon icon="mdi:chevron-right" />
                {c.to ? <Link to={c.to} className="hover:text-brand">{c.label}</Link> : <span className="text-brand">{c.label}</span>}
              </Fragment>
            ))}
          </nav>
        )}
        <h1 className="font-inter text-[32px] font-bold text-white md:text-[40px]">{title}</h1>
        {subtitle && <p className="mt-3 max-w-xl text-white/85">{subtitle}</p>}
      </div>
    </section>
  )
}
