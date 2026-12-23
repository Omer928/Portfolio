import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Before',
  afterLabel = 'After',
  altTitle = 'GIS comparison',
}) {
  const containerRef = useRef(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const ratio = (clientX - rect.left) / Math.max(rect.width, 1);
    setPosition(Math.min(100, Math.max(0, ratio * 100)));
  };

  const handlePointerDown = (event) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event) => {
    if (!dragging) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = (event) => {
    if (dragging) {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore if capture was already released
      }
      setDragging(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setPosition((prev) => Math.max(0, prev - 5));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setPosition((prev) => Math.min(100, prev + 5));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setPosition(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setPosition(100);
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label={`Before and after comparison for ${altTitle}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className="group relative aspect-video w-full touch-none select-none overflow-hidden rounded-lg border border-subtle bg-canvas cursor-ew-resize"
    >
      {/* After layer (full base) */}
      <img
        src={afterImage}
        alt={`${altTitle} — ${afterLabel}`}
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      {/* Before layer clipped via GPU clip-path (never squishes image) */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeImage}
          alt={`${altTitle} — ${beforeLabel}`}
          draggable={false}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute left-3 top-3 rounded border border-subtle bg-surface px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary shadow-[var(--card-hover-shadow)]">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded border border-strong bg-surface px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-primary shadow-[var(--card-hover-shadow)]">
        {afterLabel}
      </span>

      {/* Crisp terracotta divider line + matte instrument handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-accent-primary"
        style={{ left: `${position}%` }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-accent-primary bg-surface text-accent-primary shadow-[var(--card-hover-shadow)] transition-transform duration-150 group-hover:scale-105">
          <MoveHorizontal className="h-4 w-4" />
        </div>
      </div>

      {/* Bottom readout pill */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-subtle bg-surface px-3 py-1 font-mono text-[10px] text-accent-highlight shadow-[var(--card-hover-shadow)]">
        SPLIT {Math.round(position)}% · DRAG OR USE ARROWS
      </div>
    </div>
  );
}
