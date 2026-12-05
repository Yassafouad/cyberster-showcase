export interface PaintOption {
  id: string
  name: string
  finish: 'Standard' | 'Metallic' | 'Tri-coat' | 'Premium'
  swatch: string
  price: number
  /** Photo id in PHOTOS showing a real car in (or close to) this colour */
  photo: string
  description: string
}

export interface TrimOption {
  id: 'trophy' | 'gt'
  name: string
  badge: string
  drive: string
  motors: string
  powerKw: number
  powerPs: number
  torqueNm: number
  rangeKm: number
  zeroTo100: number
  topSpeedKmh: number
  weightKg: number
  wheels: string
  price: number
  description: string
}

/** Only colours we have a real, licensed photograph for are offered on the page. */
export const PAINTS: PaintOption[] = [
  {
    id: 'diamond-red',
    name: 'Diamond Red',
    finish: 'Tri-coat',
    swatch: '#8f0e18',
    price: 1000,
    photo: 'paint-red',
    description: 'A deep tri-coat red that moves between crimson and oxblood as the light changes.',
  },
  {
    id: 'inca-yellow',
    name: 'Inca Yellow',
    finish: 'Premium',
    swatch: '#d9a514',
    price: 750,
    photo: 'paint-yellow',
    description: 'A saturated solar yellow. Paired here with the black electric soft top.',
  },
  {
    id: 'cosmic-silver',
    name: 'Cosmic Silver',
    finish: 'Metallic',
    swatch: '#a4a8aa',
    price: 750,
    photo: 'paint-silver',
    description: 'Fine metallic flake in a cool silver base. Crisp highlights along the shoulder line.',
  },
  {
    id: 'andes-grey',
    name: 'Andes Grey',
    finish: 'Metallic',
    swatch: '#4f5457',
    price: 750,
    photo: 'paint-grey',
    description: 'A mineral graphite grey with a technical, understated character.',
  },
]

export const TRIMS: TrimOption[] = [
  {
    id: 'trophy',
    name: 'Cyberster Trophy',
    badge: 'Trophy',
    drive: 'Rear-wheel drive',
    motors: 'Single motor',
    powerKw: 250,
    powerPs: 340,
    torqueNm: 475,
    rangeKm: 507,
    zeroTo100: 5.0,
    topSpeedKmh: 195,
    weightKg: 1885,
    wheels: '19" Lightning alloys',
    price: 55245,
    description: 'A single rear-mounted motor, rear-wheel drive and the longest range of the two.',
  },
  {
    id: 'gt',
    name: 'Cyberster GT',
    badge: 'GT',
    drive: 'All-wheel drive',
    motors: 'Dual motor',
    powerKw: 375,
    powerPs: 510,
    torqueNm: 725,
    rangeKm: 443,
    zeroTo100: 3.2,
    topSpeedKmh: 200,
    weightKg: 1985,
    wheels: '20" Jetstream alloys',
    price: 60245,
    description: 'A second motor on the front axle, all-wheel drive and 510 PS.',
  },
]

export const SPEC_GROUPS = [
  {
    title: 'Performance',
    rows: [
      ['Maximum power', '250 kW / 340 PS', '375 kW / 510 PS'],
      ['Maximum torque', '475 Nm', '725 Nm'],
      ['0–100 km/h', '5.0 s', '3.2 s'],
      ['Top speed', '195 km/h', '200 km/h'],
      ['Drive', 'Rear-wheel drive', 'All-wheel drive'],
    ],
  },
  {
    title: 'Battery & range',
    rows: [
      ['Battery (nominal)', '77 kWh', '77 kWh'],
      ['Usable capacity', '74.4 kWh', '74.4 kWh'],
      ['WLTP combined range', '507 km', '443 km'],
      ['WLTP city range', '640 km', '545 km'],
      ['DC rapid charge 10–80%', '38 min', '38 min'],
      ['Maximum DC charge', '144 kW', '144 kW'],
    ],
  },
  {
    title: 'Dimensions',
    rows: [
      ['Length', '4,535 mm', '4,535 mm'],
      ['Width (excluding mirrors)', '1,913 mm', '1,913 mm'],
      ['Height', '1,329 mm', '1,329 mm'],
      ['Wheelbase', '2,690 mm', '2,690 mm'],
      ['Kerb weight', '1,885 kg', '1,985 kg'],
      ['Boot capacity', '249 L', '249 L'],
    ],
  },
]

export const formatPrice = (value: number) =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    maximumFractionDigits: 0,
  }).format(value)

export const findTrim = (id: string) => TRIMS.find((trim) => trim.id === id) ?? TRIMS[0]
export const findPaint = (id: string) => PAINTS.find((paint) => paint.id === id) ?? PAINTS[0]
