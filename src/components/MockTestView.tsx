import { ArrowRight, Check, RotateCcw, Star, Volume2, X } from 'lucide-react';
import { useState } from 'react';
import {
  LISTENING_Q1_ITEMS,
  LISTENING_Q3_ITEMS,
  READING_Q1_ITEMS,
  READING_Q2_ITEMS,
  READING_Q4_ITEMS,
  WRITING_Q1_ITEMS,
} from '../data/curriculum';
import { IllustrationKey } from '../types/curriculum';
import { playChime, speakEnglish } from '../utils/audio';
import { VocabIllustration } from './VocabIllustration';

interface MockTestViewProps {
  childName: string;
  soundEnabled: boolean;
  onCompleteMock: (correct: number, total: number, outOf10: number) => void;
  onBackHome: () => void;
}

interface MockQuestion {
  id: string;
  kind: 'listen-pick' | 'read-word' | 'read-letter' | 'read-tf' | 'write-letter';
  sectionLabel: string;
  prompt: string;
  audioText?: string;
  illustration?: IllustrationKey;
  wordHint?: { prefix: string; suffix: string; meaning: string };
  options: { key: string; label: string; illustration?: IllustrationKey }[];
  correctKey: string;
  explanation: string;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildMockQuestions(): MockQuestion[] {
  const listenPool: MockQuestion[] = [...LISTENING_Q1_ITEMS, ...LISTENING_Q3_ITEMS].map((item) => ({
    id: `m-l-${item.id}`,
    kind: 'listen-pick',
    sectionLabel: 'Nghe hiểu',
    prompt: 'Nghe câu tiếng Anh và chọn tranh đúng.',
    audioText: item.audioText,
    options: item.options.map((o) => ({
      key: o.label,
      label: o.label,
      illustration: o.illustration,
    })),
    correctKey: item.correctLabel,
    explanation: `Câu vừa nghe là: “${item.audioText}”`,
  }));

  const readWordPool: MockQuestion[] = READING_Q1_ITEMS.map((item) => ({
    id: `m-rw-${item.id}`,
    kind: 'read-word',
    sectionLabel: 'Đọc hiểu',
    prompt: `${item.prefix} ...`,
    illustration: item.illustration,
    options: item.options.map((w) => ({ key: w, label: w })),
    correctKey: item.correctWord,
    explanation: `${item.prefix} ${item.correctWord}. (${item.meaning})`,
  }));

  const readLetterPool: MockQuestion[] = READING_Q2_ITEMS.map((item) => ({
    id: `m-rl-${item.id}`,
    kind: 'read-letter',
    sectionLabel: 'Chữ cái đầu',
    prompt: 'Chọn chữ cái đầu đúng với tranh.',
    illustration: item.illustration,
    options: item.letters.map((l) => ({ key: l, label: l })),
    correctKey: item.correctLetter,
    explanation: `Từ đúng là “${item.word}” (${item.meaning}), bắt đầu bằng chữ “${item.correctLetter}”.`,
  }));

  const readTfPool: MockQuestion[] = READING_Q4_ITEMS.map((item) => ({
    id: `m-tf-${item.id}`,
    kind: 'read-tf',
    sectionLabel: 'Đúng / Sai',
    prompt: item.statement,
    illustration: item.illustration,
    options: [
      { key: 'true', label: 'Đúng (√)' },
      { key: 'false', label: 'Sai (X)' },
    ],
    correctKey: String(item.isTrue),
    explanation: item.explanation,
  }));

  const writePool: MockQuestion[] = WRITING_Q1_ITEMS.map((item) => ({
    id: `m-w-${item.id}`,
    kind: 'write-letter',
    sectionLabel: 'Viết từ',
    prompt: 'Chọn chữ cái còn thiếu.',
    illustration: item.illustration,
    wordHint: { prefix: item.prefix, suffix: item.suffix, meaning: item.meaning },
    options: item.choices.map((c) => ({ key: c, label: c })),
    correctKey: item.missingLetter,
    explanation: `Từ đầy đủ là “${item.word}” (${item.meaning}).`,
  }));

  return [
    ...shuffle(listenPool).slice(0, 4),
    ...shuffle(readWordPool).slice(0, 3),
    ...shuffle(readLetterPool).slice(0, 3),
    ...shuffle(readTfPool).slice(0, 2),
    ...shuffle(writePool).slice(0, 3),
  ];
}

export function MockTestView({
  childName,
  soundEnabled,
  onCompleteMock,
  onBackHome,
}: MockTestViewProps) {
  const [questions, setQuestions] = useState<MockQuestion[]>(() => buildMockQuestions());
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [finished, setFinished] = useState(false);

  const current = questions[index];
  const chosen = current ? answers[current.id] : undefined;
  const total = questions.length;
  const correctCount = questions.filter((q) => answers[q.id] === q.correctKey).length;
  const outOf10 = Math.round((correctCount / total) * 100) / 10;

  const handleChoose = (key: string) => {
    if (!current || chosen) return;
    setAnswers((prev) => ({ ...prev, [current.id]: key }));
    playChime(key === current.correctKey ? 'correct' : 'wrong', soundEnabled);
  };

  const handleNext = () => {
    if (index < total - 1) {
      setIndex((i) => i + 1);
    } else {
      setFinished(true);
      playChime('complete', soundEnabled);
      onCompleteMock(correctCount, total, outOf10);
    }
  };

  const handleRestart = () => {
    setQuestions(buildMockQuestions());
    setIndex(0);
    setAnswers({});
    setFinished(false);
  };

  if (finished) {
    const starsEarned = outOf10 >= 9 ? 3 : outOf10 >= 7 ? 2 : 1;
    const wrongItems = questions.filter((q) => answers[q.id] !== q.correctKey);

    return (
      <div className="max-w-3xl mx-auto space-y-8 pb-12 animate-pop">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
          <p className="text-sm text-slate-500 mb-2">Kết quả Thi thử Review 1</p>
          <div className="flex items-center justify-center gap-2 mb-4">
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                className={`w-10 h-10 ${
                  n <= starsEarned
                    ? 'text-amber-500 fill-amber-400'
                    : 'text-slate-200 fill-slate-100'
                }`}
              />
            ))}
          </div>
          <h1 className="font-display text-4xl font-bold text-slate-900 tabular-nums">
            {outOf10} / 10 điểm
          </h1>
          <p className="text-base text-slate-600 mt-2 tabular-nums">
            {childName ? `Chúc mừng ${childName}! ` : 'Chúc mừng bé! '}
            Bé trả lời đúng <strong className="text-slate-900">{correctCount}/{total}</strong> câu.
          </p>

          <p className="text-sm font-medium text-sky-700 mt-3">
            {outOf10 >= 9
              ? 'Tuyệt vời! Bé đã nắm rất vững đề cương Review 1.'
              : outOf10 >= 7
              ? 'Khá lắm! Bé xem lại vài câu chưa đúng rồi thử lại nhé.'
              : 'Cố lên bé nhé! Ôn lại Lý thuyết rồi làm thêm một đề nữa nào.'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Làm đề khác
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="px-5 py-3 text-sm font-medium text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-xl cursor-pointer"
            >
              Về trang chủ
            </button>
          </div>
        </div>

        {wrongItems.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Xem lại các câu cần nhớ ({wrongItems.length} câu)
            </h2>
            <ul className="divide-y divide-slate-100">
              {wrongItems.map((q) => (
                <li key={q.id} className="py-4 flex items-start gap-4">
                  {q.illustration && (
                    <div className="w-16 h-16 shrink-0 bg-slate-50 rounded-lg p-1">
                      <VocabIllustration name={q.illustration} />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-slate-500">{q.sectionLabel}</p>
                    <p className="font-semibold text-slate-900">{q.prompt}</p>
                    <p className="text-sm text-emerald-700 mt-1">{q.explanation}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  const progressPct = Math.round(((index + 1) / total) * 100);
  const isCurrentCorrect = chosen === current.correctKey;

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      {/* Top progress */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm text-slate-600">
          <span>
            Thi thử Review 1 <span aria-hidden="true">·</span> {current.sectionLabel}
          </span>
          <span className="tabular-nums font-semibold text-slate-900">
            Câu {index + 1} / {total}
          </span>
        </div>
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-sky-600 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-3">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            {current.prompt}
          </h1>

          {current.audioText && (
            <button
              type="button"
              onClick={() => speakEnglish(current.audioText!, 0.82)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              Nghe câu hỏi
            </button>
          )}

          {current.illustration && (
            <div className="w-40 h-40 mx-auto my-2 bg-slate-50 rounded-2xl p-3">
              <VocabIllustration name={current.illustration} />
            </div>
          )}

          {current.wordHint && (
            <div className="space-y-1">
              <p className="font-display text-3xl font-bold text-slate-900 tracking-wide">
                {current.wordHint.prefix}
                <span className="inline-block w-9 mx-1 border-b-2 border-sky-600 text-sky-700">
                  {chosen ? chosen : '?'}
                </span>
                {current.wordHint.suffix}
              </p>
              <p className="text-sm text-slate-500">({current.wordHint.meaning})</p>
            </div>
          )}
        </div>

        {/* Options */}
        <div
          className={`grid gap-4 ${
            current.options.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
          }`}
        >
          {current.options.map((opt) => {
            const selected = chosen === opt.key;
            const isCorrectOpt = opt.key === current.correctKey;
            let cls = 'border-slate-200 hover:border-sky-400 bg-white text-slate-900';
            if (chosen) {
              if (isCorrectOpt) cls = 'border-emerald-600 bg-emerald-50 text-emerald-900';
              else if (selected) cls = 'border-red-500 bg-red-50 text-red-800';
              else cls = 'border-slate-100 bg-slate-50 text-slate-400';
            }

            return (
              <button
                key={opt.key}
                type="button"
                disabled={Boolean(chosen)}
                onClick={() => handleChoose(opt.key)}
                className={`border-2 rounded-2xl p-4 flex flex-col items-center justify-center transition-colors cursor-pointer disabled:cursor-default ${cls}`}
              >
                {opt.illustration && (
                  <div className="w-28 h-28 mb-2">
                    <VocabIllustration name={opt.illustration} />
                  </div>
                )}
                <span className="font-display text-xl sm:text-2xl font-bold">{opt.label}</span>
              </button>
            );
          })}
        </div>

        {/* Feedback & Next */}
        {chosen && (
          <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-pop">
            <div className="flex items-start gap-2.5">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                  isCurrentCorrect ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                }`}
              >
                {isCurrentCorrect ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
              </div>
              <div>
                <p className={`text-sm font-bold ${isCurrentCorrect ? 'text-emerald-800' : 'text-red-700'}`}>
                  {isCurrentCorrect ? 'Đúng rồi! Giỏi quá!' : 'Chưa đúng rồi!'}
                </p>
                <p className="text-sm text-slate-600">{current.explanation}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl cursor-pointer whitespace-nowrap shrink-0"
            >
              {index < total - 1 ? 'Câu tiếp theo' : 'Xem điểm'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
