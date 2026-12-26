import {
  ArrowRight,
  BookOpen,
  FileText,
  Headphones,
  Mic,
  PencilLine,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useState } from 'react';
import { ALL_VOCAB } from '../data/curriculum';
import { ProgressData, SectionKey } from '../types/curriculum';
import { speakEnglish } from '../utils/audio';
import { VocabIllustration } from './VocabIllustration';

interface HomeViewProps {
  progress: ProgressData;
  onNavigate: (section: SectionKey) => void;
  onUpdateProfile: (name: string, className: string) => void;
  onToggleSound: () => void;
  onOpenPdf: () => void;
}

const PREVIEW_WORDS = [
  ALL_VOCAB.find((w) => w.word === 'Chicken')!,
  ALL_VOCAB.find((w) => w.word === 'Hat')!,
  ALL_VOCAB.find((w) => w.word === 'Dog')!,
  ALL_VOCAB.find((w) => w.word === 'Car')!,
  ALL_VOCAB.find((w) => w.word === 'Apple')!,
  ALL_VOCAB.find((w) => w.word === 'Milk')!,
].filter(Boolean);

export function HomeView({
  progress,
  onNavigate,
  onUpdateProfile,
  onToggleSound,
  onOpenPdf,
}: HomeViewProps) {
  const [previewIdx, setPreviewIdx] = useState(0);
  const [editingProfile, setEditingProfile] = useState(false);
  const [nameInput, setNameInput] = useState(progress.childName);
  const [classInput, setClassInput] = useState(progress.className);

  const previewWord = PREVIEW_WORDS[previewIdx] || PREVIEW_WORDS[0];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(nameInput.trim(), classInput.trim());
    setEditingProfile(false);
  };

  const handlePlayPreview = () => {
    speakEnglish(previewWord.sentence || previewWord.word, 0.85);
  };

  const handleNextPreview = () => {
    const next = (previewIdx + 1) % PREVIEW_WORDS.length;
    setPreviewIdx(next);
    const nextItem = PREVIEW_WORDS[next];
    if (nextItem) {
      speakEnglish(nextItem.word, 0.88);
    }
  };

  const sections: {
    key: SectionKey;
    title: string;
    subtitle: string;
    detail: string;
    icon: React.ReactNode;
    status: string;
  }[] = [
    {
      key: 'theory',
      title: 'Lý thuyết',
      subtitle: 'Từ vựng và mẫu câu Units 1–8',
      detail: 'Chạm vào thẻ hình để nghe phát âm và ghi nhớ nghĩa tiếng Việt.',
      icon: <BookOpen className="w-5 h-5 text-sky-600" />,
      status: `${progress.reviewedUnits.length}/8 bài đã xem`,
    },
    {
      key: 'speaking',
      title: 'Nói (Speaking)',
      subtitle: 'Nhìn tranh đọc từ và trả lời 4 câu hỏi',
      detail: 'Gồm 10 từ khởi động, Task 7 (chicken, duck, hat, dog) và Task 8 tương tác.',
      icon: <Mic className="w-5 h-5 text-sky-600" />,
      status: progress.bestScores.speaking
        ? `Cao nhất: ${progress.bestScores.speaking.correct}/${progress.bestScores.speaking.total}`
        : 'Chưa luyện tập',
    },
    {
      key: 'listening',
      title: 'Nghe (Listening)',
      subtitle: 'Nghe và đánh dấu, đánh số, khoanh tròn, nối',
      detail: '4 bài tập đúng theo đề cương với nút Nghe lại và Nghe chậm rõ ràng.',
      icon: <Headphones className="w-5 h-5 text-sky-600" />,
      status: progress.bestScores.listening
        ? `Cao nhất: ${progress.bestScores.listening.correct}/${progress.bestScores.listening.total}`
        : '4 dạng bài',
    },
    {
      key: 'reading',
      title: 'Đọc (Reading)',
      subtitle: 'Chọn đáp án, chữ cái đầu, nối tranh, đúng/sai',
      detail: '4 bài tập đọc hiểu kèm giải thích tiếng Việt ngắn gọn, dễ hiểu.',
      icon: <BookOpen className="w-5 h-5 text-sky-600" />,
      status: progress.bestScores.reading
        ? `Cao nhất: ${progress.bestScores.reading.correct}/${progress.bestScores.reading.total}`
        : '4 dạng bài',
    },
    {
      key: 'writing',
      title: 'Viết (Writing)',
      subtitle: 'Nhìn tranh và điền chữ cái còn thiếu',
      detail: '8 từ trong đề cương có thể gõ bàn phím hoặc chạm vào ô chữ cái lớn.',
      icon: <PencilLine className="w-5 h-5 text-sky-600" />,
      status: progress.bestScores.writing
        ? `Cao nhất: ${progress.bestScores.writing.correct}/${progress.bestScores.writing.total}`
        : '8 câu điền chữ',
    },
  ];

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pt-2">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="text-sm text-slate-500 mb-3">
            Ôn tập Tiếng Anh lớp 1 <span aria-hidden="true">·</span> Review 1 <span aria-hidden="true">·</span> Units 1–8
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12] text-balance mb-4">
            {progress.childName
              ? `Cùng ôn bài nhé, ${progress.childName}!`
              : 'Cùng bé ôn luyện Tiếng Anh lớp 1 thật vui'}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-7">
            Đầy đủ lý thuyết và thực hành theo đề cương Review 1 gồm cả 4 kỹ năng Nói, Nghe, Đọc, Viết có giọng đọc tiếng Anh chuẩn và sao thưởng khích lệ.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-7">
            <button
              type="button"
              onClick={() => onNavigate('theory')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
            >
              Bắt đầu ôn Lý thuyết
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenPdf}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <FileText className="w-4 h-4 text-slate-500" />
              Xem đề cương PDF
            </button>
          </div>

          {/* Quiet Name / Class / Sound row matching PDF header */}
          <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
            {!editingProfile ? (
              <>
                <span className="tabular-nums">
                  Họ tên: <strong className="font-semibold text-slate-900">{progress.childName || 'Chưa nhập'}</strong>
                </span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="tabular-nums">
                  Lớp: <strong className="font-semibold text-slate-900">{progress.className || '1'}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setNameInput(progress.childName);
                    setClassInput(progress.className);
                    setEditingProfile(true);
                  }}
                  className="text-sky-700 hover:text-sky-800 font-medium underline underline-offset-4 cursor-pointer whitespace-nowrap"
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
                  className="px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 w-36"
                  aria-label="Tên của bé"
                />
                <input
                  type="text"
                  value={classInput}
                  onChange={(e) => setClassInput(e.target.value)}
                  placeholder="Lớp (vd: 1A)"
                  className="px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 w-24"
                  aria-label="Lớp"
                />
                <button
                  type="submit"
                  className="px-3.5 py-1.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg cursor-pointer"
                >
                  Lưu
                </button>
                <button
                  type="button"
                  onClick={() => setEditingProfile(false)}
                  className="px-3 py-1.5 text-sm text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Hủy
                </button>
              </form>
            )}
            <span aria-hidden="true" className="text-slate-300 hidden sm:inline">·</span>
            <button
              type="button"
              onClick={onToggleSound}
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 font-medium cursor-pointer whitespace-nowrap"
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
        </div>

        {/* Right Interactive Flashcard Stage */}
        <div className="lg:col-span-5 flex">
          <div className="w-full bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
              <span>Thẻ từ minh họa</span>
              <span className="tabular-nums">
                {previewIdx + 1} / {PREVIEW_WORDS.length}
              </span>
            </div>

            <button
              type="button"
              onClick={handlePlayPreview}
              className="group flex flex-col items-center justify-center py-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-xl"
              aria-label={`Nghe từ ${previewWord.word}`}
            >
              <div className="w-44 h-44 sm:w-48 sm:h-48 transition-transform duration-200 group-hover:scale-105">
                <VocabIllustration name={previewWord.illustration} />
              </div>
              <p className="font-display text-3xl font-bold text-slate-900 mt-3">
                {previewWord.word}
              </p>
              <p className="text-base text-slate-600 mt-0.5">{previewWord.meaning}</p>
              {previewWord.sentence && (
                <p className="text-sm text-sky-700 font-medium mt-2">
                  “{previewWord.sentence}”
                </p>
              )}
            </button>

            <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100 mt-2">
              <button
                type="button"
                onClick={handlePlayPreview}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <Volume2 className="w-4 h-4" />
                Nghe đọc
              </button>
              <button
                type="button"
                onClick={handleNextPreview}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Từ tiếp theo
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Progress Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-6 border-y border-slate-200">
        <div>
          <p className="text-xs text-slate-500">Sao thưởng tích lũy</p>
          <p className="font-display text-2xl font-bold text-slate-900 mt-1 flex items-center gap-1.5 tabular-nums">
            <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
            {progress.stars}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Bài Lý thuyết đã xem</p>
          <p className="font-display text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {progress.reviewedUnits.length} / 8 bài
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Phần thực hành hoàn thành</p>
          <p className="font-display text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {
              [
                progress.bestScores.speaking,
                progress.bestScores.listening,
                progress.bestScores.reading,
                progress.bestScores.writing,
              ].filter(Boolean).length
            }{' '}
            / 4 phần
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Điểm Thi thử cao nhất</p>
          <p className="font-display text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {progress.bestScores.mock ? `${progress.bestScores.mock.bestOutOf10} / 10` : '—'}
          </p>
        </div>
      </section>

      {/* Sections Grid */}
      <section>
        <div className="mb-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Các phần ôn luyện theo đề cương
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Bé có thể học theo thứ tự từ Lý thuyết đến Viết, hoặc bấm Thi thử để làm đề tổng hợp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sections.map((section) => (
            <button
              key={section.key}
              type="button"
              onClick={() => onNavigate(section.key)}
              className="group text-left bg-white border border-slate-200 hover:border-sky-300 rounded-2xl p-6 transition-colors flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center">
                    {section.icon}
                  </div>
                  <span className="text-xs text-slate-500 tabular-nums">{section.status}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                  {section.title}
                </h3>
                <p className="text-sm font-medium text-slate-700 mt-1">{section.subtitle}</p>
                <p className="text-sm text-slate-500 leading-relaxed mt-2">{section.detail}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center text-sm font-semibold text-sky-700">
                Vào ôn ngay
                <ArrowRight className="w-4 h-4 ml-1.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              </div>
            </button>
          ))}

          {/* Mock Test highlight card */}
          <button
            type="button"
            onClick={() => onNavigate('mock')}
            className="group text-left bg-sky-600 hover:bg-sky-700 text-white rounded-2xl p-6 transition-colors flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                  <Star className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs text-sky-100 tabular-nums">15 câu tổng hợp</span>
              </div>
              <h3 className="font-display text-xl font-bold">Thi thử Review 1</h3>
              <p className="text-sm font-medium text-sky-100 mt-1">
                Đề luyện tổng hợp Nghe, Đọc, Viết
              </p>
              <p className="text-sm text-sky-50/90 leading-relaxed mt-2">
                Câu hỏi được xáo trộn ngẫu nhiên, chấm điểm thang 10 và xem lại từng câu làm sai.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-white/20 flex items-center text-sm font-semibold text-white">
              Bắt đầu làm đề
              <ArrowRight className="w-4 h-4 ml-1.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </div>
          </button>
        </div>
      </section>
    </div>
  );
}
