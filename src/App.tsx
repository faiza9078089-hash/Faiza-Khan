/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar, PageView } from './components/Navbar';
import { StitchId } from './data/crochetData';
import { AboutPage } from './pages/AboutPage';
import { HomePage } from './pages/HomePage';
import { LearnCrochetPage } from './pages/LearnCrochetPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [activeStitchId, setActiveStitchId] = useState<StitchId>('ch');
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(null);

  const handleNavigate = (
    page: PageView,
    options?: { stitchId?: StitchId; sectionId?: string }
  ) => {
    setCurrentPage(page);
    if (options?.stitchId) {
      setActiveStitchId(options.stitchId);
    }
    if (options?.sectionId) {
      setPendingSectionId(options.sectionId);
    } else {
      setPendingSectionId(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (!pendingSectionId) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(pendingSectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setPendingSectionId(null);
    }, 60);

    return () => window.clearTimeout(timer);
  }, [currentPage, pendingSectionId]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF9F2] text-[#51443D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#51443D] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFF9F2]"
      >
        Skip to main content
      </a>

      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'learn' && (
          <LearnCrochetPage
            activeStitchId={activeStitchId}
            onSelectStitch={setActiveStitchId}
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
