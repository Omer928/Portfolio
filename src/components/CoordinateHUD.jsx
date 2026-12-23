import { useEffect, useRef } from 'react';
import { profile } from '../data/portfolioData';

export default function CoordinateHUD() {
  const latRef = useRef(null);
  const lngRef = useRef(null);
  const zoomRef = useRef(null);
  const elevRef = useRef(null);
  const srcRef = useRef(null);

  useEffect(() => {
    let rafId = null;
    let pending = {
      lat: profile.baseCoords.lat,
      lng: profile.baseCoords.lng,
      zoom: 12.4,
      elev: profile.baseCoords.elevation,
      fromMap: false,
    };

    const flush = () => {
      rafId = null;
      if (latRef.current) {
        const dir = pending.lat >= 0 ? 'N' : 'S';
        latRef.current.textContent = `${Math.abs(pending.lat).toFixed(4)}° ${dir}`;
      }
      if (lngRef.current) {
        const dir = pending.lng >= 0 ? 'E' : 'W';
        lngRef.current.textContent = `${Math.abs(pending.lng).toFixed(4)}° ${dir}`;
      }
      if (zoomRef.current) {
        zoomRef.current.textContent = `Z: ${pending.zoom.toFixed(1)}`;
      }
      if (elevRef.current) {
        elevRef.current.textContent = `ELEV: ${Math.round(pending.elev)}m`;
      }
      if (srcRef.current) {
        srcRef.current.textContent = pending.fromMap ? 'MAP CURSOR' : 'EPSG:4326';
      }
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    const onPointerMove = (event) => {
      const vw = Math.max(window.innerWidth, 1);
      const vh = Math.max(window.innerHeight, 1);
      const nx = event.clientX / vw - 0.5;
      const ny = event.clientY / vh - 0.5;
      pending.lat = profile.baseCoords.lat - ny * 0.42;
      pending.lng = profile.baseCoords.lng + nx * 0.56;
      pending.elev = Math.max(4, profile.baseCoords.elevation + (0.5 - Math.abs(ny)) * 42 + nx * 18);
      pending.fromMap = false;
      schedule();
    };

    const onMapCoords = (event) => {
      if (!event.detail) return;
      pending.lat = event.detail.lat;
      pending.lng = event.detail.lng;
      if (typeof event.detail.zoom === 'number') {
        pending.zoom = event.detail.zoom;
      }
      pending.fromMap = true;
      schedule();
    };

    const onScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const pct = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      pending.zoom = 16.4 - pct * 11.2;
      schedule();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('gis:coords', onMapCoords);
    window.addEventListener('scroll', onScroll, { passive: true });
    flush();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('gis:coords', onMapCoords);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <aside
      id="coordinate-hud"
      aria-label="Live coordinate readout"
      className="pointer-events-none fixed bottom-5 left-5 z-30 hidden items-center gap-3 rounded-lg border border-subtle bg-surface px-3.5 py-2 font-mono text-[11px] tracking-wide text-secondary shadow-[var(--card-hover-shadow)] lg:flex"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-accent-secondary" />
      <span className="tabular-nums text-accent-highlight">
        <span ref={latRef}>30.0131° N</span>
        <span className="mx-1.5 text-muted">/</span>
        <span ref={lngRef}>31.2089° E</span>
      </span>
      <span className="h-3 w-px bg-subtle" />
      <span ref={zoomRef} className="tabular-nums text-accent-highlight">
        Z: 16.4
      </span>
      <span className="h-3 w-px bg-subtle" />
      <span ref={elevRef} className="tabular-nums text-accent-secondary">
        ELEV: 23m
      </span>
      <span className="h-3 w-px bg-subtle" />
      <span ref={srcRef} className="text-[10px] text-muted">
        EPSG:4326
      </span>
    </aside>
  );
}
