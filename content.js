// Увесь видимий текст сайту — у цьому файлі.
// Міняйте слова в лапках. Не видаляйте коми, лапки та дужки { } [ ].
// Після збереження на GitHub сайт оновиться приблизно за хвилину.
//
// Хендл X: smodyyy. Посилання збирається саме: https://x.com/smodyyy
// Адреса сайту (GitHub) інша: https://smodyy.github.io — це поле siteUrl.
// Бренд на сторінці лише smody. Не додавайте друге ім'я в дужках.
// Не пишіть, що пости лише текст або що відео не робите.

const SITE = {
  siteUrl: "https://smodyy.github.io",

  brand: "smody",
  displayName: "smody",

  fullName: "Oleh Maksymov",

  positioning: "X & community growth | web3, with a spreadsheet",

  openToWork: "Open to work",

  location: "Poland (CET)",
  availability: "Remote",
  hours: "Flexible hours",

  xHandle: "smodyyy",

  meta: {
    title: "smody - X & community growth | web3 creator",
    description: "Oleh Maksymov (smody). X growth, ghostwriting, Discord, ambassador programs, campaign posts, and AI video. Remote from Poland (CET). Open to work."
  },

  avatar: {
    src: "mascot.png",
    alt: "Plush smody mascot with both arms up, pink shirt, seen from the back",
    width: 857,
    height: 1084
  },

  contact: {
    xLabel: "X",
    telegramUrl: "https://t.me/smoooody",
    telegramLabel: "Telegram",
    discord: "smodyyy",
    discordLabel: "Discord",
    discordCopied: "Copied",
    email: "smodycontct@gmail.com",
    emailLabel: "Email",
    cvFile: "cv.pdf",
    cvLabel: "Download CV",
    cvMeta: "PDF"
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Proof", href: "#proof" },
    { label: "Contact", href: "#contact" }
  ],

  about: {
    eyebrow: "About",
    title: "The person behind the account.",
    paragraphs: [
      "I'm Oleh. On X, smody. Poland, CET, remote, and awake when the timeline is.",
      "The account is mine: voice, weekly plan, the sheet, the lists. NFT and Solana.",
      "Mar to Nov 2026, community manager at Duel Duck. Discord, tickets, ambassadors. Solo."
    ]
  },

  services: {
    eyebrow: "What I do",
    title: "No agency fog.",
    items: [
      {
        title: "X growth & ghostwriting",
        text: "Voice, a week of posts, lists, then the numbers. Mine, and for founders."
      },
      {
        title: "Community / Discord",
        text: "Chat, tickets, the people who stay. That was Duel Duck."
      },
      {
        title: "Ambassador programs",
        text: "Tasks, a review, one person they can ping. That was me."
      },
      {
        title: "Campaigns & AI video",
        text: "Agency posts, including MMIX. Video too, with AI tools."
      }
    ]
  },

  experience: {
    eyebrow: "Experience",
    title: "Already done.",
    items: [
      {
        role: "Community Manager",
        org: "Duel Duck",
        useHandle: false,
        dates: "Mar 2026 - Nov 2026",
        context: "Web3 project",
        points: [
          "Discord, tickets, and the people who actually talk.",
          "Ran the ambassador program solo.",
          "Tasks, reviews, updates, and the report back."
        ]
      },
      {
        role: "Own X account",
        org: "",
        useHandle: true,
        dates: "Dec 2024 - now",
        context: "NFT and Solana",
        points: [
          "The account, end to end.",
          "Plan the week, then fix it when the replies disagree.",
          "Tracked in a sheet. Guessing is not a strategy."
        ]
      }
    ]
  },

  // Навички. Нова картка: скопіюйте { title, text }.
  // Коротко. Без вигаданих цифр.
  skills: {
    eyebrow: "Skills",
    title: "Break the glass.",
    hint: "Keep scrolling",
    items: [
      {
        title: "Tables and tracking",
        text: "The sheet. If it isn't written down, I'm guessing."
      },
      {
        title: "The right people",
        text: "Lists, niches, countries. Not a follow spray."
      },
      {
        title: "Content for that room",
        text: "One reader. NFT, Solana, founders."
      },
      {
        title: "Figma and Canva",
        text: "Figma. Canva."
      },
      {
        title: "AI agents",
        text: "They draft and sort. I decide what ships."
      },
      {
        title: "AI video",
        text: "Short videos with AI tools. On brief."
      },
      {
        title: "Community marketing",
        text: "Discord and ambassadors. I've run it solo."
      },
      {
        title: "X growth",
        text: "The account. Then the numbers say what flopped."
      }
    ]
  },

  proof: {
    eyebrow: "Proof",
    title: "The numbers, since you asked.",
    asOf: "14 Dec 2026",
    note: "Followers are the live count on 14 Dec 2026. Views, likes, and replies are the median per original post, across 71 originals from 14 Nov 2026 to 14 Dec 2026.",
    revealLabel: "see numbers",
    meme: {
      src: "mascot.png",
      alt: "Plush smody mascot with both arms up, pink shirt, seen from the back",
      width: 857,
      height: 1084,
      caption: "fine. the receipts."
    },
    stats: [
      { value: "5,146", label: "Followers" },
      { value: "~860", label: "Median views" },
      { value: "~84", label: "Median likes" },
      { value: "~52", label: "Median replies" }
    ]
  },

  process: {
    eyebrow: "How I work",
    title: "A short loop.",
    items: [
      {
        title: "Week, then replies",
        text: "Plan it. Read what came back. Change next week."
      },
      {
        title: "An address, not a vibe",
        text: "Country, niche, and who should actually see it."
      },
      {
        title: "Discord first",
        text: "The community is the people in the server."
      },
      {
        title: "One owner",
        text: "Tasks, a review, a public update, a report."
      }
    ],
    toolsNote: "Stills in Figma or Canva. Video, when it needs one, with AI tools.",
    pricing: "Scope and pricing are agreed per project."
  },

  languages: {
    eyebrow: "Languages",
    title: "Languages",
    items: ["English", "Ukrainian", "Polish", "Russian"]
  },

  contactBlock: {
    eyebrow: "Contact",
    title: "Open to work.",
    text: "Poland, CET. Remote. X, Discord, ambassadors, campaigns, and AI video.",
    pricing: "Scope and pricing are agreed per project."
  },

  footer: {
    line: "Oleh Maksymov"
  },

  ui: {
    skip: "Skip to content",
    menu: "Menu",
    close: "Close",
    navLabel: "Sections",
    cursorOpen: "open",
    cursorView: "view",
    cursorCopy: "copy",
    poke: "Poke the mascot"
  }
};
