// Увесь видимий текст сайту — у цьому файлі.
// Міняйте слова в лапках. Не видаляйте коми, лапки та дужки { } [ ].
// Бренд лише smody. Хендл X: smodyyy.
// Картинку фіналу можна замінити: ending.src, файл у корені репозиторію.

const SITE = {
  siteUrl: "https://smodyy.github.io",
  brand: "smody",
  fullName: "Oleh Maksymov",
  xHandle: "smodyyy",

  meta: {
    title: "smody - X & community growth | web3 creator",
    description: "Oleh Maksymov (smody). X growth, ghostwriting, Discord, ambassador programs, campaign posts, and AI video. Remote from Poland (CET). Open to work."
  },

  intro: {
    hello: "heyyyy, i'm smodyyyy",
    hint: "click the empty space",
    mascot: "mascot.png",
    alt: "smody, a cartoon with glitchy black hair, big eyes, and a pink shirt, pointing at himself"
  },

  folders: [
    { id: "skills", label: "Skills" },
    { id: "work", label: "Work" },
    { id: "proof", label: "Proof" },
    { id: "contact", label: "Contact" },
    { id: "about", label: "About" }
  ],

  skills: {
    title: "Skills",
    items: [
      { name: "Google Sheets", caption: "Yep, I like boring things. Boring things always win, iykyk." },
      { name: "The right people", caption: "I don't spray follows. I build the room, then I walk into it." },
      { name: "Content for those people", caption: "One reader. NFT, Solana, founders. Not the timeline as a personality." },
      { name: "Figma", caption: "When the post needs to look like someone cared." },
      { name: "Canva", caption: "The fast one. Same day. Still on brief." },
      { name: "AI agents", caption: "They sort and draft. I still decide what ships." },
      { name: "AI video", caption: "Short, on brief. Not a film-school thesis." },
      { name: "Community marketing", caption: "Discord and ambassadors. I've run that solo." },
      { name: "X growth", caption: "The account. Then the numbers tell me what was a waste." }
    ]
  },

  work: {
    title: "Work",
    items: [
      { name: "X growth & ghostwriting", caption: "Voice, a week of posts, lists, then the sheet. For my account and for founders." },
      { name: "Community / Discord", caption: "Chat, tickets, the people who stay. That was the Duel Duck day job." },
      { name: "Ambassador programs", caption: "Tasks, a review, one person they can ping. Solo." },
      { name: "Campaigns & AI video", caption: "Agency posts, including MMIX. If it needs a video, I make it with AI tools." },
      { name: "Duel Duck", caption: "Community manager, Mar 2026 to Nov 2026. No 12-person slide." },
      { name: "Own X account", caption: "Dec 2024 and counting. NFT and Solana. The sheet stays open." }
    ]
  },

  proof: {
    title: "Proof",
    note: "Followers are the live count on 14 Dec 2026. The rest are medians per original post, 71 originals, 14 Nov 2026 to 14 Dec 2026.",
    items: [
      { name: "5,146 followers", caption: "The live count. Not a screenshot from a good week." },
      { name: "~860 median views", caption: "Median, not the one post I would brag about." },
      { name: "~84 median likes", caption: "Same window. Boring on purpose, which is the point." },
      { name: "~52 median replies", caption: "People talk back. That's the number I actually watch." }
    ]
  },

  contact: {
    title: "Contact",
    items: [
      { name: "X", caption: "@smodyyy. The account.", href: "https://x.com/smodyyy" },
      { name: "Telegram", caption: "smoooody. Yes, that many o's.", href: "https://t.me/smoooody" },
      { name: "Email", caption: "smodycontct@gmail.com", href: "mailto:smodycontct@gmail.com" },
      { name: "Discord", caption: "smodyyy. This one copies the name.", copy: "smodyyy" },
      { name: "CV", caption: "The formal version, if you want it.", href: "cv.pdf" }
    ]
  },

  about: {
    title: "About",
    items: [
      { name: "Oleh Maksymov", caption: "Poland, CET. Remote. Awake when the timeline is." },
      { name: "smody", caption: "That's the name on X. NFT and Solana are the room." },
      { name: "Open to work", caption: "Scope and pricing are agreed per project. I don't invent a rate card." }
    ]
  },

  ending: {
    src: "ending.png",
    alt: "smody lying down, holding a green energy drink can",
    line: "And yeah, I value my reputation, so your reputation matters to me too, because my reputation depends on your reputation, and your reputation depends on my reputation..."
  },

  ui: {
    back: "Close",
    skip: "Skip to content",
    cursorOpen: "open",
    cursorView: "view",
    cursorCopy: "copy",
    copied: "Copied"
  }
};
