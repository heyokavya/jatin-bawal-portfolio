import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { WorkSection } from '../components/sections/WorkSection';
import { NotesSection } from '../components/sections/NotesSection';
import { ConnectSection } from '../components/sections/ConnectSection';
import { usePageMeta } from '../hooks/usePageMeta';
import './HomePage.css';
import './AboutPage.css';
import './WorkPage.css';
import './NotesPage.css';
import './ConnectPage.css';

export function HomePage() {
  usePageMeta({
    title: 'Jatin Bawal — Observe. Analyse. Decide.',
    description:
      'Personal digital identity of Jatin Bawal. Exploring financial markets, understanding businesses, and documenting the ideas and decisions that shape my journey.',
  });

  return (
    <div className="page-enter">
      <HeroSection />
      <AboutSection />
      <WorkSection />
      <NotesSection />
      <ConnectSection />
    </div>
  );
}
