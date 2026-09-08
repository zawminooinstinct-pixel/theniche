import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from '@/lib/LanguageContext';
import Layout from '@/components/Layout';
import HomePage from '@/pages/HomePage';
import WorkPage from '@/pages/WorkPage';
import ProjectPage from '@/pages/ProjectPage';
import ServicesPage from '@/pages/ServicesPage';
import ProcessPage from '@/pages/ProcessPage';
import AboutPage from '@/pages/AboutPage';
import JournalPage from '@/pages/JournalPage';
import JournalPostPage from '@/pages/JournalPostPage';
import ContactPage from '@/pages/ContactPage';

// The Learn section carries the bundled quiz set (~40 kB gzip), so it is
// split out of the initial load and fetched on first visit to /learn.
const LearnPage = lazy(() => import('@/pages/LearnPage'));
const LearnLevelPage = lazy(() => import('@/pages/LearnLevelPage'));
const LearnQuizPage = lazy(() => import('@/pages/LearnQuizPage'));

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/work/:slug" element={<ProjectPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/process" element={<ProcessPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/journal" element={<JournalPage />} />
            <Route path="/journal/:slug" element={<JournalPostPage />} />
            <Route
              path="/learn"
              element={<Suspense fallback={<div className="learn-section section-pad" />}><LearnPage /></Suspense>}
            />
            <Route
              path="/learn/:level"
              element={<Suspense fallback={<div className="learn-section section-pad" />}><LearnLevelPage /></Suspense>}
            />
            <Route
              path="/learn/:level/:part"
              element={<Suspense fallback={<div className="learn-section section-pad" />}><LearnQuizPage /></Suspense>}
            />
            <Route path="/contact" element={<ContactPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
