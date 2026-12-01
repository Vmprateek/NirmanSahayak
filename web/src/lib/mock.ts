import type { Machinery, Material, OpenRequest, Provider, Work } from './types'
import { WORK_PHOTOS } from './data'

const photos = (i: number) => [WORK_PHOTOS[i % 8], WORK_PHOTOS[(i + 1) % 8], WORK_PHOTOS[(i + 2) % 8]]
const names = ['Murali Krishna', 'Raju', 'Anil Kumar', 'Suresh', 'Prakash', 'Mahesh']
const types = ['Electrical Work', 'Painting Work', 'Plumbing Work', 'Carpentry Work', 'Tile Work', 'Masonry Work']

export const mockWorks: Work[] = names.map((n, i) => ({
  workId: i + 1,
  name: n,
  typeOfWork: types[i],
  workDescription: 'Need experienced workers to complete the job within the given time frame. Materials will be provided on site.',
  completeAddress: '2nd Cross, HSR Layout, Bengaluru, Karnataka 560102',
  noOfLabours: 3 + i,
  quotedPrice: 500 + i * 50,
  userName: n,
  userPhone: '98765432' + String(10 + i),
  userEmail: `${n.split(' ')[0].toLowerCase()}@gmail.com`,
  workImageUrl: photos(i),
}))

export const mockMaterials: Material[] = ['Cement', 'Bricks', 'Sand', 'Paints', 'Steel', 'Wood'].map((m, i) => ({
  materialId: i + 1,
  typeOfMaterial: m,
  materialDescription: `Good quality ${m.toLowerCase()} available in bulk with doorstep delivery.`,
  quotedPrice: 350 + i * 40,
  userName: names[i],
  userPhone: '98765432' + String(20 + i),
  userEmail: `${names[i].split(' ')[0].toLowerCase()}@gmail.com`,
  shopName: `${names[i].split(' ')[0]} Traders`,
  shopAddress: 'Electronic City, Bengaluru, Karnataka 560100',
  materialImageUrl: photos(i + 3),
}))

export const mockMachinery: Machinery[] = ['JCB', 'Loader', 'Crane', 'Grader', 'Trencher', 'Crusher'].map((m, i) => ({
  machineryId: i + 1,
  typeOfMachinery: m,
  machineryDescription: `${m} available on hourly and daily rent with an experienced operator.`,
  quotedPrice: 1200 + i * 100,
  userName: names[i],
  userPhone: '98765432' + String(30 + i),
  userEmail: `${names[i].split(' ')[0].toLowerCase()}@gmail.com`,
  shopName: `${names[i].split(' ')[0]} Earth Movers`,
  shopAddress: 'Whitefield, Bengaluru, Karnataka 560066',
  machineryImageUrl: photos(i + 5),
}))

export const mockRequests: OpenRequest[] = [
  ['Services', 'Electrician'], ['Material', 'Cement'], ['Machinery', 'JCB'],
  ['Services', 'Plumber'], ['Material', 'Bricks'], ['Machinery', 'Loader'],
].map(([c, s], i) => ({
  openRequestId: i + 1,
  name: names[i],
  category: c,
  subCategory: s,
  description: `Looking for ${s.toLowerCase()} near my location at the earliest.`,
  phone: '98765432' + String(40 + i),
  completeAddress: 'Koramangala, Bengaluru, Karnataka 560034',
}))

export const mockProviders: Provider[] = [
  'Nithin Kumar', 'Ramesh', 'Sanjay', 'Vikram', 'Arjun', 'Kiran', 'Deepak', 'Ganesh', 'Harish',
].map((n, i) => ({
  serviceName: 'Carpenter',
  shopName: `${n.split(' ')[0]} Works`,
  completeAddress: 'Jayanagar, Bengaluru, Karnataka 560041',
  district: 'Bengaluru',
  userName: n,
  userPhone: '98765432' + String(50 + i),
  userEmail: `${n.split(' ')[0].toLowerCase()}@gmail.com`,
  experience: String(5 + i),
  deliveredProjects: String(20 + i * 3),
  ongoingProjects: String(1 + (i % 3)),
  rating: 4,
}))
