import { ArrowLeft, ArrowRight, FileText, Shuffle, Star } from 'lucide-react';
import { MATH_EXAMS } from '../data/mathExams';
import { ProgressData } from '../types/curriculum';

interface MathHubViewProps {
  progress: ProgressData;
  tvMode: boolean;
  onSelectExam: (examId: string) => void;
  onStartRandom: () => void;
  onOpenMathPdf: () => void;
  onBackHome: () => void;
}

export function MathHubView({
  progress,
  tvMode,
  onSelectExam,
  onStartRandom,
  onOpenMathPdf,
  onBackHome,
}: MathHubViewProps) {
  /* ---- COMPACT ZERO-SCROLL SMART TV LAYOUT ---- */
  if (tvMode) {
    return (
      <div className="h-full flex flex-col justify-between gap-4 py-2 overflow-hidden">
        {/* Compact 1-line header */}
        <div className="flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Trang chủ
            </button>
            <h1 className="font-display text-3xl font-bold text-slate-900 truncate">
              Toán Lớp 1 — Chọn đề thi
            </h1>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onStartRandom}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-base font-bold text-white bg-sky-600 hover:bg-sky-700 rounded-xl cursor-pointer whitespace-nowrap"
            >
              <Shuffle className="w-4 h-4" />
              Đề ngẫu nhiên
            </button>
            <button
              type="button"
              onClick={onOpenMathPdf}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-4 h-4 text-slate-500" />
              PDF (30 đề)
            </button>
          </div>
        </div>

        {/* 4x2 Big Remote-Ready Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 flex-1 min-h-0">
          {MATH_EXAMS.map((exam, idx) => {
            const rec = progress.mathScores[exam.id];
            return (
              <button
                key={exam.id}
                type="button"
                data-tv-autofocus={idx === 0 ? 'true' : undefined}
                onClick={() => onSelectExam(exam.id)}
                className="group text-left bg-white border-2 border-slate-200 hover:border-sky-500 rounded-2xl p-5 flex flex-col justify-between transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-500">13 câu · 10đ</span>
                  {rec ? (
                    <span className="inline-flex items-center gap-1 text-sm font-bold text-amber-600 tabular-nums">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                      {rec.bestScore}/10
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-slate-400">Chưa thi</span>
                  )}
                </div>

                <div>
                  <h2 className="font-display text-3xl font-bold text-slate-900 group-hover:text-sky-700">
                    {exam.title}
                  </h2>
                  <p className="text-sm text-slate-500 mt-1 line-clamp-1">{exam.subtitle}</p>
                </div>

                <div className="flex items-center justify-between text-base font-bold text-sky-700 pt-2 border-t border-slate-100">
                  <span>{rec ? 'Làm lại' : 'Bắt đầu'}</span>
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Tiny 1-line remote hint */}
        <p className="text-center text-sm text-slate-500 shrink-0">
          Dùng mũi tên để chọn đề · <strong className="text-slate-700">OK</strong> để bắt đầu · <strong className="text-slate-700">Back</strong> để về trang chủ
        </p>
      </div>
    );
  }

  /* ---- STANDARD DESKTOP / TABLET / MOBILE LAYOUT ---- */
  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 hover:text-sky-800 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 rounded-md"
          >
            <ArrowLeft className="w-4 h-4" />
            Về danh sách bộ đề
          </button>
          <h1 className="font-display font-bold text-slate-900 tracking-tight text-3xl sm:text-4xl">
            Toán Lớp 1 — Ôn tập Cuối kì I
          </h1>
          <p className="text-slate-600 text-base">
            Chọn một đề để bé làm bài trực tiếp. Mỗi đề chấm theo thang 10 điểm chuẩn (Phần I: 4đ · Phần II: 6đ).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onStartRandom}
            className="inline-flex items-center gap-2 font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors cursor-pointer whitespace-nowrap px-5 py-2.5 text-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
          >
            <Shuffle className="w-4 h-4" />
            Đề ngẫu nhiên
          </button>
          <button
            type="button"
            onClick={onOpenMathPdf}
            className="inline-flex items-center gap-2 font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer whitespace-nowrap px-4 py-2.5 text-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
          >
            <FileText className="w-4 h-4 text-slate-500" />
            PDF gốc (30 đề)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {MATH_EXAMS.map((exam) => {
          const rec = progress.mathScores[exam.id];
          return (
            <button
              key={exam.id}
              type="button"
              onClick={() => onSelectExam(exam.id)}
              className="group text-left bg-white border-2 border-slate-200 hover:border-sky-400 rounded-2xl transition-all flex flex-col justify-between cursor-pointer p-5 min-h-[168px] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-medium text-slate-500 tabular-nums">
                    13 câu & bài · 10 điểm
                  </span>
                  {rec && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 tabular-nums">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                      {rec.bestScore}/10
                    </span>
                  )}
                </div>
                <h2 className="font-display font-bold text-slate-900 group-hover:text-sky-700 transition-colors text-2xl">
                  {exam.title}
                </h2>
                <p className="text-slate-600 mt-1.5 leading-snug text-sm">
                  {exam.subtitle}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-sky-700">
                <span>{rec ? 'Làm lại đề' : 'Bắt đầu thi'}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
              </div>
            </button>
          );
        })}
      </div>

      <p className="text-sm text-slate-500">
        Bấm nút <strong className="text-slate-700">PDF gốc (30 đề)</strong> ở trên để xem hoặc tải toàn bộ 30 đề Toán và 30 đề Tiếng Việt cuối học kì I của cô Duyên.
      </p>
    </div>
  );
}
