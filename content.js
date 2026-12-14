// Увесь видимий текст сайту — у цьому файлі.
// Міняйте слова в лапках. Не видаляйте коми, лапки та дужки { } [ ].
// Бренд лише smody. Хендл X: smodyyy.
// Не пишіть перегляди, лайки, рік у підвалі і слово kapsho.

const SITE = {
  siteUrl: "https://smodyy.github.io",
  brand: "smody",
  fullName: "Oleh Maksymov",
  xHandle: "smodyyy",

  meta: {
    title: "smody - X & community growth | web3 creator",
    description: "Oleh Maksymov (smody). X account growth and community management for web3 teams. Remote from Poland (CET). Open to work."
  },

  nav: [
    { href: "#strategy", label: "strategy" },
    { href: "#top", label: "smody", logo: true },
    { href: "#about", label: "about" }
  ],

  hero: {
    words: ["smody.", "X growth", "and community."],
    line: "For web3 teams. Open to work.",
    alt: "smody, glitchy black hair, pink shirt"
  },

  about: {
    id: "about",
    kicker: "about",
    title: "Oleh Maksymov",
    cardTitle: "Poland, CET",
    text: "Remote. I run the account, the Discord, and the week in between."
  },

  duel: {
    id: "duel",
    kicker: "experience",
    title: "Duel Duck",
    role: "Community manager",
    when: "March to November 2026",
    points: [
      "Ran the Discord. Mostly tech support, plus the chat.",
      "Led the ambassador program as the only person on it. Reviewed their tasks and gave feedback on budget.",
      "The bridge between the ambassadors and the team."
    ],
    credit: "Duck mark from the Duel Duck brand kit."
  },

  strategy: {
    id: "strategy",
    kicker: "strategy",
    title: "How an account gets taken over.",
    steps: [
      { title: "Read who is already there", text: "Followers, following, and who actually replies. The list is the brief." },
      { title: "Map the room", text: "Which regions the audience is in, and which regions we are trying to reach." },
      { title: "Set the clock from the map", text: "Posting hours follow that audience. Not a habit, and not a guess." },
      { title: "Find the niche", text: "The accounts worth standing next to. Then reply to the right people, not to everyone." },
      { title: "Track the week", text: "Before and after. What moved, what did not, which format won." },
      { title: "Change next week", text: "Keep the format that worked. Drop the one that didn't. Then run it again." }
    ]
  },

  skills: {
    id: "skills",
    kicker: "skills",
    title: "What I actually use.",
    items: [
      { name: "X growth", caption: "Voice, a weekly plan, then the sheet." },
      { name: "Community management", caption: "The room after the announcement." },
      { name: "Discord", caption: "Tickets, chat, the people who stay." },
      { name: "Ambassador programs", caption: "Tasks, review, one point of contact." },
      { name: "Google Sheets", caption: "Yep, I like boring things. Boring things always win, iykyk", wide: true },
      { name: "Figma", caption: "When a post needs to look considered." },
      { name: "Canva", caption: "Same day. Still on brief." },
      { name: "AI video", caption: "Short video, when the post needs to move." },
      { name: "AI agents", caption: "Sorting and first drafts. What ships is still a decision." }
    ]
  },

  contact: {
    id: "contact",
    kicker: "contact",
    title: "Open to work.",
    line: "Poland, CET. Remote. Tell me the account.",
    items: [
      { name: "X", caption: "@smodyyy", href: "https://x.com/smodyyy" },
      { name: "Telegram", caption: "t.me/smoooody", href: "https://t.me/smoooody" },
      { name: "Email", caption: "smodycontct@gmail.com", href: "mailto:smodycontct@gmail.com" },
      { name: "Discord", caption: "smodyyy", copy: "smodyyy" }
    ]
  },

  readout: {
    label: "important to read",
    line: "And yeah, I value my reputation, so your reputation matters to me too, because my reputation depends on your reputation, and your reputation depends on my reputation..."
  },

  ui: {
    close: "Close",
    skip: "Skip to content",
    copied: "Copied",
    loading: "Loading"
  }
};
