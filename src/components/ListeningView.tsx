import { Check, Eye, EyeOff, RotateCcw, Volume2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  LISTENING_Q1_ITEMS,
  LISTENING_Q2_GROUPS,
  LISTENING_Q3_ITEMS,
  LISTENING_Q4_PICTURES,
  LISTENING_Q4_PROMPTS,
} from '../data/curriculum';
import { playChime, speakEnglish, speakSequence } from '../utils/audio';
import { VocabIllustration } from './VocabIllustration';

interface ListeningViewProps {
  soundEnabled: boolean;
  onCompleteScore: (correct: number, total: number) => void;
}

type ListenTab = 'q1' | 'q2' | 'q3' | 'q4';

export function ListeningView({ soundEnabled, onCompleteScore }: ListeningViewProps) {
  const [tab, setTab] = useState<ListenTab>('q1');
  const [slowMode, setSlowMode] = useState(false);
  const [showScript, setShowScript] = useState(false);

  // Q1 state
  const [q1Answers, setQ1Answers] = useState<Record<string, 'a' | 'b'>>({});
  // Q2 state: groupId -> { itemId -> assignedNumber }
  const [q2Orders, setQ2Orders] = useState<Record<string, Record<string, number>>>({});
  const [q2PlayingGroup, setQ2PlayingGroup] = useState<string | null>(null);
  // Q3 state
  const [q3Answers, setQ3Answers] = useState<Record<string, 'a' | 'b'>>({});
  // Q4 state: selectedPromptId + matched pairs promptId -> picId
  const [q4SelectedPrompt, setQ4SelectedPrompt] = useState<string | null>(null);
  const [q4Matches, setQ4Matches] = useState<Record<string, string>>({});
  const [q4WrongFlash, setQ4WrongFlash] = useState<string | null>(null);

  const rate = slowMode ? 0.65 : 0.88;

  const q1Correct = LISTENING_Q1_ITEMS.filter((i) => q1Answers[i.id] === i.correctLabel).length;
  const q2Total = LISTENING_Q2_GROUPS.reduce((sum, g) => sum + g.items.length, 0);
  const q2Correct = LISTENING_Q2_GROUPS.reduce((sum, g) => {
    const map = q2Orders[g.id] || {};
    return sum + g.items.filter((item) => map[item.id] === item.order).length;
  }, 0);
  const q3Correct = LISTENING_Q3_ITEMS.filter((i) => q3Answers[i.id] === i.correctLabel).length;
  const q4Correct = LISTENING_Q4_PROMPTS.filter((p) => q4Matches[p.id] === p.matchId).length;

  const totalItems = LISTENING_Q1_ITEMS.length + q2Total + LISTENING_Q3_ITEMS.length + LISTENING_Q4_PROMPTS.length;
  const totalCorrect = q1Correct + q2Correct + q3Correct + q4Correct;
  const totalAttempted =
    Object.keys(q1Answers).length +
    Object.values(q2Orders).reduce((s, m) => s + Object.keys(m).length, 0) +
    Object.keys(q3Answers).length +
    Object.keys(q4Matches).length;

  useEffect(() => {
    if (totalAttempted === totalItems) {
      onCompleteScore(totalCorrect, totalItems);
    }
  }, [totalAttempted, totalItems, totalCorrect, onCompleteScore]);

  const handleQ1Pick = (id: string, pick: 'a' | 'b', correct: 'a' | 'b') => {
    if (q1Answers[id] === correct) return;
    setQ1Answers((prev) => ({ ...prev, [id]: pick }));
    playChime(pick === correct ? 'correct' : 'wrong', soundEnabled);
  };

  const handleQ3Pick = (id: string, pick: 'a' | 'b', correct: 'a' | 'b') => {
    if (q3Answers[id] === correct) return;
    setQ3Answers((prev) => ({ ...prev, [id]: pick }));
    playChime(pick === correct ? 'correct' : 'wrong', soundEnabled);
  };

  const handleQ2Assign = (groupId: string, itemId: string) => {
    setQ2Orders((prev) => {
      const current = { ...(prev[groupId] || {}) };
      if (current[itemId]) {
        // remove this item so child can re-assign
        delete current[itemId];
        return { ...prev, [groupId]: current };
      }
      const used = new Set(Object.values(current));
      let nextNum = 1;
      while (used.has(nextNum) && nextNum <= 4) nextNum += 1;
      if (nextNum <= 4) {
        current[itemId] = nextNum;
      }
      const group = LISTENING_Q2_GROUPS.find((g) => g.id === groupId);
      const item = group?.items.find((it) => it.id === itemId);
      if (item && nextNum === item.order) {
        playChime('correct', soundEnabled);
      } else {
        playChime('wrong', soundEnabled);
      }
      return { ...prev, [groupId]: current };
    });
  };

  const handlePlayQ2Group = (groupId: string) => {
    const group = LISTENING_Q2_GROUPS.find((g) => g.id === groupId);
    if (!group) return;
    const orderedTexts = [...group.items]
      .sort((a, b) => a.order - b.order)
      .map((item) => item.audioText);
    setQ2PlayingGroup(groupId);
    speakSequence(orderedTexts, rate, undefined, () => setQ2PlayingGroup(null));
  };

  const handleQ4MatchPicture = (picId: string) => {
    if (!q4SelectedPrompt) return;
    const prompt = LISTENING_Q4_PROMPTS.find((p) => p.id === q4SelectedPrompt);
    if (!prompt) return;

    if (prompt.matchId === picId) {
      setQ4Matches((prev) => ({ ...prev, [prompt.id]: picId }));
      setQ4SelectedPrompt(null);
      playChime('correct', soundEnabled);
    } else {
      setQ4WrongFlash(picId);
      playChime('wrong', soundEnabled);
      window.setTimeout(() => setQ4WrongFlash(null), 500);
    }
  };

  const handleResetAll = () => {
    if (tab === 'q1') setQ1Answers({});
    if (tab === 'q2') setQ2Orders({});
    if (tab === 'q3') setQ3Answers({});
    if (tab === 'q4') {
      setQ4Matches({});
      setQ4SelectedPrompt(null);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-sm text-slate-500 mb-1">
            Phần 2 <span aria-hidden="true">·</span> Listening (Luyện nghe)
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900 tracking-tight">
            Bài tập Nghe hiểu Review 1
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Bấm nút loa để nghe từng câu tiếng Anh và chọn đáp án đúng.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="text-slate-600 tabular-nums">
            Điểm nghe: <strong className="text-slate-900">{totalCorrect}/{totalItems}</strong>
          </span>
          <button
            type="button"
            onClick={() => setSlowMode((s) => !s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              slowMode
                ? 'bg-sky-600 text-white border-sky-600'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {slowMode ? 'Đọc chậm: Bật' : 'Đọc chậm: Tắt'}
          </button>
          <button
            type="button"
            onClick={() => setShowScript((s) => !s)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            {showScript ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {showScript ? 'Ẩn lời thoại' : 'Hiện lời thoại'}
          </button>
          <button
            type="button"
            onClick={handleResetAll}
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
            ['q1', `Q1. Đánh dấu (${q1Correct}/6)`],
            ['q2', `Q2. Đánh số (${q2Correct}/${q2Total})`],
            ['q3', `Q3. Khoanh tròn (${q3Correct}/6)`],
            ['q4', `Q4. Nối câu (${q4Correct}/4)`],
          ] as [ListenTab, string][]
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

      {/* Q1: Listen and tick */}
      {tab === 'q1' && (
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            <strong>Question 1. Listen and tick (√) the box.</strong> Nghe và đánh dấu √ vào ô trống đúng.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {LISTENING_Q1_ITEMS.map((item) => {
              const chosen = q1Answers[item.id];
              const isCorrect = chosen === item.correctLabel;
              return (
                <div key={item.id} className="bg-white border border-slate-200 rounded-2xl p-5">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="font-display text-lg font-bold text-slate-900 tabular-nums">
                        {item.number}.
                      </span>
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.audioText, rate)}
                        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                        Nghe câu {item.number}
                      </button>
                    </div>
                    {chosen && (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          isCorrect ? 'text-emerald-700' : 'text-red-600'
                        }`}
                      >
                        {isCorrect ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                        {isCorrect ? 'Đúng rồi!' : 'Thử lại nhé'}
                      </span>
                    )}
                  </div>

                  {showScript && (
                    <p className="text-xs text-sky-700 bg-sky-50 px-3 py-1.5 rounded-lg mb-3">
                      Lời thoại: “{item.audioText}”
                    </p>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    {item.options.map((opt) => {
                      const selected = chosen === opt.label;
                      const correctOpt = opt.label === item.correctLabel;
                      let borderClass = 'border-slate-200 hover:border-sky-300 bg-white';
                      if (selected && correctOpt) borderClass = 'border-emerald-500 bg-emerald-50/40';
                      else if (selected && !correctOpt) borderClass = 'border-red-400 bg-red-50/40';

                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => handleQ1Pick(item.id, opt.label, item.correctLabel)}
                          className={`border rounded-xl p-3 flex flex-col items-center transition-colors cursor-pointer ${borderClass}`}
                        >
                          <div className="w-24 h-24">
                            <VocabIllustration name={opt.illustration} />
                          </div>
                          <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-900">
                            <span>{opt.label}</span>
                            <span
                              className={`w-6 h-6 rounded border flex items-center justify-center ${
                                selected && correctOpt
                                  ? 'bg-emerald-600 border-emerald-600 text-white'
                                  : selected
                                  ? 'bg-red-500 border-red-500 text-white'
                                  : 'border-slate-300 bg-white'
                              }`}
                            >
                              {selected && correctOpt && <Check className="w-4 h-4" />}
                              {selected && !correctOpt && <X className="w-4 h-4" />}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Q2: Listen and number */}
      {tab === 'q2' && (
        <div className="space-y-6">
          <p className="text-sm text-slate-600">
            <strong>Question 2. Listen and number.</strong> Bấm “Nghe cả nhóm” (hoặc từng câu), sau đó chạm vào tranh theo đúng thứ tự 1, 2, 3, 4. Chạm lại tranh nếu muốn bỏ số để chọn lại.
          </p>
          {LISTENING_Q2_GROUPS.map((group) => {
            const map = q2Orders[group.id] || {};
            const isPlaying = q2PlayingGroup === group.id;
            return (
              <div key={group.id} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-xl font-bold text-slate-900 tabular-nums">
                      Nhóm {group.number}.
                    </span>
                    <button
                      type="button"
                      onClick={() => handlePlayQ2Group(group.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg cursor-pointer ${
                        isPlaying
                          ? 'bg-sky-700 text-white'
                          : 'bg-sky-600 text-white hover:bg-sky-700'
                      }`}
                    >
                      <Volume2 className="w-4 h-4" />
                      {isPlaying ? 'Đang đọc...' : 'Nghe thứ tự 1–4'}
                    </button>
                  </div>

                  {/* Individual sentence buttons for easy replay */}
                  <div className="flex flex-wrap items-center gap-2">
                    {[...group.items]
                      .sort((a, b) => a.order - b.order)
                      .map((it) => (
                        <button
                          key={it.id}
                          type="button"
                          onClick={() => speakEnglish(it.audioText, rate)}
                          className="px-2.5 py-1.5 text-xs font-medium text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-lg cursor-pointer tabular-nums"
                        >
                          Số {it.order}
                        </button>
                      ))}
                  </div>
                </div>

                {showScript && (
                  <div className="text-xs text-sky-800 bg-sky-50 px-3 py-2 rounded-lg space-y-0.5">
                    {[...group.items]
                      .sort((a, b) => a.order - b.order)
                      .map((it) => (
                        <p key={it.id}>{it.audioText}</p>
                      ))}
                  </div>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {group.items.map((item) => {
                    const assigned = map[item.id];
                    const isRight = assigned === item.order;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleQ2Assign(group.id, item.id)}
                        className={`border rounded-xl p-4 flex flex-col items-center transition-colors cursor-pointer ${
                          assigned
                            ? isRight
                              ? 'border-emerald-500 bg-emerald-50/40'
                              : 'border-red-400 bg-red-50/40'
                            : 'border-slate-200 hover:border-sky-300 bg-white'
                        }`}
                      >
                        <div className="w-24 h-24">
                          <VocabIllustration name={item.illustration} />
                        </div>
                        <div
                          className={`mt-3 w-10 h-10 rounded-lg border-2 flex items-center justify-center font-display text-xl font-bold tabular-nums ${
                            assigned
                              ? isRight
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : 'border-red-500 bg-red-500 text-white'
                              : 'border-slate-300 text-slate-400'
                          }`}
                        >
                          {assigned || '?'}
                        </div>
                        {assigned && (
                          <span className={`mt-1.5 text-xs font-semibold ${isRight ? 'text-emerald-700' : 'text-red-600'}`}>
                            {isRight ? `Đúng số ${assigned}` : `Chưa đúng (số ${item.order})`}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Q3: Listen and circle */}
      {tab === 'q3' && (
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            <strong>Question 3. Listen and circle (a or b).</strong> Nghe và khoanh tròn đáp án a hoặc b.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {LISTENING_Q3_ITEMS.map((item) => {
              const chosen = q3Answers[item.id];
              const isCorrect = chosen === item.correctLabel;
              return (
                <div key={item.id} className="bg-white border border-slate-200 rounded-2xl p-5">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="font-display text-lg font-bold text-slate-900 tabular-nums">
                        {item.number}.
                      </span>
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.audioText, rate)}
                        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                        Nghe câu {item.number}
                      </button>
                    </div>
                    {chosen && (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          isCorrect ? 'text-emerald-700' : 'text-red-600'
                        }`}
                      >
                        {isCorrect ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                        {isCorrect ? 'Đúng rồi!' : 'Thử lại nhé'}
                      </span>
                    )}
                  </div>

                  {showScript && (
                    <p className="text-xs text-sky-700 bg-sky-50 px-3 py-1.5 rounded-lg mb-3">
                      Lời thoại: “{item.audioText}”
                    </p>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    {item.options.map((opt) => {
                      const selected = chosen === opt.label;
                      const correctOpt = opt.label === item.correctLabel;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => handleQ3Pick(item.id, opt.label, item.correctLabel)}
                          className={`border rounded-xl p-3 flex flex-col items-center transition-colors cursor-pointer ${
                            selected && correctOpt
                              ? 'border-emerald-500 bg-emerald-50/40'
                              : selected
                              ? 'border-red-400 bg-red-50/40'
                              : 'border-slate-200 hover:border-sky-300'
                          }`}
                        >
                          <div className="w-24 h-24">
                            <VocabIllustration name={opt.illustration} />
                          </div>
                          <span
                            className={`mt-2 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 ${
                              selected && correctOpt
                                ? 'border-emerald-600 text-emerald-700 bg-emerald-100'
                                : selected
                                ? 'border-red-500 text-red-700 bg-red-100'
                                : 'border-transparent text-slate-800'
                            }`}
                          >
                            {opt.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Q4: Listen and match */}
      {tab === 'q4' && (
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            <strong>Question 4. Listen and match.</strong> Bước 1: Chạm vào một câu bên trái để nghe. Bước 2: Chạm vào tranh đúng ở bên phải để nối cặp.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl p-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Left sentences */}
            <div className="space-y-3">
              {LISTENING_Q4_PROMPTS.map((p) => {
                const matchedPic = LISTENING_Q4_PICTURES.find((pic) => pic.id === q4Matches[p.id]);
                const selected = q4SelectedPrompt === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      speakEnglish(p.audioText, rate);
                      if (!matchedPic) setQ4SelectedPrompt(p.id);
                    }}
                    className={`w-full text-left px-4 py-4 rounded-xl border flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      matchedPic
                        ? 'border-emerald-400 bg-emerald-50/40'
                        : selected
                        ? 'border-sky-600 bg-sky-50'
                        : 'border-slate-200 hover:border-sky-300'
                    }`}
                  >
                    <div>
                      <p className="font-display text-lg font-bold text-slate-900">
                        {p.number}. {p.promptBefore}{' '}
                        <span className={matchedPic ? 'text-emerald-700 underline underline-offset-4' : 'text-slate-400'}>
                          {matchedPic ? p.targetWord : '________'}
                        </span>
                      </p>
                      {showScript && (
                        <p className="text-xs text-sky-700 mt-0.5">Lời thoại: “{p.audioText}”</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Volume2 className="w-4 h-4 text-sky-600" />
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

            {/* Right pictures */}
            <div className="grid grid-cols-2 gap-4">
              {LISTENING_Q4_PICTURES.map((pic) => {
                const pairedPrompt = LISTENING_Q4_PROMPTS.find((p) => q4Matches[p.id] === pic.id);
                const isWrong = q4WrongFlash === pic.id;
                return (
                  <button
                    key={pic.id}
                    type="button"
                    disabled={Boolean(pairedPrompt)}
                    onClick={() => handleQ4MatchPicture(pic.id)}
                    className={`border rounded-xl p-4 flex flex-col items-center transition-colors cursor-pointer disabled:cursor-default ${
                      pairedPrompt
                        ? 'border-emerald-400 bg-emerald-50/40'
                        : isWrong
                        ? 'border-red-500 bg-red-50'
                        : q4SelectedPrompt
                        ? 'border-sky-300 hover:bg-sky-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="w-24 h-24">
                      <VocabIllustration name={pic.illustration} />
                    </div>
                    <span className="mt-2 text-sm font-bold text-slate-900">
                      {pic.label}. {pairedPrompt ? `Đã nối câu ${pairedPrompt.number}` : ''}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
