import type { City, CityId, Destination, DestinationId } from './types';

/**
 * Destination registry.
 *
 * Adding a destination = adding one entry here (+ its cities and content).
 * No screen knows about Dubai or Bali directly: everything reads from this
 * registry, so IRLY Thailand or IRLY London ship without touching the UI.
 */
export const DESTINATIONS: Record<DestinationId, Destination> = {
  emirates: {
    id: 'emirates',
    name: 'IRLY Emirates',
    shortName: 'Emirates',
    flag: '🇦🇪',
    country: 'United Arab Emirates',
    tagline: 'Dubai, Abu Dhabi & UAE',
    status: 'live',
    light: 'dubai',
    photo: 'emirates',
    cities: ['dubai', 'abudhabi', 'sharjah', 'ajman', 'rak', 'fujairah', 'uaq'],
    defaultCity: 'dubai',
  },
  bali: {
    id: 'bali',
    name: 'IRLY Bali',
    shortName: 'Bali',
    flag: '🇮🇩',
    country: 'Indonesia',
    tagline: 'Discover, connect & belong in Bali',
    status: 'live',
    light: 'bali',
    photo: 'bali',
    cities: ['bali'],
    defaultCity: 'bali',
  },
  thailand: {
    id: 'thailand',
    name: 'IRLY Thailand',
    shortName: 'Thailand',
    flag: '🇹🇭',
    country: 'Thailand',
    tagline: 'Bangkok, Phuket & the islands',
    status: 'live',
    light: 'thailand',
    photo: 'thailand',
    cities: ['bangkok', 'phuket', 'pattaya', 'chiangmai', 'kohsamui', 'huahin', 'kohphangan', 'krabi', 'kohtao'],
    defaultCity: 'bangkok',
  },
  singapore: {
    id: 'singapore',
    name: 'IRLY Singapore',
    shortName: 'Singapore',
    flag: '🇸🇬',
    country: 'Singapore',
    tagline: 'The garden city',
    status: 'soon',
    light: 'singapore',
    photo: 'singapore',
    cities: [],
  },
  london: {
    id: 'london',
    name: 'IRLY London',
    shortName: 'London',
    flag: '🇬🇧',
    country: 'United Kingdom',
    tagline: 'Thirty-two boroughs, one circle',
    status: 'soon',
    light: 'london',
    photo: 'london',
    cities: [],
  },
  paris: {
    id: 'paris',
    name: 'IRLY Paris',
    shortName: 'Paris',
    flag: '🇫🇷',
    country: 'France',
    tagline: 'Twenty arrondissements, real life',
    status: 'soon',
    light: 'paris',
    photo: 'paris',
    cities: [],
  },
};

/**
 * A destination marked soon can still be opened for a preview on the web
 * (localStorage 'irly-preview' lists destination ids), so the end-to-end
 * tests keep exercising its screens while users cannot choose it.
 */
function previewed(): string[] {
  try {
    return (globalThis.localStorage?.getItem('irly-preview') ?? '').split(',');
  } catch {
    return [];
  }
}
const PREVIEW = previewed();

/** Whether people can choose this destination (live, or previewed). */
export function destinationOpen(id: DestinationId | null | undefined): boolean {
  return !!id && (DESTINATIONS[id].status === 'live' || PREVIEW.includes(id));
}

/** Whether a city belongs to a destination people can choose. */
export function cityOpen(id: CityId | null | undefined): boolean {
  return !!id && destinationOpen(CITIES[id]?.destinationId);
}

export const LIVE_DESTINATIONS: DestinationId[] = (['emirates', 'bali', 'thailand'] as DestinationId[]).filter(destinationOpen);
export const UPCOMING_DESTINATIONS: DestinationId[] = (
  ['bali', 'thailand', 'singapore', 'london', 'paris'] as DestinationId[]
).filter((d) => !destinationOpen(d));

const EMIRATES_SERVICES: City['serviceCategories'] = [
  'housing',
  'car',
  'relocation',
  'visa',
  'setup',
  'realestate',
  'pros',
  'moving',
  'cleaning',
  'maintenance',
];

const EMIRATES_BUSINESS: City['businessTopics'] = [
  'setup',
  'visa',
  'networking',
  'professionals',
  'founders',
  'freelancers',
  'companies',
];

const CITY_SECTIONS: City['homeSections'] = [
  'forYou',
  'nearby',
  'meet',
  'activities',
  'events',
  'places',
  'services',
  'communities',
  'discover',
];

/**
 * IRLY Thailand's cities: the same sections as the Emirates, in Thai time
 * (UTC+7) and baht. Their stats start at zero and are never shown as
 * counters (no invented numbers): real communities, activities and events
 * come from the server.
 */
function thaiCity(
  id: import('./types').ThaiCityId,
  name: string,
  region: string,
  coordinates: string,
  areas: City['areas'],
  options: { coastal: boolean; map: City['map']; photo: City['photo'] },
): City {
  return {
    id, name, region, coordinates, areas, destinationId: 'thailand',
    tagline: areas.slice(0, 3).map((a) => a.name).join(' · '),
    utcOffset: 7, currency: 'THB', light: 'thailand', photo: options.photo,
    launch: true, temperature: 30, map: options.map,
    stats: { communities: 0, activities: 0, events: 0 },
    homeSections: ['forYou', 'nearby', 'meet', 'activities', 'events', 'places', 'communities', 'business', 'discover'],
    // Muay Thai is boxing; diving and snorkelling, swimming; hikes in the hills.
    activityKinds: options.coastal
      ? ['beach', 'boxing', 'swimming', 'kayak', 'yoga', 'gym', 'padel', 'football', 'running', 'networking']
      : ['boxing', 'hiking', 'yoga', 'gym', 'padel', 'football', 'running', 'cycling', 'networking'],
    serviceCategories: ['housing', 'relocation', 'visa', 'coworking', 'transport', 'local'],
    businessTopics: ['visa', 'setup', 'networking', 'founders', 'freelancers'],
    discoverTitle: name,
  };
}

export const CITIES: Record<CityId, City> = {
  dubai: {
    id: 'dubai',
    destinationId: 'emirates',
    name: 'Dubai',
    region: 'Emirate of Dubai',
    tagline: 'Where 200 nationalities meet',
    utcOffset: 4,
    light: 'dubai',
    photo: 'dubai',
    launch: true,
    coordinates: '25.20° N · 55.27° E',
    currency: 'AED',
    temperature: 34,
    stats: { communities: 148, activities: 320, events: 86 },
    map: 'dubai',
    areas: [
      { id: 'deira', name: 'Deira', point: { x: 0.93, y: 0.27 } },
      { id: 'burdubai', name: 'Bur Dubai', point: { x: 0.8, y: 0.33 } },
      { id: 'difc', name: 'DIFC', point: { x: 0.66, y: 0.44 } },
      { id: 'downtown', name: 'Downtown', point: { x: 0.71, y: 0.5 } },
      { id: 'businessbay', name: 'Business Bay', point: { x: 0.8, y: 0.52 } },
      { id: 'jumeirah', name: 'Jumeirah', point: { x: 0.56, y: 0.5 } },
      { id: 'alquoz', name: 'Al Quoz', point: { x: 0.55, y: 0.61 } },
      { id: 'kitebeach', name: 'Kite Beach', point: { x: 0.43, y: 0.535 } },
      { id: 'palm', name: 'Palm Jumeirah', point: { x: 0.22, y: 0.54 } },
      { id: 'marina', name: 'Dubai Marina', point: { x: 0.2, y: 0.725 } },
      { id: 'jlt', name: 'JLT', point: { x: 0.27, y: 0.77 } },
      { id: 'hills', name: 'Dubai Hills', point: { x: 0.46, y: 0.73 } },
      { id: 'alqudra', name: 'Al Qudra', point: { x: 0.6, y: 0.92 } },
      { id: 'jbr', name: 'JBR', point: { x: 0.5, y: 0.86 } },
      { id: 'jvc', name: 'JVC', point: { x: 0.62, y: 0.8 } },
      { id: 'citywalk', name: 'City Walk', point: { x: 0.68, y: 0.44 } },
      { id: 'albarsha', name: 'Al Barsha', point: { x: 0.5, y: 0.7 } },
      { id: 'mirdif', name: 'Mirdif', point: { x: 0.95, y: 0.4 } },
      { id: 'siliconoasis', name: 'Silicon Oasis', point: { x: 0.9, y: 0.62 } },
      { id: 'ranches', name: 'Arabian Ranches', point: { x: 0.72, y: 0.84 } },
      { id: 'jebelali', name: 'Jebel Ali', point: { x: 0.34, y: 0.94 } },
      { id: 'dubaisouth', name: 'Dubai South', point: { x: 0.46, y: 0.97 } },
      { id: 'hatta', name: 'Hatta', point: { x: 0.98, y: 0.95 } },
      // Neighbourhoods and developer communities people actually name.
      { id: 'creekharbour', name: 'Dubai Creek Harbour', point: { x: 0.875, y: 0.455 } },
      { id: 'festivalcity', name: 'Dubai Festival City', point: { x: 0.908, y: 0.415 } },
      { id: 'jaddaf', name: 'Al Jaddaf', point: { x: 0.85, y: 0.423 } },
      { id: 'garhoud', name: 'Al Garhoud', point: { x: 0.905, y: 0.359 } },
      { id: 'karama', name: 'Al Karama', point: { x: 0.782, y: 0.359 } },
      { id: 'satwa', name: 'Al Satwa', point: { x: 0.706, y: 0.392 } },
      { id: 'wasl', name: 'Al Wasl', point: { x: 0.621, y: 0.474 } },
      { id: 'umsuqeim', name: 'Umm Suqeim', point: { x: 0.51, y: 0.571 } },
      { id: 'sufouh', name: 'Al Sufouh', point: { x: 0.383, y: 0.665 } },
      { id: 'mediacity', name: 'Media City & Internet City', point: { x: 0.346, y: 0.698 } },
      { id: 'barshaheights', name: 'Barsha Heights', point: { x: 0.396, y: 0.697 } },
      { id: 'greens', name: 'The Greens & The Views', point: { x: 0.375, y: 0.709 } },
      { id: 'bluewaters', name: 'Bluewaters', point: { x: 0.242, y: 0.732 } },
      { id: 'dubaiharbour', name: 'Dubai Harbour', point: { x: 0.301, y: 0.703 } },
      { id: 'lamer', name: 'La Mer', point: { x: 0.648, y: 0.395 } },
      { id: 'portrashid', name: 'Mina Rashid', point: { x: 0.724, y: 0.291 } },
      { id: 'mamzar', name: 'Al Mamzar', point: { x: 0.917, y: 0.226 } },
      { id: 'qusais', name: 'Al Qusais', point: { x: 0.97, y: 0.274 } },
      { id: 'nahdadubai', name: 'Al Nahda Dubai', point: { x: 0.97, y: 0.255 } },
      { id: 'warqa', name: 'Al Warqa', point: { x: 0.97, y: 0.501 } },
      { id: 'khawaneej', name: 'Al Khawaneej', point: { x: 0.97, y: 0.399 } },
      { id: 'internationalcity', name: 'International City', point: { x: 0.97, y: 0.563 } },
      { id: 'nadalsheba', name: 'Nad Al Sheba', point: { x: 0.816, y: 0.562 } },
      { id: 'meydan', name: 'Meydan', point: { x: 0.739, y: 0.559 } },
      { id: 'sobha', name: 'Sobha Hartland', point: { x: 0.778, y: 0.517 } },
      { id: 'azizi', name: 'Azizi Riviera', point: { x: 0.753, y: 0.552 } },
      { id: 'mbrcity', name: 'MBR City (District One)', point: { x: 0.718, y: 0.534 } },
      { id: 'd3', name: 'Dubai Design District', point: { x: 0.744, y: 0.491 } },
      { id: 'barari', name: 'Al Barari', point: { x: 0.764, y: 0.705 } },
      { id: 'dubailand', name: 'Dubailand', point: { x: 0.755, y: 0.754 } },
      { id: 'arjan', name: 'Arjan', point: { x: 0.553, y: 0.794 } },
      { id: 'motorcity', name: 'Motor City', point: { x: 0.534, y: 0.827 } },
      { id: 'sportscity', name: 'Sports City', point: { x: 0.48, y: 0.839 } },
      { id: 'damachills', name: 'DAMAC Hills', point: { x: 0.55, y: 0.879 } },
      { id: 'townsquare', name: 'Town Square', point: { x: 0.639, y: 0.955 } },
      { id: 'jvt', name: 'JVT', point: { x: 0.408, y: 0.812 } },
      { id: 'springs', name: 'The Springs & Meadows', point: { x: 0.387, y: 0.787 } },
      { id: 'jumeirahpark', name: 'Jumeirah Park', point: { x: 0.316, y: 0.82 } },
      { id: 'alfurjan', name: 'Al Furjan', point: { x: 0.296, y: 0.856 } },
      { id: 'discoverygardens', name: 'Discovery Gardens', point: { x: 0.275, y: 0.831 } },
      { id: 'impz', name: 'Dubai Production City', point: { x: 0.401, y: 0.848 } },
      { id: 'tilalalghaf', name: 'Tilal Al Ghaf', point: { x: 0.484, y: 0.888 } },
      { id: 'expocity', name: 'Expo City', point: { x: 0.265, y: 0.97 } },
    ],
    homeSections: [
      'forYou',
      'nearby',
      'meet',
      'activities',
      'events',
      'places',
      'services',
      'communities',
      'business',
      'discover',
    ],
    activityKinds: [
      'padel',
      'football',
      'gym',
      'running',
      'networking',
      'basketball',
      'tennis',
      'boxing',
      'cycling',
      'hiking',
      'yoga',
      'volleyball',
    ],
    serviceCategories: EMIRATES_SERVICES,
    businessTopics: EMIRATES_BUSINESS,
    discoverTitle: 'Discover Dubai',
  },
  abudhabi: {
    id: 'abudhabi',
    destinationId: 'emirates',
    name: 'Abu Dhabi',
    region: 'Emirate of Abu Dhabi',
    tagline: 'Culture, coast and calm',
    utcOffset: 4,
    light: 'abudhabi',
    photo: 'abudhabi',
    coordinates: '24.45° N · 54.38° E',
    currency: 'AED',
    temperature: 35,
    stats: { communities: 64, activities: 140, events: 38 },
    map: 'abudhabi',
    areas: [
      { id: 'saadiyat', name: 'Saadiyat', point: { x: 0.64, y: 0.16 } },
      { id: 'minazayed', name: 'Mina Zayed', point: { x: 0.48, y: 0.26 } },
      { id: 'corniche', name: 'Corniche', point: { x: 0.33, y: 0.36 } },
      { id: 'reem', name: 'Al Reem', point: { x: 0.62, y: 0.33 } },
      { id: 'maryah', name: 'Al Maryah', point: { x: 0.54, y: 0.38 } },
      { id: 'yas', name: 'Yas Island', point: { x: 0.86, y: 0.4 } },
      { id: 'khalifa', name: 'Khalifa City', point: { x: 0.78, y: 0.72 } },
      { id: 'mussafah', name: 'Mussafah', point: { x: 0.7, y: 0.86 } },
      { id: 'shamkha', name: 'Al Shamkha', point: { x: 0.92, y: 0.8 } },
      { id: 'alain', name: 'Al Ain', point: { x: 0.98, y: 0.97 } },
      { id: 'ruwais', name: 'Ruwais', point: { x: 0.03, y: 0.95 } },
      { id: 'madinatzayed', name: 'Madinat Zayed', point: { x: 0.3, y: 0.97 } },
      { id: 'liwa', name: 'Liwa', point: { x: 0.5, y: 0.98 } },
    ],
    homeSections: [...CITY_SECTIONS.slice(0, 8), 'business', 'discover'],
    activityKinds: ['padel', 'running', 'cycling', 'kayak', 'football', 'gym', 'tennis', 'yoga'],
    serviceCategories: EMIRATES_SERVICES,
    businessTopics: EMIRATES_BUSINESS,
    discoverTitle: 'Discover Abu Dhabi',
  },
  sharjah: {
    id: 'sharjah',
    destinationId: 'emirates',
    name: 'Sharjah',
    region: 'Emirate of Sharjah',
    tagline: 'The cultural heart of the Emirates',
    utcOffset: 4,
    light: 'sharjah',
    photo: 'sharjah',
    coordinates: '25.35° N · 55.39° E',
    currency: 'AED',
    temperature: 34,
    stats: { communities: 31, activities: 72, events: 19 },
    map: 'coast',
    areas: [
      { id: 'alkhan', name: 'Al Khan', point: { x: 0.2, y: 0.44 } },
      { id: 'majaz', name: 'Al Majaz', point: { x: 0.38, y: 0.42 } },
      { id: 'qasba', name: 'Al Qasba', point: { x: 0.5, y: 0.38 } },
      { id: 'heritage', name: 'Heart of Sharjah', point: { x: 0.64, y: 0.34 } },
      { id: 'aljada', name: 'Aljada', point: { x: 0.62, y: 0.64 } },
      { id: 'unicity', name: 'University City', point: { x: 0.82, y: 0.74 } },
      { id: 'alnahda', name: 'Al Nahda', point: { x: 0.36, y: 0.58 } },
      { id: 'muwaileh', name: 'Muwaileh', point: { x: 0.72, y: 0.56 } },
      { id: 'dhaid', name: 'Al Dhaid', point: { x: 0.9, y: 0.86 } },
      { id: 'mleiha', name: 'Mleiha', point: { x: 0.84, y: 0.95 } },
      { id: 'khorfakkan', name: 'Khor Fakkan', point: { x: 0.98, y: 0.4 } },
      { id: 'kalba', name: 'Kalba', point: { x: 0.98, y: 0.62 } },
      { id: 'dibbahisn', name: 'Dibba Al Hisn', point: { x: 0.96, y: 0.12 } },
    ],
    homeSections: CITY_SECTIONS,
    activityKinds: ['football', 'running', 'gym', 'padel', 'cycling', 'basketball'],
    serviceCategories: EMIRATES_SERVICES,
    businessTopics: EMIRATES_BUSINESS,
    discoverTitle: 'Discover Sharjah',
  },
  ajman: {
    id: 'ajman',
    destinationId: 'emirates',
    name: 'Ajman',
    region: 'Emirate of Ajman',
    tagline: 'Small emirate, big sunsets',
    utcOffset: 4,
    light: 'ajman',
    photo: 'ajman',
    coordinates: '25.41° N · 55.51° E',
    currency: 'AED',
    temperature: 33,
    stats: { communities: 12, activities: 30, events: 8 },
    map: 'coast',
    areas: [
      { id: 'corniche', name: 'Ajman Corniche', point: { x: 0.36, y: 0.38 } },
      { id: 'alzorah', name: 'Al Zorah', point: { x: 0.72, y: 0.3 } },
      { id: 'nuaimiya', name: 'Al Nuaimiya', point: { x: 0.46, y: 0.56 } },
      { id: 'aljurf', name: 'Al Jurf', point: { x: 0.64, y: 0.72 } },
      { id: 'rashidiya', name: 'Al Rashidiya', point: { x: 0.5, y: 0.46 } },
      { id: 'manama', name: 'Al Manama', point: { x: 0.92, y: 0.86 } },
      { id: 'masfout', name: 'Masfout', point: { x: 0.96, y: 0.96 } },
    ],
    homeSections: CITY_SECTIONS,
    activityKinds: ['running', 'swimming', 'volleyball', 'football', 'gym', 'padel'],
    serviceCategories: EMIRATES_SERVICES,
    businessTopics: EMIRATES_BUSINESS,
    discoverTitle: 'Discover Ajman',
  },
  rak: {
    id: 'rak',
    destinationId: 'emirates',
    name: 'Ras Al Khaimah',
    region: 'Emirate of Ras Al Khaimah',
    tagline: 'Mountains, beaches, open air',
    utcOffset: 4,
    light: 'rak',
    photo: 'rak',
    coordinates: '25.79° N · 55.94° E',
    currency: 'AED',
    temperature: 33,
    stats: { communities: 18, activities: 44, events: 11 },
    map: 'coast',
    areas: [
      { id: 'marjan', name: 'Al Marjan Island', point: { x: 0.24, y: 0.3 } },
      { id: 'hamra', name: 'Al Hamra', point: { x: 0.36, y: 0.42 } },
      { id: 'minaalarab', name: 'Mina Al Arab', point: { x: 0.5, y: 0.46 } },
      { id: 'rakcity', name: 'RAK City', point: { x: 0.66, y: 0.4 } },
      { id: 'jebeljais', name: 'Jebel Jais', point: { x: 0.8, y: 0.8 } },
      { id: 'nakheel', name: 'Al Nakheel', point: { x: 0.62, y: 0.3 } },
      { id: 'khuzam', name: 'Khuzam', point: { x: 0.72, y: 0.32 } },
      { id: 'rams', name: 'Al Rams', point: { x: 0.7, y: 0.12 } },
      { id: 'digdaga', name: 'Digdaga', point: { x: 0.6, y: 0.66 } },
    ],
    homeSections: CITY_SECTIONS,
    activityKinds: ['hiking', 'cycling', 'kayak', 'padel', 'running', 'yoga'],
    serviceCategories: EMIRATES_SERVICES,
    businessTopics: EMIRATES_BUSINESS,
    discoverTitle: 'Discover Ras Al Khaimah',
  },
  fujairah: {
    id: 'fujairah',
    destinationId: 'emirates',
    name: 'Fujairah',
    region: 'Emirate of Fujairah',
    tagline: 'Where the Emirates meet the ocean',
    utcOffset: 4,
    light: 'fujairah',
    photo: 'fujairah',
    coordinates: '25.13° N · 56.33° E',
    currency: 'AED',
    temperature: 32,
    stats: { communities: 9, activities: 26, events: 6 },
    map: 'coast',
    areas: [
      { id: 'dibba', name: 'Dibba', point: { x: 0.3, y: 0.32 } },
      { id: 'alaqah', name: 'Al Aqah', point: { x: 0.46, y: 0.38 } },
      { id: 'fujcity', name: 'Fujairah City', point: { x: 0.64, y: 0.46 } },
      { id: 'masafi', name: 'Masafi', point: { x: 0.36, y: 0.7 } },
      { id: 'wadi', name: 'Wadi Wurayah', point: { x: 0.7, y: 0.76 } },
      { id: 'mirbah', name: 'Mirbah', point: { x: 0.7, y: 0.3 } },
      { id: 'qidfa', name: 'Qidfa', point: { x: 0.62, y: 0.22 } },
      { id: 'bidiyah', name: 'Al Bidiyah', point: { x: 0.52, y: 0.16 } },
    ],
    homeSections: CITY_SECTIONS,
    activityKinds: ['hiking', 'swimming', 'kayak', 'running', 'yoga', 'football'],
    serviceCategories: EMIRATES_SERVICES,
    businessTopics: EMIRATES_BUSINESS,
    discoverTitle: 'Discover Fujairah',
  },
  uaq: {
    id: 'uaq',
    destinationId: 'emirates',
    name: 'Umm Al Quwain',
    region: 'Emirate of Umm Al Quwain',
    tagline: 'Mangroves and slow mornings',
    utcOffset: 4,
    light: 'uaq',
    photo: 'uaq',
    coordinates: '25.56° N · 55.55° E',
    currency: 'AED',
    temperature: 33,
    stats: { communities: 6, activities: 15, events: 4 },
    map: 'coast',
    areas: [
      { id: 'mangroves', name: 'Mangrove Beach', point: { x: 0.28, y: 0.36 } },
      { id: 'oldtown', name: 'Old Town', point: { x: 0.46, y: 0.42 } },
      { id: 'lagoon', name: 'Khor Al Beidah', point: { x: 0.7, y: 0.34 } },
      { id: 'alsalam', name: 'Al Salam City', point: { x: 0.6, y: 0.66 } },
      { id: 'alraas', name: 'Al Raas', point: { x: 0.4, y: 0.2 } },
      { id: 'falaj', name: 'Falaj Al Mualla', point: { x: 0.86, y: 0.86 } },
    ],
    homeSections: CITY_SECTIONS,
    activityKinds: ['kayak', 'running', 'swimming', 'volleyball', 'yoga', 'padel'],
    serviceCategories: EMIRATES_SERVICES,
    businessTopics: EMIRATES_BUSINESS,
    discoverTitle: 'Discover Umm Al Quwain',
  },
  bangkok: thaiCity('bangkok', 'Bangkok', 'Bangkok', '13.756° N · 100.502° E', [
    { id: 'asok', name: 'Asok', point: { x: 0.61, y: 0.62 } },
    { id: 'thonglor', name: 'Thong Lor', point: { x: 0.81, y: 0.68 } },
    { id: 'ekkamai', name: 'Ekkamai', point: { x: 0.84, y: 0.79 } },
    { id: 'sathon', name: 'Sathon', point: { x: 0.31, y: 0.78 } },
    { id: 'silom', name: 'Silom', point: { x: 0.36, y: 0.72 } },
    { id: 'siam', name: 'Siam', point: { x: 0.35, y: 0.54 } },
    { id: 'riverside', name: 'Riverside', point: { x: 0.16, y: 0.75 } },
    { id: 'ari', name: 'Ari', point: { x: 0.44, y: 0.21 } },
  ], { coastal: false, map: 'coast', photo: 'bangkok' }),
  phuket: thaiCity('phuket', 'Phuket', 'Phuket', '7.95° N · 98.34° E', [
    { id: 'rawai', name: 'Rawai', point: { x: 0.45, y: 0.84 } },
    { id: 'chalong', name: 'Chalong', point: { x: 0.49, y: 0.62 } },
    { id: 'bangtao', name: 'Bang Tao', point: { x: 0.35, y: 0.16 } },
    { id: 'patong', name: 'Patong', point: { x: 0.36, y: 0.46 } },
    { id: 'kata', name: 'Kata', point: { x: 0.37, y: 0.69 } },
    { id: 'oldtown', name: 'Phuket Old Town', point: { x: 0.65, y: 0.49 } },
  ], { coastal: true, map: 'bali', photo: 'phuket' }),
  pattaya: thaiCity('pattaya', 'Pattaya', 'Chon Buri', '12.93° N · 100.88° E', [
    { id: 'jomtien', name: 'Jomtien', point: { x: 0.44, y: 0.84 } },
    { id: 'pratumnak', name: 'Pratumnak', point: { x: 0.32, y: 0.66 } },
    { id: 'central', name: 'Central Pattaya', point: { x: 0.5, y: 0.49 } },
    { id: 'naklua', name: 'Na Kluea', point: { x: 0.68, y: 0.16 } },
  ], { coastal: true, map: 'coast', photo: 'pattaya' }),
  chiangmai: thaiCity('chiangmai', 'Chiang Mai', 'Chiang Mai', '18.788° N · 98.985° E', [
    { id: 'nimman', name: 'Nimman', point: { x: 0.16, y: 0.47 } },
    { id: 'oldcity', name: 'Old City', point: { x: 0.47, y: 0.65 } },
    { id: 'santitham', name: 'Santitham', point: { x: 0.35, y: 0.35 } },
    { id: 'watket', name: 'Wat Ket', point: { x: 0.84, y: 0.58 } },
  ], { coastal: false, map: 'coast', photo: 'chiangmai' }),
  kohsamui: thaiCity('kohsamui', 'Koh Samui', 'Surat Thani', '9.51° N · 100.01° E', [
    { id: 'lamai', name: 'Lamai', point: { x: 0.74, y: 0.78 } },
    { id: 'bophut', name: 'Bo Phut', point: { x: 0.67, y: 0.28 } },
    { id: 'chaweng', name: 'Chaweng', point: { x: 0.84, y: 0.43 } },
    { id: 'maenam', name: 'Mae Nam', point: { x: 0.48, y: 0.22 } },
    { id: 'nathon', name: 'Nathon', point: { x: 0.16, y: 0.4 } },
  ], { coastal: true, map: 'bali', photo: 'kohsamui' }),
  huahin: thaiCity('huahin', 'Hua Hin', 'Prachuap Khiri Khan', '12.57° N · 99.96° E', [
    { id: 'centre', name: 'Hua Hin Centre', point: { x: 0.52, y: 0.17 } },
    { id: 'nongkae', name: 'Nong Kae', point: { x: 0.6, y: 0.61 } },
    { id: 'khaotakiab', name: 'Khao Takiab', point: { x: 0.78, y: 0.84 } },
    { id: 'hinlekfai', name: 'Hin Lek Fai', point: { x: 0.22, y: 0.16 } },
  ], { coastal: true, map: 'coast', photo: 'huahin' }),
  kohphangan: thaiCity('kohphangan', 'Koh Phangan', 'Surat Thani', '9.73° N · 100.01° E', [
    { id: 'thongsala', name: 'Thong Sala', point: { x: 0.34, y: 0.6 } },
    { id: 'srithanu', name: 'Srithanu', point: { x: 0.22, y: 0.34 } },
    { id: 'haadrin', name: 'Haad Rin', point: { x: 0.78, y: 0.84 } },
    { id: 'baantai', name: 'Baan Tai', point: { x: 0.58, y: 0.62 } },
    { id: 'chaloklum', name: 'Chaloklum', point: { x: 0.58, y: 0.16 } },
  ], { coastal: true, map: 'bali', photo: 'kohphangan' }),
  krabi: thaiCity('krabi', 'Krabi', 'Krabi', '8.09° N · 98.91° E', [
    { id: 'aonang', name: 'Ao Nang', point: { x: 0.46, y: 0.58 } },
    { id: 'railay', name: 'Railay', point: { x: 0.52, y: 0.67 } },
    { id: 'krabitown', name: 'Krabi Town', point: { x: 0.84, y: 0.33 } },
    { id: 'klongmuang', name: 'Klong Muang', point: { x: 0.16, y: 0.47 } },
  ], { coastal: true, map: 'coast', photo: 'krabi' }),
  kohtao: thaiCity('kohtao', 'Koh Tao', 'Surat Thani', '10.10° N · 99.84° E', [
    { id: 'sairee', name: 'Sairee', point: { x: 0.27, y: 0.16 } },
    { id: 'maehaad', name: 'Mae Haad', point: { x: 0.21, y: 0.35 } },
    { id: 'chalok', name: 'Chalok Baan Kao', point: { x: 0.36, y: 0.84 } },
    { id: 'tanote', name: 'Tanote Bay', point: { x: 0.79, y: 0.36 } },
  ], { coastal: true, map: 'bali', photo: 'kohtao' }),
  bali: {
    id: 'bali',
    destinationId: 'bali',
    name: 'Bali',
    region: 'Island of the Gods',
    tagline: 'Discover, connect & belong',
    utcOffset: 8,
    light: 'bali',
    photo: 'bali',
    launch: true,
    coordinates: '8.41° S · 115.19° E',
    currency: 'IDR',
    temperature: 28,
    stats: { communities: 92, activities: 210, events: 57 },
    map: 'bali',
    areas: [
      { id: 'ubud', name: 'Ubud', point: { x: 0.64, y: 0.2 } },
      { id: 'pererenan', name: 'Pererenan', point: { x: 0.23, y: 0.42 } },
      { id: 'canggu', name: 'Canggu', point: { x: 0.3, y: 0.5 } },
      { id: 'seminyak', name: 'Seminyak', point: { x: 0.39, y: 0.58 } },
      { id: 'sanur', name: 'Sanur', point: { x: 0.72, y: 0.6 } },
      { id: 'kuta', name: 'Kuta', point: { x: 0.45, y: 0.66 } },
      { id: 'jimbaran', name: 'Jimbaran', point: { x: 0.47, y: 0.76 } },
      { id: 'bingin', name: 'Bingin', point: { x: 0.38, y: 0.86 } },
      { id: 'uluwatu', name: 'Uluwatu', point: { x: 0.34, y: 0.92 } },
    ],
    homeSections: [
      'forYou',
      'nearby',
      'meet',
      'activities',
      'events',
      'places',
      'coworking',
      'services',
      'communities',
      'business',
      'discover',
    ],
    activityKinds: ['surf', 'yoga', 'hiking', 'wellness', 'beach', 'running', 'gym', 'padel', 'volleyball', 'networking'],
    serviceCategories: [
      'villa',
      'scooter',
      'coworking',
      'visa',
      'relocation',
      'surf',
      'wellness',
      'transport',
      'tours',
      'local',
    ],
    businessTopics: ['visa', 'setup', 'networking', 'founders', 'freelancers'],
    discoverTitle: 'Discover Bali',
  },
};

export function getDestination(id: DestinationId): Destination {
  return DESTINATIONS[id];
}

export function getCity(id: CityId): City {
  return CITIES[id];
}

export function citiesOf(destinationId: DestinationId): City[] {
  return DESTINATIONS[destinationId].cities.map((id) => CITIES[id]);
}

export function areaName(city: City, areaId: string): string {
  return city.areas.find((a) => a.id === areaId)?.name ?? city.name;
}

/** Every city of the same destination: the seven emirates see each other, Bali is Bali. */
export function cityScope(cityId: CityId): CityId[] {
  const city = CITIES[cityId];
  return city ? DESTINATIONS[city.destinationId].cities : [cityId];
}

/**
 * Where something is, seen from your city: "Al Majaz" at home,
 * "Al Majaz · Sharjah" when it is in another emirate.
 */
export function placeLabel(viewer: CityId, cityId: string | null | undefined, areaId: string, place?: string | null): string {
  const city = CITIES[(cityId ?? viewer) as CityId] ?? CITIES[viewer];
  const where = place ?? areaName(city, areaId);
  return city.id === viewer ? where : `${where} · ${city.name}`;
}
