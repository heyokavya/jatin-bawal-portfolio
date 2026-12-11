import { ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT, INTEREST_CLUSTERS, MILESTONES } from '../../data/about';
import { SITE_CONFIG } from '../../data/site';
import { useSectionNavigation } from '../../context/sectionNavigation';
import { Reveal } from '../Reveal';
import { handleSpotlightMove } from '../../hooks/useMotion';

export function AboutSection() {
  const { navigateToSection } = useSectionNavigation();

  return (
    <div id="about" className="chapter-anchor section--charcoal chapter-divider">
      {/* Chapter Intro */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="about-hero__grid">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-dot" aria-hidden="true" />
                  <span>02 · {ABOUT_CONTENT.eyebrow}</span>
                </div>
                <h2 className="about-hero__title display-serif">{ABOUT_CONTENT.headline}</h2>
              </div>

              <div className="about-hero__intro">
                {ABOUT_CONTENT.introParagraphs.map((paragraph, idx) => (
                  <p key={idx} className="about-lead-paragraph">
                    {paragraph}
                  </p>
                ))}

                <div className="about-identity-pills">
                  <span className="tag tag--red">Investor</span>
                  <span className="tag tag--orange">Trader</span>
                  <span className="tag">Business Strategist</span>
                  <span className="tag">Entrepreneurial Mindset</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Narrative Blocks */}
          <div className="about-narrative-grid about-narrative-grid--spaced">
            <Reveal>
              <article
                className="about-block spotlight-surface"
                onMouseMove={handleSpotlightMove}
              >
                <span className="mono-label about-block__kicker">01 / Curiosity</span>
                <h3 className="about-block__title display-serif">
                  {ABOUT_CONTENT.backgroundTitle}
                </h3>
                {ABOUT_CONTENT.backgroundParagraphs.map((paragraph, idx) => (
                  <p key={idx} className="about-block__body">
                    {paragraph}
                  </p>
                ))}
              </article>
            </Reveal>

            <Reveal delayMs={80}>
              <article
                className="about-block spotlight-surface"
                onMouseMove={handleSpotlightMove}
              >
                <span className="mono-label about-block__kicker">02 / Perspective</span>
                <h3 className="about-block__title display-serif">
                  {ABOUT_CONTENT.relationshipTitle}
                </h3>
                {ABOUT_CONTENT.relationshipParagraphs.map((paragraph, idx) => (
                  <p key={idx} className="about-block__body">
                    {paragraph}
                  </p>
                ))}
              </article>
            </Reveal>

            <Reveal delayMs={120} className="about-block--span">
              <article
                className="about-block about-block--wide spotlight-surface"
                onMouseMove={handleSpotlightMove}
              >
                <div className="about-block__split">
                  <div>
                    <span className="mono-label about-block__kicker">03 / Method</span>
                    <h3 className="about-block__title display-serif">
                      {ABOUT_CONTENT.learningTitle}
                    </h3>
                    {ABOUT_CONTENT.learningParagraphs.map((paragraph, idx) => (
                      <p key={idx} className="about-block__body">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="about-clusters">
                    <span className="mono-label about-clusters__heading">Core Focus Areas</span>
                    {INTEREST_CLUSTERS.map((cluster) => (
                      <div key={cluster.label} className="about-cluster">
                        <h4 className="about-cluster__label">{cluster.label}</h4>
                        <div className="about-cluster__items">
                          {cluster.items.map((item) => (
                            <span key={item} className="tag">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          </div>

          {/* Philosophy Quote & Milestones */}
          <Reveal>
            <div className="about-philosophy-head about-philosophy-head--spaced">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-dot" aria-hidden="true" />
                  <span>Personal Philosophy</span>
                </div>
                <h3 className="section-title">{SITE_CONFIG.philosophy}</h3>
              </div>
              <blockquote className="about-quote editorial-serif">
                “{ABOUT_CONTENT.philosophyQuote}”
              </blockquote>
            </div>
          </Reveal>

          <div className="about-milestones-wrap">
            <Reveal>
              <div className="section-header">
                <div>
                  <div className="eyebrow">
                    <span className="eyebrow-dot eyebrow-dot--orange" aria-hidden="true" />
                    <span>Milestones</span>
                  </div>
                  <h3 className="section-title">Where the journey stands today.</h3>
                </div>
                <p className="about-milestones-note">
                  Documented honestly—tracking active foundations and what is being built next.
                </p>
              </div>
            </Reveal>

            <div className="milestones-list">
              {MILESTONES.map((milestone, idx) => (
                <Reveal key={milestone.title} delayMs={idx * 60}>
                  <div className="milestone-row">
                    <div className="milestone-row__meta">
                      <span className="mono-label milestone-row__step">0{idx + 1}</span>
                      <span
                        className={`tag ${
                          milestone.status === 'completed'
                            ? 'tag--red'
                            : milestone.status === 'active'
                              ? 'tag--orange'
                              : ''
                        }`}
                      >
                        {milestone.phase}
                      </span>
                    </div>
                    <div className="milestone-row__content">
                      <h4 className="milestone-row__title">{milestone.title}</h4>
                      <p className="milestone-row__desc">{milestone.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="about-cta-bar">
              <a
                href="/#work"
                className="text-link"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSection('work');
                }}
              >
                <span>Next Chapter: Selected Work</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
