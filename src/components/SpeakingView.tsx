import { Check, Mic, MicOff, RotateCcw, Volume2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  SPEAKING_TASK7_ITEMS,
  SPEAKING_TASK8_QUESTIONS,
  SPEAKING_WARMUP_WORDS,
} from '../data/curriculum';
import { playChime, speakEnglish } from '../utils/audio';
import { VocabIllustration } from './VocabIllustration';

interface SpeakingViewProps {
  soundEnabled: boolean;
  onCompleteScore: (correct: number, total: number) => void;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

function getSpeechRecognitionCtor(): (new () => SpeechRecognitionLike) | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

export function SpeakingView({ soundEnabled, onCompleteScore }: SpeakingViewProps) {
  const [completedTask7, setCompletedTask7] = useState<Record<string, boolean>>({});
  const [completedTask8, setCompletedTask8] = useState<Record<string, boolean>>({});
  const [showSample, setShowSample] = useState<Record<string, boolean>>({});
  const [listeningTarget, setListeningTarget] = useState<string | null>(null);
  const [transcripts, setTranscripts] = useState<Record<string, string>>({});
  const [micError, setMicError] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const speechSupported = Boolean(getSpeechRecognitionCtor());

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const totalCount = SPEAKING_TASK7_ITEMS.length + SPEAKING_TASK8_QUESTIONS.length;
  const doneCount =
    Object.values(completedTask7).filter(Boolean).length +
    Object.values(completedTask8).filter(Boolean).length;

  useEffect(() => {
    if (doneCount === totalCount && totalCount > 0) {
      onCompleteScore(doneCount, totalCount);
    }
  }, [doneCount, totalCount, onCompleteScore]);

  const markDone = (group: 't7' | 't8', id: string) => {
    if (group === 't7') {
      setCompletedTask7((prev) => ({ ...prev, [id]: true }));
    } else {
      setCompletedTask8((prev) => ({ ...prev, [id]: true }));
    }
    playChime('correct', soundEnabled);
  };

  const handleReset = () => {
    setCompletedTask7({});
    setCompletedTask8({});
    setShowSample({});
    setTranscripts({});
    setMicError(null);
  };

  const startMicCheck = (
    targetKey: string,
    acceptedKeywords: string[],
    group: 't7' | 't8',
    itemId: string
  ) => {
    setMicError(null);
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setMicError('Trình duyệt hiện tại chưa hỗ trợ micro. Bé hãy đọc to rồi bấm nút “Đã đọc được” nhé.');
      return;
    }

    if (listeningTarget === targetKey && recognitionRef.current) {
      recognitionRef.current.stop();
      setListeningTarget(null);
      return;
    }

    try {
      const recognition = new Ctor();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 3;
      recognitionRef.current = recognition;
      setListeningTarget(targetKey);

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        const result = event.results?.[0]?.[0]?.transcript || '';
        setTranscripts((prev) => ({ ...prev, [targetKey]: result }));
        const normalized = result.toLowerCase();
        const matched = acceptedKeywords.some((kw) => normalized.includes(kw.toLowerCase()));
        if (matched) {
          markDone(group, itemId);
        } else {
          playChime('wrong', soundEnabled);
        }
      };

      recognition.onerror = () => {
        setListeningTarget(null);
        setMicError('Không nghe thấy micro. Bé có thể bấm “Đã đọc được” để hoàn thành câu nhé.');
      };

      recognition.onend = () => {
        setListeningTarget(null);
      };

      recognition.start();
    } catch {
      setListeningTarget(null);
      setMicError('Chưa mở được micro. Bé hãy đọc to và bấm “Đã đọc được” nhé.');
    }
  };

  return (
    <div className="space-y-10 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-sm text-slate-500 mb-1">
            Phần 2 <span aria-hidden="true">·</span> Speaking (Luyện nói)
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900 tracking-tight">
            Nhìn tranh nói từ và trả lời câu hỏi
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Bé nghe mẫu trước, sau đó đọc to từng từ và câu trả lời bằng tiếng Anh.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <span className="text-sm text-slate-600 tabular-nums">
            Hoàn thành: <strong className="text-slate-900">{doneCount}/{totalCount}</strong>
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Làm lại
          </button>
        </div>
      </div>

      {micError && (
        <div className="px-4 py-3 text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-xl">
          {micError}
        </div>
      )}

      {/* Warm-up strip matching PDF speaking list */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Từ vựng khởi động
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Chạm vào từng từ để nghe phát âm (đúng danh sách trong đề cương).
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {SPEAKING_WARMUP_WORDS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => speakEnglish(item.word, 0.8)}
              className="group bg-white border border-slate-200 hover:border-sky-300 rounded-xl p-3 flex flex-col items-center text-center transition-colors cursor-pointer"
            >
              <div className="w-16 h-16 transition-transform duration-150 group-hover:scale-105">
                <VocabIllustration name={item.illustration} />
              </div>
              <span className="font-semibold text-slate-900 text-sm mt-2">{item.word}</span>
              <span className="text-xs text-slate-500">{item.meaning}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Task 7 */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Task 7. Look at the pictures and say
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Nhìn tranh và nói 4 từ chỉ định: Chicken, duck, hat, dog.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SPEAKING_TASK7_ITEMS.map((item, idx) => {
            const done = Boolean(completedTask7[item.id]);
            const targetKey = `t7-${item.id}`;
            const isMicActive = listeningTarget === targetKey;
            const heard = transcripts[targetKey];

            return (
              <div
                key={item.id}
                className={`bg-white border rounded-2xl p-5 flex flex-col justify-between transition-colors ${
                  done ? 'border-emerald-300 bg-emerald-50/30' : 'border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span className="tabular-nums">Tranh {idx + 1}</span>
                    {done && (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                        <Check className="w-3.5 h-3.5" />
                        Tốt lắm
                      </span>
                    )}
                  </div>
                  <div className="w-32 h-32 mx-auto my-2">
                    <VocabIllustration name={item.illustration} />
                  </div>
                  <p className="font-display text-2xl font-bold text-slate-900 text-center">
                    {item.word}
                  </p>
                  <p className="text-sm text-slate-500 text-center">{item.meaning}</p>

                  {heard && (
                    <p className="text-xs text-center mt-2 text-slate-600">
                      Máy nghe được: “<strong className="text-slate-900">{heard}</strong>”
                    </p>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => speakEnglish(item.word, 0.78)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-lg cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Nghe mẫu
                    </button>
                    {speechSupported && (
                      <button
                        type="button"
                        onClick={() => startMicCheck(targetKey, [item.word], 't7', item.id)}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg cursor-pointer ${
                          isMicActive
                            ? 'bg-red-600 text-white'
                            : 'bg-slate-900 text-white hover:bg-slate-800'
                        }`}
                      >
                        {isMicActive ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                        {isMicActive ? 'Dừng' : 'Nói thử'}
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => markDone('t7', item.id)}
                    className={`w-full py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      done
                        ? 'text-emerald-700 bg-emerald-100'
                        : 'text-slate-700 border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {done ? 'Bé đã đọc đúng!' : 'Bé đã đọc to, rõ'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Task 8 */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Task 8. Answer the questions
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Phụ huynh hoặc bé bấm “Nghe câu hỏi”, sau đó trả lời bằng tiếng Anh rồi kiểm tra gợi ý.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SPEAKING_TASK8_QUESTIONS.map((q) => {
            const done = Boolean(completedTask8[q.id]);
            const sampleOpen = Boolean(showSample[q.id]);
            const targetKey = `t8-${q.id}`;
            const isMicActive = listeningTarget === targetKey;
            const heard = transcripts[targetKey];

            return (
              <div
                key={q.id}
                className={`bg-white border rounded-2xl p-6 flex flex-col gap-4 transition-colors ${
                  done ? 'border-emerald-300 bg-emerald-50/30' : 'border-slate-200'
                }`}
              >
                <div className="flex items-start gap-5">
                  <div className="w-28 h-28 shrink-0 bg-slate-50 rounded-xl p-2">
                    <VocabIllustration name={q.illustration} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1">
                      <span className="tabular-nums">Câu {q.number}</span>
                      {done && (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                          <Check className="w-3.5 h-3.5" />
                          Hoàn thành
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {q.question}
                    </h3>
                    <p className="text-sm text-slate-500 mt-0.5">{q.questionVi}</p>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => speakEnglish(q.question, 0.82)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-lg cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        Nghe câu hỏi
                      </button>
                      {speechSupported && (
                        <button
                          type="button"
                          onClick={() => startMicCheck(targetKey, q.acceptedKeywords, 't8', q.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer ${
                            isMicActive
                              ? 'bg-red-600 text-white'
                              : 'bg-slate-900 text-white hover:bg-slate-800'
                          }`}
                        >
                          {isMicActive ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                          {isMicActive ? 'Đang nghe...' : 'Trả lời bằng mic'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {heard && (
                  <p className="text-xs text-slate-600 bg-slate-50 px-3 py-2 rounded-lg">
                    Máy nghe được: “<strong className="text-slate-900">{heard}</strong>”
                  </p>
                )}

                {sampleOpen && (
                  <div className="bg-sky-50/70 rounded-xl px-4 py-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-sky-700 font-medium">Gợi ý trả lời</p>
                      <p className="text-base font-bold text-slate-900">
                        {q.sampleAnswers.join(' / ')}
                      </p>
                      <p className="text-xs text-slate-600">{q.sampleVi}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish(q.sampleAnswers[0], 0.8)}
                      className="p-2 text-sky-700 bg-white rounded-lg hover:bg-sky-100 cursor-pointer shrink-0"
                      aria-label="Nghe câu trả lời gợi ý"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setShowSample((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                    }
                    className="text-sm font-medium text-sky-700 hover:text-sky-800 cursor-pointer"
                  >
                    {sampleOpen ? 'Ẩn gợi ý' : 'Xem gợi ý trả lời'}
                  </button>
                  <button
                    type="button"
                    onClick={() => markDone('t8', q.id)}
                    className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      done
                        ? 'text-emerald-700 bg-emerald-100'
                        : 'text-white bg-sky-600 hover:bg-sky-700'
                    }`}
                  >
                    {done ? 'Bé trả lời đúng!' : 'Đánh dấu đạt'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {doneCount === totalCount && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center animate-pop">
          <p className="font-display text-2xl font-bold text-emerald-900">
            Xuất sắc! Bé đã hoàn thành toàn bộ phần Luyện Nói!
          </p>
          <p className="text-sm text-emerald-800 mt-1">
            Bé được thưởng thêm sao vào bộ sưu tập. Hãy sang phần Luyện Nghe nhé!
          </p>
        </div>
      )}
    </div>
  );
}
