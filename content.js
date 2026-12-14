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
    kicker: "my name is",
    title: "Oleh",
    line: "Ukrainian, living in Poland. CET. Remote.",
    more: "The account, the Discord, and the week in between."
  },

  duel: {
    id: "duel",
    kicker: "experience",
    title: "Duel Duck",
    role: "Community manager",
    when: "March to November 2026",
    points: [
      "Responsible for the ambassador program, and for its results.",
      "Ran the Discord: tech support and the chat.",
      "The bridge between the ambassadors and the team."
    ],
    foot: "forever duckish"
  },

  strategy: {
    id: "strategy",
    kicker: "strategy",
    title: "How an account gets taken over.",
    steps: [
      { title: "Read who is already there", text: "Followers, following, and who actually replies. The list is the brief." },
      { title: "Map the room", text: "Who the audience is, where they are, and which audience we want to reach." },
      { title: "Read the old posts", text: "What already went out, and which format should go out next." },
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
      { name: "Discord", caption: "Server setup and configuration. Then getting it in front of the right people, including Discord Server Discovery, so they find it in search.", wide: true },
      { name: "Ambassador programs", caption: "Tasks, review, one point of contact. Working with creators, and finding the right ones.", wide: true },
      { name: "Google Sheets", caption: "Yep, I like boring things. Boring things always win, iykyk", wide: true },
      { name: "Figma", caption: "When a post needs to look considered." },
      { name: "Canva", caption: "Same day. Still on brief." },
      { name: "AI video", caption: "Short video, when the post needs to move." },
      { name: "AI agents", caption: "Sorting and first drafts. What ships is still a decision." },
      { name: "Article writing", caption: "A post with a beginning, a middle, and a point." },
      { name: "Research", caption: "Who is talking, and what they actually care about." }
    ]
  },

  contact: {
    id: "contact",
    kicker: "contact",
    title: "DMs are open.",
    line: "Write whenever. We'll agree on the price.",
    items: [
      { name: "X", caption: "@smodyyy", href: "https://x.com/smodyyy" },
      { name: "Telegram", caption: "t.me/smoooody", href: "https://t.me/smoooody" },
      { name: "Email", caption: "smodycontct@gmail.com", href: "mailto:smodycontct@gmail.com" },
      { name: "Discord", caption: "smodyyy", copy: "smodyyy" }
    ]
  },

  readout: {
    label: "important to read",
    line: "I value my reputation, so your reputation matters to me too, because my reputation depends on your reputation, and your reputation depends on my reputation."
  },

  ui: {
    close: "Close",
    skip: "Skip to content",
    copied: "Copied",
    loading: "Loading"
  }
};
