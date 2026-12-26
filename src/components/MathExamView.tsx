import { ArrowLeft, ArrowRight, Check, RotateCcw, Star, Volume2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  MathCompareQuestion,
  MathEquationQuestion,
  MathExamData,
  MathFactFamilyQuestion,
  MathFillQuestion,
  MathMatchQuestion,
  MathQuestion,
  MathSignQuestion,
  MathSortQuestion,
  MathTFQuestion,
} from '../types/math';
import { playChime } from '../utils/audio';
import { speakVietnamese } from '../utils/tvAudio';
import { MatchObjectIcon, MathVisual } from './MathVisual';

interface MathExamViewProps {
  exam: MathExamData;
  tvMode: boolean;
  soundEnabled: boolean;
  childName: string;
  onFinishExam: (examId: string, scoreOutOf10: number, correctCount: number, totalCount: number) => void;
  onBackToHub: () => void;
  onNewRandom?: () => void;
}

type AnswerValue = unknown;

function evaluateQuestion(q: MathQuestion, val: AnswerValue): boolean {
  if (val === undefined || val === null) return false;

  switch (q.kind) {
    case 'mc':
      return val === q.correctKey;

    case 'fill': {
      const map = val as Record<string, number>;
      return q.blanks.every((b) => map[b.id] === b.answer);
    }

    case 'compare': {
      const map = val as Record<string, string>;
      return q.items.every((it) => map[it.id] === it.answer);
    }

    case 'true-false': {
      const map = val as Record<string, string>;
      return q.items.every((it) => map[it.id] === it.answer);
    }

    case 'sign': {
      const map = val as Record<string, string[]>;
      return q.items.every((it) => {
        const arr = map[it.id] || [];
        return it.answers.every((ans, idx) => arr[idx] === ans);
      });
    }

    case 'equation': {
      const eq = val as { a?: number; b?: number; res?: number };
      if (eq.a === undefined || eq.b === undefined || eq.res === undefined) return false;
      if (eq.res !== q.expectedResult) return false;
      if (eq.a === q.expectedA && eq.b === q.expectedB) return true;
      if (q.commutative && q.operator === '+' && eq.a === q.expectedB && eq.b === q.expectedA) return true;
      return false;
    }

    case 'sort': {
      const s = val as { sorted: number[]; extra?: number };
      const expected = [...q.numbers].sort((a, b) => (q.order === 'asc' ? a - b : b - a));
      const sortedOk =
        Array.isArray(s.sorted) &&
        s.sorted.length === expected.length &&
        expected.every((n, i) => s.sorted[i] === n);
      return sortedOk && s.extra === q.extraQuestion.answer;
    }

    case 'match': {
      const map = val as Record<string, string>;
      return Object.entries(q.correctPairs).every(([leftId, rightId]) => map[leftId] === rightId);
    }

    case 'fact-family': {
      const rows = val as { a?: number; b?: number; res?: number }[];
      if (!Array.isArray(rows) || rows.length !== q.slots.length) return false;
      const seen = new Set<string>();
      for (let i = 0; i < q.slots.length; i += 1) {
        const op = q.slots[i];
        const r = rows[i];
        if (!r || r.a === undefined || r.b === undefined || r.res === undefined) return false;
        const calc = op === '+' ? r.a + r.b : r.a - r.b;
        if (calc !== r.res) return false;
        const sig = `${r.a}${op}${r.b}=${r.res}`;
        if (seen.has(sig)) return false;
        seen.add(sig);

        if (q.mode === 'from-three' && q.numbers) {
          const allowed = new Set(q.numbers);
          if (!allowed.has(r.a) || !allowed.has(r.b) || !allowed.has(r.res)) return false;
          // Ensure all 3 distinct numbers used in the row
          const rowSet = new Set([r.a, r.b, r.res]);
          if (rowSet.size < 3) return false;
        } else if (q.target !== undefined) {
          if (r.res !== q.target) return false;
        }
      }
      return true;
    }
  }
}

const NUMBER_PAD = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export function MathExamView({
  exam,
  tvMode,
  soundEnabled,
  childName,
  onFinishExam,
  onBackToHub,
  onNewRandom,
}: MathExamViewProps) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);

  // Reset when switching exam
  useEffect(() => {
    setIndex(0);
    setAnswers({});
    setCheckedMap({});
    setFinished(false);
  }, [exam.id]);

  const current = exam.questions[index];
  const total = exam.questions.length;

  // TV auto-focus first answer when question changes, or Next button once checked
  useEffect(() => {
    if (!tvMode || finished || !current) return;
    const isCurrentChecked = Boolean(checkedMap[current.id]);
    const raf = window.requestAnimationFrame(() => {
      if (isCurrentChecked) {
        const nextBtn = document.querySelector<HTMLElement>('[data-tv-next="true"]');
        nextBtn?.focus({ preventScroll: true });
      } else {
        const target =
          document.querySelector<HTMLElement>('[data-tv-autofocus="true"]:not([disabled])') ||
          document.querySelector<HTMLElement>('[data-tv-answer="true"]:not([disabled])');
        target?.focus({ preventScroll: true });
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [tvMode, finished, index, current, checkedMap]);

  // TV remote / keyboard shortcuts for MC & navigation
  useEffect(() => {
    if (finished || !current) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (current.kind === 'mc') {
        const lower = e.key.toLowerCase();
        const keyMap: Record<string, 'A' | 'B' | 'C' | 'D'> = {
          '1': 'A',
          a: 'A',
          '2': 'B',
          b: 'B',
          '3': 'C',
          c: 'C',
          '4': 'D',
          d: 'D',
        };
        if (keyMap[lower] && !checkedMap[current.id]) {
          e.preventDefault();
          const chosenKey = keyMap[lower];
          setAnswers((prev) => ({ ...prev, [current.id]: chosenKey }));
          setCheckedMap((prev) => ({ ...prev, [current.id]: true }));
          playChime(chosenKey === current.correctKey ? 'correct' : 'wrong', soundEnabled);
          return;
        }
      }
      if (e.key === 'PageDown' || (e.key === 'ArrowRight' && e.altKey)) {
        e.preventDefault();
        setIndex((i) => Math.min(total - 1, i + 1));
      } else if (e.key === 'PageUp' || (e.key === 'ArrowLeft' && e.altKey)) {
        e.preventDefault();
        setIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [current, finished, checkedMap, soundEnabled, total]);

  const scoreOutOf10 = Math.round(
    exam.questions.reduce(
      (sum, q) => sum + (evaluateQuestion(q, answers[q.id]) ? q.points : 0),
      0
    ) * 10
  ) / 10;

  const correctCount = exam.questions.filter((q) => evaluateQuestion(q, answers[q.id])).length;

  const handleCheckCurrent = () => {
    if (!current) return;
    setCheckedMap((prev) => ({ ...prev, [current.id]: true }));
    const ok = evaluateQuestion(current, answers[current.id]);
    playChime(ok ? 'correct' : 'wrong', soundEnabled);
  };

  const handleFinish = () => {
    setFinished(true);
    playChime('complete', soundEnabled);
    onFinishExam(exam.id, scoreOutOf10, correctCount, total);
  };

  const handleNext = () => {
    if (index < total - 1) {
      setIndex((i) => i + 1);
    } else {
      handleFinish();
    }
  };

  if (finished) {
    const stars = scoreOutOf10 >= 9 ? 3 : scoreOutOf10 >= 7 ? 2 : 1;
    const wrongList = exam.questions.filter((q) => !evaluateQuestion(q, answers[q.id]));

    if (tvMode) {
      return (
        <div className="h-full flex flex-col justify-between gap-4 py-1 overflow-hidden animate-pop">
          <div className="bg-white border-2 border-slate-200 rounded-3xl px-8 py-6 flex items-center justify-between gap-6 shrink-0">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1.5">
                {[1, 2, 3].map((n) => (
                  <Star
                    key={n}
                    className={`w-12 h-12 ${
                      n <= stars ? 'text-amber-500 fill-amber-400' : 'text-slate-200 fill-slate-100'
                    }`}
                  />
                ))}
              </div>
              <div>
                <p className="text-sm text-slate-500">{exam.title} · Toán Lớp 1</p>
                <h1 className="font-display text-5xl font-bold text-slate-900 tabular-nums">
                  {scoreOutOf10} / 10 điểm
                </h1>
                <p className="text-lg text-slate-600 mt-1 tabular-nums">
                  {childName ? `${childName} ` : 'Bé '}đúng <strong className="text-slate-900">{correctCount}/{total}</strong> câu
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                data-tv-autofocus="true"
                onClick={() => {
                  setIndex(0);
                  setAnswers({});
                  setCheckedMap({});
                  setFinished(false);
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-lg font-bold text-white bg-sky-600 hover:bg-sky-700 rounded-2xl cursor-pointer"
              >
                <RotateCcw className="w-5 h-5" />
                Làm lại
              </button>
              {exam.isRandom && onNewRandom && (
                <button
                  type="button"
                  onClick={onNewRandom}
                  className="px-6 py-3.5 text-lg font-bold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-2xl cursor-pointer"
                >
                  Đề mới
                </button>
              )}
              <button
                type="button"
                onClick={onBackToHub}
                className="px-6 py-3.5 text-lg font-semibold text-slate-700 border-2 border-slate-200 hover:bg-slate-50 rounded-2xl cursor-pointer"
              >
                Chọn đề khác
              </button>
            </div>
          </div>

          <div className="flex-1 min-h-0 bg-white border-2 border-slate-200 rounded-3xl p-5 flex flex-col overflow-hidden">
            {wrongList.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center">
                <p className="font-display text-4xl font-bold text-emerald-700">
                  Xuất sắc! Bé làm đúng tất cả!
                </p>
                <p className="text-lg text-slate-600 mt-2">
                  Nhấn OK để làm lại hoặc chọn đề khác nhé.
                </p>
              </div>
            ) : (
              <>
                <h2 className="font-display text-xl font-bold text-slate-900 mb-3 shrink-0">
                  Các câu cần xem lại ({wrongList.length})
                </h2>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 overflow-hidden">
                  {wrongList.slice(0, 6).map((q) => (
                    <div
                      key={q.id}
                      className="bg-slate-50 border border-slate-200 rounded-2xl p-3 flex flex-col justify-between"
                    >
                      <div>
                        <p className="text-xs font-semibold text-slate-500">
                          {q.numberLabel} ({q.points}đ)
                        </p>
                        <p className="text-sm font-bold text-slate-900 line-clamp-2 mt-0.5">{q.prompt}</p>
                      </div>
                      <p className="text-xs font-semibold text-emerald-700 line-clamp-2 mt-1.5">
                        Đáp án: {q.explanation}
                      </p>
                    </div>
                  ))}
                </div>
                {wrongList.length > 6 && (
                  <p className="text-xs text-slate-500 mt-2 shrink-0">
                    Còn {wrongList.length - 6} câu khác — tắt Chế độ TV để cuộn xem toàn bộ.
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="mx-auto space-y-8 pb-12 animate-pop max-w-3xl">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 text-center">
          <p className="text-sm text-slate-500 mb-3">
            Kết quả {exam.title} · Môn Toán Lớp 1
          </p>
          <div className="flex items-center justify-center gap-3 mb-4">
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                className={`w-11 h-11 ${
                  n <= stars ? 'text-amber-500 fill-amber-400' : 'text-slate-200 fill-slate-100'
                }`}
              />
            ))}
          </div>
          <h1 className="font-display font-bold text-slate-900 tabular-nums text-5xl">
            {scoreOutOf10} / 10 điểm
          </h1>
          <p className="text-lg text-slate-600 mt-3 tabular-nums">
            {childName ? `Chúc mừng ${childName}! ` : 'Chúc mừng bé! '}
            Bé làm đúng <strong className="text-slate-900">{correctCount}/{total}</strong> câu & bài.
          </p>
          <p className="text-base text-sky-700 font-semibold mt-3">
            {scoreOutOf10 >= 9
              ? 'Xuất sắc! Bé rất giỏi Toán lớp 1!'
              : scoreOutOf10 >= 7
              ? 'Làm tốt lắm! Bé xem lại vài câu chưa đúng nhé.'
              : 'Cố gắng thêm chút nữa nhé! Xem giải thích rồi làm lại nào.'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <button
              type="button"
              onClick={() => {
                setIndex(0);
                setAnswers({});
                setCheckedMap({});
                setFinished(false);
              }}
              className="inline-flex items-center gap-2 font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl cursor-pointer px-6 py-3 text-base focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
            >
              <RotateCcw className="w-5 h-5" />
              Làm lại đề này
            </button>
            {exam.isRandom && onNewRandom && (
              <button
                type="button"
                onClick={onNewRandom}
                className="font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-xl cursor-pointer px-6 py-3 text-base focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
              >
                Đề ngẫu nhiên mới
              </button>
            )}
            <button
              type="button"
              onClick={onBackToHub}
              className="font-medium text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-xl cursor-pointer px-5 py-3 text-base focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
            >
              Chọn đề khác
            </button>
          </div>
        </div>

        {wrongList.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4">
            <h2 className="font-display font-bold text-slate-900 text-xl">
              Các câu cần xem lại ({wrongList.length})
            </h2>
            <ul className="divide-y divide-slate-100">
              {wrongList.map((q) => (
                <li key={q.id} className="py-4 space-y-1">
                  <p className="text-sm text-slate-500">
                    {q.section === 'part1' ? 'Phần I' : 'Phần II'} · {q.numberLabel} ({q.points}đ)
                  </p>
                  <p className="font-bold text-slate-900 text-base">{q.prompt}</p>
                  <p className="text-emerald-700 font-medium text-sm">
                    Đáp án đúng: {q.explanation}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  const isChecked = Boolean(checkedMap[current.id]);
  const isRight = evaluateQuestion(current, answers[current.id]);

  /* ---- COMPACT ZERO-SCROLL SPLIT-STAGE SMART TV EXAM VIEW ---- */
  if (tvMode) {
    const hasVisual = Boolean(current.visual);
    const wideVisual =
      current.visual?.type === 'compare-boxes' ||
      current.visual?.type === 'item-boxes' ||
      current.visual?.type === 'count-frames' ||
      current.visual?.type === 'compare-pair-frames' ||
      current.visual?.type === 'shape-choices' ||
      current.visual?.type === 'bond-trees' ||
      current.visual?.type === 'matchstick-shapes';

    return (
      <div className="h-full flex flex-col gap-2.5 overflow-hidden">
        {/* Compact single-row header bar with jump pills inside */}
        <div className="flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={onBackToHub}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Danh sách
          </button>

          <div className="flex items-center gap-1 overflow-hidden">
            {exam.questions.map((q, idx) => {
              const active = idx === index;
              const checked = Boolean(checkedMap[q.id]);
              const ok = evaluateQuestion(q, answers[q.id]);
              let cls = 'bg-white border-slate-200 text-slate-700';
              if (active) cls = 'bg-sky-600 border-sky-600 text-white';
              else if (checked && ok) cls = 'bg-emerald-100 border-emerald-400 text-emerald-800';
              else if (checked && !ok) cls = 'bg-red-100 border-red-400 text-red-700';

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  className={`w-8 h-8 text-xs font-bold border rounded-lg cursor-pointer tabular-nums shrink-0 ${cls}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => speakVietnamese(current.readAloud || current.prompt)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-xl cursor-pointer whitespace-nowrap"
            >
              <Volume2 className="w-4 h-4" />
              Đọc đề
            </button>
            <button
              type="button"
              onClick={handleFinish}
              className="px-3.5 py-1.5 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl cursor-pointer whitespace-nowrap tabular-nums"
            >
              Nộp ({scoreOutOf10}đ)
            </button>
          </div>
        </div>

        {/* Main Zero-Scroll Card */}
        <div className="flex-1 min-h-0 bg-white border-2 border-slate-200 rounded-3xl p-4 sm:p-5 flex flex-col gap-3 overflow-hidden">
          {/* Prompt line */}
          <div className="flex items-baseline gap-2.5 shrink-0">
            <span className="text-sm font-bold text-sky-700 shrink-0 tabular-nums">
              {current.numberLabel} ({current.points}đ):
            </span>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug line-clamp-2">
              {current.prompt}
            </h1>
          </div>

          {/* Stage Content: 2-Column Split when Visual exists */}
          <div
            className={`flex-1 min-h-0 overflow-hidden ${
              hasVisual
                ? 'grid grid-cols-1 lg:grid-cols-12 gap-4 items-center'
                : 'flex flex-col justify-center max-w-4xl mx-auto w-full'
            }`}
          >
            {hasVisual && current.visual && (
              <div
                className={`${
                  wideVisual ? 'lg:col-span-6' : 'lg:col-span-5'
                } h-full max-h-full bg-slate-50/80 border border-slate-100 rounded-2xl p-3 flex items-center justify-center overflow-hidden [&>div]:w-full [&>div]:max-h-full [&_svg]:max-h-[250px]`}
              >
                <MathVisual spec={current.visual} tvMode={false} />
              </div>
            )}

            <div
              className={`${
                hasVisual ? (wideVisual ? 'lg:col-span-6' : 'lg:col-span-7') : 'w-full'
              } h-full flex flex-col justify-center overflow-hidden`}
            >
              {current.kind === 'mc' && (
                <div className={`grid gap-3 ${hasVisual ? 'grid-cols-2' : 'grid-cols-2'}`}>
                  {current.options.map((opt, oIdx) => {
                    const selected = answers[current.id] === opt.key;
                    const correctOpt = opt.key === current.correctKey;
                    let cls = 'border-slate-200 bg-white text-slate-900 hover:border-sky-500 hover:bg-sky-50/40';
                    if (isChecked) {
                      if (correctOpt) cls = 'border-emerald-600 bg-emerald-50 text-emerald-900';
                      else if (selected) cls = 'border-red-500 bg-red-50 text-red-800';
                      else cls = 'border-slate-100 bg-slate-50 text-slate-400';
                    } else if (selected) {
                      cls = 'border-sky-600 bg-sky-50 text-sky-900';
                    }

                    return (
                      <button
                        key={opt.key}
                        type="button"
                        data-tv-autofocus={oIdx === 0 ? 'true' : undefined}
                        data-tv-answer="true"
                        onClick={() => {
                          if (isChecked) return;
                          setAnswers((prev) => ({ ...prev, [current.id]: opt.key }));
                          setCheckedMap((prev) => ({ ...prev, [current.id]: true }));
                          playChime(opt.key === current.correctKey ? 'correct' : 'wrong', soundEnabled);
                        }}
                        className={`border-2 rounded-2xl px-4 py-3 flex items-center gap-3 text-left transition-all cursor-pointer min-h-[76px] ${cls}`}
                      >
                        <span
                          className={`w-10 h-10 rounded-xl flex items-center justify-center font-display text-xl font-bold shrink-0 ${
                            isChecked && correctOpt
                              ? 'bg-emerald-600 text-white'
                              : isChecked && selected
                              ? 'bg-red-500 text-white'
                              : 'bg-slate-100 text-slate-800'
                          }`}
                        >
                          {opt.key}
                        </span>
                        <span className="font-display text-2xl font-bold leading-tight">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {current.kind === 'fill' && (
                <FillRenderer
                  key={current.id}
                  question={current}
                  tvMode={false}
                  compact
                  value={(answers[current.id] as Record<string, number>) || {}}
                  onChange={(val) => {
                    setAnswers((prev) => ({ ...prev, [current.id]: val }));
                    setCheckedMap((prev) => ({ ...prev, [current.id]: false }));
                  }}
                />
              )}

              {current.kind === 'compare' && (
                <CompareRenderer
                  question={current}
                  tvMode={false}
                  compact
                  value={(answers[current.id] as Record<string, string>) || {}}
                  onChange={(val) => {
                    setAnswers((prev) => ({ ...prev, [current.id]: val }));
                    setCheckedMap((prev) => ({ ...prev, [current.id]: false }));
                  }}
                />
              )}

              {current.kind === 'true-false' && (
                <TrueFalseRenderer
                  question={current}
                  tvMode={false}
                  compact
                  value={(answers[current.id] as Record<string, string>) || {}}
                  onChange={(val) => {
                    setAnswers((prev) => ({ ...prev, [current.id]: val }));
                    setCheckedMap((prev) => ({ ...prev, [current.id]: false }));
                  }}
                />
              )}

              {current.kind === 'sign' && (
                <SignRenderer
                  question={current}
                  tvMode={false}
                  compact
                  value={(answers[current.id] as Record<string, string[]>) || {}}
                  onChange={(val) => {
                    setAnswers((prev) => ({ ...prev, [current.id]: val }));
                    setCheckedMap((prev) => ({ ...prev, [current.id]: false }));
                  }}
                />
              )}

              {current.kind === 'equation' && (
                <EquationRenderer
                  key={current.id}
                  question={current}
                  tvMode={false}
                  compact
                  value={(answers[current.id] as { a?: number; b?: number; res?: number }) || {}}
                  onChange={(val) => {
                    setAnswers((prev) => ({ ...prev, [current.id]: val }));
                    setCheckedMap((prev) => ({ ...prev, [current.id]: false }));
                  }}
                />
              )}

              {current.kind === 'sort' && (
                <SortRenderer
                  key={current.id}
                  question={current}
                  tvMode={false}
                  compact
                  value={(answers[current.id] as { sorted: number[]; extra?: number }) || { sorted: [] }}
                  onChange={(val) => {
                    setAnswers((prev) => ({ ...prev, [current.id]: val }));
                    setCheckedMap((prev) => ({ ...prev, [current.id]: false }));
                  }}
                />
              )}

              {current.kind === 'match' && (
                <MatchRenderer
                  key={current.id}
                  question={current}
                  tvMode={false}
                  compact
                  value={(answers[current.id] as Record<string, string>) || {}}
                  onChange={(val) => {
                    setAnswers((prev) => ({ ...prev, [current.id]: val }));
                    setCheckedMap((prev) => ({ ...prev, [current.id]: false }));
                  }}
                />
              )}

              {current.kind === 'fact-family' && (
                <FactFamilyRenderer
                  key={current.id}
                  question={current}
                  tvMode={false}
                  compact
                  value={(answers[current.id] as { a?: number; b?: number; res?: number }[]) || []}
                  onChange={(val) => {
                    setAnswers((prev) => ({ ...prev, [current.id]: val }));
                    setCheckedMap((prev) => ({ ...prev, [current.id]: false }));
                  }}
                />
              )}
            </div>
          </div>

          {/* Slim Bottom Action + Feedback Bar */}
          <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-3 shrink-0">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-xl disabled:opacity-40 cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              Trước
            </button>

            <div className="flex-1 min-w-0 text-center px-2">
              {isChecked ? (
                <p
                  className={`text-sm font-bold truncate ${
                    isRight ? 'text-emerald-700' : 'text-red-700'
                  }`}
                >
                  {isRight ? '✓ Chính xác! ' : '✗ Chưa đúng: '}
                  <span className="font-medium">{current.explanation}</span>
                </p>
              ) : (
                <p className="text-xs text-slate-500 truncate">
                  {current.kind === 'mc'
                    ? 'Mũi tên + OK hoặc phím 1–4 để trả lời'
                    : 'Mũi tên + OK để chọn ô & số'}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {current.kind !== 'mc' && !isChecked && (
                <button
                  type="button"
                  onClick={handleCheckCurrent}
                  className="px-4 py-2 text-sm font-bold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-xl cursor-pointer whitespace-nowrap"
                >
                  Kiểm tra
                </button>
              )}
              <button
                type="button"
                data-tv-next="true"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-5 py-2 text-sm font-bold text-white bg-sky-600 hover:bg-sky-700 rounded-xl cursor-pointer whitespace-nowrap"
              >
                {index < total - 1 ? 'Tiếp theo' : 'Xem điểm'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ---- STANDARD DESKTOP / TABLET / MOBILE EXAM VIEW ---- */
  return (
    <div className="mx-auto space-y-5 pb-12 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToHub}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
        >
          <ArrowLeft className="w-4 h-4" />
          Danh sách đề
        </button>

        <div className="text-sm text-slate-600 font-medium tabular-nums">
          {exam.title} · {current.section === 'part1' ? 'Phần I (Trắc nghiệm)' : 'Phần II (Tự luận)'} ·{' '}
          <strong className="text-slate-900">{current.points} điểm</strong>
        </div>

        <button
          type="button"
          onClick={handleFinish}
          className="px-4 py-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
        >
          Nộp bài ({scoreOutOf10}đ)
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {exam.questions.map((q, idx) => {
          const active = idx === index;
          const checked = Boolean(checkedMap[q.id]);
          const ok = evaluateQuestion(q, answers[q.id]);
          let cls = 'bg-white border-slate-200 text-slate-700 hover:border-sky-400';
          if (active) cls = 'bg-sky-600 border-sky-600 text-white';
          else if (checked && ok) cls = 'bg-emerald-50 border-emerald-400 text-emerald-800';
          else if (checked && !ok) cls = 'bg-red-50 border-red-400 text-red-700';

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setIndex(idx)}
              className={`w-9 h-9 text-xs border font-bold rounded-lg transition-colors cursor-pointer tabular-nums focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${cls}`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl space-y-6 p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-sky-700">
              {current.numberLabel} ({current.points} điểm)
            </p>
            <h1 className="font-display font-bold text-slate-900 leading-snug text-2xl sm:text-3xl">
              {current.prompt}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => speakVietnamese(current.readAloud || current.prompt)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-xl shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
          >
            <Volume2 className="w-4 h-4" />
            Đọc đề
          </button>
        </div>

        {current.visual && (
          <div className="bg-slate-50/70 rounded-2xl p-3 sm:p-4">
            <MathVisual spec={current.visual} tvMode={false} />
          </div>
        )}

        <div>
          {current.kind === 'mc' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {current.options.map((opt) => {
                const selected = answers[current.id] === opt.key;
                const correctOpt = opt.key === current.correctKey;
                let cls = 'border-slate-200 bg-white text-slate-900 hover:border-sky-400 hover:bg-sky-50/40';
                if (isChecked) {
                  if (correctOpt) cls = 'border-emerald-600 bg-emerald-50 text-emerald-900';
                  else if (selected) cls = 'border-red-500 bg-red-50 text-red-800';
                  else cls = 'border-slate-100 bg-slate-50 text-slate-400';
                } else if (selected) {
                  cls = 'border-sky-600 bg-sky-50 text-sky-900';
                }

                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => {
                      if (isChecked) return;
                      setAnswers((prev) => ({ ...prev, [current.id]: opt.key }));
                      setCheckedMap((prev) => ({ ...prev, [current.id]: true }));
                      playChime(opt.key === current.correctKey ? 'correct' : 'wrong', soundEnabled);
                    }}
                    className={`border-2 rounded-2xl px-6 flex items-center gap-4 text-left transition-all cursor-pointer min-h-[68px] text-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${cls}`}
                  >
                    <span
                      className={`w-11 h-11 rounded-xl flex items-center justify-center font-display font-bold shrink-0 ${
                        isChecked && correctOpt
                          ? 'bg-emerald-600 text-white'
                          : isChecked && selected
                          ? 'bg-red-500 text-white'
                          : 'bg-slate-100 text-slate-800'
                      }`}
                    >
                      {opt.key}
                    </span>
                    <span className="font-display font-bold">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {current.kind === 'fill' && (
            <FillRenderer
              key={current.id}
              question={current}
              tvMode={false}
              value={(answers[current.id] as Record<string, number>) || {}}
              onChange={(val) => {
                setAnswers((prev) => ({ ...prev, [current.id]: val }));
                setCheckedMap((prev) => ({ ...prev, [current.id]: false }));
              }}
            />
          )}

          {current.kind === 'compare' && (
            <CompareRenderer
              question={current}
              tvMode={false}
              value={(answers[current.id] as Record<string, string>) || {}}
              onChange={(val) => {
                setAnswers((prev) => ({ ...prev, [current.id]: val }));
                setCheckedMap((prev) => ({ ...prev, [current.id]: false }));
              }}
            />
          )}

          {current.kind === 'true-false' && (
            <TrueFalseRenderer
              question={current}
              tvMode={false}
              value={(answers[current.id] as Record<string, string>) || {}}
              onChange={(val) => {
                setAnswers((prev) => ({ ...prev, [current.id]: val }));
                setCheckedMap((prev) => ({ ...prev, [current.id]: false }));
              }}
            />
          )}

          {current.kind === 'sign' && (
            <SignRenderer
              question={current}
              tvMode={false}
              value={(answers[current.id] as Record<string, string[]>) || {}}
              onChange={(val) => {
                setAnswers((prev) => ({ ...prev, [current.id]: val }));
                setCheckedMap((prev) => ({ ...prev, [current.id]: false }));
              }}
            />
          )}

          {current.kind === 'equation' && (
            <EquationRenderer
              key={current.id}
              question={current}
              tvMode={false}
              value={(answers[current.id] as { a?: number; b?: number; res?: number }) || {}}
              onChange={(val) => {
                setAnswers((prev) => ({ ...prev, [current.id]: val }));
                setCheckedMap((prev) => ({ ...prev, [current.id]: false }));
              }}
            />
          )}

          {current.kind === 'sort' && (
            <SortRenderer
              key={current.id}
              question={current}
              tvMode={false}
              value={(answers[current.id] as { sorted: number[]; extra?: number }) || { sorted: [] }}
              onChange={(val) => {
                setAnswers((prev) => ({ ...prev, [current.id]: val }));
                setCheckedMap((prev) => ({ ...prev, [current.id]: false }));
              }}
            />
          )}

          {current.kind === 'match' && (
            <MatchRenderer
              key={current.id}
              question={current}
              tvMode={false}
              value={(answers[current.id] as Record<string, string>) || {}}
              onChange={(val) => {
                setAnswers((prev) => ({ ...prev, [current.id]: val }));
                setCheckedMap((prev) => ({ ...prev, [current.id]: false }));
              }}
            />
          )}

          {current.kind === 'fact-family' && (
            <FactFamilyRenderer
              key={current.id}
              question={current}
              tvMode={false}
              value={(answers[current.id] as { a?: number; b?: number; res?: number }[]) || []}
              onChange={(val) => {
                setAnswers((prev) => ({ ...prev, [current.id]: val }));
                setCheckedMap((prev) => ({ ...prev, [current.id]: false }));
              }}
            />
          )}
        </div>

        {isChecked && (
          <div
            className={`rounded-2xl p-4 sm:p-5 flex items-start gap-3 animate-pop ${
              isRight
                ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                : 'bg-red-50 border border-red-200 text-red-900'
            }`}
          >
            {isRight ? <Check className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" /> : <X className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />}
            <div>
              <p className="font-bold text-base">
                {isRight ? 'Chính xác! Bé giỏi lắm!' : 'Chưa đúng rồi! Bé xem giải thích nhé:'}
              </p>
              <p className="text-sm mt-0.5">{current.explanation}</p>
            </div>
          </div>
        )}

        <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-2 font-medium text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-xl disabled:opacity-40 cursor-pointer px-4 py-2.5 text-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
          >
            <ArrowLeft className="w-4 h-4" />
            Câu trước
          </button>

          <div className="flex items-center gap-3">
            {current.kind !== 'mc' && !isChecked && (
              <button
                type="button"
                onClick={handleCheckCurrent}
                className="font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-xl cursor-pointer px-5 py-2.5 text-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
              >
                Kiểm tra đáp án
              </button>
            )}
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl cursor-pointer px-6 py-2.5 text-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
            >
              {index < total - 1 ? 'Câu tiếp theo' : 'Xem điểm'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- Sub-Renderers with Big On-Screen Number Pad (TV-Friendly) ---- */

function NumberPad({
  onPick,
  tvMode,
  compact = false,
}: {
  onPick: (num: number) => void;
  tvMode: boolean;
  compact?: boolean;
}) {
  return (
    <div className={compact ? 'pt-2.5 border-t border-slate-100' : 'pt-4 border-t border-slate-100'}>
      {!compact && (
        <p className="text-xs text-slate-500 mb-2.5 font-medium">Chạm số để điền vào ô đang chọn:</p>
      )}
      <div className={`grid ${compact ? 'grid-cols-6 sm:grid-cols-11 gap-1.5' : 'grid-cols-6 sm:grid-cols-11 gap-2'}`}>
        {NUMBER_PAD.map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onPick(n)}
            className={`font-display font-bold rounded-xl border-2 border-slate-200 bg-slate-50 hover:bg-sky-100 hover:border-sky-400 text-slate-900 transition-colors cursor-pointer tabular-nums focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
              compact ? 'h-10 text-lg' : tvMode ? 'h-14 text-2xl' : 'h-12 text-xl'
            }`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}

function FillRenderer({
  question,
  tvMode,
  compact = false,
  value,
  onChange,
}: {
  question: MathFillQuestion;
  tvMode: boolean;
  compact?: boolean;
  value: Record<string, number>;
  onChange: (val: Record<string, number>) => void;
}) {
  const [activeId, setActiveId] = useState<string>(question.blanks[0]?.id || '');

  useEffect(() => {
    setActiveId(question.blanks[0]?.id || '');
  }, [question.id, question.blanks]);

  const handlePick = (n: number) => {
    if (!activeId) return;
    const next = { ...value, [activeId]: n };
    onChange(next);
    const nextBlank = question.blanks.find((b) => b.id !== activeId && next[b.id] === undefined);
    if (nextBlank) setActiveId(nextBlank.id);
  };

  return (
    <div className={compact ? 'space-y-3' : 'space-y-5'}>
      <div
        className={`grid ${compact ? 'gap-2.5' : 'gap-4'} ${
          question.columns === 4
            ? 'grid-cols-2 sm:grid-cols-4'
            : question.columns === 3
            ? 'grid-cols-1 sm:grid-cols-3'
            : 'grid-cols-1 sm:grid-cols-2'
        }`}
      >
        {question.blanks.map((b, idx) => {
          const isActive = activeId === b.id;
          const v = value[b.id];
          return (
            <button
              key={b.id}
              type="button"
              data-tv-autofocus={idx === 0 ? 'true' : undefined}
              onClick={() => setActiveId(b.id)}
              className={`border-2 rounded-2xl flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
                compact ? 'px-3 py-2.5' : 'px-4 py-4'
              } ${
                isActive ? 'border-sky-600 bg-sky-50' : 'border-slate-200 bg-white hover:border-sky-300'
              }`}
            >
              {b.before && (
                <span className={`font-display font-bold text-slate-900 ${compact ? 'text-lg' : tvMode ? 'text-2xl' : 'text-lg'}`}>
                  {b.before}
                </span>
              )}
              <span
                className={`rounded-xl border-2 flex items-center justify-center font-display font-bold tabular-nums ${
                  compact
                    ? 'min-w-[44px] h-10 text-xl'
                    : tvMode
                    ? 'text-3xl min-w-[64px] h-14'
                    : 'min-w-[54px] h-12 text-2xl'
                } ${
                  v !== undefined
                    ? 'border-sky-600 bg-white text-sky-700'
                    : 'border-dashed border-slate-400 bg-white text-slate-400'
                }`}
              >
                {v !== undefined ? v : '?'}
              </span>
              {b.after && (
                <span className={`font-display font-bold text-slate-900 ${compact ? 'text-lg' : tvMode ? 'text-2xl' : 'text-lg'}`}>
                  {b.after}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <NumberPad onPick={handlePick} tvMode={tvMode} compact={compact} />
    </div>
  );
}

function CompareRenderer({
  question,
  tvMode,
  compact = false,
  value,
  onChange,
}: {
  question: MathCompareQuestion;
  tvMode: boolean;
  compact?: boolean;
  value: Record<string, string>;
  onChange: (val: Record<string, string>) => void;
}) {
  return (
    <div className={compact ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5' : 'space-y-3'}>
      {question.items.map((it, idx) => {
        const chosen = value[it.id];
        return (
          <div
            key={it.id}
            className={`border border-slate-200 rounded-2xl flex flex-wrap items-center justify-between gap-2 ${
              compact ? 'p-2.5' : 'p-4'
            }`}
          >
            <div className={`font-display font-bold text-slate-900 flex items-center gap-2 ${compact ? 'text-lg' : tvMode ? 'text-3xl' : 'text-xl'}`}>
              <span>{it.left}</span>
              <span className={`${compact ? 'w-9 h-9 text-lg' : 'w-11 h-11'} rounded-xl border-2 border-sky-400 bg-sky-50 flex items-center justify-center text-sky-700`}>
                {chosen || '?'}
              </span>
              <span>{it.right}</span>
            </div>
            <div className="flex items-center gap-1.5">
              {(['>', '<', '='] as const).map((sym, sIdx) => (
                <button
                  key={sym}
                  type="button"
                  data-tv-autofocus={idx === 0 && sIdx === 0 ? 'true' : undefined}
                  onClick={() => onChange({ ...value, [it.id]: sym })}
                  className={`rounded-xl border-2 font-display font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
                    compact ? 'w-10 h-10 text-xl' : tvMode ? 'w-16 h-14 text-3xl' : 'w-12 h-12 text-2xl'
                  } ${
                    chosen === sym
                      ? 'bg-sky-600 border-sky-600 text-white'
                      : 'bg-white border-slate-200 text-slate-900 hover:border-sky-400'
                  }`}
                >
                  {sym}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TrueFalseRenderer({
  question,
  tvMode,
  compact = false,
  value,
  onChange,
}: {
  question: MathTFQuestion;
  tvMode: boolean;
  compact?: boolean;
  value: Record<string, string>;
  onChange: (val: Record<string, string>) => void;
}) {
  return (
    <div className={compact ? 'space-y-2' : 'space-y-3'}>
      {question.items.map((it, idx) => {
        const chosen = value[it.id];
        return (
          <div
            key={it.id}
            className={`border border-slate-200 rounded-2xl flex items-center justify-between gap-3 ${
              compact ? 'px-3 py-2' : 'p-4 flex-wrap'
            }`}
          >
            <p className={`font-semibold text-slate-900 ${compact ? 'text-base leading-tight' : tvMode ? 'text-2xl' : 'text-lg'}`}>
              {it.label} {it.statement}
            </p>
            <div className="flex items-center gap-1.5 shrink-0">
              {(['Đ', 'S'] as const).map((opt, oIdx) => (
                <button
                  key={opt}
                  type="button"
                  data-tv-autofocus={idx === 0 && oIdx === 0 ? 'true' : undefined}
                  onClick={() => onChange({ ...value, [it.id]: opt })}
                  className={`rounded-xl border-2 font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
                    compact ? 'px-3.5 py-1.5 text-sm' : tvMode ? 'px-7 py-3 text-2xl' : 'px-5 py-2 text-base'
                  } ${
                    chosen === opt
                      ? opt === 'Đ'
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'bg-red-500 border-red-500 text-white'
                      : 'bg-white border-slate-200 text-slate-800 hover:border-sky-400'
                  }`}
                >
                  {compact ? opt : opt === 'Đ' ? 'Đ (Đúng)' : 'S (Sai)'}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function SignRenderer({
  question,
  tvMode,
  compact = false,
  value,
  onChange,
}: {
  question: MathSignQuestion;
  tvMode: boolean;
  compact?: boolean;
  value: Record<string, string[]>;
  onChange: (val: Record<string, string[]>) => void;
}) {
  return (
    <div className={compact ? 'space-y-2.5' : 'space-y-4'}>
      {question.items.map((it, idx) => {
        const parts = it.template.split('__');
        const currentArr = value[it.id] || [];
        return (
          <div
            key={it.id}
            className={`border border-slate-200 rounded-2xl flex flex-wrap items-center justify-center gap-2.5 font-display font-bold text-slate-900 ${
              compact ? 'p-2.5 text-xl' : tvMode ? 'p-4 text-3xl' : 'p-4 text-2xl'
            }`}
          >
            <span className="text-slate-500 mr-1">{it.label}</span>
            {parts.map((part, pIdx) => (
              <span key={pIdx} className="inline-flex items-center gap-2">
                <span>{part.trim()}</span>
                {pIdx < it.answers.length && (
                  <span className="inline-flex items-center gap-1">
                    {(['+', '-'] as const).map((sign, sIdx) => (
                      <button
                        key={sign}
                        type="button"
                        data-tv-autofocus={idx === 0 && pIdx === 0 && sIdx === 0 ? 'true' : undefined}
                        onClick={() => {
                          const nextArr = [...currentArr];
                          nextArr[pIdx] = sign;
                          onChange({ ...value, [it.id]: nextArr });
                        }}
                        className={`rounded-xl border-2 font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
                          compact ? 'w-10 h-10 text-xl' : 'w-12 h-12'
                        } ${
                          currentArr[pIdx] === sign
                            ? 'bg-sky-600 border-sky-600 text-white'
                            : 'bg-slate-50 border-slate-300 text-slate-700 hover:border-sky-400'
                        }`}
                      >
                        {sign === '-' ? '−' : '+'}
                      </button>
                    ))}
                  </span>
                )}
              </span>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function EquationRenderer({
  question,
  tvMode,
  compact = false,
  value,
  onChange,
}: {
  question: MathEquationQuestion;
  tvMode: boolean;
  compact?: boolean;
  value: { a?: number; b?: number; res?: number };
  onChange: (val: { a?: number; b?: number; res?: number }) => void;
}) {
  const [slot, setSlot] = useState<'a' | 'b' | 'res'>('a');
  const handlePick = (n: number) => {
    const next = { ...value, [slot]: n };
    onChange(next);
    if (slot === 'a') setSlot('b');
    else if (slot === 'b') setSlot('res');
  };

  return (
    <div className={compact ? 'space-y-4' : 'space-y-5'}>
      <div className="flex items-center justify-center gap-3 font-display font-bold">
        <SlotBtn label={value.a} active={slot === 'a'} onClick={() => setSlot('a')} tvMode={tvMode} compact={compact} autofocus />
        <span className={`${compact ? 'text-3xl' : tvMode ? 'text-4xl' : 'text-3xl'} text-slate-800`}>
          {question.operator === '-' ? '−' : '+'}
        </span>
        <SlotBtn label={value.b} active={slot === 'b'} onClick={() => setSlot('b')} tvMode={tvMode} compact={compact} />
        <span className={`${compact ? 'text-3xl' : tvMode ? 'text-4xl' : 'text-3xl'} text-slate-800`}>=</span>
        <SlotBtn label={value.res} active={slot === 'res'} onClick={() => setSlot('res')} tvMode={tvMode} compact={compact} />
      </div>
      <NumberPad onPick={handlePick} tvMode={tvMode} compact={compact} />
    </div>
  );
}

function SlotBtn({
  label,
  active,
  onClick,
  tvMode,
  compact = false,
  autofocus = false,
}: {
  label?: number;
  active: boolean;
  onClick: () => void;
  tvMode: boolean;
  compact?: boolean;
  autofocus?: boolean;
}) {
  return (
    <button
      type="button"
      data-tv-autofocus={autofocus ? 'true' : undefined}
      onClick={onClick}
      className={`rounded-2xl border-2 flex items-center justify-center font-display font-bold tabular-nums cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
        compact ? 'w-12 h-12 text-2xl' : tvMode ? 'w-20 h-20 text-4xl' : 'w-16 h-16 text-3xl'
      } ${
        active
          ? 'border-sky-600 bg-sky-50 text-sky-800'
          : label !== undefined
          ? 'border-slate-300 bg-white text-slate-900'
          : 'border-dashed border-slate-400 bg-slate-50 text-slate-400'
      }`}
    >
      {label !== undefined ? label : '?'}
    </button>
  );
}

function SortRenderer({
  question,
  tvMode,
  compact = false,
  value,
  onChange,
}: {
  question: MathSortQuestion;
  tvMode: boolean;
  compact?: boolean;
  value: { sorted: number[]; extra?: number };
  onChange: (val: { sorted: number[]; extra?: number }) => void;
}) {
  const sorted = value.sorted || [];

  const toggleNumber = (n: number) => {
    if (sorted.includes(n)) {
      onChange({ ...value, sorted: sorted.filter((x) => x !== n) });
    } else {
      onChange({ ...value, sorted: [...sorted, n] });
    }
  };

  return (
    <div className={compact ? 'space-y-3' : 'space-y-6'}>
      <div className="space-y-2">
        <p className="text-sm font-medium text-slate-600">
          a) Chọn lần lượt {question.order === 'asc' ? 'từ bé đến lớn' : 'từ lớn đến bé'}:{' '}
          <strong className="text-sky-700">
            {sorted.length > 0 ? sorted.join(' → ') : 'Chưa chọn'}
          </strong>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {question.numbers.map((n, idx) => {
            const pos = sorted.indexOf(n);
            return (
              <button
                key={n}
                type="button"
                data-tv-autofocus={idx === 0 ? 'true' : undefined}
                onClick={() => toggleNumber(n)}
                className={`relative rounded-2xl border-2 font-display font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
                  compact ? 'w-14 h-14 text-2xl' : tvMode ? 'w-20 h-20 text-4xl' : 'w-16 h-16 text-3xl'
                } ${
                  pos >= 0
                    ? 'border-sky-600 bg-sky-600 text-white'
                    : 'border-slate-300 bg-white text-slate-900 hover:border-sky-400'
                }`}
              >
                {n}
                {pos >= 0 && (
                  <span className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-amber-400 text-slate-900 text-xs font-bold flex items-center justify-center">
                    {pos + 1}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className={compact ? 'pt-2.5 border-t border-slate-100 space-y-2' : 'pt-4 border-t border-slate-100 space-y-2'}>
        <p className="text-sm font-medium text-slate-600">b) {question.extraQuestion.label}</p>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {question.numbers.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => onChange({ ...value, extra: n })}
              className={`rounded-xl border-2 font-display font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
                compact ? 'w-12 h-11 text-xl' : tvMode ? 'w-16 h-14 text-2xl' : 'w-14 h-12 text-xl'
              } ${
                value.extra === n
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-slate-200 bg-white text-slate-900 hover:border-sky-400'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function MatchRenderer({
  question,
  tvMode,
  compact = false,
  value,
  onChange,
}: {
  question: MathMatchQuestion;
  tvMode: boolean;
  compact?: boolean;
  value: Record<string, string>;
  onChange: (val: Record<string, string>) => void;
}) {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(question.leftItems[0]?.id || null);

  return (
    <div className={`grid grid-cols-2 ${compact ? 'gap-3' : 'gap-6'} items-start`}>
      <div className={compact ? 'space-y-2' : 'space-y-3'}>
        <p className="text-xs font-semibold text-slate-500">1. Chọn đồ vật</p>
        {question.leftItems.map((it, idx) => {
          const matchedRight = question.rightItems.find((r) => r.id === value[it.id]);
          const active = selectedLeft === it.id;
          return (
            <button
              key={it.id}
              type="button"
              data-tv-autofocus={idx === 0 ? 'true' : undefined}
              onClick={() => setSelectedLeft(it.id)}
              className={`w-full border-2 rounded-2xl flex items-center justify-between gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
                compact ? 'p-2' : 'p-3'
              } ${
                active
                  ? 'border-sky-600 bg-sky-50'
                  : matchedRight
                  ? 'border-emerald-400 bg-emerald-50/40'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <div className={compact ? 'w-9 h-9 shrink-0' : tvMode ? 'w-14 h-14' : 'w-12 h-12'}>
                  <MatchObjectIcon kind={it.icon} />
                </div>
                <span className={`font-display font-bold text-slate-900 truncate ${compact ? 'text-base' : tvMode ? 'text-2xl' : 'text-lg'}`}>
                  {it.label}
                </span>
              </div>
              {matchedRight && (
                <span className="text-[11px] font-bold text-emerald-700 shrink-0">{matchedRight.label}</span>
              )}
            </button>
          );
        })}
      </div>

      <div className={compact ? 'space-y-2' : 'space-y-3'}>
        <p className="text-xs font-semibold text-slate-500">2. Chọn hình dạng</p>
        {question.rightItems.map((r) => {
          const linkedLeft = question.leftItems.find((it) => value[it.id] === r.id);
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => {
                if (!selectedLeft) return;
                const next = { ...value, [selectedLeft]: r.id };
                onChange(next);
                const nextUnpaired = question.leftItems.find((it) => it.id !== selectedLeft && !next[it.id]);
                if (nextUnpaired) setSelectedLeft(nextUnpaired.id);
              }}
              className={`w-full border-2 rounded-2xl flex items-center justify-between gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
                compact ? 'px-3 py-3' : 'px-5 py-4'
              } ${
                linkedLeft
                  ? 'border-emerald-400 bg-emerald-50/40'
                  : selectedLeft
                  ? 'border-sky-300 bg-white hover:bg-sky-50'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <span className={`font-display font-bold text-slate-900 ${compact ? 'text-base' : tvMode ? 'text-2xl' : 'text-lg'}`}>
                {r.label}
              </span>
              {linkedLeft && <span className="text-[11px] font-semibold text-emerald-700 shrink-0">{linkedLeft.label}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function FactFamilyRenderer({
  question,
  tvMode,
  compact = false,
  value,
  onChange,
}: {
  question: MathFactFamilyQuestion;
  tvMode: boolean;
  compact?: boolean;
  value: { a?: number; b?: number; res?: number }[];
  onChange: (val: { a?: number; b?: number; res?: number }[]) => void;
}) {
  const rows: { a?: number; b?: number; res?: number }[] =
    value.length === question.slots.length
      ? value
      : question.slots.map(() => ({
          res: question.target,
        }));

  const [active, setActive] = useState<{ row: number; field: 'a' | 'b' | 'res' }>({
    row: 0,
    field: 'a',
  });

  const handlePick = (n: number) => {
    const nextRows = rows.map((r, i) => (i === active.row ? { ...r, [active.field]: n } : r));
    onChange(nextRows);
    if (active.field === 'a') setActive({ row: active.row, field: 'b' });
    else if (active.field === 'b' && question.target === undefined) setActive({ row: active.row, field: 'res' });
    else if (active.row < question.slots.length - 1) setActive({ row: active.row + 1, field: 'a' });
  };

  const padNumbers = question.mode === 'from-three' && question.numbers ? question.numbers : NUMBER_PAD;

  return (
    <div className={compact ? 'space-y-2.5' : 'space-y-5'}>
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${compact ? 'gap-2' : 'gap-4'}`}>
        {question.slots.map((op, rIdx) => {
          const r = rows[rIdx] || {};
          return (
            <div
              key={rIdx}
              className={`border border-slate-200 rounded-2xl flex items-center justify-center gap-1.5 font-display font-bold ${
                compact ? 'p-2' : 'p-3 gap-2'
              }`}
            >
              <SlotBtn
                label={r.a}
                active={active.row === rIdx && active.field === 'a'}
                onClick={() => setActive({ row: rIdx, field: 'a' })}
                tvMode={false}
                compact={compact}
                autofocus={rIdx === 0}
              />
              <span className={compact ? 'text-xl text-slate-700' : 'text-2xl text-slate-700'}>
                {op === '-' ? '−' : '+'}
              </span>
              <SlotBtn
                label={r.b}
                active={active.row === rIdx && active.field === 'b'}
                onClick={() => setActive({ row: rIdx, field: 'b' })}
                tvMode={false}
                compact={compact}
              />
              <span className={compact ? 'text-xl text-slate-700' : 'text-2xl text-slate-700'}>=</span>
              {question.target !== undefined ? (
                <span
                  className={`${
                    compact ? 'w-11 h-11 text-xl' : 'w-14 h-14 text-2xl'
                  } rounded-2xl bg-amber-50 border-2 border-amber-400 flex items-center justify-center text-slate-900`}
                >
                  {question.target}
                </span>
              ) : (
                <SlotBtn
                  label={r.res}
                  active={active.row === rIdx && active.field === 'res'}
                  onClick={() => setActive({ row: rIdx, field: 'res' })}
                  tvMode={false}
                  compact={compact}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className={compact ? 'pt-2 border-t border-slate-100' : 'pt-4 border-t border-slate-100'}>
        {!compact && <p className="text-xs text-slate-500 mb-2 font-medium">Chạm số để điền vào ô đang chọn:</p>}
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {padNumbers.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => handlePick(n)}
              className={`font-display font-bold rounded-xl border-2 border-slate-200 bg-slate-50 hover:bg-sky-100 hover:border-sky-400 text-slate-900 cursor-pointer tabular-nums focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
                compact ? 'w-10 h-10 text-lg' : tvMode ? 'w-16 h-14 text-2xl' : 'w-12 h-12 text-xl'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
