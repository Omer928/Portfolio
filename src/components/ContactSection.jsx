import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { profile } from '../data/portfolioData';
import { EASE_CARTO, VIEWPORT_ONCE, fadeUpVariants } from '../lib/motion';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = profile.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const mailtoFallback = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${formState.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `${formState.message}\n\nReply to: ${formState.email || ''}`
  )}`;

  return (
    <footer id="contact" className="relative scroll-mt-20 pt-20 pb-12 sm:pt-24 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Direct Channels */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-5"
          >
            <span className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent-secondary">
              <Mail className="h-3.5 w-3.5" />
              Establish Contact
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Let&apos;s Map Something Meaningful.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-secondary sm:text-base">
              Open to GIS Analyst, Spatial Data Engineer, Remote Sensing, and Geospatial Automation
              roles as well as focused freelance consulting.
            </p>

            {/* Copy Email Card */}
            <div className="studio-card mt-7 rounded-xl p-4">
              <div className="mb-2 font-mono text-[10px] uppercase tracking-widest text-secondary">
                Direct Email
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all font-mono text-sm font-medium text-primary hover:text-accent-primary"
                >
                  {profile.email}
                </a>
                <button
                  id="btn-copy-email"
                  type="button"
                  onClick={handleCopyEmail}
                  className="relative inline-flex items-center gap-1.5 rounded-md border border-strong bg-elevated px-3 py-1.5 font-mono text-xs font-semibold text-primary transition-colors hover:border-accent-primary hover:text-accent-primary"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent-secondary" />
                      <span className="text-accent-secondary">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-card studio-card-hover group flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-primary hover:text-accent-primary"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 text-accent-primary" />
                  LinkedIn Profile
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-secondary group-hover:text-accent-primary" />
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-card studio-card-hover group flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-primary hover:text-accent-primary"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Github className="h-4 w-4 text-accent-secondary" />
                  GitHub (@{profile.githubUsername})
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-secondary group-hover:text-accent-primary" />
              </a>
              <a
                href={profile.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-card studio-card-hover group flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-primary hover:text-accent-primary"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Globe className="h-4 w-4 text-accent-highlight" />
                  Live Portfolio (Pages)
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-secondary group-hover:text-accent-primary" />
              </a>
            </div>
          </motion.div>

          {/* Right Contact Form UI */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-7"
          >
            <div className="studio-card rounded-xl p-6 sm:p-8">
              <h3 className="mb-1 text-xl font-semibold text-primary">Send a Quick Brief</h3>
              <p className="mb-6 text-sm text-secondary">
                Share details about a geospatial project, role, or dataset challenge.
              </p>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: EASE_CARTO }}
                    className="rounded-lg border border-accent-secondary bg-[var(--accent-secondary-soft)] p-6 text-center"
                  >
                    <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-accent-secondary bg-surface text-accent-secondary">
                      <Check className="h-5 w-5" />
                    </div>
                    <h4 className="font-display text-lg font-semibold text-primary">
                      Brief Drafted Successfully
                    </h4>
                    <p className="mx-auto mt-2 max-w-md text-sm text-secondary">
                      Since this is a static GitHub Pages portfolio, click below to launch your
                      email client with your message pre-filled to {profile.email}.
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-3">
                      <a
                        href={mailtoFallback}
                        className="btn-primary inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold"
                      >
                        <Mail className="h-4 w-4" />
                        Open in Mail App
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setFormState({ name: '', email: '', message: '' });
                        }}
                        className="btn-secondary rounded-lg px-5 py-2.5 text-sm font-semibold"
                      >
                        Write Another
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block font-mono text-xs text-secondary"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="Your name"
                          className="w-full rounded-lg border border-subtle bg-elevated px-4 py-2.5 text-sm text-primary placeholder:text-muted transition-colors focus:border-accent-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block font-mono text-xs text-secondary"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="you@organization.com"
                          className="w-full rounded-lg border border-subtle bg-elevated px-4 py-2.5 text-sm text-primary placeholder:text-muted transition-colors focus:border-accent-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block font-mono text-xs text-secondary"
                      >
                        Project / Role Details
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Describe your spatial question, study area, or hiring opportunity..."
                        className="w-full resize-none rounded-lg border border-subtle bg-elevated px-4 py-2.5 text-sm text-primary placeholder:text-muted transition-colors focus:border-accent-primary focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-secondary">
                        <MapPin className="h-3.5 w-3.5 text-accent-secondary" />
                        {profile.location} · GMT+2 / Remote
                      </span>
                      <button
                        id="btn-submit-contact"
                        type="submit"
                        className="btn-primary inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold hover:-translate-y-0.5"
                      >
                        <Send className="h-4 w-4" />
                        Prepare Message
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Bottom Copyright & Disclaimer Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-subtle pt-6 font-mono text-[11px] text-secondary sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}. Built with React, Leaflet &amp;
            Tailwind CSS.
          </p>
          <p>Sanitized GIS case studies — no confidential client data published.</p>
        </div>
      </div>

      {/* Floating Copy-to-Clipboard Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: EASE_CARTO }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-lg border border-accent-secondary bg-surface px-4 py-2.5 font-mono text-xs font-semibold text-accent-secondary shadow-[var(--card-hover-shadow)]"
          >
            <Check className="h-4 w-4" />
            Copied! {profile.email}
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
