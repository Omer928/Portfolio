import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Compass, MapPin } from 'lucide-react';
import SpatialMap from './SpatialMap';
import { projectCategories, projects } from '../data/portfolioData';
import { EASE_CARTO, VIEWPORT_ONCE, fadeUpVariants } from '../lib/motion';

function formatShortCoords([lat, lng]) {
  return `${Math.abs(lat).toFixed(2)}°${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lng).toFixed(2)}°${
    lng >= 0 ? 'E' : 'W'
  }`;
}

export default function ProjectShowcase({ theme, onInspectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProjectId, setActiveProjectId] = useState(projects[0].id);
  const cardRefs = useRef(new Map());
  const hoverTimerRef = useRef(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  // Keep activeProjectId valid when filter changes
  useEffect(() => {
    if (!filteredProjects.some((p) => p.id === activeProjectId)) {
      setActiveProjectId(filteredProjects[0]?.id ?? null);
    }
  }, [filteredProjects, activeProjectId]);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    };
  }, []);

  const handleSelectProject = (projectId, shouldScroll = false) => {
    setActiveProjectId(projectId);
    if (shouldScroll) {
      const node = cardRefs.current.get(projectId);
      if (node) {
        node.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  };

  const handleCardHover = (projectId) => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => {
      setActiveProjectId(projectId);
    }, 180);
  };

  const handleCardLeave = () => {
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  return (
    <section
      id="map"
      className="relative scroll-mt-20 border-b border-subtle py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent-highlight">
              <Compass className="h-3.5 w-3.5" />
              Interactive Study-Area Explorer
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Spatial Project Showcase
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
              Select a study area on the cartographic map or hover any project card to smoothly fly
              to its coordinates. Click <span className="text-primary font-medium">Inspect Case Study</span> to
              explore methodology and interactive Before / After imagery.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter GIS projects by domain"
          >
            {projectCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  id={`filter-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isSelected}
                  className={`relative rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                    isSelected
                      ? 'text-on-accent'
                      : 'border border-subtle bg-surface text-secondary hover:border-strong hover:text-primary'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ duration: 0.3, ease: EASE_CARTO }}
                      className="absolute inset-0 z-0 rounded-full bg-accent-primary"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left / Top Sticky Interactive Map */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <SpatialMap
              theme={theme}
              projects={filteredProjects}
              activeProjectId={activeProjectId}
              onSelectProject={handleSelectProject}
            />
          </div>

          {/* Right / Bottom Filterable Project List */}
          <div id="projects" className="scroll-mt-24 space-y-4 lg:col-span-5">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => {
                const isActive = project.id === activeProjectId;
                return (
                  <motion.article
                    key={project.id}
                    ref={(el) => {
                      if (el) cardRefs.current.set(project.id, el);
                      else cardRefs.current.delete(project.id);
                    }}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: EASE_CARTO }}
                    onMouseEnter={() => handleCardHover(project.id)}
                    onMouseLeave={handleCardLeave}
                    onClick={() => handleSelectProject(project.id, false)}
                    className={`studio-card studio-card-hover cursor-pointer rounded-xl p-5 ${
                      isActive ? 'border-accent-primary' : ''
                    }`}
                  >
                    <div className="mb-2.5 flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span
                        className="inline-flex items-center gap-1.5 rounded border border-subtle px-2 py-0.5 font-semibold"
                        style={{
                          color: project.accent,
                          backgroundColor: project.accentSoft,
                        }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: project.accent }}
                        />
                        {project.category}
                      </span>
                      <span className="tabular-nums text-secondary">
                        {formatShortCoords(project.coords)}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold leading-snug text-primary">
                      {project.title}
                    </h3>

                    <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] text-secondary">
                      <MapPin className="h-3 w-3 text-accent-secondary" />
                      {project.locationName} · {project.year}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-secondary">
                      {project.shortSummary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-subtle bg-elevated px-2 py-0.5 font-mono text-[10px] text-primary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-subtle pt-3.5">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-secondary">
                        {isActive ? '● Locked on Map' : 'Click to Fly To'}
                      </span>
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          setActiveProjectId(project.id);
                          onInspectProject(project);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-md border border-strong bg-elevated px-3 py-1.5 font-mono text-xs font-semibold text-primary transition-colors hover:border-accent-primary hover:text-accent-primary"
                      >
                        Inspect Case Study
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
