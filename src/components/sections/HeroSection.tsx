import { ArrowRight } from 'lucide-react';
import {
  IDENTITY_DOMAINS,
  PHILOSOPHY_STEPS,
  SITE_CONFIG,
} from '../../data/site';
import { useSectionNavigation } from '../../context/sectionNavigation';
import { Reveal } from '../Reveal';
import { handleSpotlightMove, useMagnetic } from '../../hooks/useMotion';

export function HeroSection() {
  const { navigateToSection } = useSectionNavigation();
  const primaryCtaRef = useMagnetic<HTMLAnchorElement>(0.2);
  const secondaryCtaRef = useMagnetic<HTMLAnchorElement>(0.18);

  return (
    <div id="home" className="chapter-anchor">
      {/* Typographic Hero */}
      <section className="hero">
        <div className="container hero__container">
          <div className="hero__topline hero-stagger hero-stagger--1">
            <div className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>{SITE_CONFIG.heroEyebrow}</span>
            </div>
            <span className="hero__index-tag mono-label">NSE · BSE · NIFTY</span>
          </div>

          <h1 className="hero__name display-serif hero-stagger hero-stagger--2">
            JATIN BAWAL<span className="hero__name-dot" aria-hidden="true">.</span>
          </h1>

          <div className="hero__rule hero-stagger hero-stagger--3" aria-hidden="true">
            <span className="hero__rule-red" />
            <span className="hero__rule-line" />
          </div>

          <div className="hero__triad hero-stagger hero-stagger--4" aria-label="Core Philosophy">
            <div className="hero__triad-line">
              <span className="hero__triad-num mono-label">01</span>
              <span className="hero__triad-word">I OBSERVE.</span>
            </div>
            <div className="hero__triad-line">
              <span className="hero__triad-num mono-label">02</span>
              <span className="hero__triad-word hero__triad-word--orange">I ANALYSE.</span>
            </div>
            <div className="hero__triad-line">
              <span className="hero__triad-num mono-label">03</span>
              <span className="hero__triad-word hero__triad-word--red">I DECIDE.</span>
            </div>
          </div>

          <div className="hero__bottom-grid hero-stagger hero-stagger--5">
            <p className="hero__lead editorial-serif">{SITE_CONFIG.heroLead}</p>

            <div className="hero__cta-col">
              <div className="hero__actions">
                <a
                  ref={primaryCtaRef}
                  href="/#notes"
                  className="btn btn--accent-dark"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSection('notes');
                  }}
                >
                  <span>Read Thoughts &amp; Notes</span>
                  <ArrowRight size={16} />
                </a>
                <a
                  ref={secondaryCtaRef}
                  href="/#work"
                  className="btn btn--secondary"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSection('work');
                  }}
                >
                  <span>Explore Selected Work</span>
                </a>
              </div>
            </div>
          </div>

          <div
            className="hero__identity-strip hero-stagger hero-stagger--6"
            aria-label="Areas of identity"
          >
            <span>Investor</span>
            <span className="hero__sep" aria-hidden="true">/</span>
            <span>Trader</span>
            <span className="hero__sep" aria-hidden="true">/</span>
            <span>Business Strategist</span>
            <span className="hero__sep" aria-hidden="true">/</span>
            <span>Entrepreneurial Mindset</span>
          </div>
        </div>
      </section>

      {/* Operating Philosophy Band */}
      <section className="section section--charcoal">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-dot eyebrow-dot--orange" aria-hidden="true" />
                  <span>Operating Philosophy</span>
                </div>
                <h2 className="section-title">How thinking becomes conviction.</h2>
              </div>
              <a
                href="/#about"
                className="text-link"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSection('about');
                }}
              >
                <span>Continue to About</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </Reveal>

          <div className="philosophy-grid">
            {PHILOSOPHY_STEPS.map((step, idx) => (
              <Reveal key={step.number} delayMs={idx * 75}>
                <article
                  className="philosophy-card spotlight-surface"
                  onMouseMove={handleSpotlightMove}
                >
                  <div className="philosophy-card__top">
                    <span className="philosophy-card__num">{step.number}</span>
                    <span
                      className={`philosophy-card__marker philosophy-card__marker--${step.accent}`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="philosophy-card__title">{step.title}</h3>
                  <p className="philosophy-card__headline editorial-serif">{step.headline}</p>
                  <p className="philosophy-card__desc">{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Finance, Markets & Business Identity */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-dot" aria-hidden="true" />
                  <span>Finance · Markets · Business</span>
                </div>
                <h2 className="section-title">Areas of active curiosity &amp; study.</h2>
              </div>
              <p className="identity-intro">
                Built as an evolving record of study—no signal calls, no advisory claims, only
                first-hand observation and structured inquiry.
              </p>
            </div>
          </Reveal>

          <div className="domains-grid">
            {IDENTITY_DOMAINS.map((domain, idx) => (
              <Reveal key={domain.code} delayMs={idx * 65}>
                <article
                  className="domain-card spotlight-surface"
                  onMouseMove={handleSpotlightMove}
                >
                  <div className="domain-card__code mono-label">{domain.code}</div>
                  <h3 className="domain-card__title">{domain.title}</h3>
                  <p className="domain-card__summary">{domain.summary}</p>
                  <div className="domain-card__tags">
                    {domain.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
