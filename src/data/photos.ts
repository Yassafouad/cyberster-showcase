export interface Photo {
  id: string
  alt: string
  /** Largest available width shipped in /public/photos */
  hasLarge: boolean
  title: string
  page: string
  author: string
  license: string
  licenseUrl: string
}

export const PHOTOS: Record<string, Photo> = {
  'hero-red': {
    id: 'hero-red',
    alt: "Red MG Cyberster roadster on a display stand, front three-quarter view",
    hasLarge: true,
    title: "2023 MG Cyberstar.jpg",
    page: "https://commons.wikimedia.org/wiki/File:2023_MG_Cyberstar.jpg",
    author: "Calreyn88",
    license: "CC0 1.0 (public domain)",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
  'paint-red': {
    id: 'paint-red',
    alt: "Red MG Cyberster parked outdoors, front three-quarter view",
    hasLarge: true,
    title: "MG Cyberster 005 (cropped).jpg",
    page: "https://commons.wikimedia.org/wiki/File:MG_Cyberster_005_(cropped).jpg",
    author: "JustAnotherCarDesigner",
    license: "CC0 1.0 (public domain)",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
  'paint-yellow': {
    id: 'paint-yellow',
    alt: "Yellow MG Cyberster parked on a city street with its black soft top up",
    hasLarge: true,
    title: "MG Cyberster IMG 3473 (cropped).jpg",
    page: "https://commons.wikimedia.org/wiki/File:MG_Cyberster_IMG_3473_(cropped).jpg",
    author: "Alexander Migl",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  'paint-silver': {
    id: 'paint-silver',
    alt: "Silver MG Cyberster parked outdoors, front three-quarter view",
    hasLarge: true,
    title: "2024 MG Cyberster 4.jpg",
    page: "https://commons.wikimedia.org/wiki/File:2024_MG_Cyberster_4.jpg",
    author: "Calreyn88",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  'paint-grey': {
    id: 'paint-grey',
    alt: "Dark grey MG Cyberster in a showroom, front three-quarter view",
    hasLarge: true,
    title: "MG Cyberster, 2026 (5).jpg",
    page: "https://commons.wikimedia.org/wiki/File:MG_Cyberster,_2026_(5).jpg",
    author: "Ssu",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  'doors': {
    id: 'doors',
    alt: "Red MG Cyberster with both electric scissor doors raised",
    hasLarge: true,
    title: "MG Cyberster in Adelaide, Australia - 02.jpg",
    page: "https://commons.wikimedia.org/wiki/File:MG_Cyberster_in_Adelaide,_Australia_-_02.jpg",
    author: "Pangalau",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  'rear-silver': {
    id: 'rear-silver',
    alt: "Silver MG Cyberster from the rear three-quarter, showing the full-width arrow tail lights",
    hasLarge: true,
    title: "2024 MG Cyberster Rear.jpg",
    page: "https://commons.wikimedia.org/wiki/File:2024_MG_Cyberster_Rear.jpg",
    author: "MrWalkr",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  'profile-grey': {
    id: 'profile-grey',
    alt: "Grey MG Cyberster in profile inside a showroom",
    hasLarge: true,
    title: "MG Cyberster, 2026 (4).jpg",
    page: "https://commons.wikimedia.org/wiki/File:MG_Cyberster,_2026_(4).jpg",
    author: "Ssu",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  'cockpit': {
    id: 'cockpit',
    alt: "MG Cyberster cockpit with wraparound screens and red upholstery",
    hasLarge: true,
    title: "MG Cyberster IAA 2023 1X7A0266.jpg",
    page: "https://commons.wikimedia.org/wiki/File:MG_Cyberster_IAA_2023_1X7A0266.jpg",
    author: "Alexander-93",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  'seats': {
    id: 'seats',
    alt: "MG Cyberster sports seats in grey and orange-red leather",
    hasLarge: true,
    title: "MG Cyberster, 2026 (2).jpg",
    page: "https://commons.wikimedia.org/wiki/File:MG_Cyberster,_2026_(2).jpg",
    author: "Ssu",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  'steering': {
    id: 'steering',
    alt: "MG Cyberster steering wheel and digital instrument display",
    hasLarge: true,
    title: "Auto 2025, Zurich (20251029-P1074578).jpg",
    page: "https://commons.wikimedia.org/wiki/File:Auto_2025,_Zurich_(20251029-P1074578).jpg",
    author: "Matti Blume",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  'show-grey': {
    id: 'show-grey',
    alt: "Grey MG Cyberster with roof down on a motor show stand under blue light",
    hasLarge: true,
    title: "MG Cyberster, Auto 2024, Zurich (PANA0282).jpg",
    page: "https://commons.wikimedia.org/wiki/File:MG_Cyberster,_Auto_2024,_Zurich_(PANA0282).jpg",
    author: "Matti Blume",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  'rear-red': {
    id: 'rear-red',
    alt: "Red MG Cyberster from the rear three-quarter with the soft top up",
    hasLarge: false,
    title: "MG Cyberster IMG02.jpg",
    page: "https://commons.wikimedia.org/wiki/File:MG_Cyberster_IMG02.jpg",
    author: "Michaelwilsherejr",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  'closing-grey': {
    id: 'closing-grey',
    alt: "Grey MG Cyberster with a red soft top, front three-quarter view",
    hasLarge: true,
    title: "MG Cyberster autoMOBIL Tübingen 2025 DSC 2753 (cropped).jpg",
    page: "https://commons.wikimedia.org/wiki/File:MG_Cyberster_autoMOBIL_T%C3%BCbingen_2025_DSC_2753_(cropped).jpg",
    author: "Alexander Migl",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
}

export const photoSrc = (id: string, width: 1280 | 1920 = 1280) => `/photos/${id}-${width}.jpg`

export const photoSrcSet = (photo: Photo) =>
  photo.hasLarge ? `${photoSrc(photo.id, 1280)} 1280w, ${photoSrc(photo.id, 1920)} 1920w` : `${photoSrc(photo.id, 1280)} 1080w`
