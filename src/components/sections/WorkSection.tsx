import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams } from 'react-router-dom';
import { Layers, X } from 'lucide-react';
import {
  WORK_CATEGORIES,
  WORK_ITEMS,
  type WorkCategory,
  type WorkItem,
} from '../../data/work';
import { WorkCardMotif } from '../AbstractMotifs';
import { Reveal } from '../Reveal';
import { handleSpotlightMove } from '../../hooks/useMotion';

export function WorkSection() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<'All' | WorkCategory>('All');
  const [activeWorkId, setActiveWorkId] = useState<string | null>(() =>
    searchParams.get('highlight')
  );

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return WORK_ITEMS;
    return WORK_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeItem: WorkItem | undefined = useMemo(() => {
    if (!activeWorkId) return undefined;
    return WORK_ITEMS.find((item) => item.id === activeWorkId);
  }, [activeWorkId]);

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveWorkId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItem]);

  const openScope = (id: string) => {
    setActiveWorkId(id);
  };

  const closeScope = () => {
    setActiveWorkId(null);
    if (searchParams.has('highlight')) {
      setSearchParams({}, { replace: true });
    }
  };

  return (
    <section id="work" className="chapter-anchor section chapter-divider">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot eyebrow-dot--orange" aria-hidden="true" />
                <span>03 · Selected Work</span>
              </div>
              <h2 className="work-header__title display-serif">
                Research slots, business explorations &amp; working experiments.
              </h2>
              <p className="work-header__lead editorial-serif">
                A dedicated space for market research, business breakdowns, trading and investing
                experiments, strategic ideas, and personal projects.
              </p>
            </div>
          </div>

          <div className="work-transparency-banner" role="note">
            <Layers size={18} className="work-transparency-banner__icon" aria-hidden="true" />
            <p>
              <strong>Editorial Transparency:</strong> The entries below are clearly labelled
              placeholders and active frameworks. Real studies will be published here gradually—no
              fabricated projects, returns, holdings, or track records are presented.
            </p>
          </div>
        </Reveal>

        <div className="work-controls-spacer">
          <div className="filter-bar" role="tablist" aria-label="Filter work by category">
            {WORK_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`filter-pill ${active ? 'filter-pill--active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="work-grid">
          {filteredItems.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 65}>
              <article
                className="work-card spotlight-surface"
                onMouseMove={handleSpotlightMove}
              >
                <div className="work-card__top">
                  <span className="mono-label work-card__index">{item.index}</span>
                  <span
                    className={`tag ${
                      item.status === 'In Exploration'
                        ? 'tag--orange'
                        : item.status === 'Placeholder'
                          ? 'tag--red'
                          : ''
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="work-card__motif">
                  <WorkCardMotif motif={item.motif} />
                </div>

                <div className="mono-label work-card__category">{item.category}</div>
                <h3 className="work-card__title display-serif">{item.title}</h3>
                <p className="work-card__summary">{item.summary}</p>

                <ul className="work-card__scope">
                  {item.scope.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>

                <div className="work-card__footer">
                  <span className="work-card__note">{item.note}</span>
                  <button
                    type="button"
                    className="work-card__inspect"
                    onClick={() => openScope(item.id)}
                  >
                    View Brief
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {activeItem &&
        createPortal(
          <div
            className="work-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="work-modal-title"
            onClick={closeScope}
          >
            <div className="work-modal" onClick={(e) => e.stopPropagation()}>
              <div className="work-modal__header">
                <div className="work-modal__badges">
                  <span className="mono-label">{activeItem.index}</span>
                  <span className="tag tag--orange">{activeItem.status}</span>
                  <span className="tag">{activeItem.category}</span>
                </div>
                <button
                  type="button"
                  className="work-modal__close"
                  aria-label="Close brief"
                  onClick={closeScope}
                >
                  <X size={18} />
                </button>
              </div>

              <h3 id="work-modal-title" className="work-modal__title display-serif">
                {activeItem.title}
              </h3>
              <p className="work-modal__summary editorial-serif">{activeItem.summary}</p>

              <div className="work-modal__section">
                <span className="mono-label work-modal__label">Planned Study Scope</span>
                <ul className="work-modal__list">
                  {activeItem.scope.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="work-modal__callout">
                <span className="mono-label">Status Note</span>
                <p>{activeItem.note}</p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
