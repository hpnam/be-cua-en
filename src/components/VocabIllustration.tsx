import { IllustrationKey } from '../types/curriculum';

interface VocabIllustrationProps {
  name: IllustrationKey;
  className?: string;
}

export function VocabIllustration({ name, className = 'w-full h-full' }: VocabIllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {renderArtwork(name)}
    </svg>
  );
}

function renderArtwork(name: IllustrationKey) {
  switch (name) {
    case 'chicken':
      return (
        <g>
          {/* Legs */}
          <path d="M52 86V102M46 102H58M68 86V102M62 102H74" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
          {/* Tail */}
          <path d="M84 62C96 50 105 56 101 68C98 76 89 75 84 72Z" fill="#D97706" stroke="#92400E" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Body */}
          <ellipse cx="60" cy="70" rx="28" ry="22" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" />
          {/* Belly highlight */}
          <ellipse cx="56" cy="74" rx="18" ry="12" fill="#FDE68A" opacity="0.7" />
          {/* Wing */}
          <path d="M55 66C65 60 76 66 72 76C67 82 54 78 52 72Z" fill="#D97706" stroke="#92400E" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Head */}
          <circle cx="42" cy="48" r="15" fill="#FBBF24" stroke="#92400E" strokeWidth="2.5" />
          {/* Comb */}
          <path d="M35 34C34 26 42 24 44 30C47 23 55 27 51 35" fill="#EF4444" stroke="#991B1B" strokeWidth="2" strokeLinejoin="round" />
          {/* Wattle */}
          <ellipse cx="29" cy="54" rx="3.5" ry="5" fill="#EF4444" />
          {/* Beak */}
          <path d="M27 47L17 50L27 54Z" fill="#F97316" stroke="#9A3412" strokeWidth="2" strokeLinejoin="round" />
          {/* Eye */}
          <circle cx="38" cy="45" r="2.8" fill="#1E293B" />
          <circle cx="39" cy="44" r="1" fill="#FFFFFF" />
        </g>
      );

    case 'duck':
      return (
        <g>
          {/* Water shadow */}
          <ellipse cx="60" cy="95" rx="34" ry="8" fill="#BAE6FD" />
          {/* Body */}
          <path d="M34 65C34 52 70 50 86 60C96 52 103 48 103 58C103 78 88 91 58 91C36 91 28 79 34 65Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Wing */}
          <path d="M48 70C58 64 76 66 80 76C72 84 52 84 48 70Z" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="2" strokeLinejoin="round" />
          {/* Head */}
          <circle cx="40" cy="44" r="15" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" />
          {/* Tuft */}
          <path d="M40 29C43 22 49 23 47 29" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Beak */}
          <path d="M26 44C17 44 13 48 18 52C22 54 27 51 28 49Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
          {/* Eye */}
          <circle cx="37" cy="41" r="2.7" fill="#1E293B" />
          <circle cx="38" cy="40" r="1" fill="#FFFFFF" />
          {/* Feet peeking */}
          <path d="M52 91L48 97M68 91L72 97" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'hat':
    case 'hat-blue':
    case 'hat-orange':
    case 'hat-color-red': {
      const mainColor = name === 'hat-blue' ? '#2563EB' : name === 'hat-orange' ? '#F97316' : '#EF4444';
      const darkColor = name === 'hat-blue' ? '#1E3A8A' : name === 'hat-orange' ? '#9A3412' : '#991B1B';
      const bandColor = name === 'hat-blue' ? '#FACC15' : name === 'hat-orange' ? '#FFFFFF' : '#1E293B';
      return (
        <g>
          {name === 'hat-color-red' && (
            <g>
              <circle cx="96" cy="28" r="11" fill="#EF4444" />
              <circle cx="88" cy="20" r="4" fill="#EF4444" />
              <circle cx="104" cy="22" r="3.5" fill="#EF4444" />
              <circle cx="104" cy="36" r="4" fill="#EF4444" />
              <circle cx="86" cy="36" r="3.5" fill="#EF4444" />
            </g>
          )}
          {/* Hat brim */}
          <ellipse cx="56" cy="79" rx="44" ry="15" fill={mainColor} stroke={darkColor} strokeWidth="2.5" />
          {/* Crown */}
          <path d="M29 74C29 42 40 34 56 34C72 34 83 42 83 74C83 80 29 80 29 74Z" fill={mainColor} stroke={darkColor} strokeWidth="2.5" strokeLinejoin="round" />
          {/* Band */}
          <path d="M29 67C46 74 66 74 83 67V75C66 82 46 82 29 75Z" fill={bandColor} />
          {/* Yellow flower for red hat */}
          {(name === 'hat' || name === 'hat-color-red') && (
            <g transform="translate(69, 71)">
              <circle cx="0" cy="-6" r="4.2" fill="#FACC15" />
              <circle cx="5.7" cy="-1.8" r="4.2" fill="#FACC15" />
              <circle cx="3.5" cy="4.8" r="4.2" fill="#FACC15" />
              <circle cx="-3.5" cy="4.8" r="4.2" fill="#FACC15" />
              <circle cx="-5.7" cy="-1.8" r="4.2" fill="#FACC15" />
              <circle cx="0" cy="0" r="3.5" fill="#D97706" />
            </g>
          )}
          {name === 'hat-orange' && (
            <g transform="translate(69, 70)">
              <path d="M0 0L-9 -5L-8 5Z" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.5" />
              <path d="M0 0L9 -5L8 5Z" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.5" />
              <circle cx="0" cy="0" r="3" fill="#FDE68A" />
            </g>
          )}
        </g>
      );
    }

    case 'dog':
    case 'dog-brown': {
      const coat = name === 'dog-brown' ? '#A8A29E' : '#F59E0B';
      const dark = name === 'dog-brown' ? '#57534E' : '#92400E';
      const belly = name === 'dog-brown' ? '#F5F5F4' : '#FEF3C7';
      return (
        <g>
          {/* Tail */}
          <path d="M84 74C98 68 102 52 93 48" stroke={coat} strokeWidth="7" strokeLinecap="round" fill="none" />
          {/* Body */}
          <ellipse cx="64" cy="79" rx="22" ry="18" fill={coat} stroke={dark} strokeWidth="2.5" />
          <ellipse cx="60" cy="82" rx="12" ry="11" fill={belly} />
          {/* Paws */}
          <rect x="46" y="88" width="12" height="14" rx="6" fill={belly} stroke={dark} strokeWidth="2.2" />
          <rect x="64" y="88" width="12" height="14" rx="6" fill={belly} stroke={dark} strokeWidth="2.2" />
          {/* Collar */}
          <path d="M41 64C50 70 62 70 71 64" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
          <circle cx="56" cy="71" r="4" fill="#FACC15" stroke="#B45309" strokeWidth="1.5" />
          {/* Head */}
          <circle cx="53" cy="46" r="21" fill={coat} stroke={dark} strokeWidth="2.5" />
          {/* Ears */}
          <path d="M35 35C22 40 20 62 32 62C37 62 38 50 38 44Z" fill={dark} />
          <path d="M71 35C84 40 86 62 74 62C69 62 68 50 68 44Z" fill={dark} />
          {/* Snout */}
          <ellipse cx="52" cy="53" rx="12" ry="9" fill={belly} />
          {/* Nose */}
          <ellipse cx="51" cy="49" rx="5" ry="3.5" fill="#1E293B" />
          {/* Mouth + Tongue */}
          <path d="M45 55C48 59 54 59 57 55" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M49 57C49 62 54 62 54 57Z" fill="#FB7185" />
          {/* Eyes */}
          <circle cx="44" cy="42" r="3" fill="#1E293B" />
          <circle cx="62" cy="42" r="3" fill="#1E293B" />
          <circle cx="45" cy="41" r="1.1" fill="#FFFFFF" />
          <circle cx="63" cy="41" r="1.1" fill="#FFFFFF" />
        </g>
      );
    }

    case 'car':
    case 'car-green': {
      const bodyColor = name === 'car-green' ? '#22C55E' : '#EF4444';
      const darkColor = name === 'car-green' ? '#15803D' : '#991B1B';
      return (
        <g>
          {/* Shadow */}
          <ellipse cx="60" cy="91" rx="46" ry="7" fill="#CBD5E1" opacity="0.6" />
          {/* Roof */}
          <path d="M30 60L42 36C45 31 50 29 58 29H75C82 29 87 33 90 40L97 60Z" fill={bodyColor} stroke={darkColor} strokeWidth="2.5" strokeLinejoin="round" />
          {/* Windows */}
          <path d="M46 37H60V56H37Z" fill="#BAE6FD" stroke={darkColor} strokeWidth="2" strokeLinejoin="round" />
          <path d="M65 37H77C81 37 84 40 86 45L89 56H65Z" fill="#BAE6FD" stroke={darkColor} strokeWidth="2" strokeLinejoin="round" />
          {/* Car Body */}
          <path d="M16 66C16 60 21 56 28 56H98C104 56 108 61 108 68V79C108 83 105 85 100 85H22C18 85 16 82 16 78Z" fill={bodyColor} stroke={darkColor} strokeWidth="2.5" strokeLinejoin="round" />
          {/* Headlight */}
          <ellipse cx="19" cy="68" rx="4" ry="6" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.5" />
          {/* Taillight */}
          <rect x="102" y="64" width="6" height="8" rx="2" fill="#FACC15" />
          {/* Wheels */}
          <circle cx="36" cy="83" r="13" fill="#1E293B" />
          <circle cx="36" cy="83" r="6" fill="#E2E8F0" />
          <circle cx="86" cy="83" r="13" fill="#1E293B" />
          <circle cx="86" cy="83" r="6" fill="#E2E8F0" />
          {/* Star accent on green car */}
          {name === 'car-green' && (
            <circle cx="62" cy="70" r="6" fill="#FACC15" stroke="#15803D" strokeWidth="1.5" />
          )}
        </g>
      );
    }

    case 'cake':
      return (
        <g>
          {/* Plate */}
          <ellipse cx="60" cy="92" rx="46" ry="12" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="2.5" />
          {/* Cake base */}
          <rect x="26" y="54" width="68" height="36" rx="8" fill="#FDE68A" stroke="#B45309" strokeWidth="2.5" />
          {/* Middle cream layer */}
          <rect x="26" y="69" width="68" height="8" fill="#FB7185" />
          {/* Top icing */}
          <path d="M24 56C24 46 96 46 96 56C96 63 89 65 84 61C79 57 74 66 67 62C60 58 55 66 48 61C41 56 35 65 29 61C26 59 24 58 24 56Z" fill="#FFFBEB" stroke="#92400E" strokeWidth="2.2" strokeLinejoin="round" />
          {/* Strawberries */}
          <g fill="#EF4444" stroke="#991B1B" strokeWidth="1.8">
            <path d="M40 46C34 38 39 32 45 34C50 32 54 39 48 46C46 49 42 49 40 46Z" />
            <path d="M58 43C52 33 58 26 64 28C70 26 75 34 68 43C66 47 60 47 58 43Z" />
            <path d="M77 47C72 39 76 34 82 36C86 34 90 40 85 47C83 49 79 49 77 47Z" />
          </g>
          {/* Leaves */}
          <path d="M42 32L45 27L48 32M61 27L64 21L67 27M79 34L82 29L85 34" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case 'cup':
    case 'cup-blue':
    case 'cup-pink': {
      const cupColor = name === 'cup-pink' ? '#EC4899' : name === 'cup-blue' ? '#38BDF8' : '#FFFFFF';
      const strokeColor = name === 'cup-pink' ? '#9D174D' : name === 'cup-blue' ? '#0369A1' : '#64748B';
      return (
        <g>
          {/* Handle */}
          <path d="M82 51C99 50 101 76 80 78" stroke={strokeColor} strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M82 51C97 50 99 75 80 78" stroke={cupColor} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          {/* Saucer */}
          <ellipse cx="56" cy="92" rx="34" ry="8" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
          {/* Cup body */}
          <path d="M26 44H86L80 82C78 89 68 92 56 92C44 92 34 89 32 82Z" fill={cupColor} stroke={strokeColor} strokeWidth="2.5" strokeLinejoin="round" />
          {/* Inside rim */}
          <ellipse cx="56" cy="44" rx="30" ry="8" fill="#FEF3C7" stroke={strokeColor} strokeWidth="2.5" />
          {/* Cute star or flower */}
          {name === 'cup-blue' ? (
            <path d="M56 59L59 66L67 66L61 71L63 79L56 74L49 79L51 71L45 66L53 66Z" fill="#FFFFFF" />
          ) : name === 'cup' ? (
            <g transform="translate(56, 68)">
              <circle cx="0" cy="-6" r="4" fill="#FB7185" />
              <circle cx="5.7" cy="-1.8" r="4" fill="#FB7185" />
              <circle cx="3.5" cy="4.8" r="4" fill="#FB7185" />
              <circle cx="-3.5" cy="4.8" r="4" fill="#FB7185" />
              <circle cx="-5.7" cy="-1.8" r="4" fill="#FB7185" />
              <circle cx="0" cy="0" r="3.2" fill="#FACC15" />
            </g>
          ) : null}
        </g>
      );
    }

    case 'cat':
      return (
        <g>
          {/* Tail */}
          <path d="M84 82C98 82 103 68 95 60" stroke="#F97316" strokeWidth="8" strokeLinecap="round" fill="none" />
          {/* Body */}
          <ellipse cx="60" cy="80" rx="23" ry="18" fill="#FB923C" stroke="#9A3412" strokeWidth="2.5" />
          <ellipse cx="58" cy="83" rx="12" ry="12" fill="#FFFFFF" />
          {/* Paws */}
          <ellipse cx="48" cy="96" rx="7" ry="5" fill="#FFFFFF" stroke="#9A3412" strokeWidth="2" />
          <ellipse cx="70" cy="96" rx="7" ry="5" fill="#FFFFFF" stroke="#9A3412" strokeWidth="2" />
          {/* Ears */}
          <path d="M35 45L32 22L50 35Z" fill="#FB923C" stroke="#9A3412" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M38 40L36 28L46 35Z" fill="#FDBA74" />
          <path d="M81 45L84 22L66 35Z" fill="#FB923C" stroke="#9A3412" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M78 40L80 28L70 35Z" fill="#FDBA74" />
          {/* Head */}
          <circle cx="58" cy="49" r="23" fill="#FB923C" stroke="#9A3412" strokeWidth="2.5" />
          {/* Forehead stripes */}
          <path d="M52 29V36M58 27V36M64 29V36" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" />
          {/* Cheek/mouth patch */}
          <ellipse cx="58" cy="57" rx="12" ry="8" fill="#FFFFFF" />
          {/* Eyes */}
          <circle cx="48" cy="47" r="3" fill="#1E293B" />
          <circle cx="68" cy="47" r="3" fill="#1E293B" />
          <circle cx="49" cy="46" r="1.1" fill="#FFFFFF" />
          <circle cx="69" cy="46" r="1.1" fill="#FFFFFF" />
          {/* Nose & smile */}
          <path d="M55 54H61L58 57Z" fill="#FB7185" />
          <path d="M52 60C55 63 58 60 58 57C58 60 61 63 64 60" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          {/* Whiskers */}
          <path d="M33 54H45M34 60L45 58M83 54H71M82 60L71 58" stroke="#9A3412" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );

    case 'bag':
    case 'bag-green':
    case 'bag-pink':
    case 'bag-yellow': {
      const main =
        name === 'bag-green' ? '#84CC16' : name === 'bag-yellow' ? '#FACC15' : '#EC4899';
      const dark =
        name === 'bag-green' ? '#3F6212' : name === 'bag-yellow' ? '#A16207' : '#9D174D';
      return (
        <g>
          {/* Straps */}
          <path d="M40 48C40 24 80 24 80 48" stroke={dark} strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M40 48C40 24 80 24 80 48" stroke={name === 'bag-green' ? '#BEF264' : name === 'bag-yellow' ? '#FDE047' : '#F472B6'} strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Bag body */}
          <path d="M26 48H94L100 94C100 97 97 100 93 100H27C23 100 20 97 20 94Z" fill={main} stroke={dark} strokeWidth="2.5" strokeLinejoin="round" />
          {/* Flap / pocket detail */}
          <path d="M26 48H94L88 64C76 70 44 70 32 64Z" fill={name === 'bag-yellow' ? '#FDE047' : name === 'bag-green' ? '#A3E635' : '#F472B6'} stroke={dark} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="60" cy="68" r="4" fill="#FFFFFF" stroke={dark} strokeWidth="2" />
        </g>
      );
    }

    case 'apple':
    case 'apple-green': {
      const main = name === 'apple-green' ? '#84CC16' : '#EF4444';
      const dark = name === 'apple-green' ? '#3F6212' : '#991B1B';
      const shine = name === 'apple-green' ? '#D9F99D' : '#FCA5A5';
      return (
        <g>
          {/* Stem */}
          <path d="M60 35C60 22 66 18 70 18" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          {/* Leaf */}
          <path d="M63 26C76 16 90 22 86 33C77 36 66 34 63 26Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" strokeLinejoin="round" />
          {/* Apple body */}
          <path d="M60 38C45 28 24 38 24 62C24 85 42 100 54 98C57 97.5 60 95 60 95C60 95 63 97.5 66 98C78 100 96 85 96 62C96 38 75 28 60 38Z" fill={main} stroke={dark} strokeWidth="2.5" strokeLinejoin="round" />
          {/* Shine */}
          <path d="M36 52C34 58 34 66 38 72" stroke={shine} strokeWidth="5" strokeLinecap="round" opacity="0.85" />
        </g>
      );
    }

    case 'can':
    case 'can-orange': {
      const isOrange = name === 'can-orange';
      return (
        <g>
          {/* Can body */}
          <rect x="34" y="24" width="52" height="72" rx="10" fill={isOrange ? '#F97316' : '#EF4444'} stroke={isOrange ? '#9A3412' : '#991B1B'} strokeWidth="2.5" />
          {/* Top metal lid */}
          <ellipse cx="60" cy="26" rx="26" ry="8" fill="#E2E8F0" stroke="#64748B" strokeWidth="2.2" />
          <ellipse cx="60" cy="25" rx="19" ry="5" fill="#CBD5E1" />
          {/* Pull tab */}
          <ellipse cx="60" cy="25" rx="6" ry="2.5" fill="#94A3B8" />
          {/* Bottom rim */}
          <path d="M34 90C34 96 86 96 86 90" stroke="#94A3B8" strokeWidth="3.5" fill="none" />
          {/* Stripe or Orange graphic */}
          {isOrange ? (
            <g>
              <rect x="35" y="42" width="50" height="36" fill="#FFEDD5" opacity="0.92" />
              <circle cx="60" cy="63" r="10" fill="#F97316" />
              <path d="M60 53L65 48" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
            </g>
          ) : (
            <path d="M36 58C50 48 70 68 84 58V70C70 80 50 60 36 70Z" fill="#FFFFFF" opacity="0.9" />
          )}
        </g>
      );
    }

    case 'door':
      return (
        <g>
          {/* Frame */}
          <rect x="28" y="16" width="64" height="88" rx="4" fill="#92400E" stroke="#78350F" strokeWidth="2.5" />
          {/* Door panel */}
          <rect x="34" y="22" width="52" height="78" fill="#B45309" stroke="#78350F" strokeWidth="2" />
          {/* Windows */}
          <rect x="42" y="30" width="16" height="20" rx="2" fill="#BAE6FD" stroke="#78350F" strokeWidth="2" />
          <rect x="62" y="30" width="16" height="20" rx="2" fill="#BAE6FD" stroke="#78350F" strokeWidth="2" />
          {/* Bottom panels */}
          <rect x="42" y="60" width="36" height="30" rx="2" fill="#D97706" stroke="#78350F" strokeWidth="2" />
          {/* Knob */}
          <circle cx="79" cy="62" r="4" fill="#FACC15" stroke="#854D0E" strokeWidth="1.5" />
          {/* Floor mat */}
          <rect x="22" y="99" width="76" height="7" rx="3" fill="#CBD5E1" />
        </g>
      );

    case 'desk':
    case 'desk-red': {
      const top = name === 'desk-red' ? '#EF4444' : '#D97706';
      const side = name === 'desk-red' ? '#B91C1C' : '#B45309';
      const dark = name === 'desk-red' ? '#7F1D1D' : '#78350F';
      return (
        <g>
          {/* Legs */}
          <rect x="24" y="54" width="10" height="44" rx="2" fill={side} stroke={dark} strokeWidth="2" />
          <rect x="86" y="54" width="10" height="44" rx="2" fill={side} stroke={dark} strokeWidth="2" />
          {/* Drawer unit */}
          <rect x="30" y="54" width="60" height="28" fill={top} stroke={dark} strokeWidth="2" />
          <line x1="30" y1="68" x2="90" y2="68" stroke={dark} strokeWidth="2" />
          <circle cx="60" cy="61" r="2.8" fill="#FDE68A" />
          <circle cx="60" cy="75" r="2.8" fill="#FDE68A" />
          {/* Desk top */}
          <path d="M14 52L28 36H92L106 52Z" fill={top} stroke={dark} strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="14" y="50" width="92" height="8" rx="2" fill={side} stroke={dark} strokeWidth="2" />
        </g>
      );
    }

    case 'milk':
      return (
        <g>
          {/* Carton */}
          <path d="M24 38L40 22H68L74 38V92H24Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M24 38H74V60H24Z" fill="#38BDF8" />
          <path d="M40 22H68L74 38H24Z" fill="#0284C7" stroke="#0369A1" strokeWidth="2" strokeLinejoin="round" />
          <rect x="30" y="68" width="38" height="14" rx="3" fill="#E0F2FE" />
          {/* Glass */}
          <path d="M74 58H100L96 94C95 97 79 97 78 94Z" fill="#E0F2FE" stroke="#64748B" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M76 68H98L95 93C94 95 80 95 79 93Z" fill="#FFFFFF" />
          <ellipse cx="87" cy="68" rx="11" ry="3.5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
        </g>
      );

    case 'chips':
      return (
        <g>
          {/* Fries sticking out */}
          <g fill="#FACC15" stroke="#B45309" strokeWidth="2" strokeLinejoin="round">
            <rect x="34" y="24" width="10" height="40" rx="3" transform="rotate(-10 34 24)" />
            <rect x="46" y="18" width="10" height="44" rx="3" transform="rotate(-4 46 18)" />
            <rect x="59" y="20" width="10" height="42" rx="3" transform="rotate(3 59 20)" />
            <rect x="72" y="26" width="10" height="38" rx="3" transform="rotate(10 72 26)" />
          </g>
          {/* Red carton */}
          <path d="M26 52C44 62 76 62 94 52L86 98H34Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" strokeLinejoin="round" />
          {/* White smile stripe */}
          <path d="M40 74C52 82 68 82 80 74" stroke="#FDE047" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
      );

    case 'fish':
      return (
        <g>
          {/* Plate */}
          <ellipse cx="60" cy="70" rx="46" ry="26" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
          {/* Tail */}
          <path d="M88 68L104 52V84Z" fill="#F97316" stroke="#9A3412" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Body */}
          <path d="M20 68C32 45 72 45 92 68C72 91 32 91 20 68Z" fill="#FB923C" stroke="#9A3412" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Fin */}
          <path d="M48 48C56 36 68 38 72 50" fill="#F97316" stroke="#9A3412" strokeWidth="2" />
          {/* Gill & scales */}
          <path d="M42 54C47 64 47 72 42 82" stroke="#9A3412" strokeWidth="2.2" fill="none" />
          <path d="M55 62C60 66 60 72 55 76M67 62C72 66 72 72 67 76" stroke="#C2410C" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Eye */}
          <circle cx="32" cy="64" r="3.5" fill="#1E293B" />
          <circle cx="33" cy="63" r="1.2" fill="#FFFFFF" />
        </g>
      );

    case 'pen':
      return (
        <g transform="rotate(35 60 60)">
          {/* Nib */}
          <path d="M53 24L60 8L67 24Z" fill="#E2E8F0" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="60" cy="18" r="1.8" fill="#1E293B" />
          {/* Barrel */}
          <rect x="52" y="24" width="16" height="62" rx="3" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
          {/* Cap bottom */}
          <rect x="52" y="86" width="16" height="14" rx="5" fill="#991B1B" />
          {/* Clip */}
          <path d="M68 42H73V68H68" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      );

    case 'pencil':
      return (
        <g transform="rotate(38 60 60)">
          {/* Eraser */}
          <rect x="51" y="12" width="18" height="12" rx="4" fill="#FB7185" stroke="#9F1239" strokeWidth="2" />
          {/* Metal ferrule */}
          <rect x="51" y="22" width="18" height="8" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
          {/* Body */}
          <rect x="51" y="30" width="18" height="54" fill="#FACC15" stroke="#B45309" strokeWidth="2.2" />
          <line x1="57" y1="30" x2="57" y2="84" stroke="#EAB308" strokeWidth="2" />
          {/* Wood tip */}
          <path d="M51 84L60 105L69 84Z" fill="#FDE68A" stroke="#92400E" strokeWidth="2" strokeLinejoin="round" />
          {/* Lead */}
          <path d="M57 98L60 105L63 98Z" fill="#1E293B" />
        </g>
      );

    case 'bell':
    case 'bell-yellow': {
      const main = name === 'bell-yellow' ? '#FACC15' : '#EF4444';
      const dark = name === 'bell-yellow' ? '#A16207' : '#991B1B';
      const highlight = name === 'bell-yellow' ? '#FEF08A' : '#FCA5A5';
      return (
        <g>
          {/* Top handle loop */}
          <circle cx="60" cy="24" r="9" fill="none" stroke={dark} strokeWidth="5" />
          <circle cx="60" cy="24" r="9" fill="none" stroke={main} strokeWidth="2.5" />
          {/* Clapper */}
          <circle cx="60" cy="92" r="10" fill={dark} />
          {/* Bell body */}
          <path d="M60 28C40 28 32 45 32 68C32 76 20 82 20 88H100C100 82 88 76 88 68C88 45 80 28 60 28Z" fill={main} stroke={dark} strokeWidth="2.5" strokeLinejoin="round" />
          {/* Shine */}
          <path d="M44 44C40 52 40 66 38 72" stroke={highlight} strokeWidth="4.5" strokeLinecap="round" />
        </g>
      );
    }

    case 'garden':
      return (
        <g>
          {/* Sky backdrop */}
          <rect x="12" y="18" width="96" height="84" rx="16" fill="#E0F2FE" />
          {/* Grass */}
          <path d="M12 68Q60 56 108 68V86C108 95 101 102 92 102H28C19 102 12 95 12 86Z" fill="#86EFAC" />
          {/* Fence */}
          <g fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8">
            <rect x="20" y="48" width="10" height="26" rx="2" />
            <rect x="36" y="48" width="10" height="26" rx="2" />
            <rect x="52" y="48" width="10" height="26" rx="2" />
            <rect x="68" y="48" width="10" height="26" rx="2" />
            <rect x="84" y="48" width="10" height="26" rx="2" />
          </g>
          {/* Trees/bushes */}
          <circle cx="28" cy="40" r="14" fill="#22C55E" />
          <circle cx="92" cy="40" r="14" fill="#22C55E" />
          {/* Flowers */}
          {[32, 50, 68, 86].map((x, idx) => (
            <g key={x} transform={`translate(${x}, ${idx % 2 === 0 ? 82 : 76})`}>
              <line x1="0" y1="2" x2="0" y2="14" stroke="#15803D" strokeWidth="2.5" />
              <circle cx="0" cy="0" r="6" fill={idx % 2 === 0 ? '#F43F5E' : '#F59E0B'} />
              <circle cx="0" cy="0" r="2.5" fill="#FEF08A" />
            </g>
          ))}
        </g>
      );

    case 'gate':
      return (
        <g>
          {/* Posts */}
          <rect x="18" y="34" width="12" height="68" rx="3" fill="#CBD5E1" stroke="#64748B" strokeWidth="2.5" />
          <rect x="90" y="34" width="12" height="68" rx="3" fill="#CBD5E1" stroke="#64748B" strokeWidth="2.5" />
          {/* Arch gate left */}
          <path d="M30 42C42 30 56 30 58 42V96H30Z" fill="#FFFFFF" stroke="#475569" strokeWidth="2.5" />
          <line x1="40" y1="35" x2="40" y2="96" stroke="#64748B" strokeWidth="2.2" />
          <line x1="50" y1="34" x2="50" y2="96" stroke="#64748B" strokeWidth="2.2" />
          {/* Arch gate right */}
          <path d="M62 42C64 30 78 30 90 42V96H62Z" fill="#FFFFFF" stroke="#475569" strokeWidth="2.5" />
          <line x1="70" y1="34" x2="70" y2="96" stroke="#64748B" strokeWidth="2.2" />
          <line x1="80" y1="35" x2="80" y2="96" stroke="#64748B" strokeWidth="2.2" />
          {/* Flowers climbing */}
          <circle cx="24" cy="48" r="5" fill="#FB7185" />
          <circle cx="96" cy="48" r="5" fill="#FB7185" />
          <circle cx="60" cy="68" r="3.5" fill="#94A3B8" />
        </g>
      );

    case 'girl':
      return (
        <g>
          {/* Hair back */}
          <path d="M32 52C28 24 92 24 88 52C92 66 86 76 78 76H42C34 76 28 66 32 52Z" fill="#78350F" />
          {/* Dress */}
          <path d="M40 76H80L88 102H32Z" fill="#84CC16" stroke="#3F6212" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Neck */}
          <rect x="54" y="68" width="12" height="10" fill="#FDE6C4" />
          {/* Face */}
          <circle cx="60" cy="52" r="22" fill="#FDE6C4" stroke="#C28E63" strokeWidth="2" />
          {/* Bangs */}
          <path d="M38 46C42 30 78 30 82 46C72 39 50 39 38 46Z" fill="#78350F" />
          {/* Eyes */}
          <circle cx="51" cy="52" r="2.8" fill="#1E293B" />
          <circle cx="69" cy="52" r="2.8" fill="#1E293B" />
          {/* Cheeks */}
          <circle cx="45" cy="59" r="3.5" fill="#FDA4AF" opacity="0.65" />
          <circle cx="75" cy="59" r="3.5" fill="#FDA4AF" opacity="0.65" />
          {/* Smile */}
          <path d="M53 62C56 66 64 66 67 62" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Bow */}
          <path d="M75 30L86 24L84 36Z" fill="#EF4444" />
        </g>
      );

    case 'goat':
      return (
        <g>
          {/* Legs */}
          <path d="M42 80V100M52 80V100M76 80V100M86 80V100" stroke="#A8A29E" strokeWidth="5" strokeLinecap="round" />
          {/* Body */}
          <ellipse cx="64" cy="70" rx="28" ry="18" fill="#F5F5F4" stroke="#78716C" strokeWidth="2.5" />
          {/* Tail */}
          <path d="M90 62L98 54" stroke="#78716C" strokeWidth="5" strokeLinecap="round" />
          {/* Head */}
          <path d="M26 42L44 36L48 64L30 62C22 60 20 48 26 42Z" fill="#F5F5F4" stroke="#78716C" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Horns */}
          <path d="M38 38C36 24 44 18 49 22" stroke="#78350F" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M44 36C46 24 54 20 57 26" stroke="#78350F" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Ear */}
          <ellipse cx="48" cy="46" rx="8" ry="3.5" fill="#D6D3D1" stroke="#78716C" strokeWidth="1.8" />
          {/* Beard */}
          <path d="M28 62L25 71L33 65" fill="#D6D3D1" stroke="#78716C" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Collar bell */}
          <path d="M44 62L52 68" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="51" cy="71" r="3.5" fill="#FACC15" />
          {/* Eye */}
          <circle cx="34" cy="47" r="2.6" fill="#1E293B" />
        </g>
      );

    case 'hair':
      return (
        <g>
          {/* Shoulders */}
          <path d="M30 102C34 86 86 86 90 102" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
          {/* Face */}
          <circle cx="60" cy="60" r="24" fill="#FDE6C4" stroke="#C28E63" strokeWidth="2" />
          {/* Luscious brown hair highlighted */}
          <path d="M26 58C24 22 96 22 94 58C94 40 72 34 60 40C48 34 26 40 26 58Z" fill="#78350F" stroke="#451A03" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M32 48C38 26 82 26 88 48" stroke="#B45309" strokeWidth="3" strokeLinecap="round" fill="none" />
          {/* Eyes & smile */}
          <circle cx="51" cy="60" r="2.5" fill="#1E293B" />
          <circle cx="69" cy="60" r="2.5" fill="#1E293B" />
          <path d="M53 70C57 74 63 74 67 70" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Arrow pointing to hair */}
          <path d="M84 22L74 30" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
          <circle cx="88" cy="19" r="3" fill="#EF4444" />
        </g>
      );

    case 'hand':
      return (
        <g>
          <path d="M40 94L40 62C40 56 32 52 26 56C22 59 24 66 30 70L36 74" fill="#FDE6C4" stroke="#C28E63" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M38 64V34C38 26 48 26 48 34V58M48 58V24C48 16 59 16 59 24V56M59 56V26C59 18 70 18 70 26V58M70 58V38C70 30 80 30 80 38V74C80 92 68 100 54 100C44 100 38 92 38 82" fill="#FDE6C4" stroke="#C28E63" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'head':
      return (
        <g>
          <path d="M32 104C36 88 84 88 88 104" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
          <rect x="53" y="76" width="14" height="14" fill="#FDE6C4" />
          <circle cx="60" cy="54" r="28" fill="#FDE6C4" stroke="#C28E63" strokeWidth="2.5" />
          <path d="M32 50C32 22 88 22 88 50C80 40 40 40 32 50Z" fill="#92400E" />
          <circle cx="49" cy="55" r="3" fill="#1E293B" />
          <circle cx="71" cy="55" r="3" fill="#1E293B" />
          <circle cx="43" cy="63" r="4" fill="#FDA4AF" opacity="0.6" />
          <circle cx="77" cy="63" r="4" fill="#FDA4AF" opacity="0.6" />
          <path d="M52 67C56 71 64 71 68 67" stroke="#9A3412" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </g>
      );

    case 'horse':
      return (
        <g>
          {/* Rocking runner */}
          <path d="M22 92Q60 108 98 92" stroke="#B45309" strokeWidth="6" strokeLinecap="round" fill="none" />
          {/* Legs */}
          <path d="M40 72L36 94M80 72L84 94" stroke="#D97706" strokeWidth="8" strokeLinecap="round" />
          {/* Body */}
          <ellipse cx="62" cy="68" rx="26" ry="15" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" />
          {/* Saddle */}
          <path d="M50 54C56 62 68 62 74 54" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          {/* Neck & head */}
          <path d="M38 64L30 32L48 28L52 62Z" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M32 30L16 40C14 44 18 49 24 48L42 40Z" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Mane */}
          <path d="M48 26C56 32 58 46 54 54" stroke="#B45309" strokeWidth="7" strokeLinecap="round" fill="none" />
          {/* Tail */}
          <path d="M88 64C100 66 102 80 96 86" stroke="#B45309" strokeWidth="7" strokeLinecap="round" fill="none" />
          {/* Ear & eye */}
          <path d="M34 29L36 19L42 28" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
          <circle cx="33" cy="36" r="2.6" fill="#1E293B" />
        </g>
      );

    case 'ball':
      return (
        <g>
          <circle cx="60" cy="60" r="38" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
          <polygon points="60,42 75,53 69,71 51,71 45,53" fill="#1E293B" />
          <path d="M60 42V22M75 53L94 47M69 71L81 88M51 71L39 88M45 53L26 47" stroke="#1E293B" strokeWidth="3" />
          <path d="M46 25L60 22L74 25M94 47L96 63M81 88L65 96M39 88L55 96M26 47L24 63" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'bike':
      return (
        <g>
          {/* Wheels */}
          <circle cx="30" cy="76" r="20" fill="none" stroke="#1E293B" strokeWidth="5" />
          <circle cx="30" cy="76" r="4" fill="#64748B" />
          <circle cx="90" cy="76" r="20" fill="none" stroke="#1E293B" strokeWidth="5" />
          <circle cx="90" cy="76" r="4" fill="#64748B" />
          {/* Frame */}
          <path d="M30 76L50 50H78L90 76M30 76H58L78 50M50 50L58 76" stroke="#EF4444" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* Seat */}
          <path d="M42 46H58" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
          {/* Handlebar */}
          <path d="M78 50L74 36H84" stroke="#64748B" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* Pedal */}
          <circle cx="58" cy="76" r="6" fill="#CBD5E1" stroke="#334155" strokeWidth="2" />
        </g>
      );

    case 'book':
      return (
        <g>
          {/* Back cover */}
          <rect x="28" y="20" width="64" height="80" rx="6" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2.5" />
          {/* Pages edge */}
          <rect x="34" y="88" width="54" height="8" rx="2" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
          {/* Front cover highlight */}
          <rect x="28" y="20" width="12" height="80" rx="4" fill="#0369A1" />
          {/* Label on cover */}
          <rect x="46" y="34" width="38" height="26" rx="4" fill="#E0F2FE" />
          <path d="M53 43H77M53 51H69" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <circle cx="65" cy="73" r="6" fill="#FACC15" />
        </g>
      );

    case 'boy-bill':
      return (
        <g>
          <path d="M32 104C36 82 84 82 88 104" fill="#0284C7" stroke="#0369A1" strokeWidth="2.5" />
          <circle cx="60" cy="52" r="24" fill="#FDE6C4" stroke="#C28E63" strokeWidth="2" />
          <path d="M35 46C38 22 82 22 85 46C74 36 48 36 35 46Z" fill="#1E293B" />
          <circle cx="51" cy="52" r="2.8" fill="#1E293B" />
          <circle cx="69" cy="52" r="2.8" fill="#1E293B" />
          <path d="M52 62C56 67 64 67 68 62" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Waving hand */}
          <circle cx="96" cy="64" r="9" fill="#FDE6C4" stroke="#C28E63" strokeWidth="2" />
        </g>
      );

    case 'boy-chips':
      return (
        <g>
          {/* Chips box */}
          <g transform="translate(4, 34) scale(0.55)">
            <rect x="26" y="20" width="12" height="36" rx="3" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
            <rect x="40" y="14" width="12" height="42" rx="3" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
            <rect x="54" y="20" width="12" height="36" rx="3" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
            <path d="M18 44H74L68 96H24Z" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
          </g>
          {/* Boy */}
          <path d="M54 102C56 80 98 80 100 102" fill="#2563EB" stroke="#1E40AF" strokeWidth="2" />
          <circle cx="77" cy="52" r="20" fill="#FDE6C4" stroke="#C28E63" strokeWidth="2" />
          <path d="M56 47C58 26 96 26 98 47C88 38 68 38 56 47Z" fill="#78350F" />
          <circle cx="70" cy="52" r="2.5" fill="#1E293B" />
          <circle cx="84" cy="52" r="2.5" fill="#1E293B" />
          <path d="M71 61C74 65 80 65 83 61" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Thumbs up */}
          <rect x="46" y="70" width="10" height="14" rx="4" fill="#FDE6C4" stroke="#C28E63" strokeWidth="2" />
          <rect x="49" y="60" width="5" height="12" rx="2.5" fill="#FDE6C4" stroke="#C28E63" strokeWidth="1.8" />
        </g>
      );

    case 'boy-car':
      return (
        <g>
          <path d="M22 104C26 82 68 82 72 104" fill="#FB7185" stroke="#BE123C" strokeWidth="2" />
          <circle cx="47" cy="52" r="20" fill="#FDE6C4" stroke="#C28E63" strokeWidth="2" />
          <path d="M26 48C26 24 68 24 68 48C60 36 34 36 26 48Z" fill="#F59E0B" />
          <circle cx="40" cy="52" r="2.5" fill="#1E293B" />
          <circle cx="54" cy="52" r="2.5" fill="#1E293B" />
          <path d="M41 61C44 65 50 65 53 61" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Tiny green car held in hand */}
          <g transform="translate(66, 54) scale(0.45)">
            <path d="M22 52L34 30H78L90 52Z" fill="#22C55E" stroke="#15803D" strokeWidth="3" />
            <rect x="10" y="50" width="90" height="28" rx="8" fill="#22C55E" stroke="#15803D" strokeWidth="3" />
            <circle cx="30" cy="78" r="12" fill="#1E293B" />
            <circle cx="80" cy="78" r="12" fill="#1E293B" />
          </g>
        </g>
      );

    case 'boy-red-bell':
      return (
        <g>
          {/* Thought bubble with red bell */}
          <ellipse cx="78" cy="36" rx="28" ry="22" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="52" cy="52" r="4" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />
          <g transform="translate(57, 16) scale(0.35)">
            <circle cx="60" cy="92" r="10" fill="#991B1B" />
            <path d="M60 28C40 28 32 45 32 68C32 76 20 82 20 88H100C100 82 88 76 88 68C88 45 80 28 60 28Z" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
          </g>
          {/* Boy */}
          <path d="M18 104C22 84 62 84 66 104" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
          <circle cx="42" cy="64" r="18" fill="#FDE6C4" stroke="#C28E63" strokeWidth="2" />
          <path d="M23 60C24 38 60 38 61 60C52 50 32 50 23 60Z" fill="#1E293B" />
          <circle cx="35" cy="64" r="2.2" fill="#1E293B" />
          <circle cx="49" cy="64" r="2.2" fill="#1E293B" />
          <path d="M37 72C40 75 44 75 47 72" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      );

    case 'child-touch-hand':
      return (
        <g>
          {/* Torso */}
          <path d="M38 104V72H82V104Z" fill="#F97316" stroke="#9A3412" strokeWidth="2" />
          {/* Head */}
          <circle cx="60" cy="48" r="20" fill="#FDE6C4" stroke="#C28E63" strokeWidth="2" />
          <path d="M40 44C42 26 78 26 80 44C72 36 48 36 40 44Z" fill="#78350F" />
          <circle cx="53" cy="48" r="2.4" fill="#1E293B" />
          <circle cx="67" cy="48" r="2.4" fill="#1E293B" />
          <path d="M54 57C58 60 62 60 66 57" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Outstretched hand & pointer arrow */}
          <rect x="44" y="76" width="28" height="10" rx="5" fill="#FDE6C4" stroke="#C28E63" strokeWidth="2" />
          <path d="M18 68L42 80" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="46" cy="81" r="5" fill="#FDE6C4" stroke="#C28E63" strokeWidth="2" />
        </g>
      );

    case 'girl-apple':
      return (
        <g>
          <path d="M34 104C38 80 82 80 86 104" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
          <circle cx="60" cy="48" r="21" fill="#FDE6C4" stroke="#C28E63" strokeWidth="2" />
          <path d="M34 48C32 24 88 24 86 48C78 36 42 36 34 48Z" fill="#78350F" />
          <circle cx="52" cy="49" r="2.5" fill="#1E293B" />
          <circle cx="68" cy="49" r="2.5" fill="#1E293B" />
          <path d="M53 58C57 62 63 62 67 58" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Red apple held */}
          <g transform="translate(20, 56) scale(0.32)">
            <path d="M60 35C60 22 66 18 70 18" stroke="#78350F" strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d="M60 38C45 28 24 38 24 62C24 85 42 100 54 98C57 97.5 60 95 60 95C60 95 63 97.5 66 98C78 100 96 85 96 62C96 38 75 28 60 38Z" fill="#EF4444" stroke="#991B1B" strokeWidth="4" />
          </g>
        </g>
      );
  }
}
