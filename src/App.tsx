import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ListeningView } from './components/ListeningView';
import { MockTestView } from './components/MockTestView';
import { PdfPreviewModal } from './components/PdfPreviewModal';
import { ReadingView } from './components/ReadingView';
import { SpeakingView } from './components/SpeakingView';
import { TheoryView } from './components/TheoryView';
import { WritingView } from './components/WritingView';
import { ProgressData, SectionKey } from './types/curriculum';
import { playChime, stopSpeaking } from './utils/audio';
import { loadProgress, saveProgress } from './utils/progress';

const MOBILE_TABS: { key: SectionKey; label: string }[] = [
  { key: 'home', label: 'Trang chủ' },
  { key: 'theory', label: 'Lý thuyết' },
  { key: 'speaking', label: 'Nói' },
  { key: 'listening', label: 'Nghe' },
  { key: 'reading', label: 'Đọc' },
  { key: 'writing', label: 'Viết' },
];

export default function App() {
  const [section, setSection] = useState<SectionKey>('home');
  const [progress, setProgress] = useState<ProgressData>(() => loadProgress());
  const [pdfOpen, setPdfOpen] = useState(false);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const handleNavigate = useCallback((next: SectionKey) => {
    stopSpeaking();
    setSection(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleUpdateProfile = useCallback((name: string, className: string) => {
    setProgress((prev) => ({ ...prev, childName: name, className }));
  }, []);

  const handleToggleSound = useCallback(() => {
    setProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  }, []);

  const handleMarkUnitReviewed = useCallback((unitId: number) => {
    setProgress((prev) => {
      if (prev.reviewedUnits.includes(unitId)) return prev;
      playChime('correct', prev.soundEnabled);
      return {
        ...prev,
        stars: prev.stars + 1,
        reviewedUnits: [...prev.reviewedUnits, unitId].sort((a, b) => a - b),
      };
    });
  }, []);

  const handleScoreUpdate = useCallback(
    (key: 'speaking' | 'listening' | 'reading' | 'writing', correct: number, total: number) => {
      setProgress((prev) => {
        const currentBest = prev.bestScores[key];
        const isFirstCompletion = !currentBest;
        const isBetter = !currentBest || correct > currentBest.correct;
        return {
          ...prev,
          stars: isFirstCompletion ? prev.stars + 2 : isBetter ? prev.stars + 1 : prev.stars,
          bestScores: {
            ...prev.bestScores,
            [key]: isBetter ? { correct, total } : currentBest,
          },
        };
      });
    },
    []
  );

  const handleSpeakingComplete = useCallback(
    (correct: number, total: number) => handleScoreUpdate('speaking', correct, total),
    [handleScoreUpdate]
  );

  const handleListeningComplete = useCallback(
    (correct: number, total: number) => handleScoreUpdate('listening', correct, total),
    [handleScoreUpdate]
  );

  const handleReadingComplete = useCallback(
    (correct: number, total: number) => handleScoreUpdate('reading', correct, total),
    [handleScoreUpdate]
  );

  const handleWritingComplete = useCallback(
    (correct: number, total: number) => handleScoreUpdate('writing', correct, total),
    [handleScoreUpdate]
  );

  const handleMockComplete = useCallback((correct: number, total: number, outOf10: number) => {
    setProgress((prev) => {
      const currentBest = prev.bestScores.mock;
      const bonus = outOf10 >= 9 ? 3 : outOf10 >= 7 ? 2 : 1;
      return {
        ...prev,
        stars: prev.stars + bonus,
        bestScores: {
          ...prev.bestScores,
          mock:
            !currentBest || outOf10 >= currentBest.bestOutOf10
              ? { correct, total, bestOutOf10: outOf10 }
              : currentBest,
        },
      };
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC] text-slate-900">
      <Header activeSection={section} onNavigate={handleNavigate} />

      {/* Mobile horizontal tab strip (non-sticky so mobile chrome stays minimal) */}
      <nav
        aria-label="Chọn phần ôn tập"
        className="md:hidden bg-white border-b border-slate-200 overflow-x-auto"
      >
        <div className="flex items-center gap-1 px-4 py-2 min-w-max">
          {MOBILE_TABS.map((t) => {
            const active = section === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => handleNavigate(t.key)}
                className={`px-3 py-1.5 text-sm font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-sky-50 text-sky-700 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </nav>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-8">
        {section === 'home' && (
          <HomeView
            progress={progress}
            onNavigate={handleNavigate}
            onUpdateProfile={handleUpdateProfile}
            onToggleSound={handleToggleSound}
            onOpenPdf={() => setPdfOpen(true)}
          />
        )}

        {section === 'theory' && (
          <TheoryView
            reviewedUnits={progress.reviewedUnits}
            onMarkUnitReviewed={handleMarkUnitReviewed}
            onGoPractice={() => handleNavigate('speaking')}
          />
        )}

        {section === 'speaking' && (
          <SpeakingView
            soundEnabled={progress.soundEnabled}
            onCompleteScore={handleSpeakingComplete}
          />
        )}

        {section === 'listening' && (
          <ListeningView
            soundEnabled={progress.soundEnabled}
            onCompleteScore={handleListeningComplete}
          />
        )}

        {section === 'reading' && (
          <ReadingView
            soundEnabled={progress.soundEnabled}
            onCompleteScore={handleReadingComplete}
          />
        )}

        {section === 'writing' && (
          <WritingView
            soundEnabled={progress.soundEnabled}
            onCompleteScore={handleWritingComplete}
          />
        )}

        {section === 'mock' && (
          <MockTestView
            childName={progress.childName}
            soundEnabled={progress.soundEnabled}
            onCompleteMock={handleMockComplete}
            onBackHome={() => handleNavigate('home')}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>Bé Học Tiếng Anh 1 · Ôn tập Review 1 (Units 1–8)</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setPdfOpen(true)}
              className="hover:text-slate-900 underline underline-offset-4 cursor-pointer"
            >
              Xem đề cương PDF
            </button>
            <button
              type="button"
              onClick={handleToggleSound}
              className="hover:text-slate-900 cursor-pointer"
            >
              {progress.soundEnabled ? 'Tắt âm hiệu' : 'Bật âm hiệu'}
            </button>
          </div>
        </div>
      </footer>

      <PdfPreviewModal open={pdfOpen} onClose={() => setPdfOpen(false)} />
    </div>
  );
}
