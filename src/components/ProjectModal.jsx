import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, MapPin, X } from 'lucide-react';
import BeforeAfterSlider from './BeforeAfterSlider';
import { EASE_CARTO } from '../lib/motion';

function formatCoords([lat, lng]) {
  return `${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lng).toFixed(4)}° ${
    lng >= 0 ? 'E' : 'W'
  }`;
}

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          style={{ backgroundColor: 'var(--modal-scrim)' }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.32, ease: EASE_CARTO }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90svh] w-full max-w-4xl overflow-y-auto rounded-xl border border-strong bg-surface p-5 shadow-[var(--card-hover-shadow)] sm:p-8"
          >
            {/* Header */}
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-subtle pb-4">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <span
                    className="rounded border border-subtle px-2 py-0.5 font-semibold"
                    style={{
                      color: project.accent,
                      backgroundColor: project.accentSoft,
                    }}
                  >
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-secondary">
                    <MapPin className="h-3 w-3 text-accent-secondary" />
                    {project.locationName}
                  </span>
                  <span className="text-muted">•</span>
                  <span className="text-accent-highlight">{formatCoords(project.coords)}</span>
                </div>
                <h2
                  id="modal-project-title"
                  className="text-2xl font-bold tracking-tight text-primary sm:text-3xl"
                >
                  {project.title}
                </h2>
              </div>

              <button
                id="btn-close-modal"
                type="button"
                onClick={onClose}
                aria-label="Close case study modal"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-subtle bg-elevated text-secondary transition-colors hover:border-strong hover:text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Interactive Before / After Slider */}
            <div className="mb-6">
              <BeforeAfterSlider
                beforeImage={project.comparison.beforeImage}
                afterImage={project.comparison.afterImage}
                beforeLabel={project.comparison.beforeLabel}
                afterLabel={project.comparison.afterLabel}
                altTitle={project.title}
              />
              <p className="mt-2.5 text-xs leading-relaxed text-secondary">
                {project.comparison.caption}
              </p>
            </div>

            {/* Key Findings Metrics Grid */}
            <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {project.findings.map((finding) => (
                <div
                  key={finding.label}
                  className="rounded-lg border border-subtle bg-elevated p-3"
                >
                  <div className="font-mono text-lg font-semibold text-accent-highlight">
                    {finding.value}
                  </div>
                  <div className="mt-0.5 text-[11px] text-secondary">{finding.label}</div>
                </div>
              ))}
            </div>

            {/* Problem & Methodology */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent-primary">
                  Problem Statement
                </h3>
                <p className="text-sm leading-relaxed text-secondary">
                  {project.problemStatement}
                </p>

                <h3 className="mb-2 mt-5 font-mono text-xs font-semibold uppercase tracking-wider text-accent-secondary">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-subtle bg-elevated px-2.5 py-1 font-mono text-[11px] text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-7">
                <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-accent-highlight">
                  Spatial Methodology
                </h3>
                <ul className="space-y-2.5">
                  {project.methodology.map((step, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2.5 rounded-lg border border-subtle bg-elevated p-3 text-sm leading-relaxed text-primary"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-secondary" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-subtle pt-5">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold"
              >
                <Github className="h-4 w-4" />
                GitHub Repository
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold"
              >
                <ExternalLink className="h-4 w-4" />
                {project.liveLabel || 'Live Map / Report'}
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
