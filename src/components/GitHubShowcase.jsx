import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  FileCode2,
  GitFork,
  Github,
  Star,
  Terminal,
} from 'lucide-react';
import {
  fallbackRepos,
  languageColors,
  profile,
  repoDescriptionOverrides,
} from '../data/portfolioData';
import { VIEWPORT_ONCE, fadeUpVariants, staggerContainerVariants } from '../lib/motion';

function formatUpdated(isoString) {
  if (!isoString) return 'Recent';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Recent';
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function GitHubShowcase() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadRepos() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${profile.githubUsername}/repos?sort=updated&per_page=6`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
        const data = await res.json();
        if (!Array.isArray(data) || data.length === 0) {
          throw new Error('No repositories returned');
        }
        setRepos(
          data.map((repo) => ({
            ...repo,
            description:
              repo.description ||
              repoDescriptionOverrides[repo.name] ||
              'Geospatial repository maintained on GitHub.',
          }))
        );
        setUsingFallback(false);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setRepos(fallbackRepos);
        setUsingFallback(true);
      } finally {
        setLoading(false);
      }
    }

    loadRepos();
    return () => controller.abort();
  }, []);

  const gridClass =
    repos.length <= 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id="github"
      className="relative scroll-mt-20 border-b border-subtle py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <span className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent-primary">
              <Github className="h-3.5 w-3.5" />
              Live GitHub Feed
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Open-Source Repositories
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
              Public repositories pulled live from{' '}
              <span className="font-mono text-primary">@{profile.githubUsername}</span>
              {usingFallback ? ' (showing cached snapshot due to API limit).' : ' via the GitHub REST API.'}
            </p>
          </div>

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex w-fit items-center gap-2 rounded-lg px-4 py-2.5 font-mono text-xs font-semibold"
          >
            View All on GitHub
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {[0, 1].map((idx) => (
              <div
                key={idx}
                className="studio-card h-44 animate-pulse rounded-xl p-6"
              >
                <div className="h-5 w-36 rounded bg-elevated" />
                <div className="mt-4 h-3 w-full rounded bg-elevated" />
                <div className="mt-2 h-3 w-4/5 rounded bg-elevated" />
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className={`grid gap-5 ${gridClass}`}
          >
            {repos.map((repo) => {
              const langColor = languageColors[repo.language] || 'var(--accent-primary)';
              return (
                <motion.a
                  key={repo.id}
                  variants={fadeUpVariants}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-card studio-card-hover group flex flex-col justify-between rounded-xl p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <FileCode2 className="h-4 w-4 text-accent-primary" />
                        <h3 className="font-mono text-base font-semibold text-primary group-hover:text-accent-primary">
                          {repo.name}
                        </h3>
                      </div>
                      <ExternalLink className="h-4 w-4 shrink-0 text-secondary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-primary" />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-secondary">
                      {repo.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-subtle pt-3.5 font-mono text-xs text-secondary">
                    <div className="flex items-center gap-4">
                      {repo.language && (
                        <span className="inline-flex items-center gap-1.5 text-primary">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: langColor }}
                          />
                          {repo.language}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 text-accent-highlight" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3.5 w-3.5" />
                        {repo.forks_count}
                      </span>
                    </div>
                    <span>Updated {formatUpdated(repo.updated_at)}</span>
                  </div>
                </motion.a>
              );
            })}
          </motion.div>
        )}

        {/* Highlighted Runnable QA/QC Tool Strip */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="studio-card mt-6 flex flex-col items-start justify-between gap-4 rounded-xl p-5 sm:flex-row sm:items-center sm:p-6"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-subtle bg-[var(--accent-secondary-soft)] text-accent-secondary">
              <Terminal className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-primary sm:text-base">
                Runnable Spatial QA/QC Demo Included in This Repo
              </h3>
              <p className="mt-0.5 text-xs text-secondary sm:text-sm">
                Run{' '}
                <code className="rounded border border-subtle bg-elevated px-1.5 py-0.5 font-mono text-xs text-accent-highlight">
                  python scripts/qa_qc_validator.py --self-test
                </code>{' '}
                to verify the seeded anomalies plotted in Giza on the map above.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2">
            <a
              href="https://github.com/Omer928/Portfolio/blob/main/scripts/qa_qc_validator.py"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-subtle bg-elevated px-3.5 py-2 font-mono text-xs font-semibold text-primary transition-colors hover:border-strong hover:text-accent-primary"
            >
              qa_qc_validator.py
            </a>
            <a
              href="https://github.com/Omer928/Portfolio/blob/main/data/sample_parcels.geojson"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-subtle bg-[var(--accent-secondary-soft)] px-3.5 py-2 font-mono text-xs font-semibold text-accent-secondary transition-colors hover:border-accent-secondary"
            >
              sample_parcels.geojson
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
