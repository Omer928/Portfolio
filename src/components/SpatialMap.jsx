import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Maximize2, Radio } from 'lucide-react';
import rawSampleParcels from '../../data/sample_parcels.geojson?raw';

const BASE_TILES = {
  dark: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
  light: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
};

const REF_TILES = {
  dark: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}',
  light: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}',
};

const PARCEL_COLORS = {
  dark: { verified: '#6B8F71', pending: '#D4653B' },
  light: { verified: '#3D6B52', pending: '#B84A27' },
};

export default function SpatialMap({
  theme = 'dark',
  projects,
  activeProjectId,
  onSelectProject,
  onResetExtent,
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const baseLayerRef = useRef(null);
  const refLayerRef = useRef(null);
  const geoJsonLayerRef = useRef(null);
  const markersRef = useRef(new Map());
  const selectCbRef = useRef(onSelectProject);
  const [tileWarning, setTileWarning] = useState(false);

  selectCbRef.current = onSelectProject;

  // Initialize Leaflet map once (with StrictMode-safe cleanup)
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return undefined;

    const map = L.map(containerRef.current, {
      center: [28.4, 34.5],
      zoom: 5,
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Stream live map cursor coordinates to CoordinateHUD
    map.on('mousemove', (event) => {
      window.dispatchEvent(
        new CustomEvent('gis:coords', {
          detail: {
            lat: event.latlng.lat,
            lng: event.latlng.lng,
            zoom: map.getZoom(),
          },
        })
      );
    });

    map.on('zoomend', () => {
      const center = map.getCenter();
      window.dispatchEvent(
        new CustomEvent('gis:coords', {
          detail: {
            lat: center.lat,
            lng: center.lng,
            zoom: map.getZoom(),
          },
        })
      );
    });

    mapRef.current = map;

    const handleResize = () => map.invalidateSize();
    const timer = window.setTimeout(handleResize, 220);
    window.addEventListener('resize', handleResize);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      markersRef.current.clear();
      baseLayerRef.current = null;
      refLayerRef.current = null;
      geoJsonLayerRef.current = null;
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Swap basemap tiles and GeoJSON parcel palette cleanly with theme toggle
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const mode = theme === 'light' ? 'light' : 'dark';

    if (baseLayerRef.current) baseLayerRef.current.remove();
    if (refLayerRef.current) refLayerRef.current.remove();

    let failedTiles = 0;
    const baseLayer = L.tileLayer(BASE_TILES[mode], {
      maxNativeZoom: 16,
      maxZoom: 19,
      attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
    });

    baseLayer.on('tileerror', () => {
      failedTiles += 1;
      if (failedTiles >= 4) {
        setTileWarning(true);
      }
    });
    baseLayer.on('tileload', () => {
      if (failedTiles > 0) failedTiles = 0;
      setTileWarning(false);
    });

    baseLayer.addTo(map);
    baseLayer.bringToBack();
    baseLayerRef.current = baseLayer;

    const refLayer = L.tileLayer(REF_TILES[mode], {
      maxNativeZoom: 16,
      maxZoom: 19,
      opacity: 0.9,
    });
    refLayer.addTo(map);
    refLayerRef.current = refLayer;

    // Re-style live Giza parcel polygons for active theme
    if (geoJsonLayerRef.current) geoJsonLayerRef.current.remove();
    try {
      const parcels = JSON.parse(rawSampleParcels);
      const colors = PARCEL_COLORS[mode];
      geoJsonLayerRef.current = L.geoJSON(parcels, {
        style: (feature) => {
          const verified = feature?.properties?.qa_status === 'Verified';
          return {
            color: verified ? colors.verified : colors.pending,
            weight: 1.8,
            fillColor: verified ? colors.verified : colors.pending,
            fillOpacity: verified ? 0.24 : 0.34,
          };
        },
        onEachFeature: (feature, layer) => {
          const props = feature.properties || {};
          const statusClass =
            props.qa_status === 'Verified'
              ? 'survey-popup__status--verified'
              : 'survey-popup__status--pending';
          layer.bindPopup(
            `<div class="survey-popup">
              <div class="survey-popup__title">${props.parcel_id ?? 'Parcel'}</div>
              <div>Use: <span class="survey-popup__val">${props.land_use ?? 'N/A'}</span></div>
              <div>Zone: <span class="survey-popup__val">${props.zone_code ?? 'MISSING (QA Flag)'}</span></div>
              <div>Area: <span class="survey-popup__val">${props.area_sqm ?? '—'} m²</span></div>
              <div class="survey-popup__status ${statusClass}">QA: ${props.qa_status ?? 'Pending'}</div>
            </div>`
          );
        },
      }).addTo(map);
    } catch (err) {
      console.error('Failed to parse sample_parcels.geojson:', err);
    }
  }, [theme]);

  // Sync geometric survey pins whenever filtered projects or activeProjectId change
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current.clear();

    projects.forEach((project) => {
      const isActive = project.id === activeProjectId;
      const icon = L.divIcon({
        className: 'gis-pin-wrapper',
        html: `<div class="gis-pin ${isActive ? 'gis-pin--active' : ''}">
                 <span class="gis-pin-ring"></span>
                 <span class="gis-pin-core"></span>
               </div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });

      const marker = L.marker(project.coords, {
        icon,
        title: project.title,
        alt: project.title,
        zIndexOffset: isActive ? 600 : 100,
      }).addTo(map);

      marker.bindTooltip(
        `<span style="font-family:'JetBrains Mono',monospace;font-size:11px;">${project.locationName}</span>`,
        {
          direction: 'top',
          offset: [0, -14],
          opacity: 0.98,
        }
      );

      marker.on('click', () => {
        selectCbRef.current(project.id, true);
      });

      markersRef.current.set(project.id, marker);
    });
  }, [projects, activeProjectId]);

  // Smooth flyTo active project
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !activeProjectId) return;

    const target = projects.find((p) => p.id === activeProjectId);
    if (!target) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    map.flyTo(target.coords, target.zoom, {
      duration: prefersReduced ? 0 : 1.2,
      easeLinearity: 0.25,
    });
  }, [activeProjectId, projects]);

  const handleFitAll = () => {
    const map = mapRef.current;
    if (!map || projects.length === 0) return;
    const bounds = L.latLngBounds(projects.map((p) => p.coords));
    map.fitBounds(bounds, { padding: [52, 52], maxZoom: 12, animate: true, duration: 0.9 });
    if (onResetExtent) onResetExtent();
  };

  const activeProject = projects.find((p) => p.id === activeProjectId);

  return (
    <div className="isolate relative z-0 h-[420px] w-full overflow-hidden rounded-xl border border-subtle bg-canvas lg:h-[620px]">
      <div ref={containerRef} className="h-full w-full" aria-label="Interactive GIS project map" />

      {/* In-map top-left status plate */}
      <div className="pointer-events-none absolute left-3 top-3 z-[400] flex items-center gap-2 rounded-md border border-subtle bg-surface px-3 py-1.5 font-mono text-[11px] text-primary shadow-[var(--card-hover-shadow)]">
        <Radio className="h-3.5 w-3.5 text-accent-secondary" />
        <span>
          {activeProject ? activeProject.locationName : `${projects.length} Active Study Areas`}
        </span>
      </div>

      {/* Reset Extent Button */}
      <button
        id="btn-reset-map"
        type="button"
        onClick={handleFitAll}
        className="absolute right-3 top-3 z-[400] inline-flex items-center gap-1.5 rounded-md border border-subtle bg-surface px-3 py-1.5 font-mono text-[11px] text-primary shadow-[var(--card-hover-shadow)] transition-colors hover:border-strong hover:text-accent-primary"
      >
        <Maximize2 className="h-3.5 w-3.5" />
        Reset Extent
      </button>

      {/* Cartographic Key / Legend */}
      <div className="pointer-events-none absolute bottom-3 left-3 z-[400] hidden items-center gap-3 rounded-md border border-subtle bg-surface px-3 py-1.5 font-mono text-[10px] text-secondary shadow-[var(--card-hover-shadow)] sm:flex">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-accent-primary" />
          Study Area Pin
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm bg-accent-secondary" />
          Verified Parcel
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm bg-accent-primary" />
          QA Flagged Parcel
        </span>
      </div>

      {tileWarning && (
        <div className="absolute bottom-12 left-3 right-3 z-[400] rounded-md border border-accent-highlight bg-surface px-3 py-2 font-mono text-[11px] text-accent-highlight shadow-[var(--card-hover-shadow)]">
          Basemap tiles are temporarily unreachable — study-area pins and GeoJSON parcels remain interactive.
        </div>
      )}
    </div>
  );
}
