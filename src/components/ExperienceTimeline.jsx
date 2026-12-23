import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, Briefcase, GraduationCap, Route } from 'lucide-react';
import { certifications, timeline } from '../data/portfolioData';
import { VIEWPORT_ONCE, fadeUpVariants, staggerContainerVariants } from '../lib/motion';

export default function ExperienceTimeline() {
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 40%'],
  });

  const routeScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative scroll-mt-20 border-b border-subtle py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mb-12 max-w-2xl"
        >
          <span className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent-highlight">
            <Route className="h-3.5 w-3.5" />
            Career &amp; Academic Trajectory
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Workflow &amp; Experience Timeline
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
            From Earth Science foundations at Cairo University and intensive GIS engineering at ITI
            to delivering enterprise PostGIS, remote sensing, and automation systems.
          </p>
        </motion.div>

        {/* Scroll-linked Survey Brass route line inside a relative ref container */}
        <div ref={timelineRef} className="relative mx-auto max-w-4xl pl-8 sm:pl-12">
          {/* Base inactive route track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[2px] bg-subtle sm:left-4"
          />
          {/* Crisp active route line drawing downward with scroll */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: routeScaleY }}
            className="absolute bottom-2 left-3 top-2 w-[2px] origin-top bg-accent-highlight sm:left-4"
          />

          <div className="space-y-6">
            {timeline.map((item) => {
              const isEdu = item.type === 'Education';
              const Icon = isEdu ? GraduationCap : Briefcase;

              return (
                <motion.article
                  key={item.id}
                  variants={fadeUpVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="studio-card studio-card-hover relative rounded-xl p-5 sm:p-6"
                >
                  {/* Crisp geometric waypoint marker on route */}
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: item.accent }}
                    className="absolute -left-[25px] top-7 h-3.5 w-3.5 rounded-full border-2 border-canvas sm:-left-[39px]"
                  />

                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded border border-subtle px-2.5 py-0.5 font-mono text-[11px] font-semibold"
                      style={{
                        color: item.accent,
                        backgroundColor: item.accentSoft,
                      }}
                    >
                      <Icon className="h-3 w-3" />
                      {item.type}
                    </span>
                    <span className="font-mono text-xs text-secondary">
                      {item.period} · {item.location}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-primary sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-accent-highlight">
                    {item.organization}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-secondary">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-subtle bg-elevated px-2.5 py-1 font-mono text-[10px] font-medium text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Certifications Strip */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-16"
        >
          <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent-primary">
            <Award className="h-4 w-4" />
            Certifications &amp; Continuous Training
          </div>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {certifications.map((cert) => (
              <motion.div
                key={cert.title}
                variants={fadeUpVariants}
                className="studio-card studio-card-hover rounded-lg p-4"
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-accent-secondary">
                  {cert.category}
                </div>
                <div className="mt-1.5 text-sm font-semibold leading-snug text-primary">
                  {cert.title}
                </div>
                <div className="mt-1 text-xs text-secondary">{cert.issuer}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
