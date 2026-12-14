(function () {
  "use strict";

  if (typeof SITE !== "object" || SITE === null) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var SVG = "http://www.w3.org/2000/svg";

  if (!reduce) document.documentElement.classList.add("motion");
  if (finePointer && !reduce) document.documentElement.classList.add("fine");

  function t(value) {
    return value == null ? "" : String(value);
  }

  function arr(value) {
    return Array.isArray(value) ? value : [];
  }

  function el(tag, attrs) {
    var node = document.createElement(tag);
    var opts = attrs || {};
    Object.keys(opts).forEach(function (key) {
      var value = opts[key];
      if (value == null || value === false) return;
      if (key === "class") node.className = String(value);
      else if (key === "text") node.textContent = String(value);
      else node.setAttribute(key, String(value));
    });
    for (var i = 2; i < arguments.length; i++) {
      var child = arguments[i];
      if (child == null || child === false) continue;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    }
    return node;
  }

  function safeUrl(url) {
    var value = t(url).trim();
    if (!value || /^(javascript|data|vbscript):/i.test(value)) return "";
    return value;
  }

  function safeSrc(url) {
    var value = safeUrl(url);
    if (!value || value.indexOf("..") !== -1) return "";
    if (/^https:\/\//i.test(value)) return value;
    if (/^[a-z0-9._/-]+$/i.test(value)) return value;
    return "";
  }

  function handle() {
    return t(SITE.xHandle).replace(/^@/, "").trim();
  }

  function xUrl() {
    return "https://x.com/" + encodeURIComponent(handle());
  }

  function xAt() {
    return "@" + handle();
  }

  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function splitDisplay(name) {
    var match = t(name).match(/^(.*?)\s*(\([^)]*\))\s*$/);
    if (!match) return { word: t(name).trim(), aka: "" };
    return { word: match[1].trim(), aka: match[2].trim() };
  }

  function splitPosition(line) {
    var raw = t(line);
    var cut = raw.indexOf("|");
    if (cut === -1) return [raw.trim()];
    return [raw.slice(0, cut).trim(), raw.slice(cut + 1).trim()].filter(Boolean);
  }

  function parseStat(raw) {
    var source = t(raw).trim();
    var prefix = "";
    var body = source;
    if (body.charAt(0) === "~") {
      prefix = "~";
      body = body.slice(1).trim();
    }
    var number = Number(body.replace(/,/g, ""));
    if (!isFinite(number)) return null;
    return { prefix: prefix, number: number, raw: source };
  }

  function formatCount(parsed, value) {
    var rounded = Math.round(value);
    var body = String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parsed.prefix + body;
  }

  function svgEl(name, attrs) {
    var node = document.createElementNS(SVG, name);
    Object.keys(attrs || {}).forEach(function (key) {
      node.setAttribute(key, attrs[key]);
    });
    return node;
  }

  function icon(kind) {
    var paths = {
      x: "M14.7 3H17l-5.3 6.1L18 21h-2.4l-4.3-5.6L6.6 21H4.2l5.7-6.5L4 3h2.5l3.9 5.1L14.7 3Zm.9 16.2h1.3L8.5 4.7H7.1l8.5 14.5Z",
      telegram: "M21.6 4.4 2.9 11.2c-.8.3-.8.8-.1 1l4.8 1.5 11.1-7c.5-.3 1-.1.6.2l-9 8.1-.3 4.6c.4.8 1 .4 1.3.2l2.8-2.6 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.2-.5-1.7-1.3-1.4Z",
      mail: "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1.2 2 7.8 5.1L19.8 7H4.2Zm15.6 2.2-7.2 4.7a1 1 0 0 1-1.1 0L4.2 9.2V17h15.6V9.2Z",
      download: "M12 3a1 1 0 0 1 1 1v8.2l2.6-2.6a1 1 0 1 1 1.4 1.4l-4.3 4.3a1 1 0 0 1-1.4 0l-4.3-4.3a1 1 0 1 1 1.4-1.4L11 12.2V4a1 1 0 0 1 1-1ZM5 19a1 1 0 0 1 1-1h12a1 1 0 1 1 0 2H6a1 1 0 0 1-1-1Z"
    };
    var svg = svgEl("svg", { viewBox: "0 0 24 24", class: "icon", "aria-hidden": "true" });
    if (kind === "copy") {
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "1.8");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
      svg.appendChild(svgEl("rect", { x: "9", y: "9", width: "11", height: "11", rx: "2" }));
      svg.appendChild(svgEl("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" }));
      return svg;
    }
    svg.appendChild(svgEl("path", { fill: "currentColor", d: paths[kind] || "" }));
    return svg;
  }

  function linkBtn(href, label, kind, external) {
    var url = safeUrl(href);
    var link = el("a", { class: "btn", href: url || "#" });
    if (!url) link.setAttribute("aria-disabled", "true");
    if (external && url) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    if (kind) link.appendChild(icon(kind));
    link.appendChild(el("span", { text: label }));
    return link;
  }

  function discordButton() {
    var contact = SITE.contact || {};
    var name = t(contact.discord);
    var button = el("button", {
      type: "button",
      class: "btn btn-discord",
      "data-copy": name
    });
    button.appendChild(icon("copy"));
    var label = (contact.discordLabel || "Discord") + " · " + name;
    button.appendChild(el("span", { class: "btn-v", "aria-live": "polite", text: label }));
    button.dataset.copyLabel = label;
    return button;
  }

  function cvButton() {
    var contact = SITE.contact || {};
    var href = safeUrl(contact.cvFile || "cv.pdf") || "cv.pdf";
    var link = el("a", { class: "btn btn-solid", href: href });
    link.setAttribute("download", "");
    link.appendChild(icon("download"));
    link.appendChild(el("span", { text: contact.cvLabel || "Download CV" }));
    if (contact.cvMeta) link.appendChild(el("span", { class: "file-tag", text: contact.cvMeta }));
    return link;
  }

  function actions() {
    var contact = SITE.contact || {};
    var row = el("div", { class: "actions" });
    var x = linkBtn(xUrl(), contact.xLabel || "X", null, true);
    x.rel = "me noopener noreferrer";
    x.setAttribute("aria-label", (contact.xLabel || "X") + ", " + xAt());
    row.appendChild(x);
    row.appendChild(linkBtn(contact.telegramUrl, contact.telegramLabel || "Telegram", "telegram", true));
    row.appendChild(discordButton());
    row.appendChild(linkBtn("mailto:" + t(contact.email), contact.emailLabel || "Email", "mail", false));
    row.appendChild(cvButton());
    return row;
  }

  function eyebrow(num, label) {
    var node = el("p", { class: "eyebrow" });
    node.appendChild(el("span", { class: "idx", text: num }));
    node.appendChild(document.createTextNode(t(label)));
    return node;
  }

  function createPosition(line) {
    var block = el("p", { class: "position" });
    var parts = splitPosition(line);
    if (!reduce) block.appendChild(el("span", { class: "sr-only", text: line }));
    parts.forEach(function (part, index) {
      if (index > 0) block.appendChild(el("span", { class: "position-dot", "aria-hidden": "true" }));
      if (reduce) {
        block.appendChild(el("span", { class: "line", text: part }));
        return;
      }
      var holder = el("span", { class: "line", "aria-hidden": "true" });
      holder.appendChild(el("span", { class: "sizer", text: part }));
      holder.appendChild(el("span", { class: "live", text: part, "data-scramble": part }));
      block.appendChild(holder);
    });
    return block;
  }

  function createStat(stat) {
    var box = el("div", { class: "stat" });
    var raw = t(stat.value);
    var parsed = parseStat(raw);
    var num = el("strong", { class: "stat-num" });
    if (!reduce && parsed) {
      num.appendChild(el("span", { class: "sr-only", text: raw }));
      num.appendChild(el("span", { class: "sizer", "aria-hidden": "true", text: raw }));
      num.appendChild(el("span", {
        class: "live",
        "aria-hidden": "true",
        "data-count": "1",
        "data-final": raw,
        text: parsed.prefix + "0"
      }));
    } else {
      num.textContent = raw;
    }
    box.appendChild(num);
    box.appendChild(el("span", { class: "stat-label", text: stat.label }));
    return box;
  }

  var app = document.getElementById("app");
  if (!app) return;

  var ui = SITE.ui || {};
  var contact = SITE.contact || {};
  var names = splitDisplay(SITE.displayName || SITE.brand);
  var root = document.createDocumentFragment();

  root.appendChild(el("a", { class: "skip", href: "#main", text: ui.skip || "Skip to content" }));

  var aurora = el("div", { class: "aurora", "aria-hidden": "true" });
  aurora.appendChild(el("span", { class: "blob blob-a" }));
  aurora.appendChild(el("span", { class: "blob blob-b" }));
  aurora.appendChild(el("span", { class: "blob blob-c" }));
  root.appendChild(aurora);
  root.appendChild(el("div", { class: "noise", "aria-hidden": "true" }));
  root.appendChild(el("div", { class: "cursor-glow", "aria-hidden": "true" }));
  var header = el("header", { class: "site-header" });
  var headerInner = el("div", { class: "wrap header-inner" });
  headerInner.appendChild(el("a", { class: "logo", href: "#top", text: SITE.brand || "smody" }));
  var toggle = el("button", {
    class: "nav-toggle",
    type: "button",
    "aria-expanded": "false",
    "aria-controls": "site-nav"
  });
  var toggleLabel = el("span", { class: "sr-only", text: ui.menu || "Menu" });
  toggle.appendChild(toggleLabel);
  toggle.appendChild(el("span", { class: "burger", "aria-hidden": "true" }));
  headerInner.appendChild(toggle);

  var nav = el("nav", { id: "site-nav", class: "nav-links", "aria-label": ui.navLabel || "Sections" });
  arr(SITE.nav).forEach(function (item) {
    var href = safeUrl(item.href);
    if (!href) return;
    nav.appendChild(el("a", { href: href, text: item.label }));
  });
  headerInner.appendChild(nav);

  var status = el("span", { class: "pill header-status" });
  status.appendChild(el("i", { "aria-hidden": "true" }));
  status.appendChild(document.createTextNode(t(SITE.openToWork)));
  headerInner.appendChild(status);
  header.appendChild(headerInner);
  root.appendChild(header);

  var main = el("main", { id: "main" });

  var hero = el("section", { class: "hero", id: "top" });
  var heroGrid = el("div", { class: "wrap hero-grid" });
  var heroCopy = el("div", { class: "hero-copy" });
  var heroPill = el("span", { class: "pill" });
  heroPill.appendChild(el("i", { "aria-hidden": "true" }));
  heroPill.appendChild(document.createTextNode(t(SITE.openToWork)));
  heroCopy.appendChild(heroPill);

  var h1 = el("h1");
  h1.appendChild(el("span", { class: "word", text: names.word }));
  if (names.aka) h1.appendChild(el("span", { class: "aka", text: names.aka }));
  heroCopy.appendChild(h1);
  heroCopy.appendChild(createPosition(SITE.positioning));
  heroCopy.appendChild(el("p", { class: "full-name", text: SITE.fullName }));

  var chips = el("ul", { class: "chips" });
  [SITE.location, SITE.availability, SITE.hours].forEach(function (chip) {
    if (t(chip).trim()) chips.appendChild(el("li", { class: "chip", text: chip }));
  });
  heroCopy.appendChild(chips);
  heroCopy.appendChild(actions());
  heroGrid.appendChild(heroCopy);

  var visual = el("div", { class: "hero-visual" });
  var sticker = el("div", { class: "sticker" });
  var shape = svgEl("svg", { viewBox: "0 0 200 200", class: "blob-shape", "aria-hidden": "true" });
  shape.appendChild(svgEl("path", {
    fill: "#143528",
    d: "M43.6,-58.2C55.6,-50.7,63.6,-36.5,68.4,-21.2C73.1,-5.9,74.6,10.5,69.2,24.3C63.8,38.1,51.5,49.3,37.5,57.6C23.5,65.9,7.8,71.3,-8.4,71.9C-24.6,72.5,-41.3,68.3,-53.6,58.1C-65.9,47.9,-73.8,31.7,-75.6,15C-77.4,-1.7,-73.1,-18.9,-64.3,-32.5C-55.5,-46.1,-42.2,-56.1,-28,-62.6C-13.8,-69.1,1.3,-72.1,15.4,-69.7C29.5,-67.3,31.6,-65.7,43.6,-58.2Z",
    transform: "translate(100 100) scale(1.15)"
  }));
  sticker.appendChild(shape);
  var avatar = SITE.avatar || {};
  var photo = el("img", {
    src: safeSrc(avatar.src) || "mascot.png",
    alt: t(avatar.alt),
    width: avatar.width || 278,
    height: avatar.height || 394,
    decoding: "async"
  });
  photo.setAttribute("fetchpriority", "high");
  sticker.appendChild(photo);
  if (avatar.tag) sticker.appendChild(el("span", { class: "mascot-tag", text: avatar.tag }));
  visual.appendChild(sticker);
  heroGrid.appendChild(visual);
  hero.appendChild(heroGrid);
  main.appendChild(hero);

  var about = el("section", { class: "section reveal", id: "about" });
  var aboutWrap = el("div", { class: "wrap" });
  aboutWrap.appendChild(eyebrow("01", SITE.about && SITE.about.eyebrow));
  aboutWrap.appendChild(el("h2", { text: SITE.about && SITE.about.title }));
  var prose = el("div", { class: "prose" });
  arr(SITE.about && SITE.about.paragraphs).forEach(function (paragraph) {
    prose.appendChild(el("p", { text: paragraph }));
  });
  aboutWrap.appendChild(prose);
  about.appendChild(aboutWrap);
  main.appendChild(about);

  var work = el("section", { class: "section", id: "work" });
  var workWrap = el("div", { class: "wrap" });
  workWrap.appendChild(eyebrow("02", SITE.services && SITE.services.eyebrow));
  workWrap.appendChild(el("h2", { text: SITE.services && SITE.services.title }));
  var serviceGrid = el("div", { class: "services" });
  arr(SITE.services && SITE.services.items).forEach(function (item, index) {
    var card = el("article", { class: "service reveal" });
    card.style.setProperty("--d", (index % 2) * 70 + "ms");
    card.appendChild(el("div", { class: "idx", text: pad(index + 1) }));
    card.appendChild(el("h3", { text: item.title }));
    card.appendChild(el("p", { text: item.text }));
    serviceGrid.appendChild(card);
  });
  workWrap.appendChild(serviceGrid);
  work.appendChild(workWrap);
  main.appendChild(work);

  var experience = el("section", { class: "section", id: "experience" });
  var expWrap = el("div", { class: "wrap" });
  expWrap.appendChild(eyebrow("03", SITE.experience && SITE.experience.eyebrow));
  expWrap.appendChild(el("h2", { text: SITE.experience && SITE.experience.title }));
  var jobs = el("div", { class: "jobs" });
  arr(SITE.experience && SITE.experience.items).forEach(function (item) {
    var job = el("article", { class: "job reveal" });
    var side = el("div");
    side.appendChild(el("p", { class: "when", text: item.dates }));
    if (item.context) side.appendChild(el("p", { class: "context", text: item.context }));
    job.appendChild(side);
    var body = el("div");
    body.appendChild(el("h3", { text: item.role }));
    var org = item.useHandle ? xAt() : t(item.org);
    if (org) body.appendChild(el("p", { class: "org", text: org }));
    var points = el("ul");
    arr(item.points).forEach(function (point) {
      points.appendChild(el("li", { text: point }));
    });
    body.appendChild(points);
    job.appendChild(body);
    jobs.appendChild(job);
  });
  expWrap.appendChild(jobs);
  experience.appendChild(expWrap);
  main.appendChild(experience);

  var proof = el("section", { class: "section", id: "proof" });
  var proofWrap = el("div", { class: "wrap" });
  proofWrap.appendChild(eyebrow("04", SITE.proof && SITE.proof.eyebrow));
  proofWrap.appendChild(el("h2", { text: SITE.proof && SITE.proof.title }));
  var stats = el("div", { class: "stats" });
  arr(SITE.proof && SITE.proof.stats).forEach(function (stat, index) {
    var card = createStat(stat);
    card.classList.add("reveal");
    card.style.setProperty("--d", index * 60 + "ms");
    stats.appendChild(card);
  });
  proofWrap.appendChild(stats);
  if (SITE.proof && SITE.proof.note) proofWrap.appendChild(el("p", { class: "note", text: SITE.proof.note }));
  proof.appendChild(proofWrap);
  main.appendChild(proof);

  var posts = el("section", { class: "section", id: "posts" });
  var postsWrap = el("div", { class: "wrap" });
  postsWrap.appendChild(eyebrow("05", SITE.posts && SITE.posts.eyebrow));
  postsWrap.appendChild(el("h2", { text: SITE.posts && SITE.posts.title }));
  if (SITE.posts && SITE.posts.intro) postsWrap.appendChild(el("p", { class: "lead", text: SITE.posts.intro }));
  var postGrid = el("div", { class: "posts" });
  arr(SITE.posts && SITE.posts.items).forEach(function (item, index) {
    var href = safeUrl(item.url);
    var card = el("a", { class: "post reveal", href: href || "#" });
    card.style.setProperty("--d", (index % 2) * 80 + "ms");
    if (href) {
      card.target = "_blank";
      card.rel = "noopener noreferrer";
    }
    var top = el("div", { class: "post-top" });
    top.appendChild(el("span", { class: "post-index", text: pad(index + 1) }));
    if (item.date) top.appendChild(el("span", { class: "post-date", text: item.date }));
    if (t(item.tag).trim()) top.appendChild(el("span", { class: "tag", text: item.tag }));
    card.appendChild(top);
    card.appendChild(el("h3", { text: item.title }));
    var metrics = el("ul", { class: "metrics" });
    [
      [item.views, SITE.posts.viewsLabel],
      [item.likes, SITE.posts.likesLabel],
      [item.replies, SITE.posts.repliesLabel]
    ].forEach(function (pair) {
      var li = el("li");
      li.appendChild(el("b", { text: pair[0] }));
      li.appendChild(document.createTextNode(" " + t(pair[1])));
      metrics.appendChild(li);
    });
    card.appendChild(metrics);
    card.appendChild(el("span", { class: "post-open", text: SITE.posts.openLabel || "Open on X" }));
    card.appendChild(el("span", { class: "glare", "aria-hidden": "true" }));
    postGrid.appendChild(card);
  });
  postsWrap.appendChild(postGrid);
  posts.appendChild(postsWrap);
  main.appendChild(posts);

  var process = el("section", { class: "section reveal", id: "process" });
  var processWrap = el("div", { class: "wrap" });
  processWrap.appendChild(eyebrow("06", SITE.process && SITE.process.eyebrow));
  processWrap.appendChild(el("h2", { text: SITE.process && SITE.process.title }));
  var steps = el("ol", { class: "steps" });
  arr(SITE.process && SITE.process.items).forEach(function (item, index) {
    var li = el("li");
    li.appendChild(el("span", { class: "n", text: pad(index + 1) }));
    var copy = el("div");
    copy.appendChild(el("h3", { text: item.title }));
    copy.appendChild(el("p", { text: item.text }));
    li.appendChild(copy);
    steps.appendChild(li);
  });
  processWrap.appendChild(steps);
  if (SITE.process && SITE.process.toolsNote) {
    processWrap.appendChild(el("p", { class: "tools-note", text: SITE.process.toolsNote }));
  }
  if (SITE.process && SITE.process.pricing) {
    processWrap.appendChild(el("p", { class: "callout", text: SITE.process.pricing }));
  }
  process.appendChild(processWrap);
  main.appendChild(process);

  var languages = el("section", { class: "section", id: "languages" });
  var langWrap = el("div", { class: "wrap" });
  langWrap.appendChild(eyebrow("07", SITE.languages && SITE.languages.eyebrow));
  langWrap.appendChild(el("h2", { text: SITE.languages && SITE.languages.title }));
  var langList = el("ul", { class: "langs" });
  arr(SITE.languages && SITE.languages.items).forEach(function (language) {
    langList.appendChild(el("li", { class: "reveal", text: language }));
  });
  langWrap.appendChild(langList);
  languages.appendChild(langWrap);
  main.appendChild(languages);

  var contactSection = el("section", { class: "section", id: "contact" });
  var contactWrap = el("div", { class: "wrap" });
  contactWrap.appendChild(eyebrow("08", SITE.contactBlock && SITE.contactBlock.eyebrow));
  contactWrap.appendChild(el("h2", { text: SITE.contactBlock && SITE.contactBlock.title }));
  var panel = el("div", { class: "contact-panel reveal" });
  if (SITE.contactBlock && SITE.contactBlock.text) {
    panel.appendChild(el("p", { class: "lead", text: SITE.contactBlock.text }));
  }
  var mail = el("p", { class: "contact-email" });
  mail.appendChild(el("a", { href: "mailto:" + t(contact.email), text: contact.email }));
  panel.appendChild(mail);
  panel.appendChild(actions());
  if (SITE.contactBlock && SITE.contactBlock.pricing) {
    panel.appendChild(el("p", { class: "callout", text: SITE.contactBlock.pricing }));
  }
  contactWrap.appendChild(panel);
  contactSection.appendChild(contactWrap);
  main.appendChild(contactSection);

  root.appendChild(main);

  var footer = el("footer", { class: "site-footer" });
  var footerInner = el("div", { class: "wrap footer-inner" });
  footerInner.appendChild(el("span", { text: SITE.footer && SITE.footer.line }));
  var footerLinks = el("span");
  var footerX = el("a", { href: xUrl(), text: xAt() });
  footerX.target = "_blank";
  footerX.rel = "me noopener noreferrer";
  footerLinks.appendChild(footerX);
  footerLinks.appendChild(document.createTextNode(" · "));
  footerLinks.appendChild(el("a", { href: "mailto:" + t(contact.email), text: contact.email }));
  footerInner.appendChild(footerLinks);
  footer.appendChild(footerInner);
  root.appendChild(footer);

  app.appendChild(root);

  function closeMenu() {
    if (!header.classList.contains("is-open")) return;
    var inside = nav.contains(document.activeElement);
    header.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggleLabel.textContent = ui.menu || "Menu";
    if (inside) toggle.focus();
  }

  function openMenu() {
    header.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggleLabel.textContent = ui.close || "Close";
  }

  toggle.addEventListener("click", function () {
    if (header.classList.contains("is-open")) closeMenu();
    else openMenu();
  });

  nav.addEventListener("click", function (event) {
    if (event.target && event.target.closest("a")) closeMenu();
  });

  document.addEventListener("click", function (event) {
    if (!header.classList.contains("is-open")) return;
    if (header.contains(event.target)) return;
    closeMenu();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 980) closeMenu();
  });

  function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(value);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = value;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      try {
        var ok = document.execCommand("copy");
        document.body.removeChild(area);
        if (ok) resolve();
        else reject();
      } catch (error) {
        document.body.removeChild(area);
        reject(error);
      }
    });
  }

  document.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", function () {
      var value = button.getAttribute("data-copy") || "";
      var label = button.querySelector(".btn-v");
      var original = button.dataset.copyLabel || (label ? label.textContent : value);
      copyText(value).then(function () {
        button.classList.add("is-copied");
        if (label) label.textContent = contact.discordCopied || "Copied";
        window.setTimeout(function () {
          button.classList.remove("is-copied");
          if (label) label.textContent = original;
        }, 1600);
      }).catch(function () {
        if (label) label.textContent = original;
      });
    });
  });

  function initReveal() {
    if (reduce || !("IntersectionObserver" in window)) return;
    var nodes = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    if (!nodes.length) return;
    var watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var node = entry.target;
        node.classList.add("is-in");
        watcher.unobserve(node);
        window.setTimeout(function () { node.classList.add("is-settled"); }, 900);
      });
    }, { threshold: 0.01, rootMargin: "0px 0px 120px 0px" });
    nodes.forEach(function (node) {
      var rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) return;
      node.classList.add("is-wait");
      watcher.observe(node);
    });
  }

  function initCount() {
    if (reduce) return;
    var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));
    if (!nodes.length) return;
    function play(node) {
      if (node.dataset.done === "1") return;
      var parsed = parseStat(node.dataset.final || "");
      if (!parsed) return;
      node.dataset.done = "1";
      var start = performance.now();
      var duration = 1100;
      function frame(now) {
        var progress = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - progress, 3);
        if (progress < 1) {
          node.textContent = formatCount(parsed, parsed.number * eased);
          requestAnimationFrame(frame);
        } else {
          node.textContent = parsed.raw;
        }
      }
      requestAnimationFrame(frame);
    }
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (node) { node.textContent = node.dataset.final || node.textContent; });
      return;
    }
    var watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        watcher.unobserve(entry.target);
        play(entry.target);
      });
    }, { threshold: 0.5 });
    nodes.forEach(function (node) { watcher.observe(node); });
  }

  function initScramble() {
    if (reduce) return;
    var chars = "abcdefghijklmnopqrstuvwxyz";
    document.querySelectorAll("[data-scramble]").forEach(function (node) {
      var finalText = node.getAttribute("data-scramble") || "";
      var duration = 850;
      var start = performance.now();
      function frame(now) {
        var progress = Math.min(1, (now - start) / duration);
        var keep = Math.floor(progress * finalText.length);
        var out = "";
        for (var i = 0; i < finalText.length; i++) {
          var ch = finalText.charAt(i);
          if (i < keep || !/[a-z0-9]/i.test(ch)) out += ch;
          else out += chars.charAt((Math.random() * chars.length) | 0);
        }
        node.textContent = progress < 1 ? out : finalText;
        if (progress < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }

  function trackPointer(target, onMove, onLeave) {
    var frame = 0;
    var last = null;
    target.addEventListener("pointermove", function (event) {
      if (event.pointerType && event.pointerType !== "mouse") return;
      last = event;
      if (frame) return;
      frame = requestAnimationFrame(function () {
        frame = 0;
        if (last) onMove(last);
      });
    });
    target.addEventListener("pointerleave", onLeave);
    target.addEventListener("pointercancel", onLeave);
  }

  function initTilt() {
    if (reduce || !finePointer) return;
    document.querySelectorAll(".post").forEach(function (card) {
      trackPointer(card, function (event) {
        var rect = card.getBoundingClientRect();
        var px = (event.clientX - rect.left) / rect.width;
        var py = (event.clientY - rect.top) / rect.height;
        var rotY = (px - 0.5) * 7;
        var rotX = (0.5 - py) * 7;
        card.style.transform = "rotateX(" + rotX.toFixed(2) + "deg) rotateY(" + rotY.toFixed(2) + "deg)";
        card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
      }, function () {
        card.style.transform = "";
      });
    });
  }

  function initMagnetic() {
    if (reduce || !finePointer) return;
    document.querySelectorAll(".btn").forEach(function (button) {
      var currentX = 0;
      var currentY = 0;
      var targetX = 0;
      var targetY = 0;
      var running = false;
      function loop() {
        currentX += (targetX - currentX) * 0.22;
        currentY += (targetY - currentY) * 0.22;
        var settled = Math.abs(targetX - currentX) < 0.25 && Math.abs(targetY - currentY) < 0.25;
        if (settled && targetX === 0 && targetY === 0) {
          button.style.transform = "";
          running = false;
          return;
        }
        button.style.transform = "translate3d(" + currentX.toFixed(2) + "px," + currentY.toFixed(2) + "px,0)";
        if (settled) {
          running = false;
          return;
        }
        requestAnimationFrame(loop);
      }
      function kick() {
        if (!running) {
          running = true;
          requestAnimationFrame(loop);
        }
      }
      button.addEventListener("pointermove", function (event) {
        if (event.pointerType && event.pointerType !== "mouse") return;
        var rect = button.getBoundingClientRect();
        var dx = event.clientX - (rect.left + rect.width / 2);
        var dy = event.clientY - (rect.top + rect.height / 2);
        targetX = Math.max(-8, Math.min(8, dx * 0.28));
        targetY = Math.max(-6, Math.min(6, dy * 0.35));
        kick();
      });
      function reset() {
        targetX = 0;
        targetY = 0;
        kick();
      }
      button.addEventListener("pointerleave", reset);
      button.addEventListener("pointercancel", reset);
    });
  }

  function initGlow() {
    if (reduce || !finePointer) return;
    var glow = document.querySelector(".cursor-glow");
    if (!glow) return;
    var currentX = 0;
    var currentY = 0;
    var targetX = -999;
    var targetY = -999;
    var running = false;
    var active = false;
    function loop() {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      glow.style.transform = "translate3d(" + (currentX - 220).toFixed(1) + "px," + (currentY - 220).toFixed(1) + "px,0)";
      if (Math.abs(targetX - currentX) < 0.4 && Math.abs(targetY - currentY) < 0.4) {
        running = false;
        return;
      }
      requestAnimationFrame(loop);
    }
    document.addEventListener("pointermove", function (event) {
      if (event.pointerType && event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;
      active = true;
      if (!running) {
        running = true;
        requestAnimationFrame(loop);
      }
    }, { passive: true });
    document.addEventListener("pointerleave", function () {
      if (!active) return;
      active = false;
    });
  }

  function initSpy() {
    if (!("IntersectionObserver" in window)) return;
    var links = Array.prototype.slice.call(nav.querySelectorAll("a"));
    var sections = links.map(function (link) {
      var id = (link.getAttribute("href") || "").replace("#", "");
      return document.getElementById(id);
    }).filter(Boolean);
    if (!sections.length) return;
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) {
          var on = link.getAttribute("href") === "#" + entry.target.id;
          if (on) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0.01 });
    sections.forEach(function (section) { spy.observe(section); });
  }

  window.addEventListener("scroll", function () {
    header.classList.toggle("is-stuck", window.scrollY > 8);
  }, { passive: true });

  document.addEventListener("visibilitychange", function () {
    document.documentElement.classList.toggle("is-paused", document.hidden);
  });

  function initMeta() {
    var meta = SITE.meta || {};
    if (meta.title) document.title = meta.title;
    var description = document.querySelector('meta[name="description"]');
    if (description && meta.description) description.setAttribute("content", meta.description);
    var base = t(SITE.siteUrl).replace(/\/$/, "");
    var imageSrc = safeSrc(avatar.src);
    var data = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: t(SITE.fullName),
      alternateName: [t(SITE.brand), t(SITE.displayName)].filter(Boolean),
      url: base ? base + "/" : undefined,
      email: t(contact.email),
      jobTitle: t(SITE.positioning),
      description: t(meta.description),
      knowsLanguage: arr(SITE.languages && SITE.languages.items),
      sameAs: [xUrl(), safeUrl(contact.telegramUrl)].filter(Boolean),
      homeLocation: { "@type": "Place", name: "Poland" }
    };
    if (imageSrc && base) data.image = /^https:\/\//i.test(imageSrc) ? imageSrc : base + "/" + imageSrc;
    var script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  }

  initReveal();
  initCount();
  initScramble();
  initTilt();
  initMagnetic();
  initGlow();
  initSpy();
  initMeta();
})();
