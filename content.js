// Увесь видимий текст сайту — у цьому файлі.
// Міняйте слова в лапках. Не видаляйте коми, лапки та дужки { } [ ].
// Після збереження на GitHub сайт оновиться приблизно за хвилину.
//
// Хендл X зараз kapsho_eth. Коли переїдете на @smodyyy, замініть лише xHandle.
// Адреса сайту (GitHub) інша: https://smodyy.github.io — це поле siteUrl.

const SITE = {
  // Адреса сайту для посилань і прев'ю. Без слеша в кінці.
  siteUrl: "https://smodyy.github.io",

  // Коротке ім'я бренду в шапці.
  brand: "smody",

  // Велике ім'я на першому екрані. Текст у дужках стане другим рядком.
  displayName: "smody (kapsho)",

  // Повне ім'я, як у резюме.
  fullName: "Oleh Maksymov",

  // Рядок під ім'ям. Знак | ділить його на дві частини.
  positioning: "X & community growth | web3 creator",

  // Плашка «відкритий до роботи».
  openToWork: "Open to work",

  // Три короткі мітки під ім'ям. Порожній рядок ховає мітку.
  location: "Poland (CET)",
  availability: "Remote",
  hours: "Flexible hours",

  // Хендл X без символу @. Сайт сам зробить посилання https://x.com/хендл
  xHandle: "kapsho_eth",

  // Заголовок вкладки і опис для Google. Той самий title має лишатися в index.html.
  meta: {
    title: "smody - X & community growth | web3 creator",
    description: "Oleh Maksymov (smody / kapsho). X and community growth for web3: ghostwriting, Discord, ambassador programs, and campaign posts. Remote from Poland (CET). Open to work."
  },

  // Маскот. Щоб замінити картинку, завантажте новий файл з ім'ям mascot.png.
  avatar: {
    src: "mascot.png",
    alt: "smody mascot, seen from the back in a pink shirt",
    width: 278,
    height: 394,
    tag: "kapsho"
  },

  // Кнопки та контакти.
  contact: {
    xLabel: "X",
    telegramUrl: "https://t.me/oleh26591",
    telegramLabel: "Telegram",
    // Юзернейм Discord. Кнопка копіює його, окремого посилання немає.
    discord: "kapshoo",
    discordLabel: "Discord",
    discordCopied: "Copied",
    email: "kapshoweb3@gmail.com",
    emailLabel: "Email",
    cvFile: "cv.pdf",
    cvLabel: "Download CV",
    cvMeta: "PDF"
  },

  // Пункти меню. href має збігатися з розділом: #about, #work, #experience, #proof, #posts, #contact.
  nav: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Proof", href: "#proof" },
    { label: "Posts", href: "#posts" },
    { label: "Contact", href: "#contact" }
  ],

  about: {
    eyebrow: "About",
    title: "The account, and the community work behind it.",
    paragraphs: [
      "I'm Oleh Maksymov. On X I go by smody (kapsho). I'm based in Poland (CET) and I work remote, with flexible hours.",
      "I run my own account end to end: the voice, a weekly content plan, analytics, and lists aimed at the right countries and niches. NFT and Solana are the focus, along with community and growth on X.",
      "From March to November 2026 I was Community Manager at Duel Duck. I handled Discord chat and ticket support, and I ran the ambassador program solo."
    ]
  },

  // Картки «What I do». Нова послуга: скопіюйте один блок { title, text } і вставте ще раз.
  services: {
    eyebrow: "What I do",
    title: "Text, community, and the account itself.",
    items: [
      {
        title: "X growth & ghostwriting",
        text: "I run an account end to end: voice, a weekly plan, lists, and analytics. I write the same way for founders and teams who need a live presence on X."
      },
      {
        title: "Community management / Discord",
        text: "Discord chat, ticket support, and the day-to-day of a community that actually talks. That is the work I did at Duel Duck."
      },
      {
        title: "Ambassador programs",
        text: "I design the tasks, review the work, post updates, and stay the point of contact. At Duel Duck I ran the program solo."
      },
      {
        title: "Creator campaign posts",
        text: "Work with creator agencies on campaign posts, e.g. MMIX Activation. Text only, not video."
      }
    ]
  },

  // Досвід. Нове місце: скопіюйте блок від { до }, і вставте його в items.
  // useHandle: true підставить поточний хендл з xHandle. Для компанії лишіть false і заповніть org.
  experience: {
    eyebrow: "Experience",
    title: "Where this has already been done.",
    items: [
      {
        role: "Community Manager",
        org: "Duel Duck",
        useHandle: false,
        dates: "Mar 2026 - Nov 2026",
        context: "Web3 project",
        points: [
          "Discord chat and ticket support, plus day-to-day engagement.",
          "Ran the ambassador program solo, as the point of contact for ambassadors.",
          "Designed ambassador tasks, reviewed the work, and posted updates for the community.",
          "Accountable for program results and spend, and reported back to the team.",
          "The bridge between the team, the ambassadors, and the community."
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
          "Plan weekly content and a posting schedule.",
          "Track analytics and adjust what I post next.",
          "Network with founders and project teams."
        ]
      }
    ]
  },

  // Цифри. value пишіть так, як має виглядіти на сайті: "5,146" або "~860".
  // Знак ~ на початку лишається, число плавно дораховується.
  proof: {
    eyebrow: "Proof",
    title: "Numbers from the account.",
    asOf: "14 Dec 2026",
    note: "Followers are the live count on 14 Dec 2026. Views, likes, and replies are the median per original post, across 71 originals from 14 Nov 2026 to 14 Dec 2026.",
    // Кнопка, яка відкриває цифри. Самі числа лишаються в stats нижче.
    revealLabel: "see numbers",
    // Картинка перед цифрами. Щоб замінити: завантажте новий файл у корінь
    // репозиторію і змініть src, або замініть mascot.png, якщо лишаєте це ім'я.
    meme: {
      src: "mascot.png",
      alt: "smody mascot, seen from the back in a pink shirt",
      width: 278,
      height: 394,
      caption: "fine. the receipts."
    },
    stats: [
      { value: "5,146", label: "Followers" },
      { value: "~860", label: "Median views" },
      { value: "~84", label: "Median likes" },
      { value: "~52", label: "Median replies" }
    ]
  },

  // Пости. Новий пост: скопіюйте один блок { ... }, вставте після нього і змініть поля.
  // tag: "Campaign" для кампанії, або "" для звичайного поста. Не пишіть paid.
  posts: {
    eyebrow: "Selected posts",
    title: "Selected posts",
    intro: "Six posts from the account. The last one is a campaign post.",
    openLabel: "Open on X",
    viewsLabel: "views",
    likesLabel: "likes",
    repliesLabel: "replies",
    items: [
      {
        title: "Born in 2005",
        url: "https://x.com/kapsho_eth/status/2127345661053972684",
        views: "3,949",
        likes: "190",
        replies: "127",
        tag: "",
        date: ""
      },
      {
        title: "If people follow me without expecting a follow back",
        url: "https://x.com/kapsho_eth/status/2120094460868501675",
        views: "2,176",
        likes: "115",
        replies: "89",
        tag: "",
        date: ""
      },
      {
        title: "Reading paid partnership posts",
        url: "https://x.com/kapsho_eth/status/2119388592900325400",
        views: "1,723",
        likes: "103",
        replies: "71",
        tag: "",
        date: ""
      },
      {
        title: "Justin drama / win-posters",
        url: "https://x.com/kapsho_eth/status/2124513243204833600",
        views: "1,272",
        likes: "96",
        replies: "55",
        tag: "",
        date: ""
      },
      {
        title: "70% of CT creators pivoted to AI",
        url: "https://x.com/kapsho_eth/status/2127778520449622138",
        views: "1,103",
        likes: "87",
        replies: "52",
        tag: "",
        date: ""
      },
      {
        title: "MMIX Activation #1",
        url: "https://x.com/kapsho_eth/status/2126310010586079634",
        views: "811",
        likes: "81",
        replies: "45",
        tag: "Campaign",
        date: "27 Nov 2026"
      }
    ]
  },

  // Як я працюю. Новий крок: скопіюйте { title, text }.
  process: {
    eyebrow: "How I work",
    title: "A simple loop, then the people in the room.",
    items: [
      {
        title: "Weekly plan, then the numbers",
        text: "I plan the week's posts, read views and replies, and change what comes next."
      },
      {
        title: "The right audience",
        text: "I build lists and look for accounts, niches, and communities by country, so growth is aimed somewhere specific."
      },
      {
        title: "Inside the Discord",
        text: "Chat and tickets first. The community is the people in the server."
      },
      {
        title: "A program with one owner",
        text: "Ambassador tasks, a review, an update the community can see, and a report back to the team."
      }
    ],
    toolsNote: "Visuals, when a post needs one, are made in Canva or Figma. Campaign posts are text only, not video.",
    pricing: "Scope and pricing are agreed per project."
  },

  // Мови. Без рівнів. Нова мова: додайте рядок у лапках.
  languages: {
    eyebrow: "Languages",
    title: "Languages",
    items: ["English", "Ukrainian", "Polish", "Russian"]
  },

  contactBlock: {
    eyebrow: "Contact",
    title: "Open to work.",
    text: "Based in Poland (CET). Remote, flexible hours. X growth and ghostwriting, Discord and community, ambassador programs, and creator campaign posts.",
    pricing: "Scope and pricing are agreed per project."
  },

  footer: {
    line: "© 2026 Oleh Maksymov"
  },

  // Службові підписи кнопок. Їх теж можна змінити.
  ui: {
    skip: "Skip to content",
    menu: "Menu",
    close: "Close",
    navLabel: "Sections",
    // Підписи курсора. Порожній рядок лишає кільце без слова.
    cursorOpen: "open",
    cursorView: "view",
    cursorCopy: "copy"
  }
};
