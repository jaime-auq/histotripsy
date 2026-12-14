// Hope Center locations, read at build time from public/data/centers.json.
//
// TODO(client): the entry in centers.json is a SAMPLE from Figma (Hope Centers > Location finder,
// 127:1840), not an approved location: name, address and photo must be confirmed or replaced.
// Coordinates were looked up by hand from the sample address and are approximate.
// With ONE center the finder shows only a map; with two or more it shows the search bar and the
// list too. To add a center, add an entry to the JSON (same fields as below).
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
