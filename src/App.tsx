import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom';
import { SectionProvider } from './context/SectionContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { NoteArticlePage } from './pages/NoteArticlePage';

function NotFoundPage() {
  return (
    <section className="section page-enter">
      <div className="container--narrow">
        <div className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          <span>404 — Page Not Found</span>
        </div>
        <h1 className="display-serif" style={{ fontSize: '3rem', margin: '1rem 0 1.5rem' }}>
          This page does not exist.
        </h1>
        <Link to="/" className="btn btn--primary">
          Return Home
        </Link>
      </div>
    </section>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <SectionProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/notes/:slug" element={<NoteArticlePage />} />
            <Route path="/about" element={<Navigate to="/#about" replace />} />
            <Route path="/work" element={<Navigate to="/#work" replace />} />
            <Route path="/notes" element={<Navigate to="/#notes" replace />} />
            <Route path="/connect" element={<Navigate to="/#connect" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </SectionProvider>
    </BrowserRouter>
  );
}

export default App;
