import type { CityId, MapPoint } from './types';

export type LatLng = { latitude: number; longitude: number };

/**
 * Real coordinates of every neighbourhood IRLY knows, by city. Centres are
 * approximate (a neighbourhood, not an address): good enough to place
 * plans and people around an area, never precise enough to locate anyone.
 */
const AREAS: Record<CityId, Record<string, [number, number]>> = {
  dubai: {
    deira: [25.2697, 55.3095],
    burdubai: [25.2532, 55.2972],
    difc: [25.213, 55.2795],
    downtown: [25.1972, 55.2744],
    businessbay: [25.1857, 55.265],
    jumeirah: [25.2062, 55.2393],
    alquoz: [25.1386, 55.2302],
    kitebeach: [25.159, 55.1985],
    palm: [25.1124, 55.139],
    marina: [25.0805, 55.1403],
    jlt: [25.0693, 55.1447],
    hills: [25.1093, 55.2459],
    alqudra: [24.838, 55.38],
  },
  abudhabi: {
    saadiyat: [24.54, 54.43],
    minazayed: [24.523, 54.379],
    corniche: [24.476, 54.333],
    reem: [24.499, 54.404],
    maryah: [24.501, 54.389],
    yas: [24.488, 54.603],
    khalifa: [24.42, 54.577],
  },
  sharjah: {
    alkhan: [25.327, 55.358],
    majaz: [25.324, 55.383],
    qasba: [25.323, 55.376],
    heritage: [25.36, 55.388],
    aljada: [25.308, 55.461],
    unicity: [25.29, 55.48],
  },
  ajman: {
    corniche: [25.414, 55.435],
    alzorah: [25.443, 55.487],
    nuaimiya: [25.399, 55.447],
    aljurf: [25.41, 55.502],
  },
  rak: {
    marjan: [25.664, 55.74],
    hamra: [25.69, 55.78],
    minaalarab: [25.729, 55.834],
    rakcity: [25.7895, 55.9432],
    jebeljais: [25.953, 56.126],
  },
  fujairah: {
    dibba: [25.619, 56.273],
    alaqah: [25.496, 56.36],
    fujcity: [25.1288, 56.3265],
    masafi: [25.307, 56.164],
    wadi: [25.45, 56.28],
  },
  uaq: {
    mangroves: [25.553, 55.59],
    oldtown: [25.565, 55.555],
    lagoon: [25.54, 55.62],
    alsalam: [25.51, 55.635],
  },
  bangkok: {
    asok: [13.737, 100.561],
    thonglor: [13.731, 100.582],
    ekkamai: [13.7196, 100.5853],
    sathon: [13.721, 100.53],
    silom: [13.727, 100.535],
    siam: [13.7456, 100.534],
    riverside: [13.7236, 100.5145],
    ari: [13.78, 100.544],
  },
  phuket: {
    rawai: [7.772, 98.325],
    chalong: [7.842, 98.339],
    bangtao: [7.993, 98.293],
    patong: [7.896, 98.296],
    kata: [7.82, 98.298],
    oldtown: [7.885, 98.389],
  },
  pattaya: {
    jomtien: [12.89, 100.877],
    pratumnak: [12.912, 100.862],
    central: [12.933, 100.884],
    naklua: [12.973, 100.906],
  },
  chiangmai: {
    nimman: [18.798, 98.967],
    oldcity: [18.788, 98.985],
    santitham: [18.805, 98.978],
    watket: [18.792, 99.006],
  },
  kohsamui: {
    lamai: [9.464, 100.044],
    bophut: [9.56, 100.031],
    chaweng: [9.53, 100.063],
    maenam: [9.571, 99.995],
    nathon: [9.537, 99.934],
  },
  huahin: {
    centre: [12.569, 99.958],
    nongkae: [12.535, 99.964],
    khaotakiab: [12.517, 99.978],
    hinlekfai: [12.57, 99.935],
  },
  kohphangan: {
    thongsala: [9.7135, 99.991],
    srithanu: [9.757, 99.97],
    haadrin: [9.673, 100.0645],
    baantai: [9.7095, 100.03],
    chaloklum: [9.788, 100.03],
  },
  krabi: {
    aonang: [8.032, 98.825],
    railay: [8.011, 98.838],
    krabitown: [8.0863, 98.9063],
    klongmuang: [8.056, 98.76],
  },
  kohtao: {
    sairee: [10.0985, 99.827],
    maehaad: [10.088, 99.8235],
    chalok: [10.06, 99.832],
    tanote: [10.087, 99.856],
  },
  bali: {
    ubud: [-8.5069, 115.2625],
    pererenan: [-8.645, 115.121],
    canggu: [-8.6478, 115.1385],
    seminyak: [-8.6913, 115.1682],
    sanur: [-8.6939, 115.2622],
    kuta: [-8.718, 115.169],
    jimbaran: [-8.79, 115.16],
    bingin: [-8.806, 115.113],
    uluwatu: [-8.829, 115.087],
  },
};

/** The middle of a city's known neighbourhoods: where a map opens when nothing else says where. */
export function cityCoords(cityId: CityId): LatLng | undefined {
  const pts = Object.values(AREAS[cityId] ?? {});
  if (!pts.length) return undefined;
  return { latitude: pts.reduce((s, p) => s + p[0], 0) / pts.length, longitude: pts.reduce((s, p) => s + p[1], 0) / pts.length };
}

export function areaCoords(cityId: CityId, areaId: string): LatLng | undefined {
  const c = AREAS[cityId]?.[areaId];
  return c ? { latitude: c[0], longitude: c[1] } : undefined;
}

/**
 * Real position of something IRLY placed on its own canvas: the centre of
 * its neighbourhood plus the same small, fixed offset it had on the canvas
 * (about 100 to 900 m). Never an address.
 */
export function toLatLng(cityId: CityId, areaId: string, areaPoint: MapPoint, point: MapPoint): LatLng | undefined {
  const base = areaCoords(cityId, areaId);
  if (!base) return undefined;
  const k = 0.16;
  return { latitude: base.latitude - (point.y - areaPoint.y) * k, longitude: base.longitude + (point.x - areaPoint.x) * k };
}
