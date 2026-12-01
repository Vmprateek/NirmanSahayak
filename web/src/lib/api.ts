import type { Activity, ApiEnvelope, Machinery, Material, OpenRequest, Provider, SessionUser, Work } from './types'
import { mockMachinery, mockMaterials, mockProviders, mockRequests, mockWorks } from './mock'

const BASE = import.meta.env.VITE_API_BASE ?? '/api/v1'
const USE_DEMO_FALLBACK = import.meta.env.VITE_DEMO_FALLBACK !== 'false'

export class ApiError extends Error {}

type Listener = (demo: boolean) => void
const listeners = new Set<Listener>()
export const onDemoMode = (l: Listener) => {
  listeners.add(l)
  return () => { listeners.delete(l) }
}
const setDemo = (v: boolean) => listeners.forEach((l) => l(v))

function token(): string | undefined {
  try {
    return (JSON.parse(localStorage.getItem('ns_user') ?? 'null') as SessionUser | null)?.accessToken
  } catch {
    return undefined
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers)
  const t = token()
  if (t) headers.set('Authorization', `Bearer ${t}`)
  if (init.body && !(init.body instanceof FormData)) headers.set('Content-Type', 'application/json')
  const res = await fetch(`${BASE}${path}`, { ...init, headers })
  const text = await res.text()
  let body: unknown = null
  try { body = text ? JSON.parse(text) : null } catch { body = text }
  if (!res.ok) {
    const msg = (body as ApiEnvelope<unknown> | null)?.desc ?? `Request failed (${res.status})`
    throw new ApiError(msg)
  }
  setDemo(false)
  return body as T
}

const unwrap = <T,>(b: ApiEnvelope<T> | T): T =>
  b && typeof b === 'object' && 'data' in (b as object) ? (b as ApiEnvelope<T>).data : (b as T)

async function list<T>(path: string, fallback: T[]): Promise<T[]> {
  try {
    const data = unwrap(await request<ApiEnvelope<T[]>>(path))
    return Array.isArray(data) ? data : []
  } catch (e) {
    if (!USE_DEMO_FALLBACK) throw e
    setDemo(true)
    return fallback
  }
}

const qs = (p: Record<string, string | number | undefined>) => {
  const s = new URLSearchParams()
  Object.entries(p).forEach(([k, v]) => { if (v !== undefined && v !== '') s.set(k, String(v)) })
  const str = s.toString()
  return str ? `?${str}` : ''
}

const multipart = (key: string, payload: unknown, files: File[] = []) => {
  const fd = new FormData()
  fd.append(key, JSON.stringify(payload))
  files.forEach((f) => fd.append('files', f))
  return fd
}

export const api = {
  sendOtp: (userPhone: string) =>
    request<ApiEnvelope<{ userStatus?: string; message?: string }>>('/sendOtp', {
      method: 'POST', body: JSON.stringify({ userPhone }),
    }).then(unwrap),

  verifyOtp: (userPhone: string, otp: string, userStatus?: string, userName?: string) =>
    request<ApiEnvelope<SessionUser>>('/verifyOtp', {
      method: 'POST', body: JSON.stringify({ userPhone, otp, userStatus, userName }),
    }).then(unwrap),

  works: (postalCode?: number, typeOfWork?: string) =>
    list<Work>(`/findAllWorkByLocation${qs({ postalCode, typeOfWork })}`,
      mockWorks.filter((w) => !typeOfWork || w.typeOfWork?.toLowerCase().includes(typeOfWork.toLowerCase()))),
  materials: (postalCode?: number, typeOfMaterial?: string) =>
    list<Material>(`/findAllMaterialByLocation${qs({ postalCode, typeOfMaterial })}`,
      mockMaterials.filter((m) => !typeOfMaterial || m.typeOfMaterial?.toLowerCase().includes(typeOfMaterial.toLowerCase()))),
  machinery: (postalCode?: number, typeOfMachinery?: string) =>
    list<Machinery>(`/findAllMachineryByLocation${qs({ postalCode, typeOfMachinery })}`,
      mockMachinery.filter((m) => !typeOfMachinery || m.typeOfMachinery?.toLowerCase().includes(typeOfMachinery.toLowerCase()))),
  openRequests: (postalCode?: number) =>
    list<OpenRequest>(`/findAllOpenRequestByLocation${qs({ postalCode })}`, mockRequests),
  serviceProviders: (serviceName?: string, postalCode?: number, district?: string) =>
    list<Provider>(`/findByServiceNameAndLocation${qs({ serviceName, postalCode, district })}`,
      mockProviders.map((p) => ({ ...p, serviceName: serviceName ?? p.serviceName }))),
  materialVendors: (materialName?: string, postalCode?: number) =>
    list<Provider>(`/findByMaterialNameAndLocation${qs({ materialName, postalCode })}`,
      mockProviders.map((p) => ({ ...p, serviceName: materialName ?? 'Material' }))),
  machineryVendors: (machineryName?: string, postalCode?: number) =>
    list<Provider>(`/findByMachineryNameAndLocation${qs({ machineryName, postalCode })}`,
      mockProviders.map((p) => ({ ...p, serviceName: machineryName ?? 'Machinery' }))),

  activity: async (userId: number): Promise<Activity> => {
    const empty: Activity = { machinery: [], material: [], work: [], openRequests: [] }
    try {
      return { ...empty, ...unwrap(await request<ApiEnvelope<Activity>>(`/getAllActivity/${userId}`)) }
    } catch (e) {
      if (!USE_DEMO_FALLBACK) throw e
      setDemo(true)
      return { ...empty, work: mockWorks.slice(0, 4) as unknown as Record<string, unknown>[], sample: true }
    }
  },

  saveWork: (payload: Record<string, unknown>, files: File[]) =>
    request('/saveWork', { method: 'POST', body: multipart('work', payload, files) }),
  saveMaterial: (payload: Record<string, unknown>, files: File[]) =>
    request('/saveMaterial', { method: 'POST', body: multipart('material', payload, files) }),
  saveMachinery: (payload: Record<string, unknown>, files: File[]) =>
    request('/saveMachinery', { method: 'POST', body: multipart('machinery', payload, files) }),
  saveOpenRequest: (payload: Record<string, unknown>) =>
    request('/saveOpenRequest', { method: 'POST', body: JSON.stringify(payload) }),
  saveServiceProvider: (payload: Record<string, unknown>) =>
    request('/saveServiceProvider', { method: 'POST', body: JSON.stringify(payload) }),
  saveMaterialVendor: (payload: Record<string, unknown>) =>
    request('/saveMaterialVendor', { method: 'POST', body: JSON.stringify(payload) }),
  saveMachineryVendor: (payload: Record<string, unknown>) =>
    request('/saveMachineryVendor', { method: 'POST', body: JSON.stringify(payload) }),
  updateUser: (payload: Record<string, unknown>) =>
    request('/updateUser', { method: 'PUT', body: JSON.stringify(payload) }),
  deleteWork: (id: number) => request(`/deleteWork/${id}`, { method: 'DELETE' }),
  deleteMaterial: (id: number) => request(`/deleteMaterial/${id}`, { method: 'DELETE' }),
  deleteMachinery: (id: number) => request(`/deleteMachinery/${id}`, { method: 'DELETE' }),
  deleteOpenRequest: (id: number) => request(`/deleteOpenRequest/${id}`, { method: 'DELETE' }),
}
