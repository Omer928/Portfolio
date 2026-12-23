import { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { ArrowDownRight, Compass, Github, Layers, MapPin } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { EASE_CARTO } from '../lib/motion';

const stackLayers = [
  {
    id: 'satellite',
    label: 'L01',
    title: 'Satellite Imagery',
    meta: 'Sentinel-2 & Drone DEM',
    badge: 'BASE',
    accent: 'var(--accent-secondary)',
    accentSoft: 'var(--accent-secondary-soft)',
    topClass: 'top-[156px]',
    zClass: 'z-10',
  },
  {
    id: 'vector',
    label: 'L02',
    title: 'Vector Polygons',
    meta: 'PostGIS Topology & QA/QC',
    badge: 'SCHEMA',
    accent: 'var(--accent-highlight)',
    accentSoft: 'var(--accent-highlight-soft)',
    topClass: 'top-[80px]',
    zClass: 'z-20',
  },
  {
    id: 'heatmap',
    label: 'L03',
    title: 'Heatmap Analytics',
    meta: 'NDVI / LST & Flood Risk',
    badge: 'OUTPUT',
    accent: 'var(--accent-primary)',
    accentSoft: 'var(--accent-primary-soft)',
    topClass: 'top-[4px]',
    zClass: 'z-30',
  },
];

const contourPaths = [
  'M-80 680 C140 550, 310 760, 560 590 C790 420, 980 230, 1220 290 C1350 325, 1440 240, 1540 210',
  'M-80 610 C155 480, 325 690, 575 520 C810 355, 990 165, 1235 225 C1360 255, 1450 185, 1540 155',
  'M-80 540 C170 410, 340 620, 590 450 C830 290, 1000 105, 1250 160 C1370 188, 1460 130, 1540 100',
  'M-80 470 C190 340, 365 545, 625 385 C850 245, 1020 55, 1280 100 C1390 120, 1470 72, 1540 48',
  // 5th — Index Contour
  'M-60 755 C160 650, 330 825, 610 655 C860 495, 1050 335, 1270 385 C1380 410, 1450 335, 1540 305',
  'M-60 825 C210 735, 390 885, 670 725 C910 585, 1110 435, 1320 485 C1410 505, 1480 435, 1540 415',
  'M835 420 C875 315, 1030 272, 1135 335 C1228 392, 1248 505, 1155 572 C1062 638, 908 608, 845 524 C815 482, 816 458, 835 420 Z',
  'M882 435 C912 358, 1020 326, 1098 372 C1170 414, 1180 492, 1112 542 C1046 590, 932 566, 892 508 C872 480, 868 462, 882 435 Z',
  'M928 450 C948 400, 1018 378, 1068 408 C1114 436, 1118 488, 1078 516 C1036 544, 964 530, 936 492 C922 472, 920 462, 928 450 Z',
  // 10th — Index Contour
  'M972 462 C985 432, 1025 420, 1052 436 C1078 452, 1080 482, 1058 498 C1034 514, 994 506, 978 484 C968 472, 968 468, 972 462 Z',
];

export default function HeroSection() {
  const heroRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [activeLayer, setActiveLayer] = useState('heatmap');

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springX = useSpring(pointerX, { stiffness: 90, damping: 24, mass: 0.5 });
  const springY = useSpring(pointerY, { stiffness: 90, damping: 24, mass: 0.5 });

  // Contour parallax shifts
  const contourShiftX = useTransform(springX, [-0.5, 0.5], [-24, 24]);
  const contourShiftY = useTransform(springY, [-0.5, 0.5], [-18, 18]);

  // Subtle 3D stage pointer tilt (±6 deg) around the isometric cards
  const stageTiltX = useTransform(springY, [-0.5, 0.5], [6, -6]);
  const stageTiltY = useTransform(springX, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (event) => {
    if (prefersReduced || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden border-b border-subtle py-14 sm:py-20"
    >
      {/* Subtle Topographic Ink Contours (every 5th contour is a terracotta index contour) */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { x: contourShiftX, y: contourShiftY }}
        className="pointer-events-none absolute -inset-10"
      >
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Faint graticule ticks */}
          <g stroke="var(--graticule-stroke)" strokeWidth="1">
            {[240, 480, 720, 960, 1200].map((x) => (
              <line key={`vx-${x}`} x1={x} y1="0" x2={x} y2="900" strokeDasharray="3 14" />
            ))}
            {[180, 360, 540, 720].map((y) => (
              <line key={`hy-${y}`} x1="0" y1={y} x2="1440" y2={y} strokeDasharray="3 14" />
            ))}
          </g>

          {/* Topographic contour isolines */}
          {contourPaths.map((d, idx) => {
            const isIndexContour = (idx + 1) % 5 === 0;
            return (
              <path
                key={idx}
                d={d}
                stroke={isIndexContour ? 'var(--contour-index)' : 'var(--contour-stroke)'}
                strokeWidth={isIndexContour ? 1.8 : 1.1}
              />
            );
          })}

          {/* Coordinate anchor ticks (desktop outer margins only) */}
          <g
            className="hidden lg:block"
            fill="var(--text-muted)"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            opacity="0.7"
          >
            <text x="1140" y="96">30.1°N · 31.2°E</text>
            <text x="1240" y="790">ELEV +240m</text>
          </g>
        </svg>
      </motion.div>

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_CARTO }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-subtle bg-surface px-4 py-1.5 font-mono text-xs font-medium text-secondary"
          >
            <span className="radar-dot h-2 w-2 rounded-full bg-accent-secondary" aria-hidden="true" />
            <span>{profile.availability}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_CARTO }}
            className="text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-primary sm:text-5xl lg:text-6xl"
          >
            Turning Spatial Data Into Clear Decisions.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: EASE_CARTO }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-secondary sm:text-lg"
          >
            {profile.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: EASE_CARTO }}
            className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-secondary"
          >
            <span className="inline-flex items-center gap-1.5 text-primary">
              <Compass className="h-3.5 w-3.5 text-accent-primary" />
              {profile.name}
            </span>
            <span className="text-muted">•</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-accent-secondary" />
              {profile.location}
            </span>
            <span className="text-muted">•</span>
            <span>B.Sc. Earth Science · ITI GIS Track</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: EASE_CARTO }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              id="cta-explore-map"
              href="#map"
              className="btn-primary group inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold hover:-translate-y-0.5"
            >
              Explore Project Map
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              id="cta-github-repos"
              href="#github"
              className="btn-secondary inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold hover:-translate-y-0.5"
            >
              <Github className="h-4 w-4" />
              View GitHub Repos
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36, ease: EASE_CARTO }}
            className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {profile.stats.map((stat) => (
              <div
                key={stat.label}
                className="studio-card studio-card-hover rounded-lg px-3.5 py-3"
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-mono text-xl font-semibold text-primary sm:text-2xl">
                  {stat.value}
                </dd>
                <span className="mt-0.5 block text-xs text-secondary">{stat.label}</span>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Right Interactive Isometric Spatial Layer Stack */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE_CARTO }}
          className="flex flex-col items-center lg:col-span-5"
        >
          <div className="iso-stage relative flex h-[350px] w-full max-w-[420px] items-center justify-center sm:h-[380px]">
            <motion.div
              className="relative h-[340px] w-full max-w-[310px] sm:max-w-[340px]"
              style={
                prefersReduced
                  ? undefined
                  : { rotateX: stageTiltX, rotateY: stageTiltY, transformStyle: 'preserve-3d' }
              }
            >
              {stackLayers.map((layer) => {
                const isActive = activeLayer === layer.id;
                return (
                  <div
                    key={layer.id}
                    className={`absolute left-0 right-0 ${layer.topClass} ${layer.zClass}`}
                    style={{ transform: 'perspective(900px) rotateX(46deg) rotateZ(-22deg)' }}
                  >
                    <motion.button
                      type="button"
                      onClick={() => setActiveLayer(layer.id)}
                      onMouseEnter={() => setActiveLayer(layer.id)}
                      aria-label={`Inspect ${layer.title} spatial layer`}
                      animate={{
                        y: isActive ? -12 : 0,
                        scale: isActive ? 1.03 : 1,
                        opacity: activeLayer && !isActive ? 0.86 : 1,
                      }}
                      transition={{ duration: 0.35, ease: EASE_CARTO }}
                      style={{
                        borderColor: isActive ? layer.accent : 'var(--border-subtle)',
                        boxShadow: isActive ? 'var(--card-hover-shadow)' : 'none',
                      }}
                      className="crosshair-surface relative flex h-[176px] w-full flex-col justify-between overflow-hidden rounded-xl border bg-surface p-4 text-left transition-colors"
                    >
                      {/* Cartographic artwork per plane */}
                      {layer.id === 'satellite' && (
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 280 200"
                          className="absolute inset-0 h-full w-full"
                          preserveAspectRatio="none"
                        >
                          <rect width="280" height="200" fill="var(--bg-elevated)" />
                          <path
                            d="M0 120 Q80 90 150 130 T280 95 L280 200 L0 200 Z"
                            fill="var(--accent-secondary-soft)"
                          />
                          <path
                            d="M0 60 Q95 100 175 55 T280 75"
                            fill="none"
                            stroke="var(--accent-secondary)"
                            strokeWidth="2"
                            strokeOpacity="0.5"
                          />
                          <g stroke="var(--accent-secondary)" strokeWidth="1" strokeOpacity="0.55">
                            <rect x="24" y="26" width="42" height="28" rx="2" fill="var(--accent-secondary-soft)" />
                            <rect x="74" y="34" width="36" height="22" rx="2" fill="var(--accent-secondary-soft)" />
                            <rect x="190" y="128" width="52" height="36" rx="2" fill="var(--accent-secondary-soft)" />
                          </g>
                        </svg>
                      )}

                      {layer.id === 'vector' && (
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 280 200"
                          className="absolute inset-0 h-full w-full"
                          preserveAspectRatio="none"
                        >
                          <rect width="280" height="200" fill="var(--bg-surface)" />
                          <g stroke="var(--accent-highlight)" strokeWidth="1.2" fill="var(--accent-highlight-soft)">
                            <polygon points="36,42 110,28 134,88 54,104" />
                            <polygon points="146,54 236,36 250,118 158,130" />
                            <polygon points="48,120 136,112 146,174 62,178" fill="var(--accent-secondary-soft)" stroke="var(--accent-secondary)" />
                          </g>
                          <g fill="var(--text-primary)">
                            {[
                              [36, 42],
                              [110, 28],
                              [134, 88],
                              [54, 104],
                              [146, 54],
                              [236, 36],
                              [250, 118],
                              [158, 130],
                            ].map(([cx, cy], idx) => (
                              <circle key={idx} cx={cx} cy={cy} r="2.4" />
                            ))}
                          </g>
                        </svg>
                      )}

                      {layer.id === 'heatmap' && (
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 280 200"
                          className="absolute inset-0 h-full w-full"
                          preserveAspectRatio="none"
                        >
                          <rect width="280" height="200" fill="var(--bg-surface)" />
                          <circle cx="98" cy="96" r="54" fill="var(--accent-primary-soft)" />
                          <circle cx="98" cy="96" r="32" fill="none" stroke="var(--accent-primary)" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.65" />
                          <circle cx="98" cy="96" r="14" fill="none" stroke="var(--accent-primary)" strokeWidth="1.2" strokeOpacity="0.8" />
                          <circle cx="198" cy="84" r="46" fill="var(--accent-secondary-soft)" />
                          <circle cx="198" cy="84" r="28" fill="none" stroke="var(--accent-secondary)" strokeWidth="1" strokeOpacity="0.65" />
                        </svg>
                      )}

                      <div className="relative flex items-center justify-between">
                        <span
                          style={{
                            color: layer.accent,
                            borderColor: 'var(--border-subtle)',
                            backgroundColor: 'var(--bg-surface)',
                          }}
                          className="rounded border px-2 py-0.5 font-mono text-[10px] font-semibold"
                        >
                          {layer.label} · {layer.badge}
                        </span>
                        <Layers className="h-3.5 w-3.5 text-secondary" />
                      </div>

                      <div className="relative rounded-md border border-subtle bg-surface px-2.5 py-1.5">
                        <div className="font-display text-sm font-semibold text-primary">
                          {layer.title}
                        </div>
                        <div className="font-mono text-[10px] text-secondary">{layer.meta}</div>
                      </div>
                    </motion.button>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Layer selector pills below isometric stack */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5 rounded-lg border border-subtle bg-surface p-1.5">
            {stackLayers.map((layer) => {
              const selected = activeLayer === layer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveLayer(layer.id)}
                  className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                    selected
                      ? 'bg-elevated text-primary'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: layer.accent }}
                  />
                  {layer.title.split(' ')[0]}
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
