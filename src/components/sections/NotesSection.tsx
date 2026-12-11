import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  NOTE_CATEGORIES,
  NOTES_ARTICLES,
  type NoteCategory,
} from '../../data/notes';
import { Reveal } from '../Reveal';
import { handleSpotlightMove } from '../../hooks/useMotion';

export function NotesSection() {
  const [activeCategory, setActiveCategory] = useState<'All' | NoteCategory>('All');

  const filteredNotes = useMemo(() => {
    if (activeCategory === 'All') return NOTES_ARTICLES;
    return NOTES_ARTICLES.filter((note) => note.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="notes"
      className="chapter-anchor section section--charcoal chapter-divider"
    >
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                <span>04 · Thoughts &amp; Notes</span>
              </div>
              <h2 className="notes-header__title display-serif">
                Written reflections on markets, businesses &amp; principles.
              </h2>
              <p className="notes-header__lead editorial-serif">
                An unhurried archive organized across Market Notes, Business Perspectives,
                Lessons &amp; Experiences, and Personal Principles. New entries are added
                gradually as ideas earn clarity.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="notes-controls">
          <div className="filter-bar" role="tablist" aria-label="Filter notes by category">
            {NOTE_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`filter-pill ${isSelected ? 'filter-pill--active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <span className="mono-label notes-count">
            {filteredNotes.length} {filteredNotes.length === 1 ? 'Entry' : 'Entries'}
          </span>
        </div>

        <div className="notes-archive-grid">
          {filteredNotes.map((note, idx) => (
            <Reveal key={note.slug} delayMs={idx * 65}>
              <Link
                to={`/notes/${note.slug}`}
                className="note-card spotlight-surface"
                onMouseMove={handleSpotlightMove}
              >
                <div className="note-card__top">
                  <span className="mono-label note-card__index">{note.index}</span>
                  <span className="tag tag--orange">{note.category}</span>
                </div>

                <h3 className="note-card__title display-serif">{note.title}</h3>
                <p className="note-card__excerpt">{note.excerpt}</p>

                <div className="note-card__footer">
                  <span className="mono-label note-card__meta">
                    {note.publishedLabel} · {note.readingTime}
                  </span>
                  <span className="note-card__read">
                    Read <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="notes-forthcoming">
          <span className="mono-label notes-forthcoming__label">Archive Status</span>
          <p>
            More notes across NIFTY / NSE / BSE observations, business readings, and personal
            lessons will be added gradually over time.
          </p>
        </div>
      </div>
    </section>
  );
}
