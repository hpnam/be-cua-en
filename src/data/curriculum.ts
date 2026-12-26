import {
  ListeningMatchItem,
  ListeningMatchPicture,
  ListeningNumberGroup,
  ListeningTickItem,
  ReadingCircleItem,
  ReadingLetterItem,
  ReadingMatchPicture,
  ReadingMatchWord,
  ReadingTickCrossItem,
  SpeakingQuestion,
  SpeakingWordItem,
  UnitData,
  VocabItem,
  WritingMissingItem,
} from '../types/curriculum';

export const UNITS_DATA: UnitData[] = [
  {
    id: 1,
    title: 'Unit 1: In the school playground',
    viTitle: 'Ở sân chơi trường học',
    topicNote: 'Chào hỏi, giới thiệu tên và chào tạm biệt.',
    patterns: [
      { en: "Hi, I'm Bill.", vi: 'Chào bạn, mình là Bill.' },
      { en: 'Bye, Bill.', vi: 'Tạm biệt Bill nhé.' },
    ],
    words: [
      {
        id: 'u1-bill',
        word: 'Bill',
        meaning: 'Bạn Bill',
        illustration: 'boy-bill',
        sentence: "Hi, I'm Bill.",
        sentenceMeaning: 'Chào bạn, mình là Bill.',
      },
      {
        id: 'u1-ball',
        word: 'Ball',
        meaning: 'Quả bóng (từ trong bài tập)',
        illustration: 'ball',
        sentence: 'It is a ball.',
        sentenceMeaning: 'Đây là một quả bóng.',
      },
      {
        id: 'u1-bike',
        word: 'Bike',
        meaning: 'Xe đạp (từ trong bài tập)',
        illustration: 'bike',
        sentence: 'This is a bike.',
        sentenceMeaning: 'Đây là một chiếc xe đạp.',
      },
      {
        id: 'u1-book',
        word: 'Book',
        meaning: 'Quyển sách (từ trong bài tập)',
        illustration: 'book',
        sentence: 'This is a book.',
        sentenceMeaning: 'Đây là một quyển sách.',
      },
    ],
  },
  {
    id: 2,
    title: 'Unit 2: In the dining room',
    viTitle: 'Trong phòng ăn',
    patterns: [{ en: 'I have a car / cake / cup / cat.', vi: 'Tôi có một ...' }],
    words: [
      { id: 'u2-car', word: 'Car', meaning: 'Xe ô tô', illustration: 'car', sentence: 'I have a car.', sentenceMeaning: 'Tôi có một chiếc xe ô tô.' },
      { id: 'u2-cake', word: 'Cake', meaning: 'Bánh ngọt', illustration: 'cake', sentence: 'I have a cake.', sentenceMeaning: 'Tôi có một chiếc bánh ngọt.' },
      { id: 'u2-cup', word: 'Cup', meaning: 'Cái cốc', illustration: 'cup', sentence: 'I have a cup.', sentenceMeaning: 'Tôi có một cái cốc.' },
      { id: 'u2-cat', word: 'Cat', meaning: 'Con mèo', illustration: 'cat', sentence: 'I have a cat.', sentenceMeaning: 'Tôi có một con mèo.' },
    ],
  },
  {
    id: 3,
    title: 'Unit 3: At the street market',
    viTitle: 'Ở khu chợ đường phố',
    patterns: [{ en: 'This is my bag / hat / apple / can.', vi: 'Đây là ... của tôi.' }],
    words: [
      { id: 'u3-bag', word: 'Bag', meaning: 'Cái túi', illustration: 'bag-yellow', sentence: 'This is my bag.', sentenceMeaning: 'Đây là cái túi của tôi.' },
      { id: 'u3-hat', word: 'Hat', meaning: 'Cái nón', illustration: 'hat', sentence: 'This is my hat.', sentenceMeaning: 'Đây là cái nón của tôi.' },
      { id: 'u3-apple', word: 'Apple', meaning: 'Quả táo', illustration: 'apple', sentence: 'This is my apple.', sentenceMeaning: 'Đây là quả táo của tôi.' },
      { id: 'u3-can', word: 'Can', meaning: 'Cái lon', illustration: 'can', sentence: 'This is my can.', sentenceMeaning: 'Đây là cái lon của tôi.' },
    ],
  },
  {
    id: 4,
    title: 'Unit 4: In the bedroom',
    viTitle: 'Trong phòng ngủ',
    patterns: [{ en: 'This is a dog / duck / door / desk.', vi: 'Đây là một ...' }],
    words: [
      { id: 'u4-dog', word: 'Dog', meaning: 'Con chó', illustration: 'dog', sentence: 'This is a dog.', sentenceMeaning: 'Đây là một con chó.' },
      { id: 'u4-duck', word: 'Duck', meaning: 'Con vịt', illustration: 'duck', sentence: 'This is a duck.', sentenceMeaning: 'Đây là một con vịt.' },
      { id: 'u4-door', word: 'Door', meaning: 'Cái cửa', illustration: 'door', sentence: 'This is a door.', sentenceMeaning: 'Đây là một cái cửa.' },
      { id: 'u4-desk', word: 'Desk', meaning: 'Cái bàn', illustration: 'desk', sentence: 'This is a desk.', sentenceMeaning: 'Đây là một cái bàn.' },
    ],
  },
  {
    id: 5,
    title: 'Unit 5: At the fish and chip shop',
    viTitle: 'Ở quán cá và khoai tây chiên',
    patterns: [{ en: 'I like milk / chips / fish / chicken.', vi: 'Tôi thích ...' }],
    words: [
      { id: 'u5-milk', word: 'Milk', meaning: 'Sữa', illustration: 'milk', sentence: 'I like milk.', sentenceMeaning: 'Tôi thích sữa.' },
      { id: 'u5-chips', word: 'Chips', meaning: 'Khoai tây chiên', illustration: 'chips', sentence: 'I like chips.', sentenceMeaning: 'Tôi thích khoai tây chiên.' },
      { id: 'u5-fish', word: 'Fish', meaning: 'Cá', illustration: 'fish', sentence: 'I like fish.', sentenceMeaning: 'Tôi thích cá.' },
      { id: 'u5-chicken', word: 'Chicken', meaning: 'Thịt gà / con gà', illustration: 'chicken', sentence: 'I like chicken.', sentenceMeaning: 'Tôi thích thịt gà.' },
    ],
  },
  {
    id: 6,
    title: 'Unit 6: In the classroom',
    viTitle: 'Trong lớp học',
    patterns: [{ en: "It's a red pen / pencil / desk / bell.", vi: 'Đó là một ... màu đỏ.' }],
    words: [
      { id: 'u6-pen', word: 'Pen', meaning: 'Viết mực', illustration: 'pen', sentence: "It's a red pen.", sentenceMeaning: 'Đó là một cây bút mực màu đỏ.' },
      { id: 'u6-pencil', word: 'Pencil', meaning: 'Viết chì', illustration: 'pencil', sentence: "It's a red pencil.", sentenceMeaning: 'Đó là một cây bút chì màu đỏ.' },
      { id: 'u6-desk', word: 'Desk', meaning: 'Bàn học', illustration: 'desk-red', sentence: "It's a red desk.", sentenceMeaning: 'Đó là một cái bàn học màu đỏ.' },
      { id: 'u6-bell', word: 'Bell', meaning: 'Cái chuông', illustration: 'bell', sentence: "It's a red bell.", sentenceMeaning: 'Đó là một cái chuông màu đỏ.' },
    ],
  },
  {
    id: 7,
    title: 'Unit 7: In the garden',
    viTitle: 'Trong khu vườn',
    patterns: [{ en: "There's a garden / gate / girl / goat.", vi: 'Có một ...' }],
    words: [
      { id: 'u7-garden', word: 'Garden', meaning: 'Khu vườn', illustration: 'garden', sentence: "There's a garden.", sentenceMeaning: 'Có một khu vườn.' },
      { id: 'u7-gate', word: 'Gate', meaning: 'Cái cổng', illustration: 'gate', sentence: "There's a gate.", sentenceMeaning: 'Có một cái cổng.' },
      { id: 'u7-girl', word: 'Girl', meaning: 'Cô gái', illustration: 'girl', sentence: "There's a girl.", sentenceMeaning: 'Có một cô gái.' },
      { id: 'u7-goat', word: 'Goat', meaning: 'Con dê', illustration: 'goat', sentence: "There's a goat.", sentenceMeaning: 'Có một con dê.' },
    ],
  },
  {
    id: 8,
    title: 'Unit 8: In the park',
    viTitle: 'Trong công viên',
    patterns: [{ en: 'Touch your hair / hand / head / horse.', vi: 'Chạm vào ... của bạn.' }],
    words: [
      { id: 'u8-hair', word: 'Hair', meaning: 'Tóc', illustration: 'hair', sentence: 'Touch your hair.', sentenceMeaning: 'Chạm vào tóc của bạn.' },
      { id: 'u8-hand', word: 'Hand', meaning: 'Bàn tay', illustration: 'hand', sentence: 'Touch your hand.', sentenceMeaning: 'Chạm vào bàn tay của bạn.' },
      { id: 'u8-head', word: 'Head', meaning: 'Cái đầu', illustration: 'head', sentence: 'Touch your head.', sentenceMeaning: 'Chạm vào đầu của bạn.' },
      { id: 'u8-horse', word: 'Horse', meaning: 'Con ngựa', illustration: 'horse', sentence: 'Touch your horse.', sentenceMeaning: 'Chạm vào con ngựa của bạn.' },
    ],
  },
];

export const ALL_VOCAB: VocabItem[] = UNITS_DATA.flatMap((u) => u.words);

// SPEAKING
export const SPEAKING_WARMUP_WORDS: SpeakingWordItem[] = [
  { id: 'sw-1', word: 'Chicken', meaning: 'Con gà', illustration: 'chicken' },
  { id: 'sw-2', word: 'duck', meaning: 'Con vịt', illustration: 'duck' },
  { id: 'sw-3', word: 'hat', meaning: 'Cái nón', illustration: 'hat' },
  { id: 'sw-4', word: 'dog', meaning: 'Con chó', illustration: 'dog' },
  { id: 'sw-5', word: 'pencil', meaning: 'Bút chì', illustration: 'pencil' },
  { id: 'sw-6', word: 'chips', meaning: 'Khoai tây chiên', illustration: 'chips' },
  { id: 'sw-7', word: 'car', meaning: 'Xe ô tô', illustration: 'car' },
  { id: 'sw-8', word: 'bike', meaning: 'Xe đạp', illustration: 'bike' },
  { id: 'sw-9', word: 'hand', meaning: 'Bàn tay', illustration: 'hand' },
  { id: 'sw-10', word: 'garden', meaning: 'Khu vườn', illustration: 'garden' },
];

export const SPEAKING_TASK7_ITEMS: SpeakingWordItem[] = [
  { id: 't7-1', word: 'Chicken', meaning: 'Con gà', illustration: 'chicken' },
  { id: 't7-2', word: 'duck', meaning: 'Con vịt', illustration: 'duck' },
  { id: 't7-3', word: 'hat', meaning: 'Cái nón', illustration: 'hat' },
  { id: 't7-4', word: 'dog', meaning: 'Con chó', illustration: 'dog' },
];

export const SPEAKING_TASK8_QUESTIONS: SpeakingQuestion[] = [
  {
    id: 't8-1',
    number: 1,
    question: "What's this?",
    questionVi: 'Đây là cái gì?',
    sampleAnswers: ["It's a hat.", "It's a red hat."],
    acceptedKeywords: ['hat', 'red hat'],
    sampleVi: 'Đây là một cái nón (màu đỏ).',
    illustration: 'hat',
  },
  {
    id: 't8-2',
    number: 2,
    question: 'What color is it?',
    questionVi: 'Nó màu gì?',
    sampleAnswers: ["It's red.", 'Red.'],
    acceptedKeywords: ['red'],
    sampleVi: 'Nó màu đỏ.',
    illustration: 'hat-color-red',
  },
  {
    id: 't8-3',
    number: 3,
    question: 'Is it a dog?',
    questionVi: 'Đây có phải là con chó không?',
    sampleAnswers: ['Yes, it is.'],
    acceptedKeywords: ['yes', 'dog'],
    sampleVi: 'Đúng rồi, phải.',
    illustration: 'dog',
  },
  {
    id: 't8-4',
    number: 4,
    question: 'Do you like chips?',
    questionVi: 'Con có thích khoai tây chiên không?',
    sampleAnswers: ['Yes, I do.'],
    acceptedKeywords: ['yes', 'chips', 'like'],
    sampleVi: 'Có, con thích.',
    illustration: 'boy-chips',
  },
];

// LISTENING
export const LISTENING_Q1_ITEMS: ListeningTickItem[] = [
  {
    id: 'lq1-1',
    number: 1,
    audioText: 'I have a cake.',
    correctLabel: 'b',
    options: [
      { label: 'a', word: 'pencil', meaning: 'bút chì', illustration: 'pencil' },
      { label: 'b', word: 'cake', meaning: 'bánh ngọt', illustration: 'cake' },
    ],
  },
  {
    id: 'lq1-2',
    number: 2,
    audioText: 'I like fish.',
    correctLabel: 'a',
    options: [
      { label: 'a', word: 'fish', meaning: 'cá', illustration: 'fish' },
      { label: 'b', word: 'car', meaning: 'xe ô tô', illustration: 'car' },
    ],
  },
  {
    id: 'lq1-3',
    number: 3,
    audioText: 'This is a bike.',
    correctLabel: 'b',
    options: [
      { label: 'a', word: 'ball', meaning: 'quả bóng', illustration: 'ball' },
      { label: 'b', word: 'bike', meaning: 'xe đạp', illustration: 'bike' },
    ],
  },
  {
    id: 'lq1-4',
    number: 4,
    audioText: 'I have a cat.',
    correctLabel: 'a',
    options: [
      { label: 'a', word: 'cat', meaning: 'con mèo', illustration: 'cat' },
      { label: 'b', word: 'cake', meaning: 'bánh ngọt', illustration: 'cake' },
    ],
  },
  {
    id: 'lq1-5',
    number: 5,
    audioText: 'This is my bag.',
    correctLabel: 'b',
    options: [
      { label: 'a', word: 'book', meaning: 'quyển sách', illustration: 'book' },
      { label: 'b', word: 'bag', meaning: 'cái túi', illustration: 'bag-green' },
    ],
  },
  {
    id: 'lq1-6',
    number: 6,
    audioText: 'This is a door.',
    correctLabel: 'a',
    options: [
      { label: 'a', word: 'door', meaning: 'cái cửa', illustration: 'door' },
      { label: 'b', word: 'hat', meaning: 'cái nón', illustration: 'hat-orange' },
    ],
  },
];

export const LISTENING_Q2_GROUPS: ListeningNumberGroup[] = [
  {
    id: 'lq2-g1',
    number: 1,
    items: [
      { id: 'lq2-1-car', word: 'car', meaning: 'xe ô tô', illustration: 'car-green', order: 2, audioText: 'Number two: I have a car.' },
      { id: 'lq2-1-cup', word: 'cup', meaning: 'cái cốc', illustration: 'cup-blue', order: 4, audioText: 'Number four: I have a cup.' },
      { id: 'lq2-1-can', word: 'can', meaning: 'cái lon', illustration: 'can-orange', order: 1, audioText: 'Number one: This is my can.' },
      { id: 'lq2-1-apple', word: 'apple', meaning: 'quả táo', illustration: 'apple-green', order: 3, audioText: 'Number three: This is my apple.' },
    ],
  },
  {
    id: 'lq2-g2',
    number: 2,
    items: [
      { id: 'lq2-2-bell', word: 'bell', meaning: 'cái chuông', illustration: 'bell', order: 3, audioText: 'Number three: It is a red bell.' },
      { id: 'lq2-2-dog', word: 'dog', meaning: 'con chó', illustration: 'dog-brown', order: 1, audioText: 'Number one: This is a dog.' },
      { id: 'lq2-2-desk', word: 'desk', meaning: 'cái bàn', illustration: 'desk', order: 4, audioText: 'Number four: This is a desk.' },
      { id: 'lq2-2-pencil', word: 'pencil', meaning: 'bút chì', illustration: 'pencil', order: 2, audioText: 'Number two: It is a red pencil.' },
    ],
  },
  {
    id: 'lq2-g3',
    number: 3,
    items: [
      { id: 'lq2-3-girl', word: 'girl', meaning: 'cô gái', illustration: 'girl', order: 4, audioText: 'Number four: There is a girl.' },
      { id: 'lq2-3-gate', word: 'gate', meaning: 'cái cổng', illustration: 'gate', order: 2, audioText: 'Number two: There is a gate.' },
      { id: 'lq2-3-pen', word: 'pen', meaning: 'bút mực', illustration: 'pen', order: 1, audioText: 'Number one: It is a red pen.' },
      { id: 'lq2-3-pencil', word: 'pencil', meaning: 'bút chì', illustration: 'pencil', order: 3, audioText: 'Number three: It is a red pencil.' },
    ],
  },
];

export const LISTENING_Q3_ITEMS: ListeningTickItem[] = [
  {
    id: 'lq3-1',
    number: 1,
    audioText: 'Touch your hand.',
    correctLabel: 'b',
    options: [
      { label: 'a', word: 'head', meaning: 'cái đầu', illustration: 'head' },
      { label: 'b', word: 'hand', meaning: 'bàn tay', illustration: 'hand' },
    ],
  },
  {
    id: 'lq3-2',
    number: 2,
    audioText: 'Touch your horse.',
    correctLabel: 'a',
    options: [
      { label: 'a', word: 'horse', meaning: 'con ngựa', illustration: 'horse' },
      { label: 'b', word: 'hat', meaning: 'cái nón', illustration: 'hat-orange' },
    ],
  },
  {
    id: 'lq3-3',
    number: 3,
    audioText: 'This is my bag.',
    correctLabel: 'a',
    options: [
      { label: 'a', word: 'bag', meaning: 'cái túi', illustration: 'bag-pink' },
      { label: 'b', word: 'hat', meaning: 'cái nón', illustration: 'hat-blue' },
    ],
  },
  {
    id: 'lq3-4',
    number: 4,
    audioText: "There's a garden.",
    correctLabel: 'a',
    options: [
      { label: 'a', word: 'garden', meaning: 'khu vườn', illustration: 'garden' },
      { label: 'b', word: 'gate', meaning: 'cái cổng', illustration: 'gate' },
    ],
  },
  {
    id: 'lq3-5',
    number: 5,
    audioText: 'This is my can.',
    correctLabel: 'b',
    options: [
      { label: 'a', word: 'apple', meaning: 'quả táo', illustration: 'apple' },
      { label: 'b', word: 'can', meaning: 'cái lon', illustration: 'can' },
    ],
  },
  {
    id: 'lq3-6',
    number: 6,
    audioText: 'This is a duck.',
    correctLabel: 'a',
    options: [
      { label: 'a', word: 'duck', meaning: 'con vịt', illustration: 'duck' },
      { label: 'b', word: 'desk', meaning: 'cái bàn', illustration: 'desk' },
    ],
  },
];

export const LISTENING_Q4_PROMPTS: ListeningMatchItem[] = [
  { id: 'lq4-1', number: 1, promptBefore: 'I have a', audioText: 'I have a car.', targetWord: 'car', matchId: 'lmp-b' },
  { id: 'lq4-2', number: 2, promptBefore: 'I like', audioText: 'I like milk.', targetWord: 'milk', matchId: 'lmp-a' },
  { id: 'lq4-3', number: 3, promptBefore: "It's a red", audioText: "It's a red desk.", targetWord: 'desk', matchId: 'lmp-d' },
  { id: 'lq4-4', number: 4, promptBefore: "There's a", audioText: "There's a girl.", targetWord: 'girl', matchId: 'lmp-c' },
];

export const LISTENING_Q4_PICTURES: ListeningMatchPicture[] = [
  { id: 'lmp-a', label: 'a', word: 'milk', meaning: 'sữa', illustration: 'milk' },
  { id: 'lmp-b', label: 'b', word: 'car', meaning: 'xe ô tô', illustration: 'boy-car' },
  { id: 'lmp-c', label: 'c', word: 'girl', meaning: 'cô gái', illustration: 'girl' },
  { id: 'lmp-d', label: 'd', word: 'red desk', meaning: 'bàn màu đỏ', illustration: 'desk-red' },
];

// READING
export const READING_Q1_ITEMS: ReadingCircleItem[] = [
  { id: 'rq1-1', number: 1, prefix: "It's a red", options: ['bell', 'pen'], correctWord: 'bell', meaning: 'Đó là một cái chuông màu đỏ.', illustration: 'boy-red-bell' },
  { id: 'rq1-2', number: 2, prefix: 'Touch your', options: ['hand', 'hair'], correctWord: 'hand', meaning: 'Chạm vào bàn tay của bạn.', illustration: 'child-touch-hand' },
  { id: 'rq1-3', number: 3, prefix: "There's a", options: ['horse', 'gate'], correctWord: 'gate', meaning: 'Có một cái cổng.', illustration: 'gate' },
  { id: 'rq1-4', number: 4, prefix: 'I have a', options: ['car', 'cake'], correctWord: 'car', meaning: 'Tôi có một chiếc xe ô tô.', illustration: 'car' },
  { id: 'rq1-5', number: 5, prefix: 'This is my', options: ['apple', 'can'], correctWord: 'apple', meaning: 'Đây là quả táo của tôi.', illustration: 'girl-apple' },
  { id: 'rq1-6', number: 6, prefix: 'This is a', options: ['dog', 'duck'], correctWord: 'dog', meaning: 'Đây là một con chó.', illustration: 'dog-brown' },
];

export const READING_Q2_ITEMS: ReadingLetterItem[] = [
  { id: 'rq2-1', number: 1, word: 'goat', meaning: 'con dê', letters: ['g', 'a'], correctLetter: 'g', illustration: 'goat' },
  { id: 'rq2-2', number: 2, word: 'cup', meaning: 'cái cốc', letters: ['c', 'e'], correctLetter: 'c', illustration: 'cup-pink' },
  { id: 'rq2-3', number: 3, word: 'bike', meaning: 'xe đạp', letters: ['h', 'b'], correctLetter: 'b', illustration: 'bike' },
  { id: 'rq2-4', number: 4, word: 'hat', meaning: 'cái nón', letters: ['e', 'h'], correctLetter: 'h', illustration: 'hat-blue' },
  { id: 'rq2-5', number: 5, word: 'book', meaning: 'quyển sách', letters: ['b', 'a'], correctLetter: 'b', illustration: 'book' },
  { id: 'rq2-6', number: 6, word: 'bag', meaning: 'cái túi', letters: ['b', 'd'], correctLetter: 'b', illustration: 'bag-yellow' },
];

export const READING_Q3_WORDS: ReadingMatchWord[] = [
  { id: 'rq3-1', number: 1, text: 'a goat', meaning: 'một con dê', matchId: 'rmp-c' },
  { id: 'rq3-2', number: 2, text: 'a door', meaning: 'một cái cửa', matchId: 'rmp-a' },
  { id: 'rq3-3', number: 3, text: 'a bag', meaning: 'một cái túi', matchId: 'rmp-b' },
  { id: 'rq3-4', number: 4, text: 'a can', meaning: 'một cái lon', matchId: 'rmp-e' },
  { id: 'rq3-5', number: 5, text: 'a garden', meaning: 'một khu vườn', matchId: 'rmp-f' },
  { id: 'rq3-6', number: 6, text: 'a pen', meaning: 'một cây bút mực', matchId: 'rmp-d' },
];

export const READING_Q3_PICTURES: ReadingMatchPicture[] = [
  { id: 'rmp-a', label: 'a', word: 'door', illustration: 'door' },
  { id: 'rmp-b', label: 'b', word: 'bag', illustration: 'bag-pink' },
  { id: 'rmp-c', label: 'c', word: 'goat', illustration: 'goat' },
  { id: 'rmp-d', label: 'd', word: 'pen', illustration: 'pen' },
  { id: 'rmp-e', label: 'e', word: 'can', illustration: 'can-orange' },
  { id: 'rmp-f', label: 'f', word: 'garden', illustration: 'garden' },
];

export const READING_Q4_ITEMS: ReadingTickCrossItem[] = [
  { id: 'rq4-1', number: 1, statement: 'a dog', illustration: 'dog', isTrue: true, explanation: 'Đúng rồi! Trong tranh là con chó (dog).' },
  { id: 'rq4-2', number: 2, statement: 'a cat', illustration: 'cup', isTrue: false, explanation: 'Chưa khớp! Trong tranh là cái cốc (cup), không phải con mèo (cat).' },
  { id: 'rq4-3', number: 3, statement: 'a garden', illustration: 'garden', isTrue: true, explanation: 'Đúng rồi! Trong tranh là khu vườn (garden).' },
  { id: 'rq4-4', number: 4, statement: 'a hand', illustration: 'hat-orange', isTrue: false, explanation: 'Chưa khớp! Trong tranh là cái nón (hat), không phải bàn tay (hand).' },
  { id: 'rq4-5', number: 5, statement: 'a red bell', illustration: 'bell-yellow', isTrue: false, explanation: 'Chưa khớp! Trong tranh là cái chuông màu vàng (yellow bell), không phải màu đỏ (red bell).' },
  { id: 'rq4-6', number: 6, statement: 'a cake', illustration: 'cake', isTrue: true, explanation: 'Đúng rồi! Trong tranh là chiếc bánh ngọt (cake).' },
];

// WRITING
export const WRITING_Q1_ITEMS: WritingMissingItem[] = [
  { id: 'wq1-1', number: 1, word: 'milk', meaning: 'sữa', prefix: 'm', suffix: 'lk', missingLetter: 'i', choices: ['i', 'a', 'e'], illustration: 'milk' },
  { id: 'wq1-2', number: 2, word: 'cat', meaning: 'con mèo', prefix: '', suffix: 'at', missingLetter: 'c', choices: ['c', 'b', 'g'], illustration: 'cat' },
  { id: 'wq1-3', number: 3, word: 'ball', meaning: 'quả bóng', prefix: '', suffix: 'all', missingLetter: 'b', choices: ['b', 'd', 'h'], illustration: 'ball' },
  { id: 'wq1-4', number: 4, word: 'girl', meaning: 'cô gái', prefix: 'g', suffix: 'rl', missingLetter: 'i', choices: ['i', 'u', 'a'], illustration: 'girl' },
  { id: 'wq1-5', number: 5, word: 'Chips', meaning: 'khoai tây chiên', prefix: 'Ch', suffix: 'ps', missingLetter: 'i', choices: ['i', 'o', 'e'], illustration: 'chips' },
  { id: 'wq1-6', number: 6, word: 'cup', meaning: 'cái cốc', prefix: '', suffix: 'up', missingLetter: 'c', choices: ['c', 'p', 'd'], illustration: 'cup-blue' },
  { id: 'wq1-7', number: 7, word: 'bike', meaning: 'xe đạp', prefix: '', suffix: 'ike', missingLetter: 'b', choices: ['b', 'h', 'p'], illustration: 'bike' },
  { id: 'wq1-8', number: 8, word: 'pencil', meaning: 'bút chì', prefix: 'p', suffix: 'ncil', missingLetter: 'e', choices: ['e', 'i', 'a'], illustration: 'pencil' },
];
