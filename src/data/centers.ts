// Hope Center locations, read at build time from public/data/centers.json.
//
// TODO(client): the 4 centers in centers.json are the SAMPLE entries from Figma
// (Hope Centers > Location finder, 127:1840). They are not approved locations: names,
// addresses and photos must be replaced with the real list before launch.
// Coordinates were looked up by hand from the sample addresses and are approximate.
import centersData from '../../public/data/centers.json';

export interface Center {
  id: string;
  name: string;
  /** City or metro area shown in teal under the name. */
  area: string;
  address: string;
  lat: number;
  lng: number;
  /** Square thumbnail, 240x240. */
  image: string;
}

export const centers: Center[] = centersData;
