import {
  ArrowRight,
  BookOpen,
  Calculator,
  FileText,
  Shuffle,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useState } from 'react';
import { MATH_EXAMS } from '../data/mathExams';
import { ProgressData } from '../types/curriculum';
import { AppRoute } from '../types/math';

interface TvHomeHubProps {
  progress: ProgressData;
  onNavigate: (route: AppRoute) => void;
  onStartMathExam: (examId: string) => void;
  onStartRandomMath: () => void;
  onUpdateProfile: (name: string, className: string) => void;
  onToggleSound: () => void;
  onToggleTvMode: () => void;
  onOpenEnglishPdf: () => void;
  onOpenMathPdf: () => void;
}

export function TvHomeHub({
  progress,
  onNavigate,
  onStartMathExam,
  onStartRandomMath,
  onUpdateProfile,
  onToggleSound,
  onToggleTvMode,
  onOpenEnglishPdf,
  onOpenMathPdf,
}: TvHomeHubProps) {
  const [editingProfile, setEditingProfile] = useState(false);
  const [nameInput, setNameInput] = useState(progress.childName);
  const [classInput, setClassInput] = useState(progress.className);
  const tv = progress.tvMode;

  const mathCompleted = Object.keys(progress.mathScores).length;
  const bestMathScore = Object.values(progress.mathScores).reduce(
    (max, r) => Math.max(max, r.bestScore),
    0
  );

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(nameInput.trim(), classInput.trim());
    setEditingProfile(false);
  };

  /* ---- COMPACT ZERO-SCROLL SMART TV LAYOUT ---- */
  if (tv) {
    return (
      <div className="h-full flex flex-col justify-between gap-4 py-2 overflow-hidden">
        {/* Compact 1-line greeting + stats */}
        <div className="flex items-center justify-between gap-6 shrink-0">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 truncate">
            {progress.childName ? `Chọn bộ đề, ${progress.childName}!` : 'Chọn bộ đề ôn tập'}
          </h1>
          <div className="flex items-center gap-5 shrink-0 text-base">
            <span className="inline-flex items-center gap-1.5 font-display font-bold text-slate-900 tabular-nums">
              <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
              {progress.stars} sao
            </span>
            <span className="text-slate-300" aria-hidden="true">|</span>
            <span className="font-semibold text-slate-700 tabular-nums">
              Toán: {mathCompleted}/{MATH_EXAMS.length}
            </span>
            <span className="text-slate-300" aria-hidden="true">|</span>
            <span className="font-semibold text-slate-700 tabular-nums">
              Anh: {progress.reviewedUnits.length}/8
            </span>
          </div>
        </div>

        {/* Main 2-column compact subject cards */}
        <div className="grid grid-cols-2 gap-5 flex-1 min-h-0 max-h-[300px]">
          <button
            type="button"
            data-tv-autofocus="true"
            onClick={() => onNavigate('math-hub')}
            className="group text-left bg-white border-2 border-slate-200 hover:border-sky-500 rounded-3xl p-6 flex flex-col justify-between transition-all cursor-pointer focus:scale-[1.01]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="w-14 h-14 rounded-2xl bg-sky-50 flex items-center justify-center shrink-0">
                <Calculator className="w-7 h-7 text-sky-600" />
              </div>
              <span className="text-sm font-semibold text-sky-700 tabular-nums">
                {bestMathScore > 0 ? `Cao nhất ${bestMathScore}/10` : '8 đề + Ngẫu nhiên'}
              </span>
            </div>
            <div>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-slate-900">
                Toán Lớp 1
              </h2>
              <p className="text-lg text-slate-500 mt-1">Ôn thi cuối học kì I</p>
            </div>
            <div className="inline-flex items-center gap-2 text-lg font-bold text-sky-700">
              Vào chọn đề
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('en-home')}
            className="group text-left bg-white border-2 border-slate-200 hover:border-emerald-500 rounded-3xl p-6 flex flex-col justify-between transition-all cursor-pointer focus:scale-[1.01]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center shrink-0">
                <BookOpen className="w-7 h-7 text-emerald-600" />
              </div>
              <span className="text-sm font-semibold text-emerald-700 tabular-nums">
                {progress.bestScores.mock
                  ? `Cao nhất ${progress.bestScores.mock.bestOutOf10}/10`
                  : 'Units 1–8'}
              </span>
            </div>
            <div>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-slate-900">
                Tiếng Anh 1
              </h2>
              <p className="text-lg text-slate-500 mt-1">Review 1 · Nghe, Nói, Đọc, Viết</p>
            </div>
            <div className="inline-flex items-center gap-2 text-lg font-bold text-emerald-700">
              Vào luyện tập
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </div>
          </button>
        </div>

        {/* Single-row quick launch strip */}
        <div className="space-y-2 shrink-0">
          <p className="text-sm font-semibold text-slate-500">Vào nhanh đề Toán</p>
          <div className="grid grid-cols-5 gap-3">
            {MATH_EXAMS.slice(0, 4).map((exam) => {
              const rec = progress.mathScores[exam.id];
              return (
                <button
                  key={exam.id}
                  type="button"
                  onClick={() => onStartMathExam(exam.id)}
                  className="bg-white border-2 border-slate-200 hover:border-sky-500 rounded-2xl px-4 py-3.5 text-left transition-all cursor-pointer flex items-center justify-between gap-2"
                >
                  <span className="font-display text-xl font-bold text-slate-900 truncate">
                    {exam.title}
                  </span>
                  <span className="text-sm font-bold text-amber-600 tabular-nums shrink-0">
                    {rec ? `${rec.bestScore}/10` : 'Mới'}
                  </span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={onStartRandomMath}
              className="bg-sky-600 hover:bg-sky-700 text-white rounded-2xl px-4 py-3.5 transition-all cursor-pointer flex items-center justify-center gap-2 font-display text-xl font-bold"
            >
              <Shuffle className="w-5 h-5" />
              Ngẫu nhiên
            </button>
          </div>
        </div>

        {/* Single compact bottom control strip */}
        <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-4 text-sm text-slate-600 shrink-0">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onToggleSound}
              className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-slate-900 cursor-pointer rounded-md px-2 py-1"
            >
              {progress.soundEnabled ? (
                <>
                  <Volume2 className="w-4 h-4 text-sky-600" />
                  Âm hiệu: Bật
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4 text-slate-400" />
                  Âm hiệu: Tắt
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onOpenMathPdf}
              className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-slate-900 cursor-pointer rounded-md px-2 py-1"
            >
              <FileText className="w-4 h-4 text-slate-400" />
              PDF Toán &amp; Tiếng Việt
            </button>
            <button
              type="button"
              onClick={onOpenEnglishPdf}
              className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-slate-900 cursor-pointer rounded-md px-2 py-1"
            >
              <FileText className="w-4 h-4 text-slate-400" />
              PDF Tiếng Anh
            </button>
          </div>

          <p className="text-slate-500 hidden sm:block">
            Remote: Mũi tên để chọn · <strong className="text-slate-700">OK</strong> để mở · <strong className="text-slate-700">Back</strong> để quay lại
          </p>
        </div>
      </div>
    );
  }

  /* ---- STANDARD DESKTOP / TABLET / MOBILE LAYOUT ---- */
  return (
    <div className="space-y-10 pb-14">
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-2">
        <div className="space-y-2">
          <p className="text-sm text-slate-500">
            Danh sách bộ đề lớp 1 <span aria-hidden="true">·</span> Học kỳ I <span aria-hidden="true">·</span> Tối ưu cho TV &amp; máy tính bảng
          </p>
          <h1 className="font-display font-bold tracking-tight text-slate-900 leading-tight text-balance text-3xl sm:text-5xl">
            {progress.childName
              ? `Chọn bộ đề ôn tập, ${progress.childName}!`
              : 'Chọn bộ đề để bé bắt đầu ôn thi'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-6 shrink-0">
          <div>
            <p className="text-xs text-slate-500">Sao thưởng</p>
            <p className="font-display font-bold text-slate-900 flex items-center gap-1.5 tabular-nums text-2xl">
              <Star className="w-6 h-6 text-amber-500 fill-amber-400" />
              {progress.stars}
            </p>
          </div>
          <div className="h-9 w-px bg-slate-200 hidden sm:block" />
          <div>
            <p className="text-xs text-slate-500">Đề Toán đã làm</p>
            <p className="font-display font-bold text-slate-900 tabular-nums text-2xl">
              {mathCompleted} / {MATH_EXAMS.length}
            </p>
          </div>
          <div className="h-9 w-px bg-slate-200 hidden sm:block" />
          <div>
            <p className="text-xs text-slate-500">Bài Tiếng Anh</p>
            <p className="font-display font-bold text-slate-900 tabular-nums text-2xl">
              {progress.reviewedUnits.length} / 8
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <div className="bg-white border-2 border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="w-14 h-14 rounded-2xl bg-sky-50 flex items-center justify-center">
                <Calculator className="w-7 h-7 text-sky-600" />
              </div>
              <span className="text-sm text-slate-500 tabular-nums">
                {bestMathScore > 0 ? `Cao nhất: ${bestMathScore}/10` : '8 đề chuẩn + ngẫu nhiên'}
              </span>
            </div>

            <div>
              <h2 className="font-display font-bold text-slate-900 text-3xl">
                Toán Lớp 1 — Cuối kì I
              </h2>
              <p className="text-slate-600 mt-2 leading-relaxed text-base">
                Đếm hình, dãy số, tách – gộp, khối lập phương, hình phẳng và phép cộng trừ phạm vi 10. Có bàn phím số lớn dễ chơi bằng điều khiển TV.
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-100">
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('math-hub')}
                className="flex-1 inline-flex items-center justify-center gap-2 font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-2xl transition-all cursor-pointer whitespace-nowrap px-6 py-3.5 text-base focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
              >
                Mở bộ đề Toán
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={onStartRandomMath}
                className="inline-flex items-center justify-center gap-2 font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-2xl transition-all cursor-pointer whitespace-nowrap px-5 py-3.5 text-base focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
              >
                <Shuffle className="w-5 h-5" />
                Thi ngay
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenMathPdf}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 rounded-md"
            >
              <FileText className="w-4 h-4 text-slate-400" />
              Xem PDF đề cương gốc (30 đề Toán + 30 đề Tiếng Việt)
            </button>
          </div>
        </div>

        <div className="bg-white border-2 border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center">
                <BookOpen className="w-7 h-7 text-emerald-600" />
              </div>
              <span className="text-sm text-slate-500 tabular-nums">
                {progress.bestScores.mock
                  ? `Cao nhất: ${progress.bestScores.mock.bestOutOf10}/10`
                  : 'Units 1–8 · 4 kỹ năng'}
              </span>
            </div>

            <div>
              <h2 className="font-display font-bold text-slate-900 text-3xl">
                Tiếng Anh Lớp 1 — Review 1
              </h2>
              <p className="text-slate-600 mt-2 leading-relaxed text-base">
                Đầy đủ Lý thuyết (Units 1–8), luyện Nói, Nghe (có đọc chậm), Đọc, Viết và bài Thi thử tổng hợp 15 câu kèm giọng đọc tiếng Anh chuẩn.
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-100">
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('en-home')}
                className="flex-1 inline-flex items-center justify-center gap-2 font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-2xl transition-all cursor-pointer whitespace-nowrap px-6 py-3.5 text-base focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
              >
                Mở bộ đề Tiếng Anh
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('mock')}
                className="inline-flex items-center justify-center gap-2 font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-2xl transition-all cursor-pointer whitespace-nowrap px-5 py-3.5 text-base focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
              >
                Thi thử
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenEnglishPdf}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 rounded-md"
            >
              <FileText className="w-4 h-4 text-slate-400" />
              Xem PDF đề cương gốc (Review 1)
            </button>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display font-bold text-slate-900 text-2xl">
            Vào nhanh các đề Toán
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('math-hub')}
            className="text-sm font-semibold text-sky-700 hover:text-sky-800 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 rounded-md"
          >
            Xem tất cả
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {MATH_EXAMS.slice(0, 4).map((exam) => {
            const rec = progress.mathScores[exam.id];
            return (
              <button
                key={exam.id}
                type="button"
                onClick={() => onStartMathExam(exam.id)}
                className="text-left bg-white border-2 border-slate-200 hover:border-sky-400 rounded-2xl transition-all cursor-pointer p-4 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
              >
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                  <span>Toán 1</span>
                  <span className="tabular-nums font-semibold text-amber-700">
                    {rec ? `${rec.bestScore}/10` : 'Chưa làm'}
                  </span>
                </div>
                <p className="font-display font-bold text-slate-900 text-lg">
                  {exam.title}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <section className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-600">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {!editingProfile ? (
            <>
              <span>
                Họ tên: <strong className="text-slate-900">{progress.childName || 'Chưa nhập'}</strong>
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>
                Lớp: <strong className="text-slate-900">{progress.className || '1'}</strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  setNameInput(progress.childName);
                  setClassInput(progress.className);
                  setEditingProfile(true);
                }}
                className="text-sky-700 hover:text-sky-800 font-medium underline underline-offset-4 cursor-pointer"
              >
                Đổi tên bé
              </button>
            </>
          ) : (
            <form onSubmit={handleSaveProfile} className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Tên của bé"
                className="px-3 py-1.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 w-36"
              />
              <input
                type="text"
                value={classInput}
                onChange={(e) => setClassInput(e.target.value)}
                placeholder="Lớp"
                className="px-3 py-1.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 w-20"
              />
              <button
                type="submit"
                className="px-3.5 py-1.5 font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg cursor-pointer"
              >
                Lưu
              </button>
              <button
                type="button"
                onClick={() => setEditingProfile(false)}
                className="px-2.5 py-1.5 text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Hủy
              </button>
            </form>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onToggleTvMode}
            className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
          >
            Chế độ TV (không cuộn): Tắt
          </button>
          <button
            type="button"
            onClick={onToggleSound}
            className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
          >
            {progress.soundEnabled ? (
              <>
                <Volume2 className="w-4 h-4 text-sky-600" />
                Âm hiệu: Bật
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-slate-400" />
                Âm hiệu: Tắt
              </>
            )}
          </button>
        </div>
      </section>
    </div>
  );
}
