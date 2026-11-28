import type { GeoProjection } from 'd3-geo';
import type { BilingualText, DistrictData, OverlayId } from '../types';

export interface OverlayMeta {
  id: OverlayId;
  label: BilingualText;
  shortLabel: BilingualText;
  color: string;
  darkColor: string;
}

export const VECTOR_OVERLAYS: OverlayMeta[] = [
  {
    id: 'rivers',
    label: { en: 'River Courses (9)', hi: 'प्रमुख नदियाँ (९)' },
    shortLabel: { en: 'Rivers', hi: 'नदियाँ' },
    color: '#0284C7',
    darkColor: '#38BDF8',
  },
  {
    id: 'expressways',
    label: { en: 'Expressways (6)', hi: 'एक्सप्रेसवे (६)' },
    shortLabel: { en: 'Expressways', hi: 'एक्सप्रेसवे' },
    color: '#D97706',
    darkColor: '#FBBF24',
  },
  {
    id: 'defence',
    label: { en: 'Defence Corridor (6)', hi: 'रक्षा गलियारा (६)' },
    shortLabel: { en: 'Defence (6)', hi: 'रक्षा (६)' },
    color: '#9E2A2B',
    darkColor: '#FB7185',
  },
  {
    id: 'ist',
    label: { en: '82°30′E IST Line', hi: '८२°३०′पू मानक समय रेखा' },
    shortLabel: { en: '82.5°E IST', hi: '८२.५° मानक रेखा' },
    color: '#9A6B16',
    darkColor: '#F5D061',
  },
  {
    id: 'mandals',
    label: { en: '18 Division Borders', hi: '१८ मंडल सीमाएँ' },
    shortLabel: { en: '18 Divisions', hi: '१८ मंडल' },
    color: '#6D4C1D',
    darkColor: '#D4AF37',
  },
];

export interface RiverVector {
  id: string;
  name: string;
  hiName: string;
  width: number;
  coords: [number, number][]; // [lon, lat]
  labelCoord?: [number, number];
}

export const RIVER_VECTORS: RiverVector[] = [
  {
    id: 'ganga',
    name: 'Ganga',
    hiName: 'गंगा',
    width: 2.3,
    coords: [
      [78.08, 29.85], // Enters Bijnor
      [78.22, 29.36], // Bijnor
      [78.16, 28.76], // Garhmukteshwar (Hapur / Amroha)
      [78.42, 28.18], // Narora / Sambhal / Budaun
      [79.42, 27.45], // Farrukhabad
      [79.88, 27.01], // Kannauj
      [80.33, 26.47], // Kanpur / Unnao
      [81.14, 26.05], // Rae Bareli / Fatehpur
      [81.85, 25.43], // Prayagraj Sangam
      [82.56, 25.15], // Mirzapur
      [83.01, 25.31], // Varanasi
      [83.57, 25.58], // Ghazipur
      [84.15, 25.75], // Exits Ballia
    ],
    labelCoord: [80.7, 26.18],
  },
  {
    id: 'yamuna',
    name: 'Yamuna',
    hiName: 'यमुना',
    width: 1.9,
    coords: [
      [77.56, 30.35], // Enters Saharanpur (Faizabad / Hathnikund)
      [77.19, 29.51], // Shamli
      [77.21, 28.98], // Baghpat
      [77.29, 28.61], // Delhi / Ghaziabad
      [77.56, 28.25], // GB Nagar / Bulandshahr
      [77.69, 27.51], // Mathura
      [78.02, 27.18], // Agra
      [78.95, 26.76], // Etawah
      [79.35, 26.35], // Auraiya / Jalaun
      [80.15, 25.95], // Hamirpur
      [80.82, 25.68], // Fatehpur / Banda
      [81.85, 25.43], // Sangam Prayagraj
    ],
    labelCoord: [78.48, 26.95],
  },
  {
    id: 'gomti',
    name: 'Gomti',
    hiName: 'गोमती',
    width: 1.4,
    coords: [
      [80.02, 28.62], // Fulhar Jheel (Pilibhit)
      [80.42, 27.95], // Shahjahanpur / Kheri
      [80.72, 27.45], // Sitapur
      [80.95, 26.85], // Lucknow
      [81.55, 26.45], // Barabanki / Amethi
      [82.08, 26.26], // Sultanpur
      [82.68, 25.74], // Jaunpur
      [83.16, 25.51], // Kaithi (Ghazipur-Varanasi)
    ],
    labelCoord: [81.48, 26.64],
  },
  {
    id: 'ghaghara',
    name: 'Ghaghara (Saryu)',
    hiName: 'घाघरा (सरयू)',
    width: 1.85,
    coords: [
      [81.12, 28.28], // Kheri / Bahraich
      [81.39, 27.55], // Bahraich / Sitapur
      [81.75, 26.92], // Barabanki / Gonda
      [82.21, 26.80], // Ayodhya
      [82.78, 26.55], // Basti / Ambedkar Nagar
      [83.48, 26.26], // Gorakhpur / Mau
      [83.96, 26.05], // Deoria / Ballia
      [84.38, 25.81], // Exits near Ballia
    ],
    labelCoord: [82.76, 26.62],
  },
  {
    id: 'chambal',
    name: 'Chambal',
    hiName: 'चंबल',
    width: 1.35,
    coords: [
      [77.82, 26.81],
      [78.48, 26.85], // Agra
      [79.18, 26.58], // Etawah (Pachnada)
    ],
  },
  {
    id: 'betwa',
    name: 'Betwa',
    hiName: 'बेतवा',
    width: 1.4,
    coords: [
      [78.28, 24.72], // Lalitpur (Rajghat/Matatila)
      [78.65, 25.25], // Jhansi (Parichha)
      [79.42, 25.88], // Jalaun
      [80.15, 25.95], // Joins Yamuna at Hamirpur
    ],
    labelCoord: [79.12, 25.75],
  },
  {
    id: 'ken',
    name: 'Ken',
    hiName: 'केन',
    width: 1.25,
    coords: [
      [80.32, 24.95], // Banda south
      [80.38, 25.48], // Banda
      [80.52, 25.78], // Joins Yamuna (Chilla, Banda)
    ],
  },
  {
    id: 'rapti',
    name: 'Rapti',
    hiName: 'राप्ती',
    width: 1.35,
    coords: [
      [81.88, 27.78], // Shrawasti
      [82.22, 27.43], // Balrampur
      [82.78, 27.15], // Siddharthnagar
      [83.35, 26.75], // Gorakhpur
      [83.68, 26.32], // Joins Ghaghara near Barhaj (Deoria)
    ],
  },
  {
    id: 'son',
    name: 'Son & Rihand',
    hiName: 'सोन एवं रिहंद',
    width: 1.4,
    coords: [
      [82.65, 24.52], // Son enters Sonbhadra
      [83.05, 24.55], // Sonbhadra
      [83.55, 24.62], // Exits toward Bihar
    ],
  },
];

export interface RiverCallout {
  id: string;
  label: BilingualText;
  coord: [number, number];
}

export const RIVER_CALLOUTS: RiverCallout[] = [
  { id: 'bijnor-in', label: { en: 'Ganga Enters', hi: 'गंगा प्रवेश' }, coord: [78.12, 29.55] },
  { id: 'yamuna-in', label: { en: 'Yamuna Enters', hi: 'यमुना प्रवेश' }, coord: [77.54, 30.18] },
  { id: 'gomti-org', label: { en: 'Fulhar Lake (Gomti)', hi: 'फुलहर झील (गोमती)' }, coord: [80.02, 28.62] },
  { id: 'sangam', label: { en: 'Triveni Sangam', hi: 'त्रिवेणी संगम' }, coord: [81.85, 25.43] },
  { id: 'ballia-out', label: { en: 'Ganga Exits', hi: 'गंगा निकास' }, coord: [84.15, 25.75] },
];

export interface ExpresswayVector {
  id: string;
  name: string;
  hiName: string;
  lengthLabel: string;
  coords: [number, number][];
  labelCoord: [number, number];
}

export const EXPRESSWAY_VECTORS: ExpresswayVector[] = [
  {
    id: 'ganga-exp',
    name: 'Ganga Expressway',
    hiName: 'गंगा एक्सप्रेसवे',
    lengthLabel: '594 km',
    coords: [
      [77.78, 28.98], // Meerut
      [77.89, 28.72], // Hapur
      [78.02, 28.40], // Bulandshahr
      [78.33, 28.75], // Amroha
      [78.55, 28.45], // Sambhal
      [79.04, 28.08], // Budaun
      [79.82, 27.90], // Shahjahanpur (3.5km Airstrip)
      [80.16, 27.33], // Hardoi
      [80.56, 26.61], // Unnao
      [81.14, 26.23], // Rae Bareli
      [81.83, 25.87], // Pratapgarh
      [81.96, 25.48], // Prayagraj
    ],
    labelCoord: [79.85, 27.62],
  },
  {
    id: 'purvanchal-exp',
    name: 'Purvanchal Expwy',
    hiName: 'पूर्वांचल एक्सप्रेसवे',
    lengthLabel: '341 km',
    coords: [
      [81.05, 26.82], // Lucknow (Chand Sarai)
      [81.33, 26.78], // Barabanki
      [81.64, 26.35], // Amethi
      [82.22, 26.24], // Sultanpur (Kurebhar Airstrip)
      [82.45, 26.42], // Ayodhya / Ambedkar Nagar border
      [83.07, 26.05], // Azamgarh
      [83.56, 26.04], // Mau
      [83.85, 25.68], // Ghazipur (Hydaria)
    ],
    labelCoord: [82.65, 26.18],
  },
  {
    id: 'agra-lko-exp',
    name: 'Agra–Lucknow Expwy',
    hiName: 'आगरा–लखनऊ',
    lengthLabel: '302 km',
    coords: [
      [78.08, 27.14], // Agra
      [78.53, 27.16], // Firozabad
      [79.05, 27.14], // Mainpuri
      [79.22, 26.92], // Etawah
      [79.68, 26.98], // Kannauj
      [80.21, 26.64], // Kanpur / Unnao
      [80.86, 26.81], // Lucknow
    ],
    labelCoord: [79.45, 26.92],
  },
  {
    id: 'bundelkhand-exp',
    name: 'Bundelkhand Expwy',
    hiName: 'बुंदेलखंड',
    lengthLabel: '296 km',
    coords: [
      [80.95, 25.22], // Chitrakoot (Bharatkoop)
      [80.42, 25.47], // Banda
      [79.82, 25.44], // Mahoba
      [79.65, 25.75], // Hamirpur
      [79.38, 26.09], // Jalaun
      [79.42, 26.55], // Auraiya
      [79.10, 26.76], // Etawah (Kudrail)
    ],
    labelCoord: [79.88, 25.65],
  },
  {
    id: 'yamuna-exp',
    name: 'Yamuna Expwy',
    hiName: 'यमुना एक्सप्रेसवे',
    lengthLabel: '165 km',
    coords: [
      [77.52, 28.44], // Greater Noida (GB Nagar)
      [77.78, 27.95], // Aligarh
      [77.72, 27.58], // Mathura
      [78.05, 27.16], // Agra
    ],
    labelCoord: [77.52, 27.92],
  },
  {
    id: 'gkp-link-exp',
    name: 'Gorakhpur Link',
    hiName: 'गोरखपुर लिंक',
    lengthLabel: '91 km',
    coords: [
      [83.35, 26.68], // Gorakhpur
      [83.02, 26.56], // Sant Kabir Nagar
      [82.82, 26.32], // Ambedkar Nagar
      [83.05, 26.08], // Azamgarh (Salarpur)
    ],
    labelCoord: [83.22, 26.42],
  },
];

export interface DefenceNodePoint {
  districtId: string;
  label: string;
  hiLabel: string;
  role: BilingualText;
  coord: [number, number];
}

export const DEFENCE_CORRIDOR_NODES: DefenceNodePoint[] = [
  {
    districtId: 'Aligarh',
    label: 'Aligarh',
    hiLabel: 'अलीगढ़',
    role: { en: 'Small Arms & Drones', hi: 'लघु शस्त्र एवं ड्रोन' },
    coord: [78.066, 27.926],
  },
  {
    districtId: 'Agra',
    label: 'Agra',
    hiLabel: 'आगरा',
    role: { en: 'Defence Electronics', hi: 'रक्षा इलेक्ट्रॉनिक्स' },
    coord: [78.076, 27.037],
  },
  {
    districtId: 'Jhansi',
    label: 'Jhansi',
    hiLabel: 'झाँसी',
    role: { en: 'Propellants & Heavy Armament', hi: 'प्रणोदक एवं भारी आयुध' },
    coord: [78.95, 25.508],
  },
  {
    districtId: 'Chitrakoot',
    label: 'Chitrakoot',
    hiLabel: 'चित्रकूट',
    role: { en: 'UAVs, Space & Electronics', hi: 'ड्रोन एवं बुंदेलखंड नोड' },
    coord: [81.077, 25.206],
  },
  {
    districtId: 'Kanpur Nagar',
    label: 'Kanpur',
    hiLabel: 'कानपुर',
    role: { en: 'Adani Ammo & HAL/OFB', hi: 'गोला-बारूद एवं आयुध निर्माणी' },
    coord: [80.209, 26.391],
  },
  {
    districtId: 'Lucknow',
    label: 'Lucknow',
    hiLabel: 'लखनऊ',
    role: { en: 'BrahMos-NG Aerospace', hi: 'ब्रह्मोस-एनजी प्रक्षेपास्त्र केंद्र' },
    coord: [80.905, 26.842],
  },
];

// Spine connecting the 6 UPDIC nodes cleanly
export const DEFENCE_CORRIDOR_PATHS: [number, number][][] = [
  [
    [78.066, 27.926], // Aligarh
    [78.076, 27.037], // Agra
    [78.95, 25.508], // Jhansi
    [81.077, 25.206], // Chitrakoot
  ],
  [
    [78.076, 27.037], // Agra
    [80.209, 26.391], // Kanpur
    [80.905, 26.842], // Lucknow
  ],
  [
    [78.95, 25.508], // Jhansi
    [80.209, 26.391], // Kanpur
  ],
];

export const IST_MERIDIAN_COORDS: [number, number][] = [
  [82.5, 23.8],
  [82.5, 30.3],
];

export const IST_CALLOUT_COORD: [number, number] = [82.5, 25.14]; // Mirzapur / Vindhyachal (82°30'E)

/** Convert projected [x,y][] polyline to smooth Catmull-Rom SVG cubic bezier path */
export function toSmoothSvgPath(points: [number, number][], tension = 0.5): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0][0].toFixed(1)},${points[0][1].toFixed(1)}`;
  if (points.length === 2) {
    return `M ${points[0][0].toFixed(1)},${points[0][1].toFixed(1)} L ${points[1][0].toFixed(1)},${points[1][1].toFixed(1)}`;
  }

  let d = `M ${points[0][0].toFixed(1)},${points[0][1].toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? i : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < points.length ? i + 2 : i + 1];

    const cp1x = p1[0] + ((p2[0] - p0[0]) / 6) * tension * 2;
    const cp1y = p1[1] + ((p2[1] - p0[1]) / 6) * tension * 2;
    const cp2x = p2[0] - ((p3[0] - p1[0]) / 6) * tension * 2;
    const cp2y = p2[1] - ((p3[1] - p1[1]) / 6) * tension * 2;

    d += ` C ${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

interface GeoLikeCollection {
  features: {
    properties: { district: string };
    geometry: GeoJSON.Geometry;
  }[];
}

/**
 * Extracts topological outer + inter-Division shared polygon edges from up-districts.json
 * and projects them into a single clean SVG path string.
 */
export function computeMandalBoundaryPath(
  geoJson: GeoLikeCollection,
  districtsById: Record<string, DistrictData>,
  projection: GeoProjection
): string {
  interface EdgeEntry {
    a: [number, number];
    b: [number, number];
    districts: Set<string>;
  }

  const edges = new Map<string, EdgeEntry>();

  const processRing = (ring: number[][], districtId: string) => {
    for (let i = 0; i < ring.length - 1; i++) {
      const p1 = ring[i];
      const p2 = ring[i + 1];
      const k1 = `${p1[0].toFixed(4)},${p1[1].toFixed(4)}`;
      const k2 = `${p2[0].toFixed(4)},${p2[1].toFixed(4)}`;
      if (k1 === k2) continue;
      const key = k1 < k2 ? `${k1}|${k2}` : `${k2}|${k1}`;
      let entry = edges.get(key);
      if (!entry) {
        entry = {
          a: [p1[0], p1[1]],
          b: [p2[0], p2[1]],
          districts: new Set<string>(),
        };
        edges.set(key, entry);
      }
      entry.districts.add(districtId);
    }
  };

  for (const feature of geoJson.features) {
    const id = feature.properties.district;
    const geom = feature.geometry;
    if (geom.type === 'Polygon') {
      for (const ring of geom.coordinates) {
        processRing(ring, id);
      }
    } else if (geom.type === 'MultiPolygon') {
      for (const poly of geom.coordinates) {
        for (const ring of poly) {
          processRing(ring, id);
        }
      }
    }
  }

  const segments: string[] = [];
  for (const edge of edges.values()) {
    const ids = Array.from(edge.districts);
    let keep = false;
    if (ids.length === 1) {
      keep = true; // State outer border
    } else if (ids.length >= 2) {
      const div0 = districtsById[ids[0]]?.division;
      for (let i = 1; i < ids.length; i++) {
        if (districtsById[ids[i]]?.division !== div0) {
          keep = true;
          break;
        }
      }
    }
    if (!keep) continue;

    const ptA = projection(edge.a);
    const ptB = projection(edge.b);
    if (ptA && ptB) {
      segments.push(`M${ptA[0].toFixed(1)},${ptA[1].toFixed(1)}L${ptB[0].toFixed(1)},${ptB[1].toFixed(1)}`);
    }
  }

  return segments.join('');
}
