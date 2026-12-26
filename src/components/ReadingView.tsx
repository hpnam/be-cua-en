import { Check, RotateCcw, Volume2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  READING_Q1_ITEMS,
  READING_Q2_ITEMS,
  READING_Q3_PICTURES,
  READING_Q3_WORDS,
  READING_Q4_ITEMS,
} from '../data/curriculum';
import { playChime, speakEnglish } from '../utils/audio';
import { VocabIllustration } from './VocabIllustration';

interface ReadingViewProps {
  soundEnabled: boolean;
  onCompleteScore: (correct: number, total: number) => void;
}

type ReadTab = 'q1' | 'q2' | 'q3' | 'q4';

export function ReadingView({ soundEnabled, onCompleteScore }: ReadingViewProps) {
  const [tab, setTab] = useState<ReadTab>('q1');

  const [q1Answers, setQ1Answers] = useState<Record<string, string>>({});
  const [q2Answers, setQ2Answers] = useState<Record<string, string>>({});
  const [q3SelectedWord, setQ3SelectedWord] = useState<string | null>(null);
  const [q3Matches, setQ3Matches] = useState<Record<string, string>>({});
  const [q3WrongFlash, setQ3WrongFlash] = useState<string | null>(null);
  const [q4Answers, setQ4Answers] = useState<Record<string, boolean>>({});

  const q1Correct = READING_Q1_ITEMS.filter((i) => q1Answers[i.id] === i.correctWord).length;
  const q2Correct = READING_Q2_ITEMS.filter((i) => q2Answers[i.id] === i.correctLetter).length;
  const q3Correct = READING_Q3_WORDS.filter((w) => q3Matches[w.id] === w.matchId).length;
  const q4Correct = READING_Q4_ITEMS.filter((i) => q4Answers[i.id] === i.isTrue).length;

  const totalItems =
    READING_Q1_ITEMS.length +
    READING_Q2_ITEMS.length +
    READING_Q3_WORDS.length +
    READING_Q4_ITEMS.length;
  const totalCorrect = q1Correct + q2Correct + q3Correct + q4Correct;
  const totalAttempted =
    Object.keys(q1Answers).length +
    Object.keys(q2Answers).length +
    Object.keys(q3Matches).length +
    Object.keys(q4Answers).length;

  useEffect(() => {
    if (totalAttempted === totalItems) {
      onCompleteScore(totalCorrect, totalItems);
    }
  }, [totalAttempted, totalItems, totalCorrect, onCompleteScore]);

  const handleReset = () => {
    if (tab === 'q1') setQ1Answers({});
    if (tab === 'q2') setQ2Answers({});
    if (tab === 'q3') {
      setQ3Matches({});
      setQ3SelectedWord(null);
    }
    if (tab === 'q4') setQ4Answers({});
  };

  const handleQ3Pic = (picId: string) => {
    if (!q3SelectedWord) return;
    const wordObj = READING_Q3_WORDS.find((w) => w.id === q3SelectedWord);
    if (!wordObj) return;
    if (wordObj.matchId === picId) {
      setQ3Matches((prev) => ({ ...prev, [wordObj.id]: picId }));
      setQ3SelectedWord(null);
      playChime('correct', soundEnabled);
    } else {
      setQ3WrongFlash(picId);
      playChime('wrong', soundEnabled);
      window.setTimeout(() => setQ3WrongFlash(null), 500);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-sm text-slate-500 mb-1">
            Phần 2 <span aria-hidden="true">·</span> Reading (Luyện đọc)
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900 tracking-tight">
            Bài tập Đọc hiểu Review 1
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Đọc kỹ câu tiếng Anh, quan sát tranh và chọn đáp án chính xác.
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-slate-600 tabular-nums">
            Điểm đọc: <strong className="text-slate-900">{totalCorrect}/{totalItems}</strong>
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Làm lại bài này
          </button>
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit">
        {(
          [
            ['q1', `Q1. Chọn từ (${q1Correct}/6)`],
            ['q2', `Q2. Chữ cái đầu (${q2Correct}/6)`],
            ['q3', `Q3. Nối tranh (${q3Correct}/6)`],
            ['q4', `Q4. Đúng / Sai (${q4Correct}/6)`],
          ] as [ReadTab, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
              tab === key
                ? 'bg-white text-sky-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Q1: Read and circle the correct answer */}
      {tab === 'q1' && (
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            <strong>Question 1. Read and circle the correct answer.</strong> Đọc và khoanh tròn đáp án đúng.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {READING_Q1_ITEMS.map((item) => {
              const chosen = q1Answers[item.id];
              const isCorrect = chosen === item.correctWord;
              return (
                <div
                  key={item.id}
                  className={`bg-white border rounded-2xl p-5 flex flex-col justify-between transition-colors ${
                    chosen
                      ? isCorrect
                        ? 'border-emerald-300'
                        : 'border-red-300'
                      : 'border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                      <span className="tabular-nums">Câu {item.number}</span>
                      <button
                        type="button"
                        onClick={() => speakEnglish(`${item.prefix} ${item.correctWord}`, 0.85)}
                        className="text-sky-700 hover:text-sky-800 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        Nghe
                      </button>
                    </div>
                    <div className="w-32 h-32 mx-auto my-2">
                      <VocabIllustration name={item.illustration} />
                    </div>
                    <p className="font-display text-lg font-bold text-slate-900 text-center mt-2">
                      {item.prefix} ...
                    </p>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div className="grid grid-cols-2 gap-2.5">
                      {item.options.map((opt) => {
                        const selected = chosen === opt;
                        const rightOpt = opt === item.correctWord;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setQ1Answers((prev) => ({ ...prev, [item.id]: opt }));
                              playChime(rightOpt ? 'correct' : 'wrong', soundEnabled);
                            }}
                            className={`py-2.5 text-sm font-bold rounded-xl border-2 transition-colors cursor-pointer ${
                              selected && rightOpt
                                ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                                : selected
                                ? 'border-red-500 bg-red-50 text-red-700'
                                : 'border-slate-200 hover:border-sky-400 text-slate-800'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {chosen && (
                      <p
                        className={`text-xs font-semibold flex items-center justify-center gap-1 ${
                          isCorrect ? 'text-emerald-700' : 'text-red-600'
                        }`}
                      >
                        {isCorrect ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                        {isCorrect ? item.meaning : 'Chưa đúng, bé chọn lại nhé!'}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Q2: Look and circle the correct letter */}
      {tab === 'q2' && (
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            <strong>Question 2. Look and circle the correct letter.</strong> Nhìn tranh và chọn chữ cái đầu đúng.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {READING_Q2_ITEMS.map((item) => {
              const chosen = q2Answers[item.id];
              const isCorrect = chosen === item.correctLetter;
              return (
                <div
                  key={item.id}
                  className={`bg-white border rounded-2xl p-5 flex flex-col items-center transition-colors ${
                    chosen
                      ? isCorrect
                        ? 'border-emerald-300'
                        : 'border-red-300'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="w-full flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span className="tabular-nums">Câu {item.number}</span>
                    <button
                      type="button"
                      onClick={() => speakEnglish(item.word, 0.8)}
                      className="text-sky-700 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Nghe từ
                    </button>
                  </div>
                  <div className="w-28 h-28 my-2">
                    <VocabIllustration name={item.illustration} />
                  </div>
                  <div className="flex items-center gap-4 mt-3">
                    {item.letters.map((letter) => {
                      const selected = chosen === letter;
                      const right = letter === item.correctLetter;
                      return (
                        <button
                          key={letter}
                          type="button"
                          onClick={() => {
                            setQ2Answers((prev) => ({ ...prev, [item.id]: letter }));
                            playChime(right ? 'correct' : 'wrong', soundEnabled);
                          }}
                          className={`w-14 h-14 rounded-full font-display text-2xl font-bold border-2 transition-colors cursor-pointer ${
                            selected && right
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                              : selected
                              ? 'border-red-500 bg-red-50 text-red-700'
                              : 'border-slate-200 hover:border-sky-400 text-slate-900'
                          }`}
                        >
                          {letter}
                        </button>
                      );
                    })}
                  </div>
                  {chosen && (
                    <p
                      className={`mt-3 text-xs font-semibold flex items-center gap-1 ${
                        isCorrect ? 'text-emerald-700' : 'text-red-600'
                      }`}
                    >
                      {isCorrect ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                      {isCorrect ? `${item.word} (${item.meaning})` : 'Bé thử chữ còn lại nhé!'}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Q3: Look and match */}
      {tab === 'q3' && (
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            <strong>Question 3. Look and match.</strong> Bước 1: Chọn từ bên trái. Bước 2: Chạm vào hình tương ứng bên phải.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl p-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-2.5">
              {READING_Q3_WORDS.map((w) => {
                const matchedPic = READING_Q3_PICTURES.find((p) => p.id === q3Matches[w.id]);
                const selected = q3SelectedWord === w.id;
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => {
                      speakEnglish(w.text, 0.85);
                      if (!matchedPic) setQ3SelectedWord(w.id);
                    }}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border flex items-center justify-between transition-colors cursor-pointer ${
                      matchedPic
                        ? 'border-emerald-400 bg-emerald-50/40'
                        : selected
                        ? 'border-sky-600 bg-sky-50'
                        : 'border-slate-200 hover:border-sky-300'
                    }`}
                  >
                    <span className="font-display text-lg font-bold text-slate-900">
                      {w.number}. {w.text}
                    </span>
                    <div className="flex items-center gap-2">
                      {matchedPic && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                          <Check className="w-4 h-4" />
                          {matchedPic.label}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {READING_Q3_PICTURES.map((pic) => {
                const matchedWord = READING_Q3_WORDS.find((w) => q3Matches[w.id] === pic.id);
                const wrong = q3WrongFlash === pic.id;
                return (
                  <button
                    key={pic.id}
                    type="button"
                    disabled={Boolean(matchedWord)}
                    onClick={() => handleQ3Pic(pic.id)}
                    className={`border rounded-xl p-3 flex flex-col items-center transition-colors cursor-pointer disabled:cursor-default ${
                      matchedWord
                        ? 'border-emerald-400 bg-emerald-50/40'
                        : wrong
                        ? 'border-red-500 bg-red-50'
                        : q3SelectedWord
                        ? 'border-sky-300 hover:bg-sky-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="w-20 h-20">
                      <VocabIllustration name={pic.illustration} />
                    </div>
                    <span className="mt-2 text-xs font-bold text-slate-900">
                      {pic.label}. {matchedWord ? matchedWord.text : ''}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Q4: Read and tick or cross */}
      {tab === 'q4' && (
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            <strong>Question 4. Read and tick (√) or cross (X).</strong> Đọc từ và nhìn màu sắc, hình ảnh thật kỹ rồi chọn √ (Đúng) hoặc X (Sai).
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {READING_Q4_ITEMS.map((item) => {
              const chosen = q4Answers[item.id];
              const answered = chosen !== undefined;
              const isCorrect = answered && chosen === item.isTrue;
              return (
                <div
                  key={item.id}
                  className={`bg-white border rounded-2xl p-5 flex flex-col justify-between transition-colors ${
                    answered
                      ? isCorrect
                        ? 'border-emerald-300'
                        : 'border-red-300'
                      : 'border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                      <span className="tabular-nums">Câu {item.number}</span>
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.statement, 0.82)}
                        className="text-sky-700 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        Nghe
                      </button>
                    </div>
                    <p className="font-display text-xl font-bold text-slate-900 text-center">
                      {item.statement}
                    </p>
                    <div className="w-28 h-28 mx-auto my-3">
                      <VocabIllustration name={item.illustration} />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setQ4Answers((prev) => ({ ...prev, [item.id]: true }));
                          playChime(item.isTrue ? 'correct' : 'wrong', soundEnabled);
                        }}
                        className={`py-2.5 rounded-xl border-2 font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                          chosen === true
                            ? item.isTrue
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                              : 'border-red-500 bg-red-50 text-red-700'
                            : 'border-slate-200 text-slate-700 hover:border-emerald-400'
                        }`}
                      >
                        <Check className="w-5 h-5" />
                        Đúng
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setQ4Answers((prev) => ({ ...prev, [item.id]: false }));
                          playChime(!item.isTrue ? 'correct' : 'wrong', soundEnabled);
                        }}
                        className={`py-2.5 rounded-xl border-2 font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                          chosen === false
                            ? !item.isTrue
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                              : 'border-red-500 bg-red-50 text-red-700'
                            : 'border-slate-200 text-slate-700 hover:border-red-400'
                        }`}
                      >
                        <X className="w-5 h-5" />
                        Sai
                      </button>
                    </div>
                    {answered && (
                      <p className={`text-xs leading-relaxed text-center font-medium ${isCorrect ? 'text-emerald-700' : 'text-red-600'}`}>
                        {isCorrect ? item.explanation : 'Bé xem lại hình và màu sắc nhé!'}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
