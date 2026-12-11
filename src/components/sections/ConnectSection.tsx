import { ArrowUpRight } from 'lucide-react';
import { CONNECT_CONTENT, SOCIAL_PROFILES } from '../../data/connect';
import { SITE_CONFIG } from '../../data/site';
import { Reveal } from '../Reveal';
import { handleSpotlightMove, useMagnetic } from '../../hooks/useMotion';

function LinkedInIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function ConnectSection() {
  const linkedinCtaRef = useMagnetic<HTMLAnchorElement>(0.2);

  const primaryProfile = SOCIAL_PROFILES.find((profile) => profile.isPrimary);
  const additionalProfiles = SOCIAL_PROFILES.filter((profile) => !profile.isPrimary);

  return (
    <section id="connect" className="chapter-anchor section chapter-divider">
      <div className="container">
        <Reveal>
          <div className="connect-header__grid connect-header__grid--section">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                <span>05 · {CONNECT_CONTENT.eyebrow}</span>
              </div>
              <h2 className="connect-header__title display-serif">
                {CONNECT_CONTENT.headline}
              </h2>
            </div>

            <div>
              <p className="connect-header__intro editorial-serif">{CONNECT_CONTENT.intro}</p>
              <p className="connect-header__note">{CONNECT_CONTENT.noFormNote}</p>
            </div>
          </div>
        </Reveal>

        {primaryProfile && (
          <Reveal>
            <div
              className="connect-primary spotlight-surface"
              onMouseMove={handleSpotlightMove}
            >
              <div className="connect-primary__meta">
                <span className="tag tag--red">Primary Channel</span>
                <span className="mono-label connect-primary__identity">
                  {SITE_CONFIG.fullName}
                </span>
              </div>

              <div className="connect-primary__body">
                <div>
                  <h3 className="connect-primary__title display-serif">
                    {primaryProfile.platform}
                  </h3>
                  <p className="connect-primary__desc">{primaryProfile.description}</p>
                </div>

                {primaryProfile.url ? (
                  <a
                    ref={linkedinCtaRef}
                    href={primaryProfile.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--accent-dark connect-primary__cta"
                  >
                    <LinkedInIcon />
                    <span>Connect on LinkedIn</span>
                    <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <span className="tag">Link Pending</span>
                )}
              </div>
            </div>
          </Reveal>
        )}

        <div className="connect-secondary-head">
          <span className="mono-label">Additional Social Profiles</span>
          <span className="connect-secondary-sub">
            Reserved spaces to expand as new channels go live.
          </span>
        </div>

        <div className="connect-grid">
          {additionalProfiles.map((profile, idx) => (
            <Reveal key={profile.id} delayMs={idx * 70}>
              <article
                className="connect-card spotlight-surface"
                onMouseMove={handleSpotlightMove}
              >
                <div className="connect-card__top">
                  <h4 className="connect-card__platform">{profile.platform}</h4>
                  <span
                    className={`tag ${profile.isConfigured ? 'tag--orange' : ''}`}
                  >
                    {profile.isConfigured ? 'Active' : 'Space Reserved'}
                  </span>
                </div>
                <p className="connect-card__desc">{profile.description}</p>
                <div className="connect-card__footer">
                  <span className="mono-label connect-card__handle">{profile.handle}</span>
                  {profile.isConfigured && profile.url && (
                    <a
                      href={profile.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      <span>Open</span>
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
