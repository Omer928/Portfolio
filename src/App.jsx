import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProjectShowcase from './components/ProjectShowcase';
import TechStackSection from './components/TechStackSection';
import ExperienceTimeline from './components/ExperienceTimeline';
import GitHubShowcase from './components/GitHubShowcase';
import ContactSection from './components/ContactSection';
import CoordinateHUD from './components/CoordinateHUD';
import ProjectModal from './components/ProjectModal';

function getInitialTheme() {
  try {
    return localStorage.getItem('gis-portfolio-theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('gis-portfolio-theme', theme);
    } catch {
      // Ignore storage access errors in private browsing modes
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#F4F1EA' : '#121311');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh bg-canvas text-primary transition-colors duration-200">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <HeroSection />
          <ProjectShowcase theme={theme} onInspectProject={setSelectedProject} />
          <TechStackSection />
          <ExperienceTimeline />
          <GitHubShowcase />
        </main>
        <ContactSection />
        <CoordinateHUD />
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </MotionConfig>
  );
}
