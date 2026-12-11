import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { NOTES_ARTICLES } from '../data/notes';
import { SITE_CONFIG } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';
import './NotesPage.css';

export function NoteArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const articleIndex = NOTES_ARTICLES.findIndex((item) => item.slug === slug);
  const article = articleIndex >= 0 ? NOTES_ARTICLES[articleIndex] : undefined;

  usePageMeta({
    title: article
      ? `${article.title} — ${SITE_CONFIG.fullName}`
      : `Note Not Found — ${SITE_CONFIG.fullName}`,
    description: article
      ? article.excerpt
      : `Thoughts and notes by ${SITE_CONFIG.fullName}.`,
  });

  if (!article) {
    return (
      <section className="section page-enter">
        <div className="container--narrow not-found-article">
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>Article Not Found</span>
          </div>
          <h1 className="display-serif not-found-article__title">
            This note could not be found.
          </h1>
          <Link to="/#notes" className="btn btn--primary">
            <ArrowLeft size={16} />
            <span>Back to Thoughts &amp; Notes</span>
          </Link>
        </div>
      </section>
    );
  }

  const prevArticle = articleIndex > 0 ? NOTES_ARTICLES[articleIndex - 1] : undefined;
  const nextArticle =
    articleIndex < NOTES_ARTICLES.length - 1 ? NOTES_ARTICLES[articleIndex + 1] : undefined;

  return (
    <article className="section page-enter article-page">
      <div className="container--narrow">
        <Link to="/#notes" className="article-back">
          <ArrowLeft size={15} />
          <span>All Thoughts &amp; Notes</span>
        </Link>

        <header className="article-header">
          <div className="article-header__meta">
            <span className="mono-label">{article.index}</span>
            <span className="tag tag--red">{article.category}</span>
            <span className="mono-label">{article.publishedLabel}</span>
            <span className="mono-label">{article.readingTime}</span>
          </div>

          <h1 className="article-header__title display-serif">{article.title}</h1>
          <p className="article-header__excerpt editorial-serif">{article.excerpt}</p>
        </header>

        <div className="article-takeaway">
          <span className="mono-label article-takeaway__label">Core Takeaway</span>
          <p className="editorial-serif">{article.takeaway}</p>
        </div>

        <div className="article-body">
          {article.sections.map((section, idx) => (
            <section key={idx} className="article-section">
              {section.heading && (
                <h2 className="article-section__heading">{section.heading}</h2>
              )}
              {section.paragraphs.map((paragraph, pIdx) => (
                <p key={pIdx}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>

        <footer className="article-footer">
          <div className="article-author">
            <span className="mono-label">Written by</span>
            <strong>{SITE_CONFIG.fullName}</strong>
            <span className="article-author__philosophy">{SITE_CONFIG.philosophy}</span>
          </div>

          <nav className="article-pagination" aria-label="Adjacent notes">
            {prevArticle ? (
              <Link to={`/notes/${prevArticle.slug}`} className="article-pagination__item">
                <span className="mono-label">
                  <ArrowLeft size={13} /> Previous
                </span>
                <strong>{prevArticle.title}</strong>
              </Link>
            ) : (
              <div />
            )}

            {nextArticle && (
              <Link
                to={`/notes/${nextArticle.slug}`}
                className="article-pagination__item article-pagination__item--right"
              >
                <span className="mono-label">
                  Next <ArrowRight size={13} />
                </span>
                <strong>{nextArticle.title}</strong>
              </Link>
            )}
          </nav>
        </footer>
      </div>
    </article>
  );
}
