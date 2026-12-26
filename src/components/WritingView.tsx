import { Check, RotateCcw, Volume2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { WRITING_Q1_ITEMS } from '../data/curriculum';
import { playChime, speakEnglish } from '../utils/audio';
import { VocabIllustration } from './VocabIllustration';

interface WritingViewProps {
  soundEnabled: boolean;
  onCompleteScore: (correct: number, total: number) => void;
}

export function WritingView({ soundEnabled, onCompleteScore }: WritingViewProps) {
  const [inputs, setInputs] = useState<Record<string, string>>({});

  const total = WRITING_Q1_ITEMS.length;
  const correctCount = WRITING_Q1_ITEMS.filter(
    (item) => (inputs[item.id] || '').trim().toLowerCase() === item.missingLetter.toLowerCase()
  ).length;
  const attemptedCount = WRITING_Q1_ITEMS.filter((item) => (inputs[item.id] || '').trim().length > 0).length;

  useEffect(() => {
    if (attemptedCount === total && correctCount === total) {
      onCompleteScore(correctCount, total);
    }
  }, [attemptedCount, correctCount, total, onCompleteScore]);

  const handleSetLetter = (itemId: string, letter: string, expected: string) => {
    const clean = letter.slice(-1).toLowerCase();
    setInputs((prev) => ({ ...prev, [itemId]: clean }));
    if (clean) {
      playChime(clean === expected.toLowerCase() ? 'correct' : 'wrong', soundEnabled);
    }
  };

  const handleReset = () => {
    setInputs({});
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-sm text-slate-500 mb-1">
            Phần 2 <span aria-hidden="true">·</span> Writing (Luyện viết)
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900 tracking-tight">
            Question 1. Look and write the missing letter
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Nhìn tranh và gõ chữ cái còn thiếu vào ô trống (hoặc chạm nút chữ cái gợi ý).
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm shrink-0">
          <span className="text-slate-600 tabular-nums">
            Chính xác: <strong className="text-slate-900">{correctCount}/{total}</strong>
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Làm lại
          </button>
        </div>
      </div>

      {/* Grid of 8 writing cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {WRITING_Q1_ITEMS.map((item) => {
          const val = (inputs[item.id] || '').trim().toLowerCase();
          const hasVal = val.length > 0;
          const isCorrect = val === item.missingLetter.toLowerCase();

          return (
            <div
              key={item.id}
              className={`bg-white border rounded-2xl p-5 flex flex-col justify-between transition-colors ${
                hasVal
                  ? isCorrect
                    ? 'border-emerald-400 bg-emerald-50/20'
                    : 'border-red-300 bg-red-50/20'
                  : 'border-slate-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                  <span className="tabular-nums">Câu {item.number}</span>
                  <button
                    type="button"
                    onClick={() => speakEnglish(item.word, 0.78)}
                    className="inline-flex items-center gap-1 text-sky-700 hover:text-sky-800 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Nghe
                  </button>
                </div>

                <div className="w-28 h-28 mx-auto my-2">
                  <VocabIllustration name={item.illustration} />
                </div>

                {/* Word with blank input */}
                <div className="flex items-center justify-center gap-1 my-4 font-display text-3xl font-bold text-slate-900">
                  {item.prefix && <span>{item.prefix}</span>}
                  <input
                    type="text"
                    maxLength={1}
                    value={val}
                    onChange={(e) => handleSetLetter(item.id, e.target.value, item.missingLetter)}
                    aria-label={`Điền chữ cái thiếu cho từ ${item.meaning}`}
                    placeholder="_"
                    className={`w-11 h-12 text-center rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-sky-500 lowercase ${
                      hasVal
                        ? isCorrect
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-red-500 bg-red-50 text-red-700'
                        : 'border-slate-300 bg-slate-50 text-slate-900'
                    }`}
                  />
                  {item.suffix && <span>{item.suffix}</span>}
                </div>

                <p className="text-xs text-center text-slate-500 mb-3">{item.meaning}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-2">
                <p className="text-[11px] text-slate-400 text-center">Chọn nhanh chữ cái</p>
                <div className="grid grid-cols-3 gap-2">
                  {item.choices.map((letter) => {
                    const selected = val === letter;
                    return (
                      <button
                        key={letter}
                        type="button"
                        onClick={() => handleSetLetter(item.id, letter, item.missingLetter)}
                        className={`py-2 rounded-lg text-base font-bold border transition-colors cursor-pointer ${
                          selected && isCorrect
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : selected
                            ? 'bg-red-500 border-red-500 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-sky-50 hover:border-sky-300'
                        }`}
                      >
                        {letter}
                      </button>
                    );
                  })}
                </div>

                {hasVal && (
                  <p
                    className={`text-xs font-semibold flex items-center justify-center gap-1 pt-1 ${
                      isCorrect ? 'text-emerald-700' : 'text-red-600'
                    }`}
                  >
                    {isCorrect ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                    {isCorrect ? `Đúng! ${item.word}` : 'Chưa đúng rồi!'}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {correctCount === total && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center animate-pop">
          <p className="font-display text-2xl font-bold text-emerald-900">
            Hoàn hảo! Bé viết đúng cả 8/8 từ!
          </p>
          <p className="text-sm text-emerald-800 mt-1">
            Bé đã sẵn sàng bấm nút “Thi thử” để kiểm tra tổng hợp Review 1!
          </p>
        </div>
      )}
    </div>
  );
}
