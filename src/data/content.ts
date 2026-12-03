export interface MemoryItem {
  id: number;
  label: string;
  type: "image" | "video";
  src: string;
  localFallbackPath: string;
}

export interface TicketStub {
  number: string;
  text: string;
  tiltDeg: number;
}

export interface FriendMessage {
  id: string;
  sender: string;
  role?: string;
  displayTitle: string;
  body: string;
}

export interface PosterItem {
  id: number;
  caption: string;
  isPlaceholder: boolean;
  placeholderNote?: string;
  imageSrc?: string;
}

export interface OuttakeItem {
  id: number;
  title: string;
  audioSrc: string;
  durationLabel: string;
  note: string;
}

export const HERO_VIDEO_URL =
  "https://res.cloudinary.com/dgyvz8syo/video/upload/v1783293106/ebyhop9ag7z1pgtgkq2k.mp4";

export const INTRO_CONTENT = {
  curtainPrompt: "Tap the curtain to begin",
  spotlightLine1: "Ladies and gentlemen...",
  spotlightLine2: "The Birthday Girl has arrived!",
  spotlightCta: "This way",
  roomPromptInitial: "Tap a CD to begin",
  roomPromptRemote: "Use the remote to continue",
  roomPromptCd2: "Tap CD 2 to continue",
  rackLabelInitial: "— CD Rack —",
  rackLabelCd2: "— Tap CD 2 —",
  cd1Greeting: [
    "Hiiii, cutie patootie.",
    "How are you?",
    "I remember when you said you wanted me to get something for you on your birthday.",
    "I thought and thought, I couldn't think of anything.",
    "Then I figured, “why not just give her something she hasn't received before? Something unique and different.”",
    "So… here we are.",
    "I hope you enjoy my little gift, omo olojo ibi.",
  ],
  cd2TrailerTitle: "A Voice, Just for Her",
};

export const HERO_CONTENT = {
  eyebrow: "A FEATURE PRESENTATION",
  title: "MERCY",
  tagline:
    "Starring Mercy, as herself — every scene, unscripted and worth remembering.",
  stats: ["6 Years of Friendship", "Now Turning 24"],
  credit: "Directed by SOFTSITES",
  scrollCue: "scroll ↓",
};

export const LETTER_CONTENT = {
  reelLabel: "REEL 01 · A LETTER",
  greeting: "hi, my love.",
  paragraphs: [
    "you'd most likely be shocked. i mean i'm shocked i'm doing this as well but here we are..",
    "godd i bless the day we crossed path. you're the only reason why i think of iya bambam's place as a blessing. you really have been a blessing to me. feels like yesterday, i got employed in that god forsaken shop and i met you smiling, having fun like the shop was the best business enterprise in the whole complex when infact it's a pinnacle of stress and frustration but you go find way smile like life is white. i don't know how we turned out to be friends (blame my memory) but anytime i'm thanking god for things that's happened in my life, i never forget to thank god for you.",
    "you'd have your tfare but choose to trek with me the brokie then we'd use your tfare to buy fried potatoes and fried livers in ijaiye. your dad would want to pick you up but you'd say you want to trek with me. you'd buy food for yourself, randomly think of me and buy for me too. you didn't know but you taught me to always gift my mom for valentine's day cuz you'd always go on and on about how you want to gift your mom and why it's important. i was always proud to be called your friend🤣 you'd have guys and men fawning over you but refer them to me so i can collect money from them and we'd spend it all on potatoes and one mini mall called \"check 'n' nice\" in jankara🤣",
    "we stopped working and didn't get to see everyday anymore, we'd still fix dates to see and spend time with each other regardless. you relocated to a whole different state and the moment you get in a bus to lagos, you're texting me so we'd link up. mhen you really are a highlight in my life. everyone would see us and think we're two mad people when in real sense, you're the mad one and i'm keeping you in check.",
    "the random helps you've rendered, when you'd just randomly send me money cuz you thought of me. when you'd be my last minute option and you'd pull through one way or the other. at some point, we weren't talking so well..i thought life had moved on and it all ended. crazily, you started making sure to call me atleast once in a month(against my wish) and make sure we talk about everything that's gone on in our lives, once the call hits one hour, we'd end the call. you were the first woman to spend an hour talking to me on the phone.",
    "let's not forget your beauty, you're madly beautiful (because you're beautiful and mad). sometimes, i don't even blame people that asks me questions on why i didn't ask you out cuz godd beauty na water.",
    "you are a good person, mercy. how you carry yourself, how you put other people's needs and wants over yours(reduce it), how positivity is all you see and talk about…it's wholesome.",
    "i always hate to admit that you're older than me cuz obv i get sense pass you. god bless you, mylove. god bless your growth, bless every single thing you lay your hands on. i look forward to more years with you. more outings, more crazy voice notes from you, more gists, more memories and of course more love life doings (o ti darugbo).",
    "cheers to a beautiful new year, ore mi. mo love e ku!",
  ],
  signature: "— AYO",
  postscript:
    'PS: i look forward to getting an earful from you about how i\'m using small letter "g" for god instead of the capital letter. it\'s fun.',
};

export const TICKET_STUBS: TicketStub[] = [
  {
    number: "STUB NO. 01",
    text: "it's comforting. i never have to pretend to be who i'm not with you. you know the crazy me, the calm me, the good and the bad.",
    tiltDeg: -1.5,
  },
  {
    number: "STUB NO. 02",
    text: "you motivate me. you're a hard worker — relenting is never an option for you, and it motivates me to never relent too.",
    tiltDeg: 2.2,
  },
  {
    number: "STUB NO. 03",
    text: "i can easily talk to you when i want to and you wouldn't unnecessarily judge me.",
    tiltDeg: -2.6,
  },
  {
    number: "STUB NO. 04",
    text: "you're my “oremi olowo” — my rich madam that spoils me whenever you get the opportunity.",
    tiltDeg: 1.5,
  },
  {
    number: "STUB NO. 05",
    text: "in ways that you do not know, i learn from you. i've learnt to care more for my family, learnt to love my mom better.",
    tiltDeg: -2.0,
  },
  {
    number: "STUB NO. 06",
    text: "you're fun. if i begin to search for the amount of laughing emoji in our conversation, 80% would be from me.",
    tiltDeg: 2.8,
  },
  {
    number: "STUB NO. 07",
    text: "might come off weird, but you do not hesitate to show me your vulnerable side when i'm needed. you're able to talk to me when you don't want to talk to anyone.",
    tiltDeg: -1.4,
  },
  {
    number: "STUB NO. 08",
    text: "over the years, you've taken our friendship so seriously — prioritized me, prioritized our friendship — and it means a whole lot to me.",
    tiltDeg: 2.0,
  },
];

export const TURNTABLE_CONTENT = {
  eyebrow: "SIDE A",
  title: "A Voice, Just for You",
  promptIdle: "drop the needle",
  promptPlaying: "tap to pause",
  audioSrc: "/media/audio/voice-note.wav",
  placeholderNote: "Demo voice-note track — replace public/media/audio/voice-note.wav with Ayo's recording",
};

export const MEMORIES_GALLERY: MemoryItem[] = [
  { id: 1, label: "CD 01", type: "image", src: "https://res.cloudinary.com/dgyvz8syo/image/upload/v1783294180/bo4puhc0hwzchqb4mdxt.jpg", localFallbackPath: "/media/gallery/memory-01.jpg" },
  { id: 2, label: "CD 02", type: "video", src: "https://res.cloudinary.com/dgyvz8syo/video/upload/v1783294519/gvbzmd8nnrxiap2no8ql.mp4", localFallbackPath: "/media/gallery/memory-02.mp4" },
  { id: 3, label: "CD 03", type: "video", src: "https://res.cloudinary.com/dgyvz8syo/video/upload/v1783294321/kwez06oim7wd7rqbdljz.mp4", localFallbackPath: "/media/gallery/memory-03.mp4" },
  { id: 4, label: "CD 04", type: "video", src: "https://res.cloudinary.com/dgyvz8syo/video/upload/v1783294183/l4xsxg0uobklpcvzey8h.mp4", localFallbackPath: "/media/gallery/memory-04.mp4" },
  { id: 5, label: "CD 05", type: "image", src: "https://res.cloudinary.com/dgyvz8syo/image/upload/v1783294177/rdyllnt4wqr1xxgeuva8.jpg", localFallbackPath: "/media/gallery/memory-05.jpg" },
  { id: 6, label: "CD 06", type: "image", src: "https://res.cloudinary.com/dgyvz8syo/image/upload/v1783294171/w2ht3letdyl61w6i9f0s.jpg", localFallbackPath: "/media/gallery/memory-06.jpg" },
  { id: 7, label: "CD 07", type: "image", src: "https://res.cloudinary.com/dgyvz8syo/image/upload/v1783294179/ludrcqnmirsex7da09dv.jpg", localFallbackPath: "/media/gallery/memory-07.jpg" },
  { id: 8, label: "CD 08", type: "image", src: "https://res.cloudinary.com/dgyvz8syo/image/upload/v1783294188/jtvckxf5g8wdk1xwhpxj.jpg", localFallbackPath: "/media/gallery/memory-08.jpg" },
  { id: 9, label: "CD 09", type: "image", src: "https://res.cloudinary.com/dgyvz8syo/image/upload/v1783294177/lfys9al0tnyoiqyznhfo.jpg", localFallbackPath: "/media/gallery/memory-09.jpg" },
  { id: 10, label: "CD 10", type: "video", src: "https://res.cloudinary.com/dgyvz8syo/video/upload/v1783294260/bqrlebe19u80kcgq32gt.mp4", localFallbackPath: "/media/gallery/memory-10.mp4" },
  { id: 11, label: "CD 11", type: "image", src: "https://res.cloudinary.com/dgyvz8syo/image/upload/v1783294184/ezfodob36oxlrlrogh1z.jpg", localFallbackPath: "/media/gallery/memory-11.jpg" },
  { id: 12, label: "CD 12", type: "image", src: "https://res.cloudinary.com/dgyvz8syo/image/upload/v1783294192/ussufg0trrfqp38gkyq1.jpg", localFallbackPath: "/media/gallery/memory-12.jpg" },
  { id: 13, label: "CD 13", type: "video", src: "https://res.cloudinary.com/dgyvz8syo/video/upload/v1783294452/vv4x22zxzcuyrf2x2f0k.mp4", localFallbackPath: "/media/gallery/memory-13.mp4" },
  { id: 14, label: "CD 14", type: "video", src: "https://res.cloudinary.com/dgyvz8syo/video/upload/v1783294474/x8f23cse8isp5rwww4hy.mp4", localFallbackPath: "/media/gallery/memory-14.mp4" },
  { id: 15, label: "CD 15", type: "video", src: "https://res.cloudinary.com/dgyvz8syo/video/upload/v1783294276/ffcgn0uqiywqdpeq5yty.mp4", localFallbackPath: "/media/gallery/memory-15.mp4" },
  { id: 16, label: "CD 16", type: "video", src: "https://res.cloudinary.com/dgyvz8syo/video/upload/v1783294409/h0njzpeurlaivktouejm.mp4", localFallbackPath: "/media/gallery/memory-16.mp4" },
  { id: 17, label: "CD 17", type: "video", src: "https://res.cloudinary.com/dgyvz8syo/video/upload/v1783294406/umo6z2xtjwtldq2azu57.mp4", localFallbackPath: "/media/gallery/memory-17.mp4" },
  { id: 18, label: "CD 18", type: "video", src: "https://res.cloudinary.com/dgyvz8syo/video/upload/v1783294416/cue4jpwrhxb3tfslzlrx.mp4", localFallbackPath: "/media/gallery/memory-18.mp4" },
  { id: 19, label: "CD 19", type: "video", src: "https://res.cloudinary.com/dgyvz8syo/video/upload/v1783294481/q1usjugzqp5ssteyfmex.mp4", localFallbackPath: "/media/gallery/memory-19.mp4" },
  { id: 20, label: "CD 20", type: "video", src: "https://res.cloudinary.com/dgyvz8syo/video/upload/v1783294446/amucckjc1xoe7vjdgkhr.mp4", localFallbackPath: "/media/gallery/memory-20.mp4" },
  { id: 21, label: "CD 21", type: "image", src: "https://res.cloudinary.com/dgyvz8syo/image/upload/v1783294437/ulejw4twa057rbp3037d.jpg", localFallbackPath: "/media/gallery/memory-21.jpg" },
  { id: 22, label: "CD 22", type: "image", src: "https://res.cloudinary.com/dgyvz8syo/image/upload/v1783294441/zvomkwf6jdllz8buoapk.jpg", localFallbackPath: "/media/gallery/memory-22.jpg" },
  { id: 23, label: "CD 23", type: "image", src: "https://res.cloudinary.com/dgyvz8syo/image/upload/v1783294449/chfj6mvzbuxzvqpwvo8f.jpg", localFallbackPath: "/media/gallery/memory-23.jpg" },
  { id: 24, label: "CD 24", type: "image", src: "https://res.cloudinary.com/dgyvz8syo/image/upload/v1783294448/yiqzi7lxj8eixudiyztq.jpg", localFallbackPath: "/media/gallery/memory-24.jpg" },
  { id: 25, label: "CD 25", type: "image", src: "https://res.cloudinary.com/dgyvz8syo/image/upload/v1783294453/atqydwpxxsktwmqjcebl.jpg", localFallbackPath: "/media/gallery/memory-25.jpg" },
  { id: 26, label: "CD 26", type: "video", src: "https://res.cloudinary.com/dgyvz8syo/video/upload/v1783294488/iyqhtquyhxb1noe1uk0o.mp4", localFallbackPath: "/media/gallery/memory-26.mp4" },
];

export const POSTERS_CONTENT = {
  title: "How I'd Describe You",
  posters: [
    {
      id: 1,
      caption: "The One Who Lights Up Every Room",
      isPlaceholder: true,
      placeholderNote: "Poster 01 Artwork Placeholder — add image in /public/media/images/poster-1.jpg",
    },
    {
      id: 2,
      caption: "[Poster 02 Caption Placeholder]",
      isPlaceholder: true,
      placeholderNote: "Poster 02 Artwork Placeholder — add image in /public/media/images/poster-2.jpg",
    },
    {
      id: 3,
      caption: "[Poster 03 Caption Placeholder]",
      isPlaceholder: true,
      placeholderNote: "Poster 03 Artwork Placeholder — add image in /public/media/images/poster-3.jpg",
    },
  ] as PosterItem[],
};

export const OUTTAKES_CONTENT = {
  title: "🎬 OUTTAKES",
  eyebrow: "a few seconds of madness, uncut",
  takes: [
    {
      id: 1,
      title: "Take 1",
      audioSrc: "/media/audio/outtake-1.wav",
      durationLabel: "0:06",
      note: "Placeholder outtake clip — replace public/media/audio/outtake-1.wav",
    },
    {
      id: 2,
      title: "Take 2",
      audioSrc: "/media/audio/outtake-2.wav",
      durationLabel: "0:06",
      note: "Placeholder outtake clip — replace public/media/audio/outtake-2.wav",
    },
    {
      id: 3,
      title: "Take 3",
      audioSrc: "/media/audio/outtake-3.wav",
      durationLabel: "0:06",
      note: "Placeholder outtake clip — replace public/media/audio/outtake-3.wav",
    },
  ] as OuttakeItem[],
};

export const FRIEND_MESSAGES: FriendMessage[] = [
  {
    id: "juliana",
    sender: "Juliana",
    role: "Sister",
    displayTitle: "Juliana · Sister",
    body: `Happy Birthday to the most amazing sister! 🎉❤️ Today, I celebrate not just your birthday, but the incredible person you are. Thank you for being a source of love, strength, laughter, and endless support. Having you as my sister is one of life's greatest blessings. As you begin another beautiful year, I pray that God surrounds you with His favor, grants you good health, fills your heart with peace, and opens doors of greater opportunities than you've ever imagined. May your dreams come true, your efforts be rewarded, and your days be filled with genuine happiness. Keep shining, keep smiling, and never stop believing in yourself because the best is still ahead of you. Happy Birthday once again, dear sister. I love you so much, and I pray this new chapter brings you nothing but joy, success, and countless reasons to celebrate. Enjoy your special day to the fullest! 🎂🎁🎈🥳 — Juliana`,
  },
  {
    id: "adeyemi",
    sender: "Adeyemi",
    displayTitle: "Adeyemi",
    body: `Oremiiiii!!! As we solemnly call ourselves—until people around us started calling us 'Oremi'—happy natal, my friend. It's always been so wonderful looking back at our time together in school, the good times and the other; you've always been there for me, and I for you, and that's why you're an important person to me.

Though life has taken us in different directions—chai! NYSC, you do this one—I want you to know I'll always cherish our bond. Seeing the person you've grown into today is truly inspiring, and I hope you eventually learn how to say 'no' sometimes, too! 😮💨

I hope your special day is filled with as much joy, warmth, and light as you've brought into the lives of everyone around you. Have an incredible celebration; you deserve the best! Oblee!

Love, Adeyemi`,
  },
  {
    id: "toluene",
    sender: "My Toluene",
    displayTitle: "My Toluene",
    body: `*ANUOLUWAPO, a soul that fits into all facets of life* 

Dear Bestie, You are a rare gem. The one that can be soft in one room, strong in another, playful here, wise there, and still feel like the same person all through it. 

You're proof that one heart can hold multitudes. You fit into the laughter, the deep talks, the chaos, the calm, the dreams, and even the messy middle of life. You make every facet brighter just by being in it.

From our Y.A.T days to now, you've always been the glue, the light, the one who turns ordinary moments into memories we still laugh about.

Thank you for being my bestie in every version of me.  

Happy birthday, My Beauty Queen ❤️🎉
I'll always be here rooting for you.
I pray you'll do better in life. 
Kings will come to the brightness of your rising.
God will bless you in due time.
And He will perfect all that is yours.

My guyyyyyyyy for life 💯❤️
Let's keep pushing boundaries and achieving greatness together!
I love you big timeeeeeeee`,
  },
  {
    id: "bobo",
    sender: "Bobo",
    role: "Brother",
    displayTitle: "Bobo · Brother",
    body: `HAPPY BIRTHDAY TO MY GEE FOR LIFE (The heart of our family❤️)..

Today, I celebrate not just my sister, but one of the greatest blessings God has ever given me. If I had the chance to choose my family all over again, I would choose you every single time.

You've always been more than just an elder sister. Even though you're only two years older than me, you've carried yourself with the wisdom, strength, and love of someone far beyond your age. You've been my safe place, my biggest encourager, and one person I know I can always count on.

One thing I'll never stop admiring about you is your heart. You always make the right decisions, even when they're difficult. You put everyone before yourself, especially our family, and you carry burdens that many people don't even know about. Even when life is hard on you, you still find a way to be there for others. That kind of love is rare.

Your love feels like home. It feels like peace. It feels like paradise. You have this beautiful way of showing up for people when they're at their lowest, even when you're silently fighting your own battles. You never let your pain stop you from caring for others, and that's one of the many reasons I admire you so much.

Thank you for every sacrifice you've made, every prayer you've whispered for me, every correction that came from love, every word of encouragement, every smile, every act of kindness, and every moment you've chosen us over yourself. I may not say it enough, but I see it all, and I will never take it for granted.

I pray that this new chapter of your life will be the one where God begins to reward every seed of love, every sacrifice, every silent tear, and every selfless act you've sown into the lives of others. May He fill your heart with the same joy you've given to so many people. May He grant every secret prayer of your heart and bless you beyond anything you have ever imagined.

Thank you for being my sister.
Thank you for being my peace.
Thank you for being my strength.
Thank you for being my gee for life.

I love you more than words can ever express, and I pray that no matter how old we grow, we'll always have this bond. Keep shining, keep smiling, and never stop being the incredible woman that you are.

Happy Birthday once again, my gee for life. May God continue to keep you, strengthen you, and make your life a living testimony of His goodness.

I love you. Always. ❤️`,
  },
];

export const SECRET_REEL_CONTENT = {
  eyebrow: "UNMARKED REEL",
  prompt: "tap to open",
  letter: `Dear Old Me,

If only you could see us now.

I know how heavy last year felt. I know the nights you stayed awake worrying, the silent tears, the disappointments, and the moments you wondered if things would ever get better. You kept smiling even when your heart was tired, and somehow, you found the strength to keep going.

I just want to say thank you. Thank you for not giving up on us. Every setback you faced, every lesson you learned, and every step you took brought me here. Life still isn't perfect, but we're stronger, wiser, and a little kinder to ourselves because of everything you went through.

So, if I could tell you one thing, it would be this: keep believing. The hard days won't last forever, and one day you'll look back and realize that you survived every moment you thought would break you and like I always say; This too shall pass❤️

I'm proud of you. Always.

Love,
Your Present Self.`,
};

export const OUTRO_CONTENT = {
  endMovieButton: "End the Movie",
  rackLabel: "— For Her —",
  cdLabel: "PLAY ME",
  prompt: "Tap the CD to begin",
  videoPlaceholderText: "🎬 [His video message plays here]",
  continueButton: "Tap to continue",
  cakePrompt: "Blow out your candle 🎂",
  cakeFallbackBtn: "Can't blow? Tap here",
  finalWishLine1: "Wishing you a birthday",
  finalWishLine2: "as beautiful as you are.",
  finalSignature: "SOFTSITES",
};
