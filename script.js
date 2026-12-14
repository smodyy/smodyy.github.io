(function () {
  "use strict";

  if (typeof SITE !== "object" || SITE === null) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches
    || window.matchMedia("(any-pointer: fine)").matches;
  var sawMouse = finePointer;
  var SVG = "http://www.w3.org/2000/svg";
  if (!reduce) document.documentElement.classList.add("motion");
  if (finePointer && !reduce) document.documentElement.classList.add("has-cursor");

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

  function titleNode(text) {
    var words = t(text).trim().split(/\s+/);
    var h2 = el("h2");
    if (words.length < 2) {
      h2.textContent = t(text);
      return h2;
    }
    var last = words.pop();
    h2.appendChild(document.createTextNode(words.join(" ") + " "));
    h2.appendChild(el("em", { text: last }));
    return h2;
  }

  function slotCard(cls) {
    var slot = el("div", { class: "slot" });
    var card = el("article", { class: "window surface " + cls });
    slot.appendChild(card);
    return { slot: slot, card: card };
  }

  var ui = SITE.ui || {};
  var contact = SITE.contact || {};
  var avatar = SITE.avatar || {};

  function linkBtn(href, label, kind, external, cursor) {
    var url = safeUrl(href);
    var link = el("a", { class: kind === "solid" ? "btn btn-solid" : "btn", href: url || "#" });
    if (cursor != null) link.setAttribute("data-cursor", cursor);
    if (external && url) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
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
    var discord = el("button", {
      type: "button",
      class: "btn btn-discord",
      "data-copy": t(contact.discord),
      "data-cursor": ui.cursorCopy || "copy"
    });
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
  root.appendChild(el("div", { class: "orb orb-a", "aria-hidden": "true" }));
  root.appendChild(el("div", { class: "orb orb-b", "aria-hidden": "true" }));
  var pixels = el("canvas", { class: "pixels", "aria-hidden": "true" });
  root.appendChild(pixels);
  root.appendChild(el("div", { class: "grain", "aria-hidden": "true" }));

  var cursor = el("div", { class: "cursor", "aria-hidden": "true" });
  var cursorRing = el("div", { class: "cursor-ring" });
  var cursorLabel = el("span", { class: "cursor-label" });
  cursorRing.appendChild(cursorLabel);
  cursor.appendChild(cursorRing);
  root.appendChild(cursor);

  var header = el("header", { class: "site-header" });
  var pill = el("div", { class: "nav-pill" });
  pill.appendChild(el("a", { class: "logo", href: "#top", text: SITE.brand || "smody", "data-cursor": "" }));
  var nav = el("nav", { id: "site-nav", class: "nav-links", "aria-label": ui.navLabel || "Sections" });
  arr(SITE.nav).forEach(function (item) {
    var href = safeUrl(item.href);
    if (!href) return;
    nav.appendChild(el("a", { href: href, text: item.label, "data-cursor": "" }));
  });
  pill.appendChild(nav);
  var status = el("span", { class: "status" });
  status.appendChild(el("i", { "aria-hidden": "true" }));
  status.appendChild(document.createTextNode(t(SITE.openToWork)));
  pill.appendChild(status);
  var toggle = el("button", {
    class: "nav-toggle",
    type: "button",
    "aria-expanded": "false",
    "aria-controls": "site-nav"
  });
  var toggleLabel = el("span", { class: "sr-only", text: ui.menu || "Menu" });
  toggle.appendChild(toggleLabel);
  toggle.appendChild(el("span", { class: "burger", "aria-hidden": "true" }));
  pill.appendChild(toggle);
  header.appendChild(pill);
  root.appendChild(header);

  var main = el("main", { id: "main" });
  var hero = el("section", { class: "hero", id: "top" });
  var stage = el("div", { class: "hero-stage" });

  var nameFloat = el("div", { class: "float hero-main", "data-depth": "0.03", "data-px": "10" });
  var nameSlot = el("div", { class: "slot" });
  var nameCard = el("div", { class: "window surface hero-card" });
  var h1 = el("h1");
  h1.appendChild(el("span", { class: "word", text: SITE.displayName || SITE.brand || "smody" }));
  nameCard.appendChild(h1);
  var position = el("p", { class: "position" });
  splitPosition(SITE.positioning).forEach(function (part, index) {
    if (index > 0) position.appendChild(el("span", { class: "position-dot", "aria-hidden": "true" }));
    if (index === 0) position.appendChild(el("span", { text: part }));
    else position.appendChild(el("em", { text: part }));
  });
  nameCard.appendChild(position);
  nameCard.appendChild(el("p", { class: "full-name", text: SITE.fullName }));
  nameCard.appendChild(actions());
  nameSlot.appendChild(nameCard);
  nameFloat.appendChild(nameSlot);

  var hanger = el(reduce ? "div" : "button", {
    class: "hanger",
    type: reduce ? null : "button",
    "aria-label": reduce ? null : (ui.poke || "Poke the mascot") + ". " + t(avatar.alt)
  });
  if (reduce) hanger.setAttribute("aria-hidden", "true");
  hanger.appendChild(el("span", { class: "string", "aria-hidden": "true" }));
  var plush = el("span", { class: "plush" });
  plush.appendChild(el("img", {
    class: "hang-img",
    src: safeSrc(avatar.src) || "mascot.png",
    alt: "",
    width: avatar.width || 278,
    height: avatar.height || 394
  }));
  plush.appendChild(el("span", { class: "plush-shade", "aria-hidden": "true" }));
  hanger.appendChild(plush);
  var floor = el("span", { class: "floor", "aria-hidden": "true" });
  hanger.appendChild(floor);

  var whereFloat = el("div", { class: "float slip-a", "data-depth": "0.06", "data-px": "16" });
  var whereSlot = el("div", { class: "slot" });
  var whereCard = el("div", { class: "window surface slip-card" });
  whereCard.appendChild(el("p", { class: "slip-kicker", text: "Where" }));
  var chips = el("ul", { class: "chips" });
  [SITE.location, SITE.availability, SITE.hours].forEach(function (chip) {
    if (t(chip).trim()) chips.appendChild(el("li", { class: "chip", text: chip }));
  });
  whereCard.appendChild(chips);
  whereSlot.appendChild(whereCard);
  whereFloat.appendChild(whereSlot);

  var preview = arr(SITE.services && SITE.services.items)[0] || null;
  var noteFloat = el("div", { class: "float slip-b", "data-depth": "-0.04", "data-px": "12" });
  var noteSlot = el("div", { class: "slot" });
  var noteCard = el("div", { class: "window surface slip-card" });
  if (preview) {
    noteCard.appendChild(el("p", { class: "slip-kicker", text: "01" }));
    noteCard.appendChild(el("h2", { text: preview.title }));
    noteCard.appendChild(el("p", { text: preview.text }));
  }
  noteSlot.appendChild(noteCard);
  noteFloat.appendChild(noteSlot);

  stage.appendChild(nameFloat);
  stage.appendChild(hanger);
  stage.appendChild(whereFloat);
  if (preview) stage.appendChild(noteFloat);
  hero.appendChild(stage);
  main.appendChild(hero);

  function section(id, num, data, extra) {
    var node = el("section", { class: "section", id: id });
    var wrap = el("div", { class: "wrap" });
    if (data) {
      var head = el("div", { class: "window window-head" });
      head.appendChild(el("p", { class: "eyebrow", text: (num ? num + "  " : "") + t(data.eyebrow) }));
      head.appendChild(titleNode(data.title));
      wrap.appendChild(head);
    }
    if (extra) wrap.appendChild(extra);
    node.appendChild(wrap);
    return node;
  }

  var aboutBody = el("div", { class: "window surface prose" });
  arr(SITE.about && SITE.about.paragraphs).forEach(function (paragraph) {
    aboutBody.appendChild(el("p", { text: paragraph }));
  });
  var aboutSlot = el("div", { class: "slot" });
  aboutSlot.appendChild(aboutBody);
  main.appendChild(section("about", "01", SITE.about, aboutSlot));

  var serviceList = el("div", { class: "services" });
  arr(SITE.services && SITE.services.items).forEach(function (item, index) {
    var made = slotCard("service");
    made.card.appendChild(el("span", { class: "idx", text: pad(index + 1) }));
    made.card.appendChild(el("h3", { text: item.title }));
    made.card.appendChild(el("p", { text: item.text }));
    serviceList.appendChild(made.slot);
  });
  main.appendChild(section("work", "02", SITE.services, serviceList));

  var jobs = el("div", { class: "jobs" });
  arr(SITE.experience && SITE.experience.items).forEach(function (item) {
    var made = slotCard("job");
    var side = el("div");
    side.appendChild(el("p", { class: "when", text: item.dates }));
    if (item.context) side.appendChild(el("p", { class: "context", text: item.context }));
    made.card.appendChild(side);
    var body = el("div");
    body.appendChild(el("h3", { text: item.role }));
    var org = item.useHandle ? xAt() : t(item.org);
    if (org) body.appendChild(el("p", { class: "org", text: org }));
    var points = el("ul");
    arr(item.points).forEach(function (point) {
      points.appendChild(el("li", { text: point }));
    });
    body.appendChild(points);
    made.card.appendChild(body);
    jobs.appendChild(made.slot);
  });
  main.appendChild(section("experience", "03", SITE.experience, jobs));

  var skillsData = SITE.skills || {};
  var pin = el("section", { class: "pin", id: "skills" });
  var sticky = el("div", { class: "pin-sticky" });
  var pinWrap = el("div", { class: "wrap pin-clip" });
  var pinHead = el("div", { class: "pin-head" });
  pinHead.appendChild(el("p", { class: "eyebrow", text: "04  " + t(skillsData.eyebrow) }));
  pinHead.appendChild(titleNode(skillsData.title));
  if (skillsData.hint) pinHead.appendChild(el("p", { class: "pin-hint", text: skillsData.hint }));
  var rail = el("div", { class: "pin-rail", "aria-hidden": "true" });
  var railBar = el("span");
  rail.appendChild(railBar);
  pinHead.appendChild(rail);
  pinWrap.appendChild(pinHead);
  var skillStage = el("div", { class: "skill-stage" });
  arr(skillsData.items).forEach(function (item, index) {
    var card = el("article", { class: "skill" });
    card.appendChild(el("span", { class: "idx", text: pad(index + 1) }));
    card.appendChild(el("h3", { text: item.title }));
    card.appendChild(el("p", { text: item.text }));
    skillStage.appendChild(card);
  });
  pinWrap.appendChild(skillStage);
  sticky.appendChild(pinWrap);
  pin.appendChild(sticky);
  main.appendChild(pin);

  var proof = SITE.proof || {};
  var proofCard = el("div", { class: "window proof-card" });
  var see = el("button", {
    type: "button",
    class: "see",
    id: "see-numbers",
    "aria-controls": "proof-reveal",
    "aria-expanded": "false",
    "data-cursor": ui.cursorOpen || "open",
    text: proof.revealLabel || "see numbers"
  });
  proofCard.appendChild(see);
  var reveal = el("div", { id: "proof-reveal", class: "proof-reveal", hidden: "hidden" });
  var meme = proof.meme || {};
  var memeBlock = el("figure", { class: "meme" });
  memeBlock.appendChild(el("img", {
    src: safeSrc(meme.src) || "mascot.png",
    alt: t(meme.alt),
    width: meme.width || 278,
    height: meme.height || 394
  }));
  if (meme.caption) memeBlock.appendChild(el("figcaption", { class: "meme-caption", text: meme.caption }));
  reveal.appendChild(memeBlock);
  var summary = arr(proof.stats).map(function (stat) {
    return t(stat.value) + " " + t(stat.label);
  }).join(". ");
  reveal.appendChild(el("p", { class: "sr-only", text: summary }));
  var stats = el("div", { class: "stats", "aria-hidden": "true" });
  arr(proof.stats).forEach(function (stat) {
    var raw = t(stat.value);
    var parsed = parseStat(raw);
    var box = el("div", { class: "stat" });
    var num = el("p", { class: "stat-num" });
    if (!reduce && parsed) {
      num.appendChild(el("span", { class: "sizer", text: raw }));
      num.appendChild(el("span", {
        class: "live",
        "data-count": "1",
        "data-final": raw,
        text: parsed.prefix + "0"
      }));
    } else {
      num.textContent = raw;
    }
    box.appendChild(num);
    box.appendChild(el("span", { class: "stat-label", text: stat.label }));
    stats.appendChild(box);
  });
  reveal.appendChild(stats);
  if (proof.note) reveal.appendChild(el("p", { class: "proof-note", text: proof.note }));
  proofCard.appendChild(reveal);
  main.appendChild(section("proof", "05", proof, proofCard));

  var processExtra = el("div");
  var steps = el("ol", { class: "steps" });
  arr(SITE.process && SITE.process.items).forEach(function (item, index) {
    var li = el("li", { class: "slot" });
    var card = el("div", { class: "window surface step" });
    card.appendChild(el("span", { class: "idx", text: pad(index + 1) }));
    card.appendChild(el("h3", { text: item.title }));
    card.appendChild(el("p", { text: item.text }));
    li.appendChild(card);
    steps.appendChild(li);
  });
  processExtra.appendChild(steps);
  if (SITE.process && SITE.process.toolsNote) processExtra.appendChild(el("p", { class: "window note", text: SITE.process.toolsNote }));
  if (SITE.process && SITE.process.pricing) processExtra.appendChild(el("p", { class: "window callout", text: SITE.process.pricing }));
  main.appendChild(section("process", "06", SITE.process, processExtra));

  var langSlot = el("div", { class: "slot" });
  var langList = el("ul", { class: "window surface langs" });
  arr(SITE.languages && SITE.languages.items).forEach(function (language) {
    langList.appendChild(el("li", { text: language }));
  });
  langSlot.appendChild(langList);
  main.appendChild(section("languages", "07", SITE.languages, langSlot));

  var contactSlot = el("div", { class: "slot" });
  var contactExtra = el("div", { class: "window surface contact-panel" });
  if (SITE.contactBlock && SITE.contactBlock.text) contactExtra.appendChild(el("p", { class: "lead", text: SITE.contactBlock.text }));
  var mail = el("p", { class: "contact-email" });
  mail.appendChild(el("a", { href: "mailto:" + t(contact.email), text: contact.email, "data-cursor": ui.cursorView || "view" }));
  contactExtra.appendChild(mail);
  contactExtra.appendChild(actions());
  if (SITE.contactBlock && SITE.contactBlock.pricing) contactExtra.appendChild(el("p", { class: "callout", text: SITE.contactBlock.pricing }));
  contactSlot.appendChild(contactExtra);
  main.appendChild(section("contact", "08", SITE.contactBlock, contactSlot));

  root.appendChild(main);

  var footer = el("footer", { class: "site-footer" });
  var footerInner = el("div", { class: "footer-inner" });
  footerInner.appendChild(el("span", { text: SITE.footer && SITE.footer.line }));
  var footerLinks = el("span");
  var footerX = el("a", { href: xUrl(), text: xAt(), "data-cursor": ui.cursorView || "view" });
  footerX.target = "_blank";
  footerX.rel = "me noopener noreferrer";
  footerLinks.appendChild(footerX);
  footerLinks.appendChild(document.createTextNode(" · "));
  footerLinks.appendChild(el("a", { href: "mailto:" + t(contact.email), text: contact.email, "data-cursor": ui.cursorView || "view" }));
  footerInner.appendChild(footerLinks);
  footer.appendChild(footerInner);
  root.appendChild(footer);
  app.appendChild(root);

  var lenis = null;
  if (!reduce && finePointer && typeof window.Lenis === "function") {
    try {
      lenis = new window.Lenis({ lerp: 0.085, smoothWheel: true, syncTouch: false, wheelMultiplier: 0.95 });
      var lenisLoop = function (time) {
        lenis.raf(time);
        requestAnimationFrame(lenisLoop);
      };
      requestAnimationFrame(lenisLoop);
    } catch (error) {
      lenis = null;
    }
  }

  function scrollToId(id) {
    var target = document.getElementById(id);
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: -12 });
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

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 860) closeMenu();
  });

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

  var proofStarted = false;
  see.addEventListener("click", function () {
    if (proofStarted) return;
    proofStarted = true;
    see.setAttribute("aria-expanded", "true");
    see.hidden = true;
    reveal.hidden = false;
    reveal.classList.add("is-in");
    window.setTimeout(function () {
      reveal.classList.add("is-numbers");
      var nodes = reveal.querySelectorAll("[data-count]");
      if (reduce || !nodes.length) {
        nodes.forEach(function (node) { node.textContent = node.dataset.final || node.textContent; });
        return;
      }
      nodes.forEach(function (node) {
        var parsed = parseStat(node.dataset.final || "");
        if (!parsed) return;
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
      });
    }, reduce ? 0 : 900);
  });

  var mouse = { x: -4000, y: -4000, tx: -4000, ty: -4000 };
  var skillCards = Array.prototype.slice.call(skillStage.children);
  var surfaces = Array.prototype.slice.call(document.querySelectorAll(".surface"));
  surfaces.forEach(function (node) {
    node._lens = { x: 0, y: 0, s: 1, ox: 50, oy: 50 };
  });
  var floats = Array.prototype.slice.call(document.querySelectorAll(".float"));

  var bits = [];
  var pxCtx = pixels.getContext("2d", { alpha: true });
  var palette = [
    { c: "#F0C9C6", a: 0.95, w: 0.5 },
    { c: "#E7B4B0", a: 0.92, w: 0.28 },
    { c: "#E4C16A", a: 0.88, w: 0.14 },
    { c: "#2A2326", a: 0.22, w: 0.08 }
  ];

  function rebuildPixels() {
    bits = [];
    var w = window.innerWidth;
    var h = window.innerHeight;
    var gap = w < 700 ? 46 : 36;
    var dpr = Math.min(window.devicePixelRatio || 1, finePointer ? 1.35 : 1);
    pixels.width = Math.max(1, Math.round(w * dpr));
    pixels.height = Math.max(1, Math.round(h * dpr));
    pixels.style.width = w + "px";
    pixels.style.height = h + "px";
    if (pxCtx) pxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (var y = gap * 0.5; y < h; y += gap) {
      for (var x = gap * 0.5; x < w; x += gap) {
        if (Math.random() > 0.58) continue;
        var roll = Math.random();
        var acc = 0;
        var col = palette[0];
        for (var i = 0; i < palette.length; i++) {
          acc += palette[i].w;
          if (roll <= acc) { col = palette[i]; break; }
        }
        var size = col.c === "#2A2326" ? 6 : 8 + Math.floor(Math.random() * 7);
        bits.push({
          hx: x,
          hy: y,
          x: x,
          y: y,
          vx: 0,
          vy: 0,
          s: size,
          color: col.c,
          a: col.a,
          phase: Math.random() * Math.PI * 2,
          amp: finePointer ? 3 + Math.random() * 4 : 7 + Math.random() * 8
        });
      }
    }
  }

  var rot = 0;
  var rotV = 0;
  var squash = 1;
  var squashV = 0;
  if (!reduce && hanger.tagName === "BUTTON") {
    hanger.addEventListener("click", function () {
      squash = 0.72;
      squashV = 0;
      rotV += (Math.random() < 0.5 ? -1 : 1) * 0.55;
    });
  }

  var lastScroll = window.scrollY || 0;
  var scrollVel = 0;
  var loopOn = false;

  function markNav() {
    var current = "top";
    var sections = document.querySelectorAll("main section[id]");
    sections.forEach(function (sec) {
      if (sec.getBoundingClientRect().top < 140) current = sec.id;
    });
    nav.querySelectorAll("a").forEach(function (link) {
      var on = link.getAttribute("href") === "#" + current;
      if (on) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  function stepPin() {
    if (reduce) return;
    var narrow = window.innerWidth < 860;
    var total = pin.offsetHeight - window.innerHeight;
    var scrolled = Math.min(Math.max(-pin.getBoundingClientRect().top, 0), Math.max(total, 0));
    var progress = total > 0 ? scrolled / total : 1;
    var progressLead = narrow ? Math.max(0, (progress - 0.04) / 0.96) : progress;
    railBar.style.width = (progress * 100).toFixed(1) + "%";
    var hint = pin.querySelector(".pin-hint");
    if (hint) hint.style.opacity = String(Math.max(0, 1 - progress * 2.4));
    if (narrow) {
      skillCards.forEach(function (card) {
        card.style.opacity = "";
        card.style.transform = "";
        card.style.zIndex = "";
      });
      var clip = skillStage.parentElement;
      var maxShift = Math.max(0, skillStage.scrollWidth - (clip ? clip.clientWidth : 0));
      skillStage.style.transform = "translate3d(" + (-progressLead * maxShift).toFixed(1) + "px,0,0)";
      return;
    }
    skillStage.style.transform = "";
    var n = skillCards.length || 1;
    skillCards.forEach(function (card, i) {
      var start = (i / n) * 0.7;
      var local = Math.min(1, Math.max(0, (progress - start) / 0.2));
      var eased = 1 - Math.pow(1 - local, 3);
      var dx = (skillStage.clientWidth / 2) - (card.offsetLeft + card.offsetWidth / 2);
      var dy = (skillStage.clientHeight / 2) - (card.offsetTop + card.offsetHeight / 2);
      var left = 1 - eased;
      card.style.opacity = String(i === 0 ? 0.35 + 0.65 * eased : 0.2 + 0.8 * eased);
      card.style.zIndex = eased > 0.98 ? "" : String(30 - i);
      card.style.transform = "translate3d(" + (dx * left).toFixed(1) + "px," + (dy * left).toFixed(1) + "px,0) scale(" + (0.9 + 0.1 * eased).toFixed(3) + ")";
    });
  }

  function stepFloats() {
    floats.forEach(function (node) {
      if (reduce) {
        node.style.transform = "";
        return;
      }
      var depth = Number(node.getAttribute("data-depth")) || 0;
      var px = sawMouse ? Number(node.getAttribute("data-px")) || 0 : 0;
      var rect = node.getBoundingClientRect();
      var center = rect.top + rect.height / 2 - window.innerHeight / 2;
      var sy = -center * depth;
      var mx = ((mouse.x / Math.max(window.innerWidth, 1)) - 0.5) * px;
      var my = ((mouse.y / Math.max(window.innerHeight, 1)) - 0.5) * px;
      node.style.transform = "translate3d(" + mx.toFixed(2) + "px," + (sy + my).toFixed(2) + "px,0)";
    });
  }

  function stepLens() {
    if (reduce || !sawMouse) return;
    var active = null;
    var best = 260;
    surfaces.forEach(function (node) {
      var box = node.parentElement && node.parentElement.classList.contains("slot")
        ? node.parentElement.getBoundingClientRect()
        : node.getBoundingClientRect();
      var cx = box.left + box.width / 2;
      var cy = box.top + box.height / 2;
      var dist = Math.hypot(mouse.tx - cx, mouse.ty - cy);
      node._box = box;
      if (dist < best) {
        best = dist;
        active = node;
      }
    });
    surfaces.forEach(function (node) {
      var st = node._lens;
      var box = node._box;
      var tx = 0;
      var ty = 0;
      var ts = 1;
      var ox = 50;
      var oy = 50;
      if (node === active && best < 260 && box && box.width) {
        ts = 1.055;
        ox = Math.max(18, Math.min(82, ((mouse.tx - box.left) / box.width) * 100));
        oy = Math.max(18, Math.min(82, ((mouse.ty - box.top) / box.height) * 100));
      } else if (active && best < 260 && box) {
        var ab = active._box;
        var dx = (box.left + box.width / 2) - (ab.left + ab.width / 2);
        var dy = (box.top + box.height / 2) - (ab.top + ab.height / 2);
        var dist = Math.hypot(dx, dy) || 1;
        var influence = Math.max(0, 1 - dist / 560);
        tx = (dx / dist) * influence * 22;
        ty = (dy / dist) * influence * 22;
        ts = 1 - influence * 0.025;
      }
      st.x += (tx - st.x) * 0.16;
      st.y += (ty - st.y) * 0.16;
      st.s += (ts - st.s) * 0.16;
      st.ox += (ox - st.ox) * 0.16;
      st.oy += (oy - st.oy) * 0.16;
      if (Math.abs(st.x) < 0.08 && Math.abs(st.y) < 0.08 && Math.abs(st.s - 1) < 0.002) {
        node.style.transform = "";
        node.style.transformOrigin = "";
        return;
      }
      node.style.transformOrigin = st.ox.toFixed(1) + "% " + st.oy.toFixed(1) + "%";
      node.style.transform = "translate3d(" + st.x.toFixed(2) + "px," + st.y.toFixed(2) + "px,0) scale(" + st.s.toFixed(3) + ")";
    });
  }

  function stepPixels(now) {
    if (!pxCtx) return;
    var w = window.innerWidth;
    var h = window.innerHeight;
    var ambient = sawMouse ? 1 : 1.8;
    pxCtx.clearRect(0, 0, w, h);
    var nudge = Math.max(-18, Math.min(18, scrollVel));
    for (var i = 0; i < bits.length; i++) {
      var p = bits[i];
      if (sawMouse) {
        var dx = p.x - mouse.tx;
        var dy = p.y - mouse.ty;
        var dist = Math.hypot(dx, dy);
        if (dist < 140 && dist > 0.4) {
          var force = (1 - dist / 140) * 2.6;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
      }
      p.vy -= nudge * 0.22;
      var swayX = Math.sin(now / 1000 * 0.65 + p.phase) * p.amp * ambient;
      var swayY = Math.cos(now / 1000 * 0.5 + p.phase) * p.amp * ambient;
      p.vx += (p.hx + swayX - p.x) * 0.05;
      p.vy += (p.hy + swayY - p.y) * 0.05;
      p.vx *= 0.84;
      p.vy *= 0.84;
      p.x += p.vx;
      p.y += p.vy;
      pxCtx.globalAlpha = p.a;
      pxCtx.fillStyle = p.color;
      pxCtx.fillRect(p.x, p.y, p.s, p.s);
    }
    pxCtx.globalAlpha = 1;
  }

  function stepMascot(now) {
    if (reduce) return;
    squashV += (1 - squash) * 0.28;
    squashV *= 0.7;
    squash += squashV;
    if (squash < 0.68) squash = 0.68;
    rotV += -rot * 0.14;
    rotV *= 0.88;
    rot += rotV;
    var idle = Math.sin(now / 1000 * 1.15) * 0.05;
    hanger.style.transform = "rotate(" + (rot + idle).toFixed(4) + "rad)";
    var sx = 1 + (1 - squash) * 0.28;
    plush.style.transform = "scale(" + sx.toFixed(3) + "," + squash.toFixed(3) + ")";
    floor.style.transform = "scaleX(" + (1 + (1 - squash) * 0.65).toFixed(3) + ")";
  }

  function stepCursor() {
    if (!sawMouse || reduce) return;
    mouse.x += (mouse.tx - mouse.x) * 0.22;
    mouse.y += (mouse.ty - mouse.y) * 0.22;
    cursor.style.transform = "translate3d(" + mouse.x.toFixed(1) + "px," + mouse.y.toFixed(1) + "px,0)";
  }

  function frame(now) {
    if (!loopOn) return;
    var y = window.scrollY || 0;
    scrollVel = y - lastScroll;
    lastScroll = y;
    stepCursor();
    stepPixels(now);
    stepMascot(now);
    stepFloats();
    stepLens();
    stepPin();
    markNav();
    requestAnimationFrame(frame);
  }

  function startLoop() {
    if (reduce || loopOn) return;
    loopOn = true;
    requestAnimationFrame(frame);
  }

  function stopLoop() {
    loopOn = false;
  }

  rebuildPixels();
  if (!reduce) {
    stepPin();
    startLoop();
  } else {
    markNav();
  }

  window.addEventListener("pointermove", function (event) {
    if (event.pointerType && event.pointerType !== "mouse") return;
    sawMouse = true;
    if (!reduce) document.documentElement.classList.add("has-cursor");
    mouse.tx = event.clientX;
    mouse.ty = event.clientY;
    if (!reduce && !loopOn) startLoop();
  });

  document.addEventListener("mouseover", function (event) {
    if (!finePointer || reduce) return;
    var target = event.target.closest && event.target.closest("[data-cursor]");
    if (!target) {
      cursor.classList.remove("is-hot");
      cursorLabel.textContent = "";
      return;
    }
    cursor.classList.add("is-hot");
    cursorLabel.textContent = target.getAttribute("data-cursor") || "";
  });

  var resizeTimer = 0;
  window.addEventListener("resize", function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(rebuildPixels, 150);
  });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stopLoop();
    else if (!reduce) startLoop();
  });

  function initMeta() {
    var meta = SITE.meta || {};
    if (meta.title) document.title = meta.title;
    var description = document.querySelector('meta[name="description"]');
    if (description && meta.description) description.setAttribute("content", meta.description);
    var base = t(SITE.siteUrl).replace(/\/$/, "");
    var data = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: t(SITE.fullName),
      alternateName: t(SITE.brand),
      url: base ? base + "/" : undefined,
      email: t(contact.email),
      jobTitle: t(SITE.positioning),
      description: t(meta.description),
      knowsLanguage: arr(SITE.languages && SITE.languages.items),
      sameAs: [xUrl(), safeUrl(contact.telegramUrl)].filter(Boolean),
      homeLocation: { "@type": "Place", name: "Poland" }
    };
    var imageSrc = safeSrc(avatar.src);
    if (imageSrc && base) data.image = /^https:\/\//i.test(imageSrc) ? imageSrc : base + "/" + imageSrc;
    var script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  }

  initMeta();
})();
