export interface MemoryItem {
  id: number;
  label: string;
  type: "image" | "video";
  src: string;
  captionPlaceholder: string;
}

export interface TicketStub {
  number: string;
  title: string;
  text: string;
  tiltDeg: number;
}

export interface FriendMessage {
  id: string;
  sender: string;
  displayTitle: string;
  body: string;
  isPlaceholder: boolean;
}

export interface PosterItem {
  id: number;
  imageSrc: string;
  caption: string;
  isPlaceholderCaption: boolean;
}

export interface OuttakeItem {
  id: number;
  title: string;
  audioSrc: string;
  durationLabel: string;
  note: string;
}

export const HERO_VIDEO_URL =
  "/media/client/videos/917e0f59-5b01-484a-97ed-83871d91c0c7.mp4";

export const MAIN_PORTRAIT_URL =
  "/media/client/photos/photo_5848480323455357179_y.jpg";

export const INTRO_CONTENT = {
  brandName: "AYOTHEGA",
  curtainPrompt: "Tap the curtain to begin",
  spotlightLine1: "Ladies and gentlemen...",
  spotlightLine2: "Moonlight has arrived!",
  spotlightCta: "This way",
  roomPromptInitial: "Choose a CD to begin",
  roomPromptRemote: "Use the remote to read, then eject",
  roomPromptCd2: "Tap CD 2 to continue",
  rackLabelInitial: "— CD Rack —",
  rackLabelCd2: "— Tap CD 2 —",
  cd1Greeting: [
    "Hiiii, my beautiful girl. ♡",
    "Welcome to something special, made with you in mind.",
    "Today isn’t just another day. It’s a celebration of someone whose existence makes the world a little more beautiful, whose smile means more than words can explain, and whose presence has become one of my favourite things.",
    "I wish I could wrap all the love, warmth, and happiness I feel for you into one little gift, but since I can’t, I made you this instead.",
    "So, my love, take a little moment, get comfortable, and let me take you through something special.",
    "Every little detail comes with love, every word comes from my heart, and every part of this is a reminder of just how precious you are to me.",
    "Happy Birthday, my sweetest girl ❤️.",
    "Now, shall we begin?",
  ],
  cd2TrailerTitle: "For Odunayo — Our Feature Presentation",
};

export const HERO_CONTENT = {
  eyebrow: "A FEATURE PRESENTATION",
  title: "MOONLIGHT",
  subtitleName: "Odunayo",
  tagline:
    "Starring Odunayo, as herself — every scene, unscripted and worth remembering.",
  stats: ["December 24", "Turning 23"],
  directorCredit: "Directed by David, her one and only",
  scrollCue: "scroll ↓",
};

export const LETTER_CONTENT = {
  reelLabel: "REEL 01 · A LETTER FOR ODUNAYO",
  heading: "To My Beautiful Girl, ❤️",
  greeting: "My Dearest Love,",
  paragraphs: [
    "Happy Birthday to the most beautiful girl in my world. ❤️ I honestly don’t think words will ever be enough to explain how much you mean to me, but today, I want to remind you how special you are. Having you in my life is something I never want to take for granted. You’re someone I’m genuinely grateful for, and every little moment we share means more to me than you probably realise.",
    "I love so many things about you, even the little things you probably don’t notice about yourself. Your smile, your laughter, your random thoughts, your moods, your softness, and even those moments when you don’t feel like talking much. I love that you can be entirely yourself around me. I don’t need you to be perfect, my love. I just want you to always feel comfortable being you, knowing that you are loved, appreciated, and cherished.",
    "As you step into another beautiful year, I pray life gives you countless reasons to smile. May your dreams come closer, your worries become lighter, and your heart find the peace it deserves. I hope you never stop believing in yourself or forget how capable, beautiful, and deserving of happiness you are. And through it all, I hope I get to stand beside you, cheering you on and reminding you that you never have to face everything alone.",
    "I can’t promise that every day will be perfect, but I can promise that what I feel for you is genuine. I want to keep learning you, growing with you, making you laugh, annoying you a little, creating beautiful memories, and loving you in all the little ways that matter. I want to be someone you can always find comfort in, someone who makes even your ordinary days feel a little more special.",
    "Happy Birthday once again, my sweetest girl. Thank you for being you, for being part of my life, and for giving me another reason to believe that some people are truly special. If there’s one thing I hope you carry into this new chapter, it’s the knowledge that somewhere in this world, there’s someone who thinks you’re absolutely wonderful and feels incredibly lucky to have you.",
    "I love you, my girl. Today, tomorrow, and through all the beautiful days yet to come.",
  ],
  signature: "— David",
};

export const TICKET_STUBS: TicketStub[] = [
  {
    number: "REASON 01",
    title: "Your presence",
    text: "You make my world feel a little brighter just by being in it.",
    tiltDeg: -1.4,
  },
  {
    number: "REASON 02",
    title: "Your heart",
    text: "I appreciate how beautiful your heart is and the little ways you show love and care.",
    tiltDeg: 1.8,
  },
  {
    number: "REASON 03",
    title: "Your patience",
    text: "Thank you for bearing with me, even when I’m not the easiest person to understand.",
    tiltDeg: -2.0,
  },
  {
    number: "REASON 04",
    title: "Your uniqueness",
    text: "There’s something about you that I genuinely wouldn’t trade for anything.",
    tiltDeg: 1.3,
  },
  {
    number: "REASON 05",
    title: "The way you make me feel",
    text: "You make me appreciate love, companionship, and having someone genuinely special in my corner.",
    tiltDeg: -1.6,
  },
  {
    number: "REASON 06",
    title: "Your smile",
    text: "Even on an ordinary day, your smile has a way of making everything feel better.",
    tiltDeg: 2.1,
  },
  {
    number: "REASON 07",
    title: "Your affection",
    text: "I appreciate every little expression of love, every sweet word, and every moment you make me feel special.",
    tiltDeg: -1.3,
  },
  {
    number: "REASON 08",
    title: "The little things",
    text: "The random messages, the unexpected laughter, the small gestures and things you probably think I don’t notice.",
    tiltDeg: 1.7,
  },
  {
    number: "REASON 09",
    title: "Your honesty",
    text: "Thank you for allowing me to see the real you, even when being vulnerable isn’t easy.",
    tiltDeg: -1.8,
  },
  {
    number: "REASON 10",
    title: "Your existence",
    text: "Simply put, I’m grateful that you exist and that somehow our paths crossed.",
    tiltDeg: 1.4,
  },
];

export const TURNTABLE_CONTENT = {
  eyebrow: "SIDE A",
  title: "A Voice, Just for Moonlight",
  promptIdle: "drop the needle",
  promptPlaying: "tap to pause",
  audioSrc: "/media/audio/voice-note.wav",
  placeholderNote:
    "Placeholder voice recording — replace public/media/audio/voice-note.wav with David's voice note for Odunayo.",
};

export const MEMORIES_GALLERY: MemoryItem[] = [
  { id: 1, label: "CD 01", type: "image", src: "/media/client/photos/photo_5848480323455357179_y.jpg", captionPlaceholder: "[Photo 01 Caption — Awaiting Client]" },
  { id: 2, label: "CD 02", type: "video", src: "/media/client/videos/917e0f59-5b01-484a-97ed-83871d91c0c7.mp4", captionPlaceholder: "[Video 02 Caption — Awaiting Client]" },
  { id: 3, label: "CD 03", type: "video", src: "/media/client/videos/be9aed39-e7ad-4897-9122-41214f593cd0.mp4", captionPlaceholder: "[Video 03 Caption — Awaiting Client]" },
  { id: 4, label: "CD 04", type: "image", src: "/media/client/photos/photo_5848480323455357185_y.jpg", captionPlaceholder: "[Photo 04 Caption — Awaiting Client]" },
  { id: 5, label: "CD 05", type: "video", src: "/media/client/videos/cac1bf54-33e0-477d-8bd6-83bd24f972ec.mp4", captionPlaceholder: "[Video 05 Caption — Awaiting Client]" },
  { id: 6, label: "CD 06", type: "video", src: "/media/client/videos/06EC99A7-1218-4C29-A3D6-B1C309396F44.mp4", captionPlaceholder: "[Video 06 Caption — Awaiting Client]" },
  { id: 7, label: "CD 07", type: "video", src: "/media/client/videos/0C15506E-3FCA-4CBD-8AC6-E3343F8E9A60.mp4", captionPlaceholder: "[Video 07 Caption — Awaiting Client]" },
  { id: 8, label: "CD 08", type: "video", src: "/media/client/videos/1BC0AC01-579F-4D2B-AD7E-E34009433443.mp4", captionPlaceholder: "[Video 08 Caption — Awaiting Client]" },
  { id: 9, label: "CD 09", type: "image", src: "/media/client/photos/photo_5845734864395636824_y.jpg", captionPlaceholder: "[Photo 09 Caption — Awaiting Client]" },
  { id: 10, label: "CD 10", type: "video", src: "/media/client/videos/21b534b4-c0e0-4f59-bd9d-455229818e57.mp4", captionPlaceholder: "[Video 10 Caption — Awaiting Client]" },
  { id: 11, label: "CD 11", type: "video", src: "/media/client/videos/5161E91E-6F66-4859-92F3-29977197B3E4.mp4", captionPlaceholder: "[Video 11 Caption — Awaiting Client]" },
  { id: 12, label: "CD 12", type: "video", src: "/media/client/videos/79641ebb-cde9-4257-89ab-da551ff7fd92.mp4", captionPlaceholder: "[Video 12 Caption — Awaiting Client]" },
  { id: 13, label: "CD 13", type: "video", src: "/media/client/videos/8300891C-A457-4A9F-99CF-86638BE6C530.mp4", captionPlaceholder: "[Video 13 Caption — Awaiting Client]" },
  { id: 14, label: "CD 14", type: "video", src: "/media/client/videos/A99C6346-73CD-4A0D-956C-EE39052EFDB4.mp4", captionPlaceholder: "[Video 14 Caption — Awaiting Client]" },
  { id: 15, label: "CD 15", type: "video", src: "/media/client/videos/b2fb2ec2-60b9-4318-8839-8b9218561361.mp4", captionPlaceholder: "[Video 15 Caption — Awaiting Client]" },
  { id: 16, label: "CD 16", type: "video", src: "/media/client/videos/E332200E-103B-4FFB-B354-1E43275A6A83.mp4", captionPlaceholder: "[Video 16 Caption — Awaiting Client]" },
  { id: 17, label: "CD 17", type: "video", src: "/media/client/videos/EE35BB23-996B-4D5F-BCA7-D664D9C48B66.mp4", captionPlaceholder: "[Video 17 Caption — Awaiting Client]" },
  { id: 18, label: "CD 18", type: "video", src: "/media/client/videos/F0CD5731-BD00-4997-9BC3-2F9DB813D1A4.mp4", captionPlaceholder: "[Video 18 Caption — Awaiting Client]" },
  { id: 19, label: "CD 19", type: "video", src: "/media/client/videos/F99C4638-B1B7-4EDB-AC42-84F0BE48C45D.mp4", captionPlaceholder: "[Video 19 Caption — Awaiting Client]" },
];

export const POSTERS_CONTENT = {
  title: "How I'd Describe You",
  subtitle: "Personality description & photo captions — ready for client additions",
  posters: [
    {
      id: 1,
      imageSrc: "/media/client/photos/photo_5848480323455357179_y.jpg",
      caption: "[Personality Description 01 — Awaiting Client]",
      isPlaceholderCaption: true,
    },
    {
      id: 2,
      imageSrc: "/media/client/photos/photo_5848480323455357185_y.jpg",
      caption: "[Personality Description 02 — Awaiting Client]",
      isPlaceholderCaption: true,
    },
    {
      id: 3,
      imageSrc: "/media/client/photos/photo_5845734864395636824_y.jpg",
      caption: "[Personality Description 03 — Awaiting Client]",
      isPlaceholderCaption: true,
    },
  ] as PosterItem[],
};

export const OUTTAKES_CONTENT = {
  title: "🎬 OUTTAKES & INSIDE JOKES",
  eyebrow: "funny memories & outtake clips — ready for client audio/video",
  takes: [
    {
      id: 1,
      title: "Take 1",
      audioSrc: "/media/audio/outtake-1.wav",
      durationLabel: "0:06",
      note: "[Outtake / Inside Joke 01 — Awaiting Client]",
    },
    {
      id: 2,
      title: "Take 2",
      audioSrc: "/media/audio/outtake-2.wav",
      durationLabel: "0:06",
      note: "[Outtake / Inside Joke 02 — Awaiting Client]",
    },
    {
      id: 3,
      title: "Take 3",
      audioSrc: "/media/audio/outtake-3.wav",
      durationLabel: "0:06",
      note: "[Outtake / Inside Joke 03 — Awaiting Client]",
    },
  ] as OuttakeItem[],
};

export const FRIEND_MESSAGES: FriendMessage[] = [
  {
    id: "wish-1",
    sender: "Friend 01",
    displayTitle: "Wish 01 · Pending",
    isPlaceholder: true,
    body: "[Birthday Wish from Friend / Family 01 — Awaiting client-supplied message for Odunayo.]",
  },
  {
    id: "wish-2",
    sender: "Friend 02",
    displayTitle: "Wish 02 · Pending",
    isPlaceholder: true,
    body: "[Birthday Wish from Friend / Family 02 — Awaiting client-supplied message for Odunayo.]",
  },
  {
    id: "wish-3",
    sender: "Friend 03",
    displayTitle: "Wish 03 · Pending",
    isPlaceholder: true,
    body: "[Birthday Wish from Friend / Family 03 — Awaiting client-supplied message for Odunayo.]",
  },
  {
    id: "wish-4",
    sender: "Friend 04",
    displayTitle: "Wish 04 · Pending",
    isPlaceholder: true,
    body: "[Birthday Wish from Friend / Family 04 — Awaiting client-supplied message for Odunayo.]",
  },
];

export const SECRET_REEL_CONTENT = {
  eyebrow: "UNMARKED REEL · CLOSING DEDICATION",
  prompt: "click to reveal",
  letter: `[Closing Dedication for Odunayo — Awaiting Client]

This sealed reel is reserved for a final personal note or closing dedication for Moonlight before the curtains close.`,
};

export const OUTRO_CONTENT = {
  endMovieButton: "End the Movie",
  rackLabel: "— For Moonlight —",
  cdLabel: "PLAY ME",
  prompt: "Play your surprise",
  videoPlaceholderText: "🎬 [Birthday Video Message for Odunayo — Awaiting Client]",
  continueButton: "Continue the journey",
  cakePrompt: "Blow out your candle 🎂",
  cakeFallbackBtn: "Can't blow? Tap here",
  finalWishLine1: "Happy 23rd Birthday, Odunayo.",
  finalWishLine2: "May your light shine brighter every year, Moonlight.",
  directorCredit: "Directed by David, her one and only",
  footerInitial: "made by ayothega",
};

export interface ConstellationStar {
  id: number;
  label: string;
  xPct: number;
  yPct: number;
  note: string;
}

export const CONSTELLATION_CONTENT = {
  eyebrow: "UNDER THE MOONLIGHT",
  title: "Tap a Star",
  subtitle: "Five little stars in Odunayo's sky — tap any star to reveal a note.",
  stars: [
    {
      id: 1,
      label: "Star I",
      xPct: 18,
      yPct: 32,
      note: "“Even on an ordinary day, your smile has a way of making everything feel better.”",
    },
    {
      id: 2,
      label: "Star II",
      xPct: 36,
      yPct: 62,
      note: "“You make my world feel a little brighter just by being in it.”",
    },
    {
      id: 3,
      label: "Star III",
      xPct: 52,
      yPct: 26,
      note: "“[Star III Note — Ready for David's custom inside joke or sweet note]”",
    },
    {
      id: 4,
      label: "Star IV",
      xPct: 70,
      yPct: 58,
      note: "“[Star IV Note — Ready for David's custom inside joke or sweet note]”",
    },
    {
      id: 5,
      label: "Star V",
      xPct: 84,
      yPct: 30,
      note: "“Happy 23rd Birthday, Moonlight. December 24 belongs to you.”",
    },
  ] as ConstellationStar[],
};
