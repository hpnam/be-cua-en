import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ListeningView } from './components/ListeningView';
import { MathExamView } from './components/MathExamView';
import { MathHubView } from './components/MathHubView';
import { MockTestView } from './components/MockTestView';
import { PdfPreviewModal } from './components/PdfPreviewModal';
import { ReadingView } from './components/ReadingView';
import { SpeakingView } from './components/SpeakingView';
import { TheoryView } from './components/TheoryView';
import { TvHomeHub } from './components/TvHomeHub';
import { WritingView } from './components/WritingView';
import { generateRandomMathExam, MATH_EXAMS } from './data/mathExams';
import { ProgressData, SectionKey } from './types/curriculum';
import { AppRoute, MathExamData } from './types/math';
import { playChime, stopSpeaking } from './utils/audio';
import { loadProgress, saveProgress } from './utils/progress';
import { useTvRemoteNavigation } from './utils/tvRemoteNav';

const ENGLISH_SUB_TABS: { key: AppRoute; label: string }[] = [
  { key: 'en-home', label: 'Tổng quan' },
  { key: 'theory', label: 'Lý thuyết' },
  { key: 'speaking', label: 'Nói' },
  { key: 'listening', label: 'Nghe' },
  { key: 'reading', label: 'Đọc' },
  { key: 'writing', label: 'Viết' },
  { key: 'mock', label: 'Thi thử' },
];

const ENGLISH_PDF = {
  title: 'Đề cương Tiếng Anh 1 gốc (Review 1)',
  pdfPath: '/assets/aistudio/REVIEW_E1_cc3ee0c0.pdf',
  downloadName: 'REVIEW_1_Tieng_Anh_1.pdf',
};

const MATH_PDF = {
  title: 'Đề ôn tập cuối kì I Lớp 1 (30 đề Toán + 30 đề Tiếng Việt)',
  pdfPath: '/assets/aistudio/de-on-tap-cuoi-ki-1-lop-1-co-duyen_d06491d1.pdf',
  downloadName: 'De_On_Tap_Cuoi_Ki_1_Lop_1.pdf',
};

export default function App() {
  const [route, setRoute] = useState<AppRoute>('home');
  const [progress, setProgress] = useState<ProgressData>(() => loadProgress());
  const [activeMathExam, setActiveMathExam] = useState<MathExamData | null>(null);
  const [pdfModal, setPdfModal] = useState<{ open: boolean; kind: 'english' | 'math' }>({
    open: false,
    kind: 'math',
  });

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const isEnglishRoute =
    route === 'en-home' ||
    route === 'theory' ||
    route === 'speaking' ||
    route === 'listening' ||
    route === 'reading' ||
    route === 'writing' ||
    route === 'mock';

  const handleNavigate = useCallback((next: AppRoute) => {
    stopSpeaking();
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const isTvZeroScrollRoute =
    progress.tvMode &&
    (route === 'home' || route === 'math-hub' || route === 'math-exam');

  const handleTvBack = useCallback(() => {
    if (pdfModal.open) {
      setPdfModal((prev) => ({ ...prev, open: false }));
      return;
    }
    if (route === 'math-exam') handleNavigate('math-hub');
    else if (route === 'math-hub') handleNavigate('home');
    else if (isEnglishRoute && route !== 'en-home') handleNavigate('en-home');
    else if (route === 'en-home') handleNavigate('home');
  }, [pdfModal.open, route, isEnglishRoute, handleNavigate]);

  useTvRemoteNavigation({
    enabled: progress.tvMode,
    onBack: handleTvBack,
    focusResetKey: `${route}:${activeMathExam?.id || ''}:${pdfModal.open}`,
  });

  const handleEnglishSection = useCallback(
    (section: SectionKey) => {
      if (section === 'home') handleNavigate('en-home');
      else handleNavigate(section);
    },
    [handleNavigate]
  );

  const handleStartMathExam = useCallback((examId: string) => {
    const found = MATH_EXAMS.find((e) => e.id === examId);
    if (!found) return;
    stopSpeaking();
    setActiveMathExam(found);
    setRoute('math-exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleStartRandomMath = useCallback(() => {
    stopSpeaking();
    setActiveMathExam(generateRandomMathExam());
    setRoute('math-exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleFinishMathExam = useCallback(
    (examId: string, scoreOutOf10: number, correctCount: number, totalCount: number) => {
      setProgress((prev) => {
        const current = prev.mathScores[examId];
        const starsEarned = scoreOutOf10 >= 9 ? 3 : scoreOutOf10 >= 7 ? 2 : 1;
        return {
          ...prev,
          stars: prev.stars + starsEarned,
          mathScores: {
            ...prev.mathScores,
            [examId]:
              !current || scoreOutOf10 >= current.bestScore
                ? { bestScore: scoreOutOf10, correctCount, totalCount }
                : current,
          },
        };
      });
    },
    []
  );

  const handleUpdateProfile = useCallback((name: string, className: string) => {
    setProgress((prev) => ({ ...prev, childName: name, className }));
  }, []);

  const handleToggleSound = useCallback(() => {
    setProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  }, []);

  const handleToggleTvMode = useCallback(() => {
    setProgress((prev) => ({ ...prev, tvMode: !prev.tvMode }));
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

  const currentPdf = pdfModal.kind === 'english' ? ENGLISH_PDF : MATH_PDF;

  return (
    <div
      data-tv-scope="true"
      className={`flex flex-col bg-[#F7F9FC] text-slate-900 ${
        progress.tvMode ? 'tv-mode-active' : ''
      } ${isTvZeroScrollRoute ? 'h-dvh overflow-hidden' : 'min-h-screen'}`}
    >
      <Header
        activeRoute={route}
        tvMode={progress.tvMode}
        onNavigate={handleNavigate}
        onToggleTvMode={handleToggleTvMode}
      />

      {/* Mobile main subject switcher */}
      <nav
        aria-label="Chọn môn học trên di động"
        className="md:hidden bg-white border-b border-slate-200 overflow-x-auto"
      >
        <div className="flex items-center gap-1.5 px-4 py-2 min-w-max">
          {(
            [
              ['home', 'Trang chủ'],
              ['math-hub', 'Toán 1'],
              ['en-home', 'Tiếng Anh 1'],
            ] as [AppRoute, string][]
          ).map(([key, label]) => {
            const active =
              route === key ||
              (key === 'math-hub' && route === 'math-exam') ||
              (key === 'en-home' && isEnglishRoute);
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleNavigate(key)}
                className={`px-3.5 py-1.5 text-sm font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'bg-sky-50 text-sky-700 font-semibold' : 'text-slate-600'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* English sub-navigation when inside Tiếng Anh 1 */}
      {isEnglishRoute && (
        <nav
          aria-label="Các phần Tiếng Anh 1"
          className="bg-slate-50 border-b border-slate-200 overflow-x-auto"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-1.5 min-w-max">
            {ENGLISH_SUB_TABS.map((t) => {
              const active = route === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => handleNavigate(t.key)}
                  className={`px-3.5 py-1.5 text-sm font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
                    active
                      ? 'bg-emerald-600 text-white font-semibold'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}

      <main
        className={`flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 ${
          isTvZeroScrollRoute ? 'min-h-0 overflow-hidden py-3 flex flex-col' : 'pt-8'
        }`}
      >
        {route === 'home' && (
          <TvHomeHub
            progress={progress}
            onNavigate={handleNavigate}
            onStartMathExam={handleStartMathExam}
            onStartRandomMath={handleStartRandomMath}
            onUpdateProfile={handleUpdateProfile}
            onToggleSound={handleToggleSound}
            onToggleTvMode={handleToggleTvMode}
            onOpenEnglishPdf={() => setPdfModal({ open: true, kind: 'english' })}
            onOpenMathPdf={() => setPdfModal({ open: true, kind: 'math' })}
          />
        )}

        {route === 'math-hub' && (
          <MathHubView
            progress={progress}
            tvMode={progress.tvMode}
            onSelectExam={handleStartMathExam}
            onStartRandom={handleStartRandomMath}
            onOpenMathPdf={() => setPdfModal({ open: true, kind: 'math' })}
            onBackHome={() => handleNavigate('home')}
          />
        )}

        {route === 'math-exam' && activeMathExam && (
          <MathExamView
            exam={activeMathExam}
            tvMode={progress.tvMode}
            soundEnabled={progress.soundEnabled}
            childName={progress.childName}
            onFinishExam={handleFinishMathExam}
            onBackToHub={() => handleNavigate('math-hub')}
            onNewRandom={handleStartRandomMath}
          />
        )}

        {route === 'en-home' && (
          <HomeView
            progress={progress}
            onNavigate={handleEnglishSection}
            onUpdateProfile={handleUpdateProfile}
            onToggleSound={handleToggleSound}
            onOpenPdf={() => setPdfModal({ open: true, kind: 'english' })}
          />
        )}

        {route === 'theory' && (
          <TheoryView
            reviewedUnits={progress.reviewedUnits}
            onMarkUnitReviewed={handleMarkUnitReviewed}
            onGoPractice={() => handleNavigate('speaking')}
          />
        )}

        {route === 'speaking' && (
          <SpeakingView
            soundEnabled={progress.soundEnabled}
            onCompleteScore={handleSpeakingComplete}
          />
        )}

        {route === 'listening' && (
          <ListeningView
            soundEnabled={progress.soundEnabled}
            onCompleteScore={handleListeningComplete}
          />
        )}

        {route === 'reading' && (
          <ReadingView
            soundEnabled={progress.soundEnabled}
            onCompleteScore={handleReadingComplete}
          />
        )}

        {route === 'writing' && (
          <WritingView
            soundEnabled={progress.soundEnabled}
            onCompleteScore={handleWritingComplete}
          />
        )}

        {route === 'mock' && (
          <MockTestView
            childName={progress.childName}
            soundEnabled={progress.soundEnabled}
            onCompleteMock={handleMockComplete}
            onBackHome={() => handleNavigate('en-home')}
          />
        )}
      </main>

      {!progress.tvMode && (
        <footer className="border-t border-slate-200 bg-white mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>Bé Học Lớp 1 · Bộ đề Toán cuối kì I &amp; Tiếng Anh Review 1</p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setPdfModal({ open: true, kind: 'math' })}
                className="hover:text-slate-900 underline underline-offset-4 cursor-pointer"
              >
                PDF Toán &amp; Tiếng Việt
              </button>
              <button
                type="button"
                onClick={() => setPdfModal({ open: true, kind: 'english' })}
                className="hover:text-slate-900 underline underline-offset-4 cursor-pointer"
              >
                PDF Tiếng Anh
              </button>
              <button
                type="button"
                onClick={handleToggleTvMode}
                className="hover:text-slate-900 cursor-pointer"
              >
                Bật chế độ TV
              </button>
            </div>
          </div>
        </footer>
      )}

      <PdfPreviewModal
        open={pdfModal.open}
        title={currentPdf.title}
        pdfPath={currentPdf.pdfPath}
        downloadName={currentPdf.downloadName}
        onClose={() => setPdfModal((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}
