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

  // Рядок під ім'ям. Знак | ділить його на дві частини.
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
    alt: "Plush smody mascot, seen from the back in a pink shirt",
    width: 811,
    height: 1093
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
    title: "The account, and the person who actually runs it.",
    paragraphs: [
      "I'm Oleh Maksymov. On X that's smody. Poland, CET. Remote. I answer when the timeline is awake, which is the polite version of flexible hours.",
      "The account is mine end to end: the voice, the weekly plan, the sheet, the lists. NFT and Solana are the room I actually sit in.",
      "March to November 2026 I was community manager at Duel Duck. Discord, tickets, and the ambassador program. Just me. No 12-person community slide."
    ]
  },

  services: {
    eyebrow: "What I do",
    title: "The work, without the agency fog.",
    items: [
      {
        title: "X growth & ghostwriting",
        text: "I run an account like it's a product. Voice, a week of posts, lists, then the numbers. Same job for founders who are tired of tweeting into a void."
      },
      {
        title: "Community / Discord",
        text: "Chat, tickets, and the people who stay after the announcement. That was the Duel Duck day job."
      },
      {
        title: "Ambassador programs",
        text: "Tasks, a review, an update the server can see, and one person they can ping. I was that person. Solo."
      },
      {
        title: "Campaign posts & AI video",
        text: "Campaign posts with creator agencies. MMIX Activation was one. If the post needs a video, I make it with AI tools."
      }
    ]
  },

  experience: {
    eyebrow: "Experience",
    title: "Where this already happened.",
    items: [
      {
        role: "Community Manager",
        org: "Duel Duck",
        useHandle: false,
        dates: "Mar 2026 - Nov 2026",
        context: "Web3 project",
        points: [
          "Discord chat, tickets, and the day-to-day of people who actually talk.",
          "Ran the ambassador program solo. I was the point of contact.",
          "Designed the tasks, reviewed the work, posted the updates.",
          "Owned the results and the spend, and reported back to the team.",
          "The bridge between the team, the ambassadors, and the server."
        ]
      },
      {
        role: "Own X account",
        org: "",
        useHandle: true,
        dates: "Dec 2024 - now",
        context: "NFT and Solana",
        points: [
          "Run the account end to end.",
          "Plan the week, then change it when the replies disagree.",
          "Track it in a sheet. Guessing is not a strategy.",
          "Talk to founders and project teams like a person, not a pitch deck."
        ]
      }
    ]
  },

  // Навички. Нова картка: скопіюйте { title, text }.
  // Коротко. Без вигаданих цифр. Figma і Canva можна лишати одним рядком.
  skills: {
    eyebrow: "Skills",
    title: "What I use when the post has to land.",
    hint: "Keep scrolling",
    items: [
      {
        title: "Tables and tracking",
        text: "The sheet is the job. Posts, replies, which accounts moved. If it isn't in the table, I'm guessing, and I don't like guessing."
      },
      {
        title: "The right people",
        text: "I don't spray follows. Lists, niches, countries. The people who should be in the room."
      },
      {
        title: "Content for that room",
        text: "Written for one reader. NFT, Solana, founders. Not for 'the timeline' as a personality type."
      },
      {
        title: "Figma and Canva",
        text: "Figma. Canva."
      },
      {
        title: "AI agents",
        text: "Agents do the slow pass: sort, research, a first draft. What ships is still my call."
      },
      {
        title: "AI video",
        text: "I make videos with AI tools. Short, on brief, not a film-school thesis."
      },
      {
        title: "Community marketing",
        text: "Discord, ambassadors, the daily noise that keeps a server alive. I've run that solo."
      },
      {
        title: "X growth",
        text: "The account itself. A voice, a week of posts, then the numbers tell me what was a waste."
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
      alt: "Plush smody mascot, seen from the back in a pink shirt",
      width: 811,
      height: 1093,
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
    title: "A loop, then the people in the server.",
    items: [
      {
        title: "The week, then the replies",
        text: "Plan the week. Read what came back. Change next week. Revolutionary, I know."
      },
      {
        title: "An audience with an address",
        text: "Lists by country, niche, and who should actually see it. Growth with an address, not a vibe."
      },
      {
        title: "Discord first",
        text: "Chat and tickets before the strategy doc. The community is the people in the server."
      },
      {
        title: "One owner",
        text: "Ambassador tasks, a review, an update the server can see, and a report back to the team."
      }
    ],
    toolsNote: "Stills in Figma or Canva. If a post needs a video, I make it with AI tools.",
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
    text: "Poland, CET. Remote, flexible hours. X growth, ghostwriting, Discord, ambassador programs, campaign posts, and AI video when the post needs to move.",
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
