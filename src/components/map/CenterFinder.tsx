import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react';
import { APIProvider, AdvancedMarker, ControlPosition, Map, useMap } from '@vis.gl/react-google-maps';
import type { Center } from '../../data/centers';

// Hope Center finder (Figma Hope Centers > Listing Screen, 127:1840).
// Left: search + list of centers. Right: Google Map with a pin per center and a popup
// for the selected one. Without PUBLIC_GOOGLE_MAPS_KEY the map is replaced by a placeholder.
//
// Left out on purpose (UI-kit leftovers in Figma, agreed with the client): the "Downtown",
// "Instant Book" and "Price" filter chips, the filter icon and the "best price" badge.
// TODO(client): the search is a simple text match on name, area and address (no geocoding).

const apiKey = import.meta.env.PUBLIC_GOOGLE_MAPS_KEY as string | undefined;
// TODO(client): DEMO_MAP_ID is Google's development map ID. Create a real Map ID for production.
const mapId = (import.meta.env.PUBLIC_GOOGLE_MAPS_MAP_ID as string | undefined) || 'DEMO_MAP_ID';

type Scope = 'city' | 'zip';

interface Props {
  centers: Center[];
}

const mapsLink = (c: Center) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${c.name}, ${c.address}`)}`;

function matches(c: Center, query: string, scope: Scope) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (scope === 'zip') return c.address.replace(/\D+/g, ' ').includes(q.replace(/\D+/g, ''));
  return [c.name, c.area, c.address].some((v) => v.toLowerCase().includes(q));
}

export default function CenterFinder({ centers }: Props) {
  const [scope, setScope] = useState<Scope>('city');
  const [input, setInput] = useState('');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(centers[0]?.id ?? null);
  const [listAtEnd, setListAtEnd] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const ids = useId();

  const results = useMemo(() => centers.filter((c) => matches(c, query, scope)), [centers, query, scope]);
  const selected = results.find((c) => c.id === selectedId) ?? null;

  // Hide the bottom fade once the list is scrolled to the end (or does not scroll at all).
  const updateFade = () => {
    const el = listRef.current;
    if (!el) return;
    setListAtEnd(el.scrollTop + el.clientHeight >= el.scrollHeight - 4);
  };
  useEffect(updateFade, [results]);
  useEffect(() => {
    window.addEventListener('resize', updateFade);
    return () => window.removeEventListener('resize', updateFade);
  }, []);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    setQuery(q);
    const first = centers.find((c) => matches(c, q, scope));
    setSelectedId(first?.id ?? null);
  };

  const clearQuery = () => {
    setQuery('');
    setInput('');
    setSelectedId(centers[0]?.id ?? null);
  };

  // One center only: no search bar, count or list, just a Google Maps embed (no API key needed).
  // TODO(client): not in Figma. Panel height (360 / 460 / 560px) and layout are a proposal.
  if (centers.length === 1) {
    const only = centers[0];
    return (
      <div className="h-[360px] overflow-hidden rounded-panel bg-white shadow-panel sm:h-[460px] lg:h-[560px]">
        <iframe
          title={`Map showing ${only.name}`}
          src={`https://www.google.com/maps?q=${encodeURIComponent(`${only.name}, ${only.address}`)}&output=embed`}
          className="size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-panel bg-white shadow-panel lg:h-[727px]">
      {/* Search bar */}
      <div className="flex items-center border-b border-slate-200 px-4 py-5 sm:px-6 lg:h-[94px]">
        <form
          role="search"
          aria-label="Find a Hope Center"
          onSubmit={onSubmit}
          className="flex h-[54.47px] w-full max-w-[498px] items-stretch overflow-hidden rounded-pill border border-gray-300"
        >
          <label htmlFor={`${ids}-scope`} className="sr-only">
            Search by
          </label>
          <div className="relative w-[88px] shrink-0 border-r border-gray-300">
            <select
              id={`${ids}-scope`}
              value={scope}
              onChange={(e) => setScope(e.target.value as Scope)}
              className="size-full cursor-pointer appearance-none bg-white pr-6 pl-[12.5px] text-small leading-[1.5] font-medium text-slate-750 focus-visible:outline-offset-[-2px]"
            >
              <option value="city">City</option>
              <option value="zip">ZIP</option>
            </select>
            <img
              src="/images/icons/finder-chevron.svg"
              alt=""
              width="13.1772"
              height="13.1772"
              className="pointer-events-none absolute top-1/2 left-[51px] -translate-y-1/2"
            />
          </div>

          <div className="flex min-w-0 flex-1 items-center gap-2 pl-3">
            <span className="flex shrink-0 items-center gap-2 rounded-thumb bg-mint-100 px-3 py-2 text-small leading-[22px] font-medium text-slate-750">
              {query || 'USA'}
              <button
                type="button"
                onClick={clearQuery}
                className="grid place-items-center rounded-pill"
                aria-label={query ? `Clear search "${query}"` : 'Clear search'}
              >
                <img src="/images/icons/finder-x-circle.svg" alt="" width="14.0556" height="14.0556" />
              </button>
            </span>
            <label htmlFor={`${ids}-q`} className="sr-only">
              {scope === 'zip' ? 'ZIP code' : 'City'}
            </label>
            <input
              id={`${ids}-q`}
              type="search"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              inputMode={scope === 'zip' ? 'numeric' : 'text'}
              autoComplete={scope === 'zip' ? 'postal-code' : 'address-level2'}
              className="h-full min-w-0 flex-1 bg-transparent text-small text-slate-750 outline-none placeholder:text-slate-450 focus-visible:outline-none"
            />
          </div>

          <button
            type="submit"
            className="grid w-[54.47px] shrink-0 place-items-center bg-teal transition-colors hover:bg-forest focus-visible:outline-offset-[-4px] focus-visible:outline-white"
            aria-label="Search"
          >
            <img src="/images/icons/finder-search.svg" alt="" width="22.8404" height="22.8404" className="-translate-x-0.5" />
          </button>
        </form>
      </div>

      {/* Results + map */}
      <div className="flex flex-col gap-6 px-4 pt-6 pb-6 sm:px-6 lg:grid lg:h-[calc(100%-94px)] lg:grid-cols-[481px_1fr] lg:gap-[30px] lg:pr-[26px] lg:pb-[30px]">
        <div className="flex min-h-0 flex-col">
          <p className="text-small leading-[22px] text-slate-750" aria-live="polite">
            {results.length} {results.length === 1 ? 'Hope Center' : 'Hope Centers'}
          </p>
          <h3 className="pt-3 font-display text-h4 text-slate-750 sm:text-name sm:leading-6 sm:tracking-normal">
            {query ? `Hope Centers matching “${query}”` : 'Hope Center in the United States'}
          </h3>

          {results.length === 0 ? (
            <p className="pt-6 text-small text-slate-500">
              No Hope Centers match your search yet. Try another city or ZIP code.
            </p>
          ) : (
            <div className="relative mt-6 min-h-0 flex-1">
              <ul
                ref={listRef}
                onScroll={updateFade}
                className="flex flex-col gap-4 lg:h-full lg:overflow-y-auto lg:pb-2"
              >
                {results.map((c) => {
                  const active = c.id === selected?.id;
                  return (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(c.id)}
                        aria-pressed={active}
                        className={`flex w-full items-start gap-5 rounded-item border p-4 text-left transition-colors ${
                          active
                            ? 'border-teal bg-mint-50 shadow-item'
                            : 'border-gray-200 bg-white hover:border-teal/50'
                        }`}
                      >
                        <img
                          src={c.image}
                          alt=""
                          width="240"
                          height="240"
                          loading="lazy"
                          className="size-[88px] shrink-0 rounded-thumb object-cover"
                        />
                        <span className="flex min-w-0 flex-col gap-3">
                          <span className="font-display text-title font-medium tracking-card text-slate-750">
                            {c.name}
                          </span>
                          <span className="flex flex-col leading-[22px] font-medium">
                            <span className="text-small text-teal">{c.area}</span>
                            <span className="text-caption leading-[22px] text-slate-450">{c.address}</span>
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              {!listAtEnd && (
                <img
                  src="/images/hope-centers/finder-fade.png"
                  alt=""
                  width="481"
                  height="192"
                  className="pointer-events-none absolute bottom-0 left-0 hidden h-[192px] w-full lg:block"
                />
              )}
            </div>
          )}
        </div>

        <div className="h-[360px] overflow-hidden rounded-lg sm:h-[460px] lg:h-full">
          {apiKey ? (
            <APIProvider apiKey={apiKey}>
              <CentersMap centers={results} selected={selected} onSelect={setSelectedId} />
            </APIProvider>
          ) : (
            <div className="grid size-full place-items-center bg-slate-50 p-6 text-center">
              <p className="max-w-[260px] text-small text-slate-500">
                The map is not available right now. Use the list to find a Hope Center near you.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface MapProps {
  centers: Center[];
  selected: Center | null;
  onSelect: (id: string | null) => void;
}

function CentersMap({ centers, selected, onSelect }: MapProps) {
  const start = selected ?? centers[0];
  return (
    <Map
      mapId={mapId}
      defaultCenter={start ? { lat: start.lat, lng: start.lng } : { lat: 39.5, lng: -98.35 }}
      defaultZoom={start ? 11 : 4}
      disableDefaultUI
      zoomControl
      zoomControlOptions={{ position: ControlPosition.RIGHT_TOP }}
      gestureHandling="cooperative"
      clickableIcons={false}
      onClick={() => onSelect(null)}
      className="size-full"
    >
      <PanToSelected selected={selected} />
      {centers.map((c) =>
        c.id === selected?.id ? null : (
          <AdvancedMarker
            key={c.id}
            position={{ lat: c.lat, lng: c.lng }}
            title={c.name}
            onClick={() => onSelect(c.id)}
          >
            {/* Pin tip sits 8px above the bottom of the SVG (drop-shadow padding). */}
            <img src="/images/icons/finder-pin.svg" alt="" width="36" height="44.5" className="translate-y-2" />
          </AdvancedMarker>
        ),
      )}
      {selected && (
        <AdvancedMarker position={{ lat: selected.lat, lng: selected.lng }} zIndex={10}>
          <CenterPopup center={selected} />
        </AdvancedMarker>
      )}
    </Map>
  );
}

function PanToSelected({ selected }: { selected: Center | null }) {
  const map = useMap();
  useEffect(() => {
    if (map && selected) map.panTo({ lat: selected.lat, lng: selected.lng });
  }, [map, selected]);
  return null;
}

// Popup card drawn on the Figma "Union" shape (white card with a pointer and shadow).
function CenterPopup({ center }: { center: Center }) {
  return (
    <div className="relative h-[272.83px] w-[161.64px] translate-y-[17px]">
      <img
        src="/images/icons/finder-union.svg"
        alt=""
        width="161.639"
        height="272.828"
        className="absolute inset-0"
      />
      <div className="absolute top-[18.9px] left-[22.2px] flex w-[117.7px] flex-col items-center gap-[8.785px]">
        <img
          src={center.image}
          alt=""
          width="240"
          height="240"
          className="size-[117px] rounded-thumb object-cover"
        />
        <p className="w-[83.5px] text-center text-caption leading-[1.5] font-medium text-slate-750">{center.name}</p>
        <a
          href={mapsLink(center)}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-pill bg-teal px-2 py-0.5 font-display text-caption leading-6 font-medium whitespace-nowrap text-white hover:bg-forest"
        >
          Open in Maps<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
