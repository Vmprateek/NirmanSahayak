import type { Machinery, Material, OpenRequest, Work } from './types'

export type Kind = 'work' | 'materials' | 'machinery' | 'requests'

export interface Listing {
  kind: Kind
  id?: number
  title: string
  category?: string
  description?: string
  price?: number
  unit: string
  images: string[]
  ownerName?: string
  phone?: string
  email?: string
  avatar?: string
  address?: string
  extra: { label: string; value?: string | number }[]
}

const addr = (...p: (string | number | undefined)[]) => p.filter(Boolean).join(', ')

export const fromWork = (w: Work): Listing => ({
  kind: 'work', id: w.workId, title: w.name ?? w.userName ?? 'Work', category: w.typeOfWork,
  description: w.workDescription, price: w.quotedPrice, unit: 'day', images: w.workImageUrl ?? [],
  ownerName: w.userName ?? w.name, phone: w.userPhone, email: w.userEmail,
  address: addr(w.completeAddress, w.district, w.state, w.postalCode),
  extra: [{ label: 'Number of Labours', value: w.noOfLabours }],
})

export const fromMaterial = (m: Material): Listing => ({
  kind: 'materials', id: m.materialId, title: m.shopName ?? m.userName ?? 'Material', category: m.typeOfMaterial,
  description: m.materialDescription, price: m.quotedPrice, unit: 'unit', images: m.materialImageUrl ?? [],
  ownerName: m.userName, phone: m.userPhone, email: m.userEmail, avatar: m.profileImageUrl,
  address: m.shopAddress, extra: [{ label: 'Shop Name', value: m.shopName }],
})

export const fromMachinery = (m: Machinery): Listing => ({
  kind: 'machinery', id: m.machineryId, title: m.shopName ?? m.userName ?? 'Machinery', category: m.typeOfMachinery,
  description: m.machineryDescription, price: m.quotedPrice, unit: 'hour', images: m.machineryImageUrl ?? [],
  ownerName: m.userName, phone: m.userPhone, email: m.userEmail, avatar: m.profileImageUrl,
  address: m.shopAddress, extra: [{ label: 'Shop Name', value: m.shopName }],
})

export const fromRequest = (r: OpenRequest): Listing => ({
  kind: 'requests', id: r.openRequestId, title: r.name ?? 'Request', category: r.subCategory ? `${r.category} (${r.subCategory})` : r.category,
  description: r.description, unit: '', images: [], ownerName: r.name, phone: r.phone,
  address: addr(r.completeAddress, r.district, r.state, r.postalCode),
  extra: [{ label: 'Category', value: r.category }, { label: 'Sub Category', value: r.subCategory }],
})

export const KIND_META: Record<Kind, { title: string; label: string; categoryLabel: string; image: string }> = {
  work: { title: 'Work Information Summary', label: 'Work', categoryLabel: 'Type of Work', image: '/assets/hero-inner.jpg' },
  materials: { title: 'Material Information Summary', label: 'Materials', categoryLabel: 'Type of Material', image: '/assets/hero-inner.jpg' },
  machinery: { title: 'Machinery Information Summary', label: 'Machinery', categoryLabel: 'Type of Machinery', image: '/assets/hero-inner.jpg' },
  requests: { title: 'Request Something Information Summary', label: 'Open Requests', categoryLabel: 'Category Selected', image: '/assets/hero-inner.jpg' },
}
