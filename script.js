(function () {
  "use strict";

  if (typeof SITE !== "object" || SITE === null) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var SVGNS = "http://www.w3.org/2000/svg";
  if (!reduce) document.documentElement.classList.add("motion");

  function t(value) { return value == null ? "" : String(value); }
  function arr(value) { return Array.isArray(value) ? value : []; }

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

  function handle() { return t(SITE.xHandle).replace(/^@/, "").trim(); }
  function xUrl() { return "https://x.com/" + encodeURIComponent(handle()); }
  function xAt() { return "@" + handle(); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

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
    if (body.charAt(0) === "~") { prefix = "~"; body = body.slice(1).trim(); }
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
    var node = document.createElementNS(SVGNS, name);
    Object.keys(attrs || {}).forEach(function (key) { node.setAttribute(key, attrs[key]); });
    return node;
  }

  function icon(kind) {
    var paths = {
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
      svg.appendChild(svgEl("rect", { x: "9", y: "9", width: "11", height: "11", rx: "2" }));
      svg.appendChild(svgEl("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" }));
      return svg;
    }
    svg.appendChild(svgEl("path", { fill: "currentColor", d: paths[kind] || "" }));
    return svg;
  }

  var ui = SITE.ui || {};
  var contact = SITE.contact || {};
  var avatar = SITE.avatar || {};

  function linkBtn(href, label, kind, external, cursor) {
    var url = safeUrl(href);
    var link = el("a", { class: kind === "solid" ? "btn btn-solid" : "btn", href: url || "#" });
    if (cursor != null) link.setAttribute("data-cursor", cursor);
    link.setAttribute("data-gesture", "point");
    if (external && url) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
    if (kind && kind !== "solid") link.appendChild(icon(kind));
    link.appendChild(el("span", { text: label }));
    return link;
  }

  function actions() {
    var row = el("div", { class: "actions" });
    var x = linkBtn(xUrl(), contact.xLabel || "X", null, true, ui.cursorView || "view");
    x.rel = "me noopener noreferrer";
    x.setAttribute("aria-label", (contact.xLabel || "X") + ", " + xAt());
    row.appendChild(x);
    row.appendChild(linkBtn(contact.telegramUrl, contact.telegramLabel || "Telegram", "telegram", true, ui.cursorView || "view"));
    var discord = el("button", { type: "button", class: "btn", "data-copy": t(contact.discord), "data-cursor": ui.cursorCopy || "copy", "data-gesture": "point" });
    discord.appendChild(icon("copy"));
    var discordLabel = (contact.discordLabel || "Discord") + " · " + t(contact.discord);
    discord.appendChild(el("span", { class: "btn-v", "aria-live": "polite", text: discordLabel }));
    discord.dataset.copyLabel = discordLabel;
    row.appendChild(discord);
    row.appendChild(linkBtn("mailto:" + t(contact.email), contact.emailLabel || "Email", "mail", false, ui.cursorView || "view"));
    var cv = linkBtn(contact.cvFile || "cv.pdf", contact.cvLabel || "Download CV", "solid", false, ui.cursorOpen || "open");
    cv.setAttribute("download", "");
    cv.insertBefore(icon("download"), cv.firstChild);
    if (contact.cvMeta) cv.appendChild(el("span", { class: "file-tag", text: contact.cvMeta }));
    row.appendChild(cv);
    return row;
  }

  var app = document.getElementById("app");
  if (!app) return;
  var root = document.createDocumentFragment();
  root.appendChild(el("a", { class: "skip", href: "#main", text: ui.skip || "Skip to content" }));
  var pixels = el("canvas", { class: "pixels", "aria-hidden": "true" });
  root.appendChild(pixels);

  var cursor = el("div", { class: "cursor", "aria-hidden": "true" });
  cursor.innerHTML = ''
    + '<svg class="hand hand-point" viewBox="0 0 64 80" aria-hidden="true">'
    + '<path fill="#ffffff" stroke="#0B1220" stroke-width="2.5" stroke-linejoin="round" d="M28 3h10v22h8l3 8v12c0 10-8 16-18 16h-4c-10 0-16-6-16-16V33l6-6h7V3z"/>'
    + '<path fill="#00AAFF" d="M31 7h5v20h6l2 6v10c0 7-5 11-12 11h-2c-7 0-11-4-11-11V33l4-4h6V7z"/>'
    + '<path fill="#77CCFF" d="M32 7h3v16h-3z"/>'
    + '</svg>'
    + '<svg class="hand hand-grab" viewBox="0 0 64 80" aria-hidden="true">'
    + '<path fill="#ffffff" stroke="#0B1220" stroke-width="3" d="M10 28h44v34c0 6-6 10-14 10H22c-8 0-14-4-14-12z"/>'
    + '<path fill="#00AAFF" d="M14 32h36v26c0 4-4 7-10 7H24c-6 0-10-3-10-8z"/>'
    + '<path fill="#77CCFF" d="M18 32h6v16h-6zM28 32h6v16h-6zM38 32h6v16h-6z"/>'
    + '</svg>';
  root.appendChild(cursor);

  var header = el("header", { class: "site-header" });
  var pill = el("div", { class: "nav-pill solid" });
  pill.appendChild(el("a", { class: "logo", href: "#top", text: SITE.brand || "smody", "data-gesture": "point" }));
  var nav = el("nav", { id: "site-nav", class: "nav-links", "aria-label": ui.navLabel || "Sections" });
  arr(SITE.nav).forEach(function (item) {
    var href = safeUrl(item.href);
    if (!href) return;
    nav.appendChild(el("a", { href: href, text: item.label, "data-gesture": "point" }));
  });
  pill.appendChild(nav);
  var status = el("span", { class: "status" });
  status.appendChild(el("i", { "aria-hidden": "true" }));
  status.appendChild(document.createTextNode(t(SITE.openToWork)));
  pill.appendChild(status);
  var toggle = el("button", { class: "nav-toggle", type: "button", "aria-expanded": "false", "aria-controls": "site-nav", "data-gesture": "point" });
  var toggleLabel = el("span", { class: "sr-only", text: ui.menu || "Menu" });
  toggle.appendChild(toggleLabel);
  toggle.appendChild(el("span", { class: "burger", "aria-hidden": "true" }));
  pill.appendChild(toggle);
  header.appendChild(pill);
  root.appendChild(header);

  var main = el("main", { id: "main" });
  var hero = el("section", { class: "hero", id: "top" });
  var stage = el("div", { class: "hero-stage" });
  var heroCopy = el("div", { class: "hero-copy solid" });
  var h1 = el("h1");
  h1.appendChild(el("span", { class: "word", text: SITE.displayName || SITE.brand || "smody" }));
  heroCopy.appendChild(h1);
  var position = el("p", { class: "position" });
  splitPosition(SITE.positioning).forEach(function (part, index) {
    if (index > 0) position.appendChild(el("span", { class: "position-dot", "aria-hidden": "true" }));
    if (index === 0) position.appendChild(el("span", { text: part }));
    else position.appendChild(el("em", { text: part }));
  });
  heroCopy.appendChild(position);
  heroCopy.appendChild(el("p", { class: "full-name", text: SITE.fullName }));
  heroCopy.appendChild(actions());

  var hanger = el(reduce ? "div" : "button", {
    class: "hanger",
    type: reduce ? null : "button",
    "data-gesture": reduce ? null : "grab",
    "aria-label": reduce ? null : (ui.poke || "Poke the mascot")
  });
  if (reduce) hanger.setAttribute("aria-hidden", "true");
  var ropes = svgEl("svg", { class: "ropes", "aria-hidden": "true" });
  var ropeLeft = svgEl("polyline", { fill: "none", stroke: "#0B1220", "stroke-width": "2", "stroke-linecap": "round" });
  var ropeRight = svgEl("polyline", { fill: "none", stroke: "#0B1220", "stroke-width": "2", "stroke-linecap": "round" });
  ropes.appendChild(ropeLeft);
  ropes.appendChild(ropeRight);
  hanger.appendChild(ropes);
  var mascotImg = el("img", {
    class: "hang-img",
    src: safeSrc(avatar.src) || "mascot.png",
    alt: "",
    width: avatar.width || 857,
    height: avatar.height || 1084
  });
  hanger.appendChild(mascotImg);

  var chipCard = el("aside", { class: "ticket solid side-card" });
  chipCard.appendChild(el("p", { class: "kicker", text: "Where" }));
  var chips = el("ul", { class: "chips" });
  [SITE.location, SITE.availability, SITE.hours].forEach(function (chip) {
    if (t(chip).trim()) chips.appendChild(el("li", { class: "chip", text: chip }));
  });
  chipCard.appendChild(chips);
  stage.appendChild(heroCopy);
  stage.appendChild(hanger);
  stage.appendChild(chipCard);
  hero.appendChild(stage);
  main.appendChild(hero);

  function head(num, data) {
    var box = el("div", { class: "section-head" });
    box.appendChild(el("p", { class: "eyebrow", text: (num ? num + "  " : "") + t(data.eyebrow) }));
    box.appendChild(el("h2", { text: data.title }));
    return box;
  }

  function section(id, inner) {
    var node = el("section", { class: "section", id: id });
    var wrap = el("div", { class: "wrap" });
    wrap.appendChild(inner);
    node.appendChild(wrap);
    return node;
  }

  var aboutWrap = el("div");
  var aboutNote = el("div", { class: "fold solid" });
  aboutNote.appendChild(head("01", SITE.about));
  arr(SITE.about && SITE.about.paragraphs).forEach(function (paragraph) {
    aboutNote.appendChild(el("p", { text: paragraph }));
  });
  aboutWrap.appendChild(aboutNote);
  main.appendChild(section("about", aboutWrap));

  var workWrap = el("div");
  workWrap.appendChild(head("02", SITE.services));
  var serviceList = el("div", { class: "services" });
  arr(SITE.services && SITE.services.items).forEach(function (item, index) {
    var card = el("article", { class: "ticket solid" + (index % 2 ? " blue" : "") });
    card.appendChild(el("span", { class: "idx", text: pad(index + 1) }));
    card.appendChild(el("h3", { text: item.title }));
    card.appendChild(el("p", { text: item.text }));
    serviceList.appendChild(card);
  });
  workWrap.appendChild(serviceList);
  main.appendChild(section("work", workWrap));

  var expWrap = el("div");
  expWrap.appendChild(head("03", SITE.experience));
  var strip = el("div", { class: "xp-strip" });
  arr(SITE.experience && SITE.experience.items).forEach(function (item, index) {
    var card = el("article", { class: "xp-card solid" + (index % 2 ? " blue" : "") });
    card.appendChild(el("p", { class: "when", text: item.dates }));
    if (item.context) card.appendChild(el("p", { class: "context", text: item.context }));
    card.appendChild(el("h3", { text: item.role }));
    var org = item.useHandle ? xAt() : t(item.org);
    if (org) card.appendChild(el("p", { class: "org", text: org }));
    var points = el("ul");
    arr(item.points).forEach(function (point) { points.appendChild(el("li", { text: point })); });
    card.appendChild(points);
    strip.appendChild(card);
  });
  expWrap.appendChild(strip);
  main.appendChild(section("experience", expWrap));

  var skillsData = SITE.skills || {};
  var pin = el("section", { class: "pin", id: "skills" });
  var sticky = el("div", { class: "pin-sticky" });
  var dim = el("div", { class: "shard-dim", "aria-hidden": "true" });
  var shardUi = el("div", { class: "wrap shard-ui" });
  var shardHead = el("div", { class: "shard-head solid" });
  shardHead.appendChild(el("p", { class: "eyebrow", text: "04  " + t(skillsData.eyebrow) }));
  shardHead.appendChild(el("h2", { text: skillsData.title }));
  if (skillsData.hint) shardHead.appendChild(el("p", { class: "pin-hint", text: skillsData.hint }));
  var rail = el("div", { class: "pin-rail", "aria-hidden": "true" });
  var railBar = el("span");
  rail.appendChild(railBar);
  shardHead.appendChild(rail);
  var shardStage = el("div", { class: "shard-stage" });
  var CLIPS = [
    "polygon(12% 4%, 88% 0, 100% 72%, 46% 100%, 0 58%)",
    "polygon(6% 10%, 80% 0, 100% 64%, 62% 100%, 0 78%)",
    "polygon(18% 0, 100% 12%, 86% 100%, 0 84%, 0 28%)",
    "polygon(0 8%, 74% 0, 100% 48%, 70% 100%, 8% 82%)",
    "polygon(20% 0, 100% 18%, 92% 100%, 10% 88%, 0 36%)",
    "polygon(0 0, 86% 8%, 100% 70%, 40% 100%, 0 64%)",
    "polygon(14% 0, 100% 0, 88% 100%, 0 90%, 0 22%)",
    "polygon(8% 6%, 92% 0, 100% 80%, 28% 100%, 0 70%)"
  ];
  arr(skillsData.items).forEach(function (item, index) {
    var card = el("article", { class: "shard solid" });
    var glass = el("div", { class: "glass", "aria-hidden": "true" });
    glass.style.clipPath = CLIPS[index % CLIPS.length];
    var copy = el("div", { class: "shard-copy" });
    copy.appendChild(el("span", { class: "idx", text: pad(index + 1) }));
    copy.appendChild(el("h3", { text: item.title }));
    copy.appendChild(el("p", { text: item.text }));
    card.appendChild(glass);
    card.appendChild(copy);
    shardStage.appendChild(card);
  });
  shardUi.appendChild(shardHead);
  shardUi.appendChild(shardStage);
  sticky.appendChild(dim);
  sticky.appendChild(shardUi);
  pin.appendChild(sticky);
  main.appendChild(pin);

  var proof = SITE.proof || {};
  var proofWrap = el("div");
  proofWrap.appendChild(head("05", proof));
  var os = el("div", { class: "os solid" });
  var bar = el("div", { class: "os-bar" });
  bar.appendChild(el("i", { "aria-hidden": "true" }));
  bar.appendChild(el("i", { "aria-hidden": "true" }));
  bar.appendChild(el("i", { "aria-hidden": "true" }));
  bar.appendChild(el("span", { text: "receipts" }));
  os.appendChild(bar);
  var osBody = el("div", { class: "os-body" });
  var see = el("button", {
    type: "button",
    class: "see",
    id: "see-numbers",
    "aria-controls": "proof-reveal",
    "aria-expanded": "false",
    "data-cursor": ui.cursorOpen || "open",
    "data-gesture": "point",
    text: proof.revealLabel || "see numbers"
  });
  osBody.appendChild(see);
  var reveal = el("div", { id: "proof-reveal", class: "proof-reveal", hidden: "hidden" });
  var meme = proof.meme || {};
  var memeBlock = el("figure", { class: "meme" });
  memeBlock.appendChild(el("img", {
    src: safeSrc(meme.src) || "mascot.png",
    alt: t(meme.alt),
    width: meme.width || 857,
    height: meme.height || 1084
  }));
  if (meme.caption) memeBlock.appendChild(el("figcaption", { class: "meme-caption", text: meme.caption }));
  reveal.appendChild(memeBlock);
  reveal.appendChild(el("p", { class: "sr-only", text: arr(proof.stats).map(function (stat) { return t(stat.value) + " " + t(stat.label); }).join(". ") }));
  var stats = el("div", { class: "stats", "aria-hidden": "true" });
  arr(proof.stats).forEach(function (stat) {
    var raw = t(stat.value);
    var parsed = parseStat(raw);
    var box = el("div", { class: "stat" });
    var num = el("p", { class: "stat-num" });
    if (!reduce && parsed) {
      num.appendChild(el("span", { class: "sizer", text: raw }));
      num.appendChild(el("span", { class: "live", "data-count": "1", "data-final": raw, text: parsed.prefix + "0" }));
    } else num.textContent = raw;
    box.appendChild(num);
    box.appendChild(el("span", { class: "stat-label", text: stat.label }));
    stats.appendChild(box);
  });
  reveal.appendChild(stats);
  if (proof.note) reveal.appendChild(el("p", { class: "proof-note", text: proof.note }));
  osBody.appendChild(reveal);
  os.appendChild(osBody);
  proofWrap.appendChild(os);
  main.appendChild(section("proof", proofWrap));

  var processWrap = el("div");
  processWrap.appendChild(head("06", SITE.process));
  var steps = el("ol", { class: "steps timeline" });
  arr(SITE.process && SITE.process.items).forEach(function (item, index) {
    var li = el("li");
    var card = el("div", { class: "step solid" });
    card.appendChild(el("span", { class: "idx", text: pad(index + 1) }));
    card.appendChild(el("h3", { text: item.title }));
    card.appendChild(el("p", { text: item.text }));
    li.appendChild(card);
    steps.appendChild(li);
  });
  processWrap.appendChild(steps);
  if (SITE.process && SITE.process.toolsNote) processWrap.appendChild(el("p", { class: "note solid", text: SITE.process.toolsNote }));
  if (SITE.process && SITE.process.pricing) processWrap.appendChild(el("p", { class: "callout solid", text: SITE.process.pricing }));
  main.appendChild(section("process", processWrap));

  var langWrap = el("div");
  langWrap.appendChild(head("07", SITE.languages));
  var langList = el("ul", { class: "langs" });
  arr(SITE.languages && SITE.languages.items).forEach(function (language) {
    langList.appendChild(el("li", { class: "solid", text: language }));
  });
  langWrap.appendChild(langList);
  main.appendChild(section("languages", langWrap));

  var contactWrap = el("div");
  contactWrap.appendChild(head("08", SITE.contactBlock));
  if (SITE.contactBlock && SITE.contactBlock.text) contactWrap.appendChild(el("p", { class: "lead", text: SITE.contactBlock.text }));
  var tiles = el("div", { class: "tiles" });
  function tileLink(href, kicker, label, external, cursorName, gesture) {
    var node = el(href ? "a" : "button", {
      class: "tile solid" + (tiles.children.length % 2 ? " blue" : ""),
      href: href || null,
      type: href ? null : "button",
      "data-cursor": cursorName || "",
      "data-gesture": gesture || "point"
    });
    if (external && href) { node.target = "_blank"; node.rel = "noopener noreferrer"; }
    node.appendChild(el("span", { text: kicker }));
    node.appendChild(el("strong", { text: label }));
    return node;
  }
  tiles.appendChild(tileLink(xUrl(), "X", xAt(), true, ui.cursorView, "point"));
  tiles.appendChild(tileLink(safeUrl(contact.telegramUrl), "Telegram", "smoooody", true, ui.cursorView, "point"));
  tiles.appendChild(tileLink("mailto:" + t(contact.email), "Email", t(contact.email), false, ui.cursorView, "point"));
  var discordTile = tileLink("", "Discord", t(contact.discord), false, ui.cursorCopy, "point");
  discordTile.setAttribute("data-copy", t(contact.discord));
  discordTile.dataset.copyLabel = t(contact.discord);
  tiles.appendChild(discordTile);
  var cvTile = tileLink(contact.cvFile || "cv.pdf", "CV", contact.cvLabel || "Download CV", false, ui.cursorOpen, "point");
  cvTile.setAttribute("download", "");
  tiles.appendChild(cvTile);
  contactWrap.appendChild(tiles);
  if (SITE.contactBlock && SITE.contactBlock.pricing) contactWrap.appendChild(el("p", { class: "callout solid", text: SITE.contactBlock.pricing }));
  main.appendChild(section("contact", contactWrap));

  root.appendChild(main);
  var footer = el("footer", { class: "site-footer" });
  var footerInner = el("div", { class: "footer-inner solid" });
  footerInner.appendChild(el("span", { text: SITE.footer && SITE.footer.line }));
  var footerLinks = el("span");
  var footerX = el("a", { href: xUrl(), text: xAt(), "data-gesture": "point", "data-cursor": ui.cursorView || "view" });
  footerX.target = "_blank";
  footerX.rel = "me noopener noreferrer";
  footerLinks.appendChild(footerX);
  footerLinks.appendChild(document.createTextNode(" · "));
  footerLinks.appendChild(el("a", { href: "mailto:" + t(contact.email), text: contact.email, "data-gesture": "point" }));
  footerInner.appendChild(footerLinks);
  footer.appendChild(footerInner);
  root.appendChild(footer);
  app.appendChild(root);

  var lenis = null;
  if (!reduce && finePointer && typeof window.Lenis === "function") {
    try {
      lenis = new window.Lenis({ lerp: 0.085, smoothWheel: true, syncTouch: false, wheelMultiplier: 0.95 });
      (function loop(time) { lenis.raf(time); requestAnimationFrame(loop); })(performance.now());
    } catch (error) { lenis = null; }
  }

  function scrollToId(id) {
    var target = document.getElementById(id);
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: -100 });
    else target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest('a[href^="#"]');
    if (!link) return;
    var id = (link.getAttribute("href") || "").slice(1);
    if (!id || !document.getElementById(id)) return;
    event.preventDefault();
    closeMenu();
    scrollToId(id);
  });

  function closeMenu() {
    if (!header.classList.contains("is-open")) return;
    var inside = nav.contains(document.activeElement);
    header.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggleLabel.textContent = ui.menu || "Menu";
    if (lenis) lenis.start();
    if (inside) toggle.focus();
  }
  function openMenu() {
    header.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggleLabel.textContent = ui.close || "Close";
    if (lenis) lenis.stop();
  }
  toggle.addEventListener("click", function () {
    if (header.classList.contains("is-open")) closeMenu();
    else openMenu();
  });
  document.addEventListener("keydown", function (event) { if (event.key === "Escape") closeMenu(); });
  window.addEventListener("resize", function () { if (window.innerWidth > 768) closeMenu(); });

  function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(value);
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
        if (ok) resolve(); else reject();
      } catch (error) {
        document.body.removeChild(area);
        reject(error);
      }
    });
  }
  document.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", function () {
      var value = button.getAttribute("data-copy") || "";
      var label = button.querySelector("strong, .btn-v");
      var original = button.dataset.copyLabel || (label ? label.textContent : value);
      copyText(value).then(function () {
        button.classList.add("is-copied");
        if (label) label.textContent = contact.discordCopied || "Copied";
        window.setTimeout(function () {
          button.classList.remove("is-copied");
          if (label) label.textContent = original;
        }, 1400);
      }).catch(function () { if (label) label.textContent = original; });
    });
  });

  var proofStarted = false;
  see.addEventListener("click", function () {
    if (proofStarted) return;
    proofStarted = true;
    see.setAttribute("aria-expanded", "true");
    see.hidden = true;
    reveal.hidden = false;
    reveal.classList.add("is-in");
    window.setTimeout(function () {
      var nodes = reveal.querySelectorAll("[data-count]");
      if (reduce || !nodes.length) {
        nodes.forEach(function (node) { node.textContent = node.dataset.final || node.textContent; });
        return;
      }
      nodes.forEach(function (node) {
        var parsed = parseStat(node.dataset.final || "");
        if (!parsed) return;
        var start = performance.now();
        function tick(now) {
          var p = Math.min(1, (now - start) / 1100);
          var eased = 1 - Math.pow(1 - p, 3);
          node.textContent = p < 1 ? formatCount(parsed, parsed.number * eased) : parsed.raw;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, reduce ? 0 : 650);
  });

  var shards = Array.prototype.slice.call(shardStage.children);
  var mouse = { x: -5000, y: -5000 };
  var bits = [];
  var solids = [];
  var pxCtx = null;
  try { pxCtx = pixels.getContext("2d", { alpha: true }); } catch (error) { pxCtx = null; }
  var loopOn = false;
  var last = performance.now();
  var lastScroll = window.scrollY || 0;
  var scrollVel = 0;
  var cursorReady = false;
  var hoveringMascot = false;
  var leftRope = [];
  var rightRope = [];

  function V(x, y) { return { x: x, y: y, px: x, py: y }; }
  function buildRopes() {
    var w = hanger.clientWidth || 340;
    var y0 = 10;
    var y1 = Math.min(170, hanger.clientHeight * 0.28);
    leftRope = [V(w * 0.22, y0), V(w * 0.2, (y0 + y1) / 2), V(w * 0.18, y1)];
    rightRope = [V(w * 0.78, y0), V(w * 0.8, (y0 + y1) / 2), V(w * 0.82, y1)];
    leftRope.rest = y1 - y0;
    rightRope.rest = y1 - y0;
  }
  function ropeStep(rope, dt) {
    rope[0].px = rope[0].x;
    rope[0].py = rope[0].y;
    for (var i = 1; i < rope.length; i++) {
      var p = rope[i];
      var vx = (p.x - p.px) * 0.86;
      var vy = (p.y - p.py) * 0.86;
      p.px = p.x;
      p.py = p.y;
      p.x += vx;
      p.y += vy + 420 * dt * dt;
    }
    var seg = rope.rest / (rope.length - 1);
    for (var k = 0; k < 6; k++) {
      for (var j = 0; j < rope.length - 1; j++) {
        var a = rope[j];
        var b = rope[j + 1];
        var dx = b.x - a.x;
        var dy = b.y - a.y;
        var dist = Math.hypot(dx, dy) || 1;
        var diff = (dist - seg) / dist;
        var ox = dx * diff * 0.5;
        var oy = dy * diff * 0.5;
        if (j > 0) { a.x += ox; a.y += oy; }
        b.x -= ox;
        b.y -= oy;
      }
      rope[0].x = rope[0].px;
      rope[0].y = rope[0].py;
    }
  }
  function drawRope(poly, rope) {
    var pts = rope.map(function (p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }).join(" ");
    poly.setAttribute("points", pts);
  }
  function stepMascot(dt, now) {
    if (!leftRope.length) buildRopes();
    var sway = Math.sin(now / 900) * 0.8;
    leftRope[2].x += sway * dt * 30;
    rightRope[2].x += sway * dt * 30;
    if (hoveringMascot) {
      var rect = hanger.getBoundingClientRect();
      var pull = (mouse.x - (rect.left + rect.width / 2)) * 0.015;
      leftRope[2].x += pull;
      rightRope[2].x += pull;
    }
    ropeStep(leftRope, dt);
    ropeStep(rightRope, dt);
    drawRope(ropeLeft, leftRope);
    drawRope(ropeRight, rightRope);
    var imgW = Math.min(300, (hanger.clientWidth || 340) - 36);
    var imgH = imgW * ((avatar.height || 1084) / (avatar.width || 857));
    var lx = leftRope[2].x;
    var ly = leftRope[2].y;
    var rx = rightRope[2].x;
    var ry = rightRope[2].y;
    var imgX = ((lx - imgW * 0.12) + (rx - imgW * 0.88)) / 2;
    var imgY = ((ly + ry) / 2) - imgH * 0.24;
    var rot = Math.atan2(ry - ly, rx - lx);
    mascotImg.style.width = imgW.toFixed(1) + "px";
    mascotImg.style.transform = "translate(" + imgX.toFixed(1) + "px," + imgY.toFixed(1) + "px) rotate(" + rot.toFixed(3) + "rad)";
  }

  function placePixel(bit, w, h) {
    bit.x = Math.random() * w;
    bit.y = Math.random() * h;
    bit.vx = 0;
    bit.vy = 0;
    bit.life = Math.random();
    bit.speed = 0.18 + Math.random() * 0.7;
    bit.s = 4 + Math.floor(Math.random() * 7);
    bit.kind = Math.floor(Math.random() * 3);
  }
  function rebuildPixels() {
    bits = [];
    var w = window.innerWidth;
    var h = window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    pixels.width = Math.max(1, Math.round(w * dpr));
    pixels.height = Math.max(1, Math.round(h * dpr));
    pixels.style.width = w + "px";
    pixels.style.height = h + "px";
    if (pxCtx) pxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var count = w < 700 ? 70 : 130;
    for (var i = 0; i < count; i++) {
      var bit = {};
      placePixel(bit, w, h);
      bits.push(bit);
    }
    solids = Array.prototype.slice.call(document.querySelectorAll(".solid, .shard-copy, .hero-copy"));
  }
  function hitsSolid(x, y, s) {
    for (var i = 0; i < solids.length; i++) {
      var r = solids[i].getBoundingClientRect();
      if (r.width < 2) continue;
      if (x + s > r.left && x < r.right && y + s > r.top && y < r.bottom) return true;
    }
    return false;
  }
  var COLORS = ["#00AAFF", "#77CCFF", "#FFFFFF"];
  function stepPixels(dt) {
    if (!pxCtx) return;
    var w = window.innerWidth;
    var h = window.innerHeight;
    pxCtx.clearRect(0, 0, w, h);
    for (var i = 0; i < bits.length; i++) {
      var p = bits[i];
      p.life += dt * p.speed;
      var dx = p.x - mouse.x;
      var dy = p.y - mouse.y;
      var dist = Math.hypot(dx, dy);
      if (dist < 100 && dist > 0.4) {
        var force = (1 - dist / 100);
        p.vx += (dx / dist) * force * 140 * dt;
        p.vy += (dy / dist) * force * 140 * dt;
        p.life += dt * 1.4;
      }
      if (Math.random() < dt * 0.4) p.kind = (p.kind + 1) % 3;
      p.vx *= 0.9;
      p.vy *= 0.9;
      p.x += p.vx;
      p.y += p.vy;
      if (p.life > 1 || p.x < -20 || p.y < -20 || p.x > w + 20 || p.y > h + 20) placePixel(p, w, h);
      var alpha = p.life < 0.12 ? p.life / 0.12 : p.life > 0.78 ? (1 - p.life) / 0.22 : 1;
      if (alpha < 0.05 || hitsSolid(p.x, p.y, p.s)) continue;
      pxCtx.globalAlpha = alpha;
      pxCtx.fillStyle = COLORS[p.kind];
      if (p.kind === 2) {
        pxCtx.fillStyle = "#00AAFF";
        pxCtx.fillRect(p.x, p.y, p.s, p.s);
        pxCtx.fillStyle = "#FFFFFF";
        pxCtx.fillRect(p.x + p.s * 0.25, p.y + p.s * 0.25, Math.max(2, p.s * 0.5), Math.max(2, p.s * 0.5));
      } else {
        pxCtx.fillRect(p.x, p.y, p.s, p.s);
      }
    }
    pxCtx.globalAlpha = 1;
  }

  function smooth(v) { return v * v * (3 - 2 * v); }
  function stepShards() {
    if (reduce) return;
    var n = shards.length || 1;
    var total = pin.offsetHeight - window.innerHeight;
    var scrolled = Math.min(Math.max(-pin.getBoundingClientRect().top, 0), Math.max(total, 0));
    var progress = total > 0 ? scrolled / total : 1;
    railBar.style.width = (progress * 100).toFixed(1) + "%";
    var hint = pin.querySelector(".pin-hint");
    if (hint) hint.style.opacity = String(Math.max(0, 1 - progress * 4));
    var intro = 0.1;
    var outro = 0.08;
    dim.style.opacity = String(progress < 0.04 ? progress / 0.04 * 0.35 : progress > 0.96 ? (1 - progress) / 0.04 * 0.85 : 0.9);
    var span = 1 - intro - outro;
    var slot = progress < intro ? -1 : (progress - intro) / span * n;
    var active = Math.max(0, Math.min(n - 1, Math.floor(slot)));
    var local = slot < 0 ? 0 : slot - active;
    var stage = shardStage.getBoundingClientRect();
    shards.forEach(function (card, i) {
      var x = 0;
      var y = 0;
      var rot = (i - n / 2) * 4;
      var scale = 0.42;
      var opacity = 0;
      if (progress < intro) {
        var burst = progress / intro;
        x = Math.sin(i * 1.7) * 28 * burst;
        y = (i - (n - 1) / 2) * 18 * (1 - burst * 0.35);
        rot = (i % 2 ? 8 : -8) * burst;
        scale = 0.34 + burst * 0.08;
        opacity = 1;
      } else if (progress > 1 - outro) {
        var fly = (progress - (1 - outro)) / outro;
        x = Math.sin(i) * 220 * fly;
        y = Math.cos(i) * 80 * fly - 40;
        rot = 30 * fly * (i % 2 ? 1 : -1);
        scale = 0.8 - fly * 0.5;
        opacity = 1 - fly;
      } else if (i === active) {
        var k = smooth(Math.min(1, local / 0.22));
        x = (1 - k) * 160;
        y = (1 - k) * 24;
        rot = (1 - k) * 10;
        scale = 0.82 + k * 0.18;
        opacity = k;
      } else if (i === active - 1) {
        var leave = smooth(Math.min(1, local / 0.22));
        x = -leave * 200;
        y = -leave * 70;
        rot = -leave * 16;
        scale = 1 - leave * 0.25;
        opacity = 1 - leave;
      }
      card.style.transform = "translate(-50%, -50%) translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) rotate(" + rot.toFixed(2) + "deg) scale(" + scale.toFixed(3) + ")";
      card.style.opacity = String(Math.max(0, Math.min(1, opacity)));
      card.style.zIndex = (i === active) ? "5" : "2";
      var showText = i === active && opacity > 0.62 && progress >= intro && progress <= 1 - outro;
      card.classList.toggle("is-quiet", !showText);
      card.style.pointerEvents = showText ? "auto" : "none";
      if (showText) card.removeAttribute("aria-hidden");
      else card.setAttribute("aria-hidden", "true");
      var glass = card.querySelector(".glass");
      if (glass) glass.style.transform = "rotate(" + (rot * 0.4).toFixed(2) + "deg)";
    });
  }

  function tryEnableCursor() {
    if (cursorReady || reduce) return;
    if (window.matchMedia("(pointer: coarse)").matches && !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    try {
      cursor.style.display = "block";
      var hand = cursor.querySelector(".hand-point");
      var rect = hand.getBoundingClientRect();
      if (!(rect.width > 8 && rect.height > 8)) throw new Error("cursor");
      document.documentElement.classList.add("cursor-on");
      cursorReady = true;
    } catch (error) {
      document.documentElement.classList.remove("cursor-on");
      cursor.style.display = "none";
      cursorReady = false;
    }
  }

  function frame(now) {
    if (!loopOn) return;
    var dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    var y = window.scrollY || 0;
    scrollVel = y - lastScroll;
    lastScroll = y;
    try {
      if (cursorReady) cursor.style.transform = "translate3d(" + mouse.x.toFixed(1) + "px," + mouse.y.toFixed(1) + "px,0)";
      stepPixels(dt);
      stepMascot(dt, now);
      stepShards();
    } catch (error) {
      document.documentElement.classList.remove("cursor-on");
      cursor.style.display = "none";
      cursorReady = false;
    }
    requestAnimationFrame(frame);
  }
  function startLoop() {
    if (reduce || loopOn) return;
    loopOn = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }

  buildRopes();
  rebuildPixels();
  if (!reduce) {
    stepShards();
    startLoop();
  }

  window.addEventListener("pointermove", function (event) {
    if (event.pointerType && event.pointerType !== "mouse") return;
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    tryEnableCursor();
    var grab = event.target.closest && event.target.closest("[data-gesture='grab']");
    var point = event.target.closest && event.target.closest("a, button");
    cursor.classList.toggle("is-grab", !!grab);
    cursor.classList.toggle("is-point", !!point && !grab);
    hoveringMascot = !!grab;
  });
  window.addEventListener("pointerdown", function (event) {
    if (event.pointerType && event.pointerType !== "mouse") return;
    cursor.classList.add("is-down");
    if (hoveringMascot && leftRope[2]) {
      leftRope[2].px -= 14;
      rightRope[2].px -= 14;
    }
  });
  window.addEventListener("pointerup", function () { cursor.classList.remove("is-down"); });

  var resizeTimer = 0;
  window.addEventListener("resize", function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () { buildRopes(); rebuildPixels(); }, 150);
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) loopOn = false;
    else if (!reduce) startLoop();
  });

  var meta = SITE.meta || {};
  if (meta.title) document.title = meta.title;
  var description = document.querySelector('meta[name="description"]');
  if (description && meta.description) description.setAttribute("content", meta.description);
})();
