import {
  CompositeKind,
  MathIcon,
  MathVisualSpec,
  Object3DKind,
  SceneKind,
  Shape2DKind,
  Shape3DKind,
} from '../types/math';

interface MathVisualProps {
  spec: MathVisualSpec;
  tvMode?: boolean;
}

export function MathVisual({ spec, tvMode = false }: MathVisualProps) {
  switch (spec.type) {
    case 'items-row': {
      const items = Array.from({ length: spec.count });
      return (
        <div className="flex flex-wrap items-center justify-center gap-3 py-3">
          {items.map((_, idx) => {
            const isSecond = spec.split !== undefined && idx >= spec.split;
            const iconToDraw = isSecond && spec.secondItem ? spec.secondItem : spec.item;
            const isCrossed = spec.crossOut !== undefined && idx >= spec.count - spec.crossOut;
            return (
              <div
                key={idx}
                className={`relative ${tvMode ? 'w-14 h-14' : 'w-11 h-11'} ${
                  spec.split !== undefined && idx === spec.split ? 'ml-6' : ''
                }`}
              >
                <MiniIcon name={iconToDraw} />
                {isCrossed && (
                  <svg viewBox="0 0 40 40" className="absolute inset-0 w-full h-full">
                    <line x1="6" y1="34" x2="34" y2="6" stroke="#DC2626" strokeWidth="4.5" strokeLinecap="round" />
                  </svg>
                )}
              </div>
            );
          })}
        </div>
      );
    }

    case 'sequence-train':
      return (
        <div className="flex items-end justify-center overflow-x-auto py-3">
          <svg viewBox="0 0 520 110" className={`w-full ${tvMode ? 'max-w-3xl' : 'max-w-xl'} h-auto`}>
            {/* Engine */}
            <rect x="10" y="42" width="76" height="44" rx="6" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
            <rect x="46" y="18" width="38" height="28" rx="4" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
            <rect x="52" y="24" width="26" height="16" rx="2" fill="#BAE6FD" stroke="#991B1B" strokeWidth="1.5" />
            <rect x="20" y="24" width="14" height="20" rx="2" fill="#475569" stroke="#1E293B" strokeWidth="2" />
            <circle cx="28" cy="88" r="10" fill="#1E293B" />
            <circle cx="28" cy="88" r="4" fill="#CBD5E1" />
            <circle cx="68" cy="88" r="10" fill="#1E293B" />
            <circle cx="68" cy="88" r="4" fill="#CBD5E1" />
            {/* Cars */}
            {spec.values.map((val, idx) => {
              const x = 98 + idx * 82;
              const colors = ['#FCA5A5', '#93C5FD', '#FDE68A', '#86EFAC', '#D8B4FE'];
              const isQ = val === '?';
              return (
                <g key={idx}>
                  <line x1={x - 12} y1="74" x2={x} y2="74" stroke="#1E293B" strokeWidth="4" />
                  <rect
                    x={x}
                    y="32"
                    width="70"
                    height="52"
                    rx="10"
                    fill={isQ ? '#FEF3C7' : colors[idx % colors.length]}
                    stroke={isQ ? '#D97706' : '#334155'}
                    strokeWidth={isQ ? '3.5' : '2.5'}
                  />
                  <text
                    x={x + 35}
                    y="67"
                    textAnchor="middle"
                    fontSize="30"
                    fontWeight="700"
                    fill={isQ ? '#B45309' : '#0F172A'}
                  >
                    {val}
                  </text>
                  <circle cx={x + 18} cy="88" r="9" fill="#1E293B" />
                  <circle cx={x + 18} cy="88" r="3.5" fill="#CBD5E1" />
                  <circle cx={x + 52} cy="88" r="9" fill="#1E293B" />
                  <circle cx={x + 52} cy="88" r="3.5" fill="#CBD5E1" />
                </g>
              );
            })}
          </svg>
        </div>
      );

    case 'sequence-caterpillar':
      return (
        <div className="flex items-center justify-center py-3">
          <svg viewBox="0 0 460 110" className={`w-full ${tvMode ? 'max-w-2xl' : 'max-w-lg'} h-auto`}>
            {/* Head */}
            <circle cx="52" cy="56" r="30" fill="#86EFAC" stroke="#15803D" strokeWidth="2.5" />
            <circle cx="42" cy="48" r="5" fill="#0F172A" />
            <circle cx="62" cy="48" r="5" fill="#0F172A" />
            <path d="M42 66C48 73 56 73 62 66" stroke="#15803D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <line x1="40" y1="28" x2="32" y2="12" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
            <line x1="64" y1="28" x2="72" y2="12" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
            <circle cx="32" cy="12" r="4" fill="#EF4444" />
            <circle cx="72" cy="12" r="4" fill="#EF4444" />
            {/* Segments */}
            {spec.values.map((val, idx) => {
              const cx = 112 + idx * 72;
              const isQ = val === '?';
              return (
                <g key={idx}>
                  <path d={`M${cx - 12} 84L${cx - 18} 98M${cx + 12} 84L${cx + 18} 98`} stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
                  <circle
                    cx={cx}
                    cy="58"
                    r="30"
                    fill={isQ ? '#FEF08A' : '#BBF7D0'}
                    stroke={isQ ? '#D97706' : '#15803D'}
                    strokeWidth={isQ ? '3.5' : '2.5'}
                  />
                  <text
                    x={cx}
                    y="68"
                    textAnchor="middle"
                    fontSize="28"
                    fontWeight="700"
                    fill={isQ ? '#B45309' : '#0F172A'}
                  >
                    {val}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      );

    case 'shape-choices':
      return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-3">
          {spec.shapes.map((s) => (
            <div
              key={s.label}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col items-center justify-center gap-2"
            >
              <div className={tvMode ? 'w-24 h-24' : 'w-20 h-20'}>
                <AnyShape kind={s.kind} />
              </div>
              <span className="font-display text-lg font-bold text-slate-900">{s.label}</span>
            </div>
          ))}
        </div>
      );

    case 'shape-pattern':
      return (
        <div className="flex flex-wrap items-center justify-center gap-3 py-4">
          {spec.sequence.map((item, idx) => (
            <div
              key={idx}
              className={`${tvMode ? 'w-14 h-14' : 'w-11 h-11'} flex items-center justify-center`}
            >
              {item === '?' ? (
                <div className="w-full h-full rounded-xl border-2 border-dashed border-amber-500 bg-amber-50 flex items-center justify-center font-display text-2xl font-bold text-amber-700">
                  ?
                </div>
              ) : (
                <Shape2D kind={item} />
              )}
            </div>
          ))}
        </div>
      );

    case 'shape-row':
      return (
        <div
          className={`flex items-center justify-center gap-5 py-4 ${
            spec.direction === 'vertical' ? 'flex-col' : 'flex-row flex-wrap'
          }`}
        >
          {spec.shapes.map((s, idx) => (
            <div key={idx} className={tvMode ? 'w-20 h-20' : 'w-16 h-16'}>
              <Shape2D kind={s} />
            </div>
          ))}
        </div>
      );

    case 'compare-boxes':
      return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-3">
          {spec.boxes.map((box) => (
            <div
              key={box.label}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-3 flex flex-col items-center gap-2"
            >
              <div className="flex flex-wrap justify-center gap-1 min-h-[34px] items-center">
                {Array.from({ length: box.topCount }).map((_, i) => (
                  <div key={i} className="w-7 h-7">
                    <MiniIcon name={box.topItem} />
                  </div>
                ))}
              </div>
              <div className="w-full h-px bg-slate-200" />
              <div className="flex flex-wrap justify-center gap-1 min-h-[34px] items-center">
                {Array.from({ length: box.bottomCount }).map((_, i) => (
                  <div key={i} className="w-7 h-7">
                    <MiniIcon name={box.bottomItem} />
                  </div>
                ))}
              </div>
              <span className="font-display text-lg font-bold text-slate-900">{box.label}</span>
            </div>
          ))}
        </div>
      );

    case 'item-boxes':
      return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-3">
          {spec.boxes.map((box) => (
            <div
              key={box.label}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col items-center justify-between gap-2"
            >
              <div className="flex flex-wrap justify-center gap-1.5 min-h-[60px] items-center">
                {Array.from({ length: box.count }).map((_, i) => (
                  <div key={i} className="w-7 h-7">
                    <MiniIcon name={box.item} />
                  </div>
                ))}
              </div>
              <span className="font-display text-lg font-bold text-slate-900">{box.label}</span>
            </div>
          ))}
        </div>
      );

    case 'count-frames':
      return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-3">
          {spec.frames.map((frame, idx) => (
            <div
              key={idx}
              className="bg-white border-2 border-sky-200 rounded-2xl p-4 flex flex-col items-center justify-center min-h-[112px]"
            >
              <div className="flex flex-wrap justify-center gap-1.5">
                {Array.from({ length: frame.count }).map((_, i) => (
                  <div key={i} className="w-8 h-8">
                    <MiniIcon name={frame.item} />
                  </div>
                ))}
              </div>
              <span className="text-xs text-slate-400 mt-2 font-medium">Khung {idx + 1}</span>
            </div>
          ))}
        </div>
      );

    case 'compare-pair-frames':
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 py-3">
          {spec.pairs.map((pair) => (
            <div
              key={pair.label}
              className="bg-white border-2 border-amber-200 rounded-2xl p-4"
            >
              <p className="font-display font-bold text-slate-700 mb-3 text-center">Ý {pair.label}</p>
              <div className="grid grid-cols-2 divide-x-2 divide-dashed divide-amber-300">
                <div className="flex flex-wrap justify-center items-center gap-1.5 pr-3 min-h-[82px]">
                  {Array.from({ length: pair.leftCount }).map((_, i) => (
                    <div key={i} className="w-8 h-8">
                      <MiniIcon name={pair.leftItem} />
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap justify-center items-center gap-1.5 pl-3 min-h-[82px]">
                  {Array.from({ length: pair.rightCount }).map((_, i) => (
                    <div key={i} className="w-8 h-8">
                      <MiniIcon name={pair.rightItem} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      );

    case 'scene-equation':
      return (
        <div className="flex items-center justify-center py-2">
          <SceneIllustration scene={spec.scene} tvMode={tvMode} />
        </div>
      );

    case 'composite-scene':
      return (
        <div className="flex items-center justify-center py-2">
          <CompositeScene scene={spec.scene} tvMode={tvMode} />
        </div>
      );

    case 'grid-count':
      return (
        <div className="flex items-center justify-center py-3">
          <div className={tvMode ? 'w-52 h-44' : 'w-44 h-36'}>
            <AnyShape kind={spec.kind === 'cube-stairs' ? 'rubik' : spec.kind} cubeStairs={spec.kind === 'cube-stairs'} />
          </div>
        </div>
      );

    case 'number-chain':
      return (
        <div className="flex flex-wrap items-center justify-center gap-3 py-4">
          <div
            className={`${
              tvMode ? 'w-20 h-20 text-3xl' : 'w-16 h-16 text-2xl'
            } rounded-full border-2 border-amber-500 bg-amber-50 flex items-center justify-center font-display font-bold text-slate-900`}
          >
            {spec.start}
          </div>
          {spec.ops.map((op, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="flex flex-col items-center">
                <span className="font-display text-lg font-bold text-sky-700">{op.label}</span>
                <span className="text-slate-400 text-2xl leading-none">→</span>
              </div>
              <div
                className={`${
                  tvMode ? 'w-20 h-20 text-3xl' : 'w-16 h-16 text-2xl'
                } rounded-2xl border-2 flex items-center justify-center font-display font-bold ${
                  op.target === '?'
                    ? 'border-dashed border-sky-400 bg-sky-50 text-sky-600'
                    : 'border-amber-500 bg-amber-50 text-slate-900'
                }`}
              >
                {op.target}
              </div>
            </div>
          ))}
        </div>
      );

    case 'number-houses':
      return (
        <div className="flex flex-wrap items-center justify-center gap-8 py-3">
          {spec.houses.map((house, hIdx) => (
            <div key={hIdx} className="w-40 flex flex-col items-center">
              <svg viewBox="0 0 160 66" className="w-full h-auto -mb-0.5">
                <polygon points="8,62 80,6 152,62" fill="#FECACA" stroke="#991B1B" strokeWidth="3" />
                <text x="80" y="50" textAnchor="middle" fontSize="28" fontWeight="700" fill="#0F172A">
                  {house.top}
                </text>
              </svg>
              <div className="w-32 border-2 border-slate-700 bg-white divide-y-2 divide-slate-700">
                {house.rows.map((row, rIdx) => (
                  <div key={rIdx} className="grid grid-cols-2 divide-x-2 divide-slate-700 h-14 text-2xl font-display font-bold">
                    <div className={`flex items-center justify-center ${row[0] === '?' ? 'bg-sky-50 text-sky-600' : 'text-slate-900'}`}>
                      {row[0]}
                    </div>
                    <div className={`flex items-center justify-center ${row[1] === '?' ? 'bg-sky-50 text-sky-600' : 'text-slate-900'}`}>
                      {row[1]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      );

    case 'bond-trees':
      return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 py-3">
          {spec.trees.map((t, idx) => (
            <svg key={idx} viewBox="0 0 140 125" className="w-full max-w-[140px] mx-auto h-auto">
              <line x1="70" y1="40" x2="34" y2="82" stroke="#334155" strokeWidth="3" />
              <line x1="70" y1="40" x2="106" y2="82" stroke="#334155" strokeWidth="3" />
              <circle cx="70" cy="30" r="24" fill={t.top === '?' ? '#E0F2FE' : '#FEF3C7'} stroke="#334155" strokeWidth="2.5" />
              <text x="70" y="39" textAnchor="middle" fontSize="24" fontWeight="700" fill={t.top === '?' ? '#0369A1' : '#0F172A'}>
                {t.top}
              </text>
              <circle cx="34" cy="92" r="24" fill={t.left === '?' ? '#E0F2FE' : '#DBEAFE'} stroke="#334155" strokeWidth="2.5" />
              <text x="34" y="101" textAnchor="middle" fontSize="24" fontWeight="700" fill={t.left === '?' ? '#0369A1' : '#0F172A'}>
                {t.left}
              </text>
              <circle cx="106" cy="92" r="24" fill={t.right === '?' ? '#E0F2FE' : '#DBEAFE'} stroke="#334155" strokeWidth="2.5" />
              <text x="106" y="101" textAnchor="middle" fontSize="24" fontWeight="700" fill={t.right === '?' ? '#0369A1' : '#0F172A'}>
                {t.right}
              </text>
            </svg>
          ))}
        </div>
      );

    case 'matchstick-shapes':
      return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 py-3">
          {/* a) triangle */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col items-center gap-2">
            <svg viewBox="0 0 100 90" className="w-24 h-20">
              <line x1="50" y1="14" x2="18" y2="74" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
              <line x1="50" y1="14" x2="82" y2="74" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
              <line x1="18" y1="74" x2="82" y2="74" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
            </svg>
            <span className="font-bold text-slate-700">a)</span>
          </div>
          {/* b) square */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col items-center gap-2">
            <svg viewBox="0 0 100 90" className="w-24 h-20">
              <line x1="22" y1="18" x2="78" y2="18" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
              <line x1="22" y1="18" x2="22" y2="74" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
              <line x1="78" y1="18" x2="78" y2="74" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
              <line x1="22" y1="74" x2="78" y2="74" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
            </svg>
            <span className="font-bold text-slate-700">b)</span>
          </div>
          {/* c) house (square + triangle = 6 sticks) */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col items-center gap-2">
            <svg viewBox="0 0 100 96" className="w-24 h-20">
              <line x1="50" y1="8" x2="26" y2="42" stroke="#8B5CF6" strokeWidth="6" strokeLinecap="round" />
              <line x1="50" y1="8" x2="74" y2="42" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
              <line x1="26" y1="42" x2="74" y2="42" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
              <line x1="26" y1="42" x2="26" y2="84" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
              <line x1="74" y1="42" x2="74" y2="84" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
              <line x1="26" y1="84" x2="74" y2="84" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
            </svg>
            <span className="font-bold text-slate-700">c)</span>
          </div>
          {/* d) two adjacent squares = 7 sticks */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col items-center gap-2">
            <svg viewBox="0 0 120 90" className="w-28 h-20">
              <line x1="14" y1="22" x2="60" y2="22" stroke="#8B5CF6" strokeWidth="6" strokeLinecap="round" />
              <line x1="60" y1="22" x2="106" y2="22" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
              <line x1="14" y1="22" x2="14" y2="70" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
              <line x1="60" y1="22" x2="60" y2="70" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
              <line x1="106" y1="22" x2="106" y2="70" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
              <line x1="14" y1="70" x2="60" y2="70" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
              <line x1="60" y1="70" x2="106" y2="70" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
            </svg>
            <span className="font-bold text-slate-700">d)</span>
          </div>
        </div>
      );

    case 'animal-line':
      return (
        <div className="flex flex-col items-center py-3">
          <div className="flex items-end gap-6 sm:gap-10 pb-2 border-b-4 border-amber-700 px-6 relative">
            {spec.animals.map((a, idx) => (
              <div key={idx} className="w-20 h-20 flex flex-col items-center justify-end">
                {a === 'cat' && (
                  <svg viewBox="0 0 80 80" className="w-full h-full">
                    <circle cx="40" cy="40" r="22" fill="#FB923C" stroke="#9A3412" strokeWidth="2.5" />
                    <path d="M22 26L18 8L34 20Z" fill="#FB923C" stroke="#9A3412" strokeWidth="2.5" />
                    <path d="M58 26L62 8L46 20Z" fill="#FB923C" stroke="#9A3412" strokeWidth="2.5" />
                    <circle cx="32" cy="38" r="3" fill="#0F172A" />
                    <circle cx="48" cy="38" r="3" fill="#0F172A" />
                    <path d="M35 48C38 51 42 51 45 48" stroke="#0F172A" strokeWidth="2" fill="none" />
                  </svg>
                )}
                {a === 'duck' && (
                  <svg viewBox="0 0 80 80" className="w-full h-full">
                    <ellipse cx="40" cy="54" rx="22" ry="16" fill="#FACC15" stroke="#A16207" strokeWidth="2.5" />
                    <circle cx="52" cy="28" r="14" fill="#FACC15" stroke="#A16207" strokeWidth="2.5" />
                    <path d="M64 26L76 30L64 34Z" fill="#F97316" />
                    <circle cx="56" cy="25" r="2.8" fill="#0F172A" />
                  </svg>
                )}
                {a === 'rabbit' && (
                  <svg viewBox="0 0 80 80" className="w-full h-full">
                    <ellipse cx="32" cy="20" rx="7" ry="18" fill="#F8FAFC" stroke="#64748B" strokeWidth="2.5" />
                    <ellipse cx="48" cy="20" rx="7" ry="18" fill="#F8FAFC" stroke="#64748B" strokeWidth="2.5" />
                    <circle cx="40" cy="48" r="20" fill="#F8FAFC" stroke="#64748B" strokeWidth="2.5" />
                    <circle cx="33" cy="46" r="2.8" fill="#0F172A" />
                    <circle cx="47" cy="46" r="2.8" fill="#0F172A" />
                    <circle cx="40" cy="53" r="3" fill="#FB7185" />
                  </svg>
                )}
              </div>
            ))}
            <span className="text-2xl font-bold text-amber-700 absolute -right-4 -bottom-4">▶</span>
          </div>
          <p className="text-xs text-slate-500 mt-3">Các bạn đang đi về phía bên phải</p>
        </div>
      );

    case 'given-numbers':
      return (
        <div className="flex items-center justify-center gap-4 py-4">
          {spec.numbers.map((n, idx) => (
            <div
              key={idx}
              className={`${
                tvMode ? 'w-20 h-20 text-4xl' : 'w-16 h-16 text-3xl'
              } rounded-full border-2 border-slate-700 flex items-center justify-center font-display font-bold text-slate-900 ${
                idx % 3 === 0 ? 'bg-amber-100' : idx % 3 === 1 ? 'bg-sky-100' : 'bg-rose-100'
              }`}
            >
              {n}
            </div>
          ))}
        </div>
      );

    case 'match-objects':
      return (
        <div className="flex items-center justify-center gap-6 py-2">
          {spec.items.map((it) => (
            <div key={it.id} className="w-16 h-16">
              <MatchObjectIcon kind={it.kind} />
            </div>
          ))}
        </div>
      );
  }
}

export function MatchObjectIcon({ kind }: { kind: 'clock' | 'book' | 'flag' | 'frame' }) {
  switch (kind) {
    case 'clock':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full">
          <circle cx="40" cy="40" r="32" fill="#FFFFFF" stroke="#0284C7" strokeWidth="5" />
          <line x1="40" y1="40" x2="40" y2="20" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          <line x1="40" y1="40" x2="54" y2="40" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          <circle cx="40" cy="40" r="4" fill="#EF4444" />
        </svg>
      );
    case 'book':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full">
          <rect x="12" y="16" width="56" height="48" rx="5" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="3.5" />
          <rect x="12" y="16" width="12" height="48" rx="3" fill="#1D4ED8" />
          <line x1="32" y1="30" x2="58" y2="30" stroke="#1E3A8A" strokeWidth="3" strokeLinecap="round" />
          <line x1="32" y1="42" x2="58" y2="42" stroke="#1E3A8A" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'flag':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full">
          <line x1="20" y1="12" x2="20" y2="72" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <polygon points="22,14 68,30 22,46" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="20" cy="12" r="5" fill="#FACC15" />
        </svg>
      );
    case 'frame':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full">
          <rect x="12" y="12" width="56" height="56" rx="4" fill="#FACC15" stroke="#A16207" strokeWidth="3.5" />
          <rect x="24" y="24" width="32" height="32" fill="#FFFFFF" stroke="#A16207" strokeWidth="2.5" />
        </svg>
      );
  }
}

function MiniIcon({ name }: { name: MathIcon }) {
  switch (name) {
    case 'apple':
    case 'apple-green': {
      const fill = name === 'apple-green' ? '#84CC16' : '#EF4444';
      const stroke = name === 'apple-green' ? '#3F6212' : '#991B1B';
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full">
          <path d="M20 10C20 5 23 3 25 3" stroke="#78350F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M21 7C26 3 32 5 30 10C26 11 22 10 21 7Z" fill="#22C55E" />
          <path d="M20 12C13 7 6 13 6 22C6 31 13 36 17 35C19 34.5 20 33 20 33C20 33 21 34.5 23 35C27 36 34 31 34 22C34 13 27 7 20 12Z" fill={fill} stroke={stroke} strokeWidth="1.8" />
        </svg>
      );
    }
    case 'fish':
      return (
        <svg viewBox="0 0 48 36" className="w-full h-full">
          <path d="M35 18L46 9V27Z" fill="#F97316" stroke="#9A3412" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M4 18C12 6 28 6 38 18C28 30 12 30 4 18Z" fill="#FB923C" stroke="#9A3412" strokeWidth="1.8" />
          <circle cx="13" cy="16" r="2.2" fill="#0F172A" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full">
          <polygon
            points="20,4 24.8,14 36,15.5 27.8,23.2 29.8,34.4 20,29 10.2,34.4 12.2,23.2 4,15.5 15.2,14"
            fill="#FACC15"
            stroke="#A16207"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'flower':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full">
          <circle cx="20" cy="11" r="6" fill="#F472B6" stroke="#9D174D" strokeWidth="1.2" />
          <circle cx="29" cy="17" r="6" fill="#F472B6" stroke="#9D174D" strokeWidth="1.2" />
          <circle cx="25" cy="27" r="6" fill="#F472B6" stroke="#9D174D" strokeWidth="1.2" />
          <circle cx="15" cy="27" r="6" fill="#F472B6" stroke="#9D174D" strokeWidth="1.2" />
          <circle cx="11" cy="17" r="6" fill="#F472B6" stroke="#9D174D" strokeWidth="1.2" />
          <circle cx="20" cy="20" r="5" fill="#FACC15" />
        </svg>
      );
    case 'orange':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full">
          <path d="M20 8L26 4" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <circle cx="20" cy="22" r="14" fill="#FB923C" stroke="#C2410C" strokeWidth="2" />
        </svg>
      );
    case 'dot':
    case 'dot-blue':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full">
          <circle
            cx="20"
            cy="20"
            r="15"
            fill={name === 'dot-blue' ? '#38BDF8' : '#F59E0B'}
            stroke={name === 'dot-blue' ? '#0369A1' : '#92400E'}
            strokeWidth="2.5"
          />
        </svg>
      );
  }
}

function Shape2D({ kind }: { kind: Shape2DKind }) {
  switch (kind) {
    case 'circle':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full">
          <circle cx="40" cy="40" r="32" fill="#FDE68A" stroke="#334155" strokeWidth="3" />
        </svg>
      );
    case 'square':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full">
          <rect x="10" y="10" width="60" height="60" fill="#BAE6FD" stroke="#334155" strokeWidth="3" />
        </svg>
      );
    case 'triangle':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full">
          <polygon points="40,10 72,68 8,68" fill="#FECACA" stroke="#334155" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'rectangle':
      return (
        <svg viewBox="0 0 96 72" className="w-full h-full">
          <rect x="6" y="14" width="84" height="44" fill="#BBF7D0" stroke="#334155" strokeWidth="3" />
        </svg>
      );
  }
}

function AnyShape({
  kind,
  cubeStairs,
}: {
  kind: Shape2DKind | Shape3DKind | Object3DKind | CompositeKind;
  cubeStairs?: boolean;
}) {
  if (cubeStairs) {
    return (
      <svg viewBox="0 0 120 110" className="w-full h-full">
        {/* Staircase: right col height 3, middle height 2, left height 1 = 6 cubes */}
        {/* Bottom row (3 cubes) */}
        <IsoCube x={14} y={62} fill="#FDE68A" top="#FEF9C3" side="#FCD34D" />
        <IsoCube x={42} y={62} fill="#BAE6FD" top="#E0F2FE" side="#7DD3FC" />
        <IsoCube x={70} y={62} fill="#FECACA" top="#FEE2E2" side="#FCA5A5" />
        {/* Middle row (2 cubes) */}
        <IsoCube x={42} y={36} fill="#FECACA" top="#FEE2E2" side="#FCA5A5" />
        <IsoCube x={70} y={36} fill="#BBF7D0" top="#DCFCE7" side="#86EFAC" />
        {/* Top row (1 cube) */}
        <IsoCube x={70} y={10} fill="#FDE68A" top="#FEF9C3" side="#FCD34D" />
      </svg>
    );
  }

  switch (kind) {
    case 'circle':
    case 'square':
    case 'triangle':
    case 'rectangle':
      return <Shape2D kind={kind} />;

    case 'cube-yellow':
    case 'cube-purple': {
      const f = kind === 'cube-purple' ? '#D8B4FE' : '#FDE047';
      const t = kind === 'cube-purple' ? '#F3E8FF' : '#FEF08A';
      const s = kind === 'cube-purple' ? '#A855F7' : '#EAB308';
      return (
        <svg viewBox="0 0 90 90" className="w-full h-full">
          <polygon points="18,30 56,30 72,16 34,16" fill={t} stroke="#334155" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="18" y="30" width="38" height="38" fill={f} stroke="#334155" strokeWidth="2.5" />
          <polygon points="56,30 72,16 72,54 56,68" fill={s} stroke="#334155" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );
    }

    case 'prism-orange':
      return (
        <svg viewBox="0 0 110 80" className="w-full h-full">
          <polygon points="10,36 82,36 98,22 26,22" fill="#FED7AA" stroke="#7C2D12" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="10" y="36" width="72" height="28" fill="#FB923C" stroke="#7C2D12" strokeWidth="2.5" />
          <polygon points="82,36 98,22 98,50 82,64" fill="#EA580C" stroke="#7C2D12" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );

    case 'prism-green':
      return (
        <svg viewBox="0 0 90 100" className="w-full h-full">
          <polygon points="22,22 54,22 68,10 36,10" fill="#DCFCE7" stroke="#14532D" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="22" y="22" width="32" height="62" fill="#86EFAC" stroke="#14532D" strokeWidth="2.5" />
          <polygon points="54,22 68,10 68,72 54,84" fill="#22C55E" stroke="#14532D" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );

    case 'cylinder-pink':
      return (
        <svg viewBox="0 0 100 80" className="w-full h-full">
          <rect x="24" y="20" width="54" height="40" fill="#FCA5A5" stroke="#7F1D1D" strokeWidth="2.5" />
          <ellipse cx="78" cy="40" rx="10" ry="20" fill="#F87171" stroke="#7F1D1D" strokeWidth="2.5" />
          <ellipse cx="24" cy="40" rx="10" ry="20" fill="#FEE2E2" stroke="#7F1D1D" strokeWidth="2.5" />
        </svg>
      );

    case 'ball-beach':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full">
          <circle cx="40" cy="40" r="30" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
          <path d="M40 10A30 30 0 0 1 70 40H40Z" fill="#EF4444" />
          <path d="M40 70A30 30 0 0 1 10 40H40Z" fill="#3B82F6" />
          <path d="M40 40L18 18A30 30 0 0 1 40 10Z" fill="#FACC15" />
          <circle cx="40" cy="40" r="30" fill="none" stroke="#1E293B" strokeWidth="2.5" />
        </svg>
      );

    case 'brick':
      return (
        <svg viewBox="0 0 100 80" className="w-full h-full">
          <polygon points="10,36 74,36 90,22 26,22" fill="#FDBA74" stroke="#7C2D12" strokeWidth="2.5" />
          <rect x="10" y="36" width="64" height="28" fill="#EA580C" stroke="#7C2D12" strokeWidth="2.5" />
          <polygon points="74,36 90,22 90,50 74,64" fill="#C2410C" stroke="#7C2D12" strokeWidth="2.5" />
        </svg>
      );

    case 'milk-box':
      return (
        <svg viewBox="0 0 80 90" className="w-full h-full">
          <polygon points="20,26 42,10 62,26" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2.5" />
          <rect x="20" y="26" width="42" height="52" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          <rect x="20" y="42" width="42" height="18" fill="#38BDF8" />
        </svg>
      );

    case 'rubik':
      return (
        <svg viewBox="0 0 90 90" className="w-full h-full">
          <rect x="16" y="26" width="42" height="42" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
          {/* 3x3 front face */}
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => {
              const colors = ['#EF4444', '#FACC15', '#3B82F6', '#22C55E', '#FFFFFF', '#F97316'];
              return (
                <rect
                  key={`${r}-${c}`}
                  x={16 + c * 14}
                  y={26 + r * 14}
                  width="14"
                  height="14"
                  fill={colors[(r * 3 + c) % colors.length]}
                  stroke="#1E293B"
                  strokeWidth="1.5"
                />
              );
            })
          )}
          <polygon points="16,26 30,12 72,12 58,26" fill="#FDE047" stroke="#1E293B" strokeWidth="2" />
          <polygon points="58,26 72,12 72,54 58,68" fill="#22C55E" stroke="#1E293B" strokeWidth="2" />
        </svg>
      );

    case 'rect-2':
      return (
        <svg viewBox="0 0 120 70" className="w-full h-full">
          <rect x="10" y="14" width="38" height="42" fill="#E0F2FE" stroke="#334155" strokeWidth="3" />
          <rect x="48" y="14" width="62" height="42" fill="#F1F5F9" stroke="#334155" strokeWidth="3" />
        </svg>
      );

    case 'square-4':
      return (
        <svg viewBox="0 0 90 90" className="w-full h-full">
          <rect x="12" y="12" width="66" height="66" fill="#FEF3C7" stroke="#334155" strokeWidth="3" />
          <line x1="45" y1="12" x2="45" y2="78" stroke="#334155" strokeWidth="3" />
          <line x1="12" y1="45" x2="78" y2="45" stroke="#334155" strokeWidth="3" />
        </svg>
      );

    case 'rect-2-tri':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full">
          <rect x="12" y="12" width="56" height="56" fill="#FECACA" stroke="#334155" strokeWidth="3" />
          <line x1="12" y1="68" x2="68" y2="12" stroke="#334155" strokeWidth="3" />
        </svg>
      );

    case 'rect-3':
      return (
        <svg viewBox="0 0 120 70" className="w-full h-full">
          <rect x="10" y="14" width="100" height="42" fill="#DCFCE7" stroke="#334155" strokeWidth="3" />
          <line x1="43" y1="14" x2="43" y2="56" stroke="#334155" strokeWidth="3" />
          <line x1="76" y1="14" x2="76" y2="56" stroke="#334155" strokeWidth="3" />
        </svg>
      );
  }
}

function IsoCube({ x, y, fill, top, side }: { x: number; y: number; fill: string; top: string; side: string }) {
  return (
    <g>
      <polygon points={`${x},${y + 10} ${x + 28},${y + 10} ${x + 38},${y} ${x + 10},${y}`} fill={top} stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
      <rect x={x} y={y + 10} width="28" height="26" fill={fill} stroke="#334155" strokeWidth="2" />
      <polygon points={`${x + 28},${y + 10} ${x + 38},${y} ${x + 38},${y + 26} ${x + 28},${y + 36}`} fill={side} stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
    </g>
  );
}

function SceneIllustration({ scene, tvMode }: { scene: SceneKind; tvMode: boolean }) {
  const sizeClass = `w-full ${tvMode ? 'max-w-xl' : 'max-w-md'} h-auto rounded-2xl border border-slate-200 bg-sky-50/40`;

  switch (scene) {
    case 'balloons-8-minus-3':
      return (
        <svg viewBox="0 0 360 150" className={sizeClass}>
          {/* 5 balloons held together */}
          {[
            { cx: 70, cy: 52, c: '#EF4444' },
            { cx: 92, cy: 38, c: '#3B82F6' },
            { cx: 118, cy: 38, c: '#FACC15' },
            { cx: 100, cy: 62, c: '#A855F7' },
            { cx: 138, cy: 54, c: '#22C55E' },
          ].map((b, i) => (
            <g key={i}>
              <line x1={b.cx} y1={b.cy + 16} x2="104" y2="128" stroke="#64748B" strokeWidth="2" />
              <ellipse cx={b.cx} cy={b.cy} rx="16" ry="19" fill={b.c} stroke="#334155" strokeWidth="1.5" />
            </g>
          ))}
          <circle cx="104" cy="128" r="6" fill="#D97706" />
          {/* 3 balloons flying away */}
          {[
            { cx: 225, cy: 58, c: '#F97316' },
            { cx: 265, cy: 40, c: '#06B6D4' },
            { cx: 305, cy: 28, c: '#EC4899' },
          ].map((b, i) => (
            <g key={i}>
              <path d={`M${b.cx} ${b.cy + 18}Q${b.cx - 8} ${b.cy + 36} ${b.cx - 2} ${b.cy + 48}`} stroke="#64748B" strokeWidth="2" fill="none" />
              <ellipse cx={b.cx} cy={b.cy} rx="15" ry="18" fill={b.c} stroke="#334155" strokeWidth="1.5" />
              <path d={`M${b.cx - 22} ${b.cy + 20}L${b.cx - 32} ${b.cy + 28}`} stroke="#94A3B8" strokeWidth="2" strokeDasharray="3 3" />
            </g>
          ))}
        </svg>
      );

    case 'fish-5-plus-2':
      return (
        <svg viewBox="0 0 360 150" className={sizeClass}>
          {/* Tank */}
          <rect x="24" y="42" width="190" height="88" rx="10" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3.5" />
          {[
            { x: 46, y: 74, c: '#F97316' },
            { x: 100, y: 66, c: '#EF4444' },
            { x: 152, y: 72, c: '#FACC15' },
            { x: 74, y: 104, c: '#EC4899' },
            { x: 132, y: 106, c: '#A855F7' },
          ].map((f, i) => (
            <g key={i} transform={`translate(${f.x}, ${f.y})`}>
              <polygon points="24,0 34,-8 34,8" fill={f.c} />
              <ellipse cx="12" cy="0" rx="14" ry="8" fill={f.c} stroke="#1E293B" strokeWidth="1.2" />
              <circle cx="6" cy="-2" r="1.8" fill="#0F172A" />
            </g>
          ))}
          {/* Bowl pouring 2 fish in */}
          <circle cx="282" cy="48" r="32" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
          <path d="M252 62Q232 76 218 88" stroke="#38BDF8" strokeWidth="6" fill="none" strokeLinecap="round" />
          {[
            { x: 266, y: 46, c: '#2563EB' },
            { x: 292, y: 56, c: '#F97316' },
          ].map((f, i) => (
            <g key={i} transform={`translate(${f.x}, ${f.y}) scale(0.75)`}>
              <polygon points="22,0 32,-8 32,8" fill={f.c} />
              <ellipse cx="10" cy="0" rx="12" ry="7" fill={f.c} stroke="#1E293B" strokeWidth="1.2" />
            </g>
          ))}
          <text x="282" y="106" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0369A1">Thả thêm 2 con</text>
        </svg>
      );

    case 'ducks-5-plus-3':
    case 'ducks-7-minus-3': {
      const leaving = scene === 'ducks-7-minus-3';
      const pondCount = leaving ? 4 : 5;
      const rightCount = 3;
      return (
        <svg viewBox="0 0 360 150" className={sizeClass}>
          <ellipse cx="122" cy="84" rx="102" ry="50" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
          {(pondCount === 5
            ? [[66, 68], [120, 62], [174, 68], [92, 102], [148, 104]]
            : [[70, 72], [128, 62], [176, 74], [116, 104]]
          ).map(([x, y], i) => (
            <g key={i} transform={`translate(${x}, ${y})`}>
              <ellipse cx="0" cy="0" rx="18" ry="11" fill="#FACC15" stroke="#A16207" strokeWidth="1.8" />
              <circle cx="11" cy="-12" r="9" fill="#FACC15" stroke="#A16207" strokeWidth="1.8" />
              <path d="M19 -13L26 -10L19 -7Z" fill="#F97316" />
              <circle cx="14" cy="-14" r="1.8" fill="#0F172A" />
            </g>
          ))}
          {[[252, 82], [294, 66], [328, 96]].slice(0, rightCount).map(([x, y], i) => (
            <g key={i} transform={`translate(${x}, ${y})`}>
              <ellipse cx="0" cy="0" rx="16" ry="10" fill="#FDE047" stroke="#A16207" strokeWidth="1.8" />
              <circle cx={leaving ? 10 : -10} cy="-11" r="8" fill="#FDE047" stroke="#A16207" strokeWidth="1.8" />
              <circle cx={leaving ? 13 : -13} cy="-13" r="1.7" fill="#0F172A" />
              {leaving && <path d="M-24 2H-34" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="3 3" />}
            </g>
          ))}
          <text x="292" y="132" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0369A1">
            {leaving ? '3 con đi lên bờ →' : '← 3 con bơi tới'}
          </text>
        </svg>
      );
    }

    case 'cars-7-minus-2':
    case 'cars-4-plus-3': {
      const leaving = scene === 'cars-7-minus-2';
      const inPark = leaving
        ? [
            [48, 62, '#EF4444'],
            [110, 62, '#3B82F6'],
            [172, 62, '#FACC15'],
            [48, 108, '#22C55E'],
            [110, 108, '#A855F7'],
          ]
        : [
            [48, 62, '#EF4444'],
            [110, 62, '#3B82F6'],
            [172, 62, '#FACC15'],
            [48, 108, '#22C55E'],
          ];
      const outside = leaving
        ? [
            [252, 86, '#22C55E'],
            [314, 86, '#EC4899'],
          ]
        : [
            [248, 62, '#16A34A'],
            [310, 62, '#EC4899'],
            [276, 108, '#94A3B8'],
          ];
      return (
        <svg viewBox="0 0 360 145" className={sizeClass}>
          <rect x="20" y="24" width="194" height="108" rx="10" fill="#E2E8F0" stroke="#64748B" strokeWidth="2.5" strokeDasharray="6 4" />
          <rect x="104" y="12" width="26" height="24" rx="4" fill="#2563EB" />
          <text x="117" y="29" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">P</text>
          {inPark.map(([x, y, c], i) => (
            <MiniCar key={i} x={Number(x)} y={Number(y)} color={String(c)} />
          ))}
          {outside.map(([x, y, c], i) => (
            <MiniCar key={i} x={Number(x)} y={Number(y)} color={String(c)} />
          ))}
          <text x="285" y="136" textAnchor="middle" fontSize="12" fontWeight="600" fill="#475569">
            {leaving ? '2 xe rời bãi →' : '← 3 xe vào bãi'}
          </text>
        </svg>
      );
    }

    case 'birds-6-plus-2':
    case 'birds-8-minus-3': {
      const leaving = scene === 'birds-8-minus-3';
      const onBranch = leaving ? 5 : 6;
      const flying = leaving ? 3 : 2;
      const colors = ['#38BDF8', '#FB7185', '#FACC15', '#4ADE80', '#C084FC', '#FB923C'];
      return (
        <svg viewBox="0 0 360 150" className={sizeClass}>
          <path d="M18 112Q120 96 232 106" stroke="#78350F" strokeWidth="10" strokeLinecap="round" fill="none" />
          {Array.from({ length: onBranch }).map((_, i) => (
            <g key={i} transform={`translate(${40 + i * 34}, ${90 - (i % 2) * 3})`}>
              <ellipse cx="0" cy="0" rx="14" ry="12" fill={colors[i % colors.length]} stroke="#1E293B" strokeWidth="1.5" />
              <path d="M12 -2L19 0L12 3Z" fill="#F97316" />
              <circle cx="6" cy="-4" r="2" fill="#0F172A" />
            </g>
          ))}
          {(leaving
            ? [[262, 68, '#FB923C'], [298, 46, '#C084FC'], [330, 28, '#4ADE80']]
            : [[268, 42, '#4ADE80'], [312, 64, '#C084FC']]
          ).slice(0, flying).map(([x, y, c], i) => (
            <g key={i} transform={`translate(${x}, ${y})`}>
              <ellipse cx="0" cy="0" rx="13" ry="10" fill={String(c)} stroke="#1E293B" strokeWidth="1.5" />
              <path d="M-8 -4L-18 -14L-2 -10Z" fill={String(c)} stroke="#1E293B" strokeWidth="1.2" />
              <circle cx={leaving ? 6 : -6} cy="-3" r="1.8" fill="#0F172A" />
            </g>
          ))}
          <text x="290" y="132" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0369A1">
            {leaving ? '3 con bay đi →' : '← 2 con bay tới'}
          </text>
        </svg>
      );
    }
  }
}

function MiniCar({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path d="M-16 0L-10 -12H10L16 0Z" fill={color} stroke="#1E293B" strokeWidth="1.5" />
      <rect x="-22" y="-2" width="44" height="14" rx="5" fill={color} stroke="#1E293B" strokeWidth="1.5" />
      <circle cx="-12" cy="12" r="5" fill="#1E293B" />
      <circle cx="12" cy="12" r="5" fill="#1E293B" />
    </g>
  );
}

function CompositeScene({
  scene,
  tvMode,
}: {
  scene: 'house-trees' | 'boat' | 'robot-3d' | 'gate-3d';
  tvMode: boolean;
}) {
  const cls = `w-full ${tvMode ? 'max-w-lg' : 'max-w-sm'} h-auto`;
  switch (scene) {
    case 'house-trees':
      return (
        <svg viewBox="0 0 320 170" className={cls}>
          {/* Sun (1 circle) */}
          <circle cx="268" cy="30" r="18" fill="#FACC15" stroke="#1E293B" strokeWidth="2.5" />
          {/* Left tree (1 triangle + 1 rect) */}
          <polygon points="56,42 20,122 92,122" fill="#22C55E" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="46" y="122" width="20" height="36" fill="#B45309" stroke="#1E293B" strokeWidth="2.5" />
          {/* House (1 triangle + 1 square) */}
          <polygon points="160,30 108,82 212,82" fill="#EF4444" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="120" y="82" width="80" height="76" fill="#FDE68A" stroke="#1E293B" strokeWidth="2.5" />
          {/* Right tree (1 triangle + 1 rect) */}
          <polygon points="264,48 228,122 300,122" fill="#22C55E" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="254" y="122" width="20" height="36" fill="#B45309" stroke="#1E293B" strokeWidth="2.5" />
        </svg>
      );

    case 'boat':
      return (
        <svg viewBox="0 0 240 160" className={cls}>
          {/* 1 sail triangle (pink) */}
          <polygon points="100,18 100,88 158,88" fill="#FCA5A5" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          {/* 1 center square (blue) */}
          <rect x="94" y="88" width="52" height="52" fill="#93C5FD" stroke="#1E293B" strokeWidth="3" />
          {/* 2 hull triangles (yellow) */}
          <polygon points="42,88 94,88 94,140" fill="#FDE68A" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="146,88 198,88 146,140" fill="#FDE68A" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );

    case 'robot-3d':
      return (
        <svg viewBox="0 0 240 210" className={cls}>
          {/* Head: 1 purple cube */}
          <IsoCube x={96} y={14} fill="#D8B4FE" top="#F3E8FF" side="#A855F7" />
          <circle cx="105" cy="34" r="2.5" fill="#0F172A" />
          <circle cx="116" cy="34" r="2.5" fill="#0F172A" />
          {/* Left arm: green rectangular prism */}
          <rect x="44" y="64" width="24" height="56" fill="#86EFAC" stroke="#1E293B" strokeWidth="2.5" />
          {/* Right arm: green rectangular prism */}
          <rect x="172" y="64" width="24" height="56" fill="#86EFAC" stroke="#1E293B" strokeWidth="2.5" />
          {/* Body: yellow rectangular prism */}
          <polygon points="68,62 162,62 174,52 80,52" fill="#FEF08A" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="68" y="62" width="94" height="60" fill="#FDE68A" stroke="#1E293B" strokeWidth="2.5" />
          <polygon points="162,62 174,52 174,112 162,122" fill="#FACC15" stroke="#1E293B" strokeWidth="2.5" />
          {/* 2 legs: blue rectangular prisms */}
          <rect x="78" y="122" width="26" height="42" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="128" y="122" width="26" height="42" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2.5" />
          {/* 2 feet: pink cubes */}
          <IsoCube x={72} y={160} fill="#FECACA" top="#FEE2E2" side="#FCA5A5" />
          <IsoCube x={122} y={160} fill="#FECACA" top="#FEE2E2" side="#FCA5A5" />
        </svg>
      );

    case 'gate-3d':
      return (
        <svg viewBox="0 0 280 175" className={cls}>
          {/* 2 green rectangular prism pillars */}
          <rect x="44" y="86" width="38" height="72" fill="#86EFAC" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="198" y="86" width="38" height="72" fill="#86EFAC" stroke="#1E293B" strokeWidth="2.5" />
          {/* 1 orange rectangular prism top beam */}
          <polygon points="28,68 240,68 258,54 46,54" fill="#FED7AA" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="28" y="68" width="212" height="24" fill="#FDBA74" stroke="#1E293B" strokeWidth="2.5" />
          <polygon points="240,68 258,54 258,78 240,92" fill="#FB923C" stroke="#1E293B" strokeWidth="2.5" />
          {/* 2 cubes on top (pink & purple) */}
          <IsoCube x={44} y={24} fill="#FECACA" top="#FEE2E2" side="#FCA5A5" />
          <IsoCube x={196} y={24} fill="#D8B4FE" top="#F3E8FF" side="#A855F7" />
        </svg>
      );
  }
}
