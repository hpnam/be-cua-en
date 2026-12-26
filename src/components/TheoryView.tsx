import { Check, Volume2 } from 'lucide-react';
import { useState } from 'react';
import { UNITS_DATA } from '../data/curriculum';
import { speakEnglish } from '../utils/audio';
import { VocabIllustration } from './VocabIllustration';

interface TheoryViewProps {
  reviewedUnits: number[];
  onMarkUnitReviewed: (unitId: number) => void;
  onGoPractice: () => void;
}

export function TheoryView({ reviewedUnits, onMarkUnitReviewed, onGoPractice }: TheoryViewProps) {
  const [selectedUnitId, setSelectedUnitId] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'unit' | 'all'>('unit');
  const [playingKey, setPlayingKey] = useState<string | null>(null);

  const activeUnit = UNITS_DATA.find((u) => u.id === selectedUnitId) || UNITS_DATA[0];
  const isReviewed = reviewedUnits.includes(activeUnit.id);

  const handleSpeak = (key: string, text: string, rate = 0.88) => {
    setPlayingKey(key);
    speakEnglish(text, rate, () => setPlayingKey(null));
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-sm text-slate-500 mb-1">
            Phần 1 <span aria-hidden="true">·</span> Lý thuyết (Units 1–8)
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900 tracking-tight">
            Từ vựng và mẫu câu trọng tâm
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Chạm vào từng tranh hoặc nút nghe để bé đọc theo giọng tiếng Anh rõ ràng.
          </p>
        </div>

        {/* Interactive segmented control */}
        <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setViewMode('unit')}
            className={`px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'unit'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Học từng bài
          </button>
          <button
            type="button"
            onClick={() => setViewMode('all')}
            className={`px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'all'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Xem cả 8 bài
          </button>
        </div>
      </div>

      {viewMode === 'unit' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Unit selector column */}
          <div className="lg:col-span-4 space-y-1.5">
            {UNITS_DATA.map((unit) => {
              const selected = unit.id === selectedUnitId;
              const done = reviewedUnits.includes(unit.id);
              return (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => setSelectedUnitId(unit.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                    selected
                      ? 'bg-white border border-sky-300 text-slate-900'
                      : 'border border-transparent hover:bg-white/70 text-slate-700'
                  }`}
                >
                  <div className="min-w-0">
                    <p className={`text-sm font-semibold truncate ${selected ? 'text-sky-700' : 'text-slate-900'}`}>
                      {unit.title}
                    </p>
                    <p className="text-xs text-slate-500 truncate mt-0.5">{unit.viTitle}</p>
                  </div>
                  {done && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 shrink-0">
                      <Check className="w-3.5 h-3.5" />
                      Xong
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active unit detail */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    {activeUnit.title}
                  </h2>
                  <p className="text-base text-slate-600 mt-1">{activeUnit.viTitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onMarkUnitReviewed(activeUnit.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    isReviewed
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-sky-600 text-white hover:bg-sky-700'
                  }`}
                >
                  <Check className="w-4 h-4" />
                  {isReviewed ? 'Đã ôn bài này' : 'Đánh dấu đã ôn'}
                </button>
              </div>

              {/* Patterns */}
              <div className="py-5 border-b border-slate-100 space-y-3">
                <p className="text-xs font-semibold text-slate-500">Mẫu câu trọng tâm</p>
                {activeUnit.patterns.map((pattern, idx) => {
                  const key = `pat-${activeUnit.id}-${idx}`;
                  return (
                    <div
                      key={key}
                      className="flex flex-wrap items-center justify-between gap-3 py-2"
                    >
                      <div>
                        <p className="font-display text-lg font-bold text-slate-900">{pattern.en}</p>
                        <p className="text-sm text-slate-600">{pattern.vi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleSpeak(
                            key,
                            pattern.en.replace(/\s*\/\s*/g, ', '),
                            0.82
                          )
                        }
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                          playingKey === key
                            ? 'bg-sky-600 text-white'
                            : 'bg-sky-50 text-sky-700 hover:bg-sky-100'
                        }`}
                      >
                        <Volume2 className="w-4 h-4" />
                        Nghe mẫu
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Vocabulary Cards */}
              <div className="pt-6">
                <p className="text-xs font-semibold text-slate-500 mb-4">Từ vựng trong bài</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeUnit.words.map((item) => {
                    const isWordPlaying = playingKey === item.id;
                    const isSentencePlaying = playingKey === `${item.id}-sent`;
                    return (
                      <div
                        key={item.id}
                        className="border border-slate-200 rounded-xl p-4 flex flex-col gap-3 hover:border-sky-300 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => handleSpeak(item.id, item.word)}
                            className="w-20 h-20 shrink-0 rounded-xl bg-slate-50 p-1.5 cursor-pointer hover:scale-105 transition-transform"
                            aria-label={`Nghe từ ${item.word}`}
                          >
                            <VocabIllustration name={item.illustration} />
                          </button>
                          <div className="min-w-0 flex-1">
                            <p className="font-display text-2xl font-bold text-slate-900">
                              {item.word}
                            </p>
                            <p className="text-sm text-slate-600 mt-0.5">{item.meaning}</p>
                            <button
                              type="button"
                              onClick={() => handleSpeak(item.id, item.word, 0.8)}
                              className={`mt-2 inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                                isWordPlaying
                                  ? 'bg-sky-600 text-white'
                                  : 'bg-sky-50 text-sky-700 hover:bg-sky-100'
                              }`}
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              Đọc từ
                            </button>
                          </div>
                        </div>

                        {item.sentence && (
                          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-slate-800 truncate">
                                {item.sentence}
                              </p>
                              <p className="text-xs text-slate-500 truncate">
                                {item.sentenceMeaning}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleSpeak(`${item.id}-sent`, item.sentence!, 0.82)}
                              className={`p-2 rounded-lg transition-colors cursor-pointer shrink-0 ${
                                isSentencePlaying
                                  ? 'bg-sky-600 text-white'
                                  : 'text-sky-700 bg-sky-50 hover:bg-sky-100'
                              }`}
                              aria-label={`Nghe câu ${item.sentence}`}
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Next Unit navigation */}
              <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={activeUnit.id === 1}
                  onClick={() => setSelectedUnitId((id) => Math.max(1, id - 1))}
                  className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  Bài trước
                </button>
                {activeUnit.id < 8 ? (
                  <button
                    type="button"
                    onClick={() => {
                      onMarkUnitReviewed(activeUnit.id);
                      setSelectedUnitId(activeUnit.id + 1);
                    }}
                    className="px-5 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors cursor-pointer"
                  >
                    Qua Unit {activeUnit.id + 1}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      onMarkUnitReviewed(8);
                      onGoPractice();
                    }}
                    className="px-5 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors cursor-pointer"
                  >
                    Sang phần Luyện Nói
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Summary grid of all 8 units matching PDF page 1 */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {UNITS_DATA.map((unit) => (
            <div key={unit.id} className="bg-white border border-slate-200 rounded-2xl p-6">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">{unit.title}</h2>
                  <p className="text-xs text-slate-500">{unit.viTitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedUnitId(unit.id);
                    setViewMode('unit');
                  }}
                  className="text-xs font-semibold text-sky-700 hover:text-sky-800 whitespace-nowrap cursor-pointer"
                >
                  Mở thẻ hình
                </button>
              </div>
              <ul className="divide-y divide-slate-100 text-sm">
                {unit.words.map((w) => (
                  <li key={w.id} className="py-2 flex items-center justify-between gap-3">
                    <div>
                      <span className="font-semibold text-slate-900">{w.word}</span>
                      <span className="text-slate-400 mx-2">—</span>
                      <span className="text-slate-600">{w.meaning}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSpeak(`all-${w.id}`, w.word, 0.8)}
                      aria-label={`Nghe từ ${w.word}`}
                      className="p-1.5 text-sky-700 hover:bg-sky-50 rounded-md cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-4 pt-3 border-t border-slate-100 space-y-1">
                {unit.patterns.map((p, i) => (
                  <p key={i} className="text-sm">
                    <span className="font-semibold text-sky-800">{p.en}</span>{' '}
                    <span className="text-slate-500">({p.vi})</span>
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
