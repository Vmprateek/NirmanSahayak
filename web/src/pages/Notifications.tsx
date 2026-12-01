import { Icon } from '@iconify/react'
import { useEffect, useState } from 'react'
import PageHero from '../components/PageHero'
import { api } from '../lib/api'
import type { OpenRequest } from '../lib/types'

export default function Notifications() {
  const [items, setItems] = useState<OpenRequest[]>([])
  useEffect(() => { api.openRequests().then((r) => setItems(r.slice(0, 6))) }, [])
  return (
    <>
      <PageHero title="Notifications" subtitle="Latest open requests near you" crumbs={[{ label: 'Notifications' }]} />
      <section className="container-page max-w-3xl py-16">
        {items.length === 0 ? (
          <div className="py-16 text-center text-muted"><Icon icon="mdi:bell-off-outline" width={48} className="mx-auto text-brand" /><p className="mt-3">No notifications yet</p></div>
        ) : (
          <ul className="space-y-4">
            {items.map((n, k) => (
              <li key={k} className="flex items-start gap-4 rounded-xl bg-card p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-light text-brand-dark"><Icon icon="mdi:bell-ring-outline" width={22} /></span>
                <div>
                  <p className="font-medium">{n.name} requested <span className="text-brand-dark">{n.subCategory ?? n.category}</span></p>
                  <p className="mt-1 text-sm text-muted">{n.completeAddress}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}
