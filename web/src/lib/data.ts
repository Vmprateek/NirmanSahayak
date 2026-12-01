export const CITIES = ['Bengaluru', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata']

export const SERVICES = [
  'Electrician', 'Labour', 'Plumber', 'Carpenter', 'Painter', 'Tile Setter',
  'Construction Worker', 'Flooring Installer', 'Engineers',
]

export const WORK_CATEGORIES = [
  { name: 'Airport Construction', icon: 'cat-airport-construction' },
  { name: 'Water Supply', icon: 'cat-water-supply' },
  { name: 'Tunnel', icon: 'cat-tunnel' },
  { name: 'Irrigation Projects', icon: 'cat-irrigation-projects' },
  { name: 'Road', icon: 'cat-road' },
  { name: 'Commercial Buildings', icon: 'cat-commercial-buildings' },
  { name: 'High Transmission Line Construction', icon: 'cat-high-transmission-line-construction' },
  { name: 'Electrical Works', icon: 'cat-electrical-works' },
  { name: 'Railway Lines', icon: 'cat-railway-lines' },
  { name: 'Harbour', icon: 'cat-harbour' },
  { name: 'Docks', icon: 'cat-docks' },
  { name: 'Canals', icon: 'cat-canals' },
  { name: 'Residential Building', icon: 'cat-residential-building' },
  { name: 'Bridge', icon: 'cat-bridge' },
  { name: 'Industrial Building', icon: 'cat-industrial-building' },
]

export const FIND_SERVICES = [
  { name: 'Industrial Building', icon: 'ic-industrial-building' },
  { name: 'Residential Building', icon: 'ic-residential-building' },
  { name: 'Road', icon: 'ic-road' },
  { name: 'Electrical Works', icon: 'ic-electrical-works' },
  { name: 'Carpenter', icon: 'ic-carpenter' },
  { name: 'Surveyor', icon: 'ic-surveyor' },
  { name: 'Painter', icon: 'ic-painter' },
  { name: 'Insurance', icon: 'ic-insurance' },
]

export const MATERIALS = [
  { name: 'Bricks', icon: 'ic-bricks-2' },
  { name: 'Electricals', icon: 'ic-electricals' },
  { name: 'Sand', icon: 'ic-sand' },
  { name: 'Blocks', icon: 'ic-blocks' },
  { name: 'Plant', icon: 'ic-plant' },
  { name: 'Wood', icon: 'ic-wood' },
  { name: 'Paints', icon: 'ic-paints' },
  { name: 'Plumbing', icon: 'ic-plumbing' },
]

export const MACHINERIES = [
  { name: 'Scraper', icon: 'ic-scraper' },
  { name: 'Grader', icon: 'ic-grader' },
  { name: 'Loader', icon: 'ic-loader' },
  { name: 'Automobiles', icon: 'ic-automobiles' },
  { name: 'Trencher', icon: 'ic-trencher' },
  { name: 'Survey Equipment', icon: 'ic-survey-equipment' },
  { name: 'Crusher', icon: 'ic-crusher' },
  { name: 'Trailer', icon: 'ic-trailer' },
]

export const asset = (name: string, ext = 'png') => `/assets/${name}.${ext}`
export const WORK_PHOTOS = Array.from({ length: 8 }, (_, i) => `/assets/work-${i + 1}.jpg`)
export const GALLERY = ['/assets/gallery-4.jpg', '/assets/gallery-5.jpg', '/assets/gallery-6.jpg']
