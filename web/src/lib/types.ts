export interface ApiEnvelope<T> {
  code?: string
  status?: string
  desc?: string
  error?: string
  data: T
}

export interface Work {
  workId?: number
  name?: string
  typeOfWork?: string
  workDescription?: string
  completeAddress?: string
  noOfLabours?: number
  quotedPrice?: number
  postedDateTime?: string
  district?: string
  state?: string
  postalCode?: number
  userId?: number
  userName?: string
  userPhone?: string
  userEmail?: string
  workImageUrl?: string[]
}

export interface Material {
  materialId?: number
  typeOfMaterial?: string
  materialDescription?: string
  quotedPrice?: number
  userId?: number
  userName?: string
  userPhone?: string
  userEmail?: string
  profileImageUrl?: string
  shopName?: string
  shopAddress?: string
  materialImageUrl?: string[]
}

export interface Machinery {
  machineryId?: number
  typeOfMachinery?: string
  machineryDescription?: string
  quotedPrice?: number
  userName?: string
  userPhone?: string
  userEmail?: string
  profileImageUrl?: string
  shopName?: string
  shopAddress?: string
  machineryImageUrl?: string[]
}

export interface OpenRequest {
  openRequestId?: number
  name?: string
  category?: string
  subCategory?: string
  description?: string
  phone?: string
  completeAddress?: string
  district?: string
  state?: string
  postalCode?: number
  postedDateTime?: string
}

export interface Provider {
  serviceName?: string
  materialName?: string
  machineryName?: string
  shopName?: string
  completeAddress?: string
  district?: string
  state?: string
  postalCode?: number
  userName?: string
  userPhone?: string
  userEmail?: string
  profileImageUrl?: string
  experience?: string
  deliveredProjects?: string
  ongoingProjects?: string
  rating?: number
}

export interface SessionUser {
  userId: number
  userName?: string
  userPhone: string
  userEmail?: string
  profileImageUrl?: string
  accessToken: string
}

export interface Activity {
  machinery: Record<string, unknown>[]
  material: Record<string, unknown>[]
  work: Record<string, unknown>[]
  openRequests: Record<string, unknown>[]
  sample?: boolean
}
