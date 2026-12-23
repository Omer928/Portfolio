import { motion } from 'framer-motion';
import { Code2, Database, Layers, Satellite } from 'lucide-react';
import { techStackDomains } from '../data/portfolioData';
import { VIEWPORT_ONCE, fadeUpVariants, staggerContainerVariants } from '../lib/motion';

const iconByDomain = {
  'gis-cartography': Layers,
  'programming-automation': Code2,
  'remote-sensing': Satellite,
  'data-deployment': Database,
};

export default function TechStackSection() {
  return (
    <section
      id="stack"
      className="relative scroll-mt-20 border-b border-subtle py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mb-10 max-w-2xl"
        >
          <span className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent-secondary">
            <Layers className="h-3.5 w-3.5" />
            Capabilities Matrix
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Geospatial Tech Stack
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
            Structured across four core operational domains — tagged by daily{' '}
            <span className="font-mono text-accent-secondary">Core</span> vs.{' '}
            <span className="font-mono text-primary">Applied</span> proficiency rather than
            arbitrary percentage bars.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 gap-5 md:grid-cols-12"
        >
          {techStackDomains.map((domain) => {
            const Icon = iconByDomain[domain.id] || Layers;
            return (
              <motion.article
                key={domain.id}
                variants={fadeUpVariants}
                className={`studio-card studio-card-hover rounded-xl p-6 ${domain.span}`}
              >
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-subtle"
                      style={{
                        backgroundColor: domain.accentSoft,
                        color: domain.accent,
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-semibold text-primary">{domain.title}</h3>
                  </div>
                  <span className="shrink-0 whitespace-nowrap rounded border border-subtle bg-elevated px-2 py-0.5 font-mono text-[10px] text-secondary">
                    {domain.skills.length} tools
                  </span>
                </div>

                <p className="mb-5 text-sm leading-relaxed text-secondary">
                  {domain.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {domain.skills.map((skill) => {
                    const isCore = skill.level === 'Core';
                    return (
                      <div
                        key={skill.name}
                        className="inline-flex items-center gap-2 rounded-md border border-subtle bg-elevated px-3 py-1.5"
                      >
                        <span className="text-xs font-medium text-primary">{skill.name}</span>
                        <span
                          className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider ${
                            isCore
                              ? 'bg-[var(--accent-secondary-soft)] text-accent-secondary'
                              : 'border border-subtle bg-surface text-secondary'
                          }`}
                        >
                          {skill.level}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
