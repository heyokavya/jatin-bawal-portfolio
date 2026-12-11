import { useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG, type SectionId } from '../data/site';
import { SOCIAL_PROFILES } from '../data/connect';
import { useSectionNavigation } from '../context/sectionNavigation';
import { StarfieldCanvas } from './StarfieldCanvas';
import './Layout.css';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { activeSection, navigateToSection } = useSectionNavigation();
  const { pathname } = useLocation();
  const primarySocial = SOCIAL_PROFILES.find((item) => item.isPrimary);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    navigateToSection(sectionId);
  };

  const isNavItemActive = (id: SectionId) => {
    if (pathname.startsWith('/notes/')) {
      return id === 'notes';
    }
    return activeSection === id;
  };

  return (
    <div className="site-shell">
      <StarfieldCanvas />

      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container site-header__inner">
          <a
            href="/"
            className="brand-mark"
            aria-label={`${SITE_CONFIG.fullName} — Home`}
            onClick={(e) => handleNavClick(e, 'home')}
          >
            <span className="brand-mark__dot" aria-hidden="true" />
            <span className="brand-mark__text">
              <span className="brand-mark__name">{SITE_CONFIG.fullName}</span>
              <span className="brand-mark__sub">Observe · Analyse · Decide</span>
            </span>
          </a>

          <nav className="site-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item.id);
              return (
                <a
                  key={item.id}
                  href={item.path}
                  aria-current={active ? 'location' : undefined}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`site-nav__link ${active ? 'site-nav__link--active' : ''}`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div id="mobile-nav-drawer" className="mobile-drawer">
            <div className="container mobile-drawer__inner">
              <div className="mobile-drawer__philosophy">{SITE_CONFIG.philosophy}</div>
              <nav className="mobile-drawer__nav" aria-label="Mobile navigation">
                {NAV_ITEMS.map((item, idx) => {
                  const active = isNavItemActive(item.id);
                  return (
                    <a
                      key={item.id}
                      href={item.path}
                      aria-current={active ? 'location' : undefined}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`mobile-drawer__link ${
                        active ? 'mobile-drawer__link--active' : ''
                      }`}
                    >
                      <span className="mobile-drawer__num">0{idx + 1}</span>
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </div>
        )}
      </header>

      <main id="main-content" className="site-main">
        {children}
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="site-footer__top">
            <div className="site-footer__identity">
              <div className="site-footer__brand">
                <span className="brand-mark__dot" aria-hidden="true" />
                <span>{SITE_CONFIG.fullName}</span>
              </div>
              <p className="site-footer__philosophy">{SITE_CONFIG.philosophy}</p>
            </div>

            <div className="site-footer__links-group">
              <span className="mono-label site-footer__heading">Sections</span>
              <ul className="site-footer__list">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.path}
                      className="site-footer__link"
                      onClick={(e) => handleNavClick(e, item.id)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="site-footer__links-group">
              <span className="mono-label site-footer__heading">Primary Channel</span>
              {primarySocial && primarySocial.url ? (
                <a
                  href={primarySocial.url}
                  target="_blank"
                  rel="noreferrer"
                  className="site-footer__social"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={15} />
                </a>
              ) : (
                <a
                  href="/#connect"
                  className="site-footer__link"
                  onClick={(e) => handleNavClick(e, 'connect')}
                >
                  Connect Section
                </a>
              )}
              <p className="site-footer__note">{SITE_CONFIG.locationNote}</p>
            </div>
          </div>

          <div className="site-footer__bottom">
            <p className="site-footer__disclaimer">{SITE_CONFIG.disclaimer}</p>
            <p className="site-footer__copyright">
              © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.fullName}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
