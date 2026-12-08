import { APIProvider } from '@vis.gl/react-google-maps';

// Hope Center finder. Built from Figma later; data comes from /data/centers.json.
const apiKey = import.meta.env.PUBLIC_GOOGLE_MAPS_KEY;

export default function CenterFinder() {
  if (!apiKey) return null;
  return <APIProvider apiKey={apiKey}>{null}</APIProvider>;
}
