import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { SectionId } from '../data/site';
import { SectionContext } from './sectionNavigation';

const SECTION_ORDER: SectionId[] = ['home', 'about', 'work', 'notes', 'connect'];

function getHeaderOffset(): number {
  return 84;
}

function scrollElementIntoView(id: SectionId, behavior: ScrollBehavior) {
  if (id === 'home') {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - getHeaderOffset() + 8;
  window.scrollTo({ top: Math.max(0, top), behavior });
}

export function SectionProvider({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const [scrollSection, setScrollSection] = useState<SectionId>('home');
  const lastHandledLocationRef = useRef<string>('');

  const activeSection: SectionId | null = pathname.startsWith('/notes/')
    ? 'notes'
    : pathname === '/'
      ? scrollSection
      : null;

  // Handle route/hash changes (initial load with hash, nav clicks, browser back/forward)
  useEffect(() => {
    const locationKey = `${pathname}${hash}`;

    if (pathname.startsWith('/notes/')) {
      if (lastHandledLocationRef.current !== locationKey) {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
      lastHandledLocationRef.current = locationKey;
      return;
    }

    if (pathname !== '/') {
      lastHandledLocationRef.current = locationKey;
      return;
    }

    const cleanHash = hash.replace('#', '') as SectionId | '';
    const targetId: SectionId =
      cleanHash && SECTION_ORDER.includes(cleanHash as SectionId)
        ? (cleanHash as SectionId)
        : 'home';

    const isInitialMount = lastHandledLocationRef.current === '';
    const behavior: ScrollBehavior = isInitialMount ? 'auto' : 'smooth';

    // Defer slightly on mount/route transition from /notes/:slug so sections are in the DOM
    const timer = window.setTimeout(() => {
      scrollElementIntoView(targetId, behavior);
    }, 30);

    lastHandledLocationRef.current = locationKey;
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  // Track active section while scrolling on the continuous homepage
  useEffect(() => {
    if (pathname !== '/') return;

    let rafId = 0;

    const computeActiveSection = () => {
      rafId = 0;
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // If near the bottom of the document, highlight the final section (connect)
      if (docHeight - scrollBottom <= 40) {
        setScrollSection('connect');
        return;
      }

      const probeY = getHeaderOffset() + window.innerHeight * 0.24;
      let current: SectionId = 'home';

      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = id;
        }
      }

      setScrollSection(current);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(computeActiveSection);
    };

    computeActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  const navigateToSection = useCallback(
    (id: SectionId) => {
      const targetPath = id === 'home' ? '/' : `/#${id}`;

      if (pathname === '/') {
        const currentTargetId = (hash.replace('#', '') || 'home') as SectionId;
        if (currentTargetId === id) {
          // Even if the URL hash is already at this section, smoothly scroll there again
          scrollElementIntoView(id, 'smooth');
        } else {
          navigate(targetPath);
        }
      } else {
        navigate(targetPath);
      }
    },
    [pathname, hash, navigate]
  );

  return (
    <SectionContext.Provider value={{ activeSection, navigateToSection }}>
      {children}
    </SectionContext.Provider>
  );
}
