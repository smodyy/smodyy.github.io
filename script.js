(function () {
  "use strict";

  if (typeof SITE !== "object" || SITE === null) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    || window.matchMedia("(any-pointer: fine)").matches;
  var sawMouse = finePointer && !window.matchMedia("(pointer: coarse)").matches;
  var SVG = "http://www.w3.org/2000/svg";
  if (!reduce) document.documentElement.classList.add("motion");
  if (sawMouse && !reduce) document.documentElement.classList.add("has-cursor");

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

  function corner(node) {
    node.appendChild(el("span", { class: "px-corner", "aria-hidden": "true" }));
    return node;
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
  var pixels = el("canvas", { class: "pixels", "aria-hidden": "true" });
  root.appendChild(pixels);

  var cursor = el("div", { class: "cursor", "aria-hidden": "true" });
  var cursorBox = el("span", { class: "cursor-box" });
  cursor.appendChild(cursorBox);
  root.appendChild(cursor);

  var header = el("header", { class: "site-header" });
  var pill = el("div", { class: "nav-pill solid" });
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
    "aria-label": reduce ? null : (ui.poke || "Poke the mascot")
  });
  if (reduce) hanger.setAttribute("aria-hidden", "true");
  hanger.appendChild(el("span", { class: "string s1", "aria-hidden": "true" }));
  hanger.appendChild(el("span", { class: "string s2", "aria-hidden": "true" }));
  var plush = el("span", { class: "plush" });
  plush.appendChild(el("img", {
    class: "hang-img",
    src: safeSrc(avatar.src) || "mascot.png",
    alt: "",
    width: avatar.width || 811,
    height: avatar.height || 1093
  }));
  hanger.appendChild(plush);

  var chipCard = corner(el("aside", { class: "window tilt solid side-card" }));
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

  function section(id, num, data, extra) {
    var node = el("section", { class: "section", id: id });
    var wrap = el("div", { class: "wrap" });
    if (data) {
      var head = corner(el("div", { class: "window window-head solid" }));
      head.appendChild(el("p", { class: "eyebrow", text: (num ? num + "  " : "") + t(data.eyebrow) }));
      var h2 = el("h2", { text: data.title });
      head.appendChild(h2);
      wrap.appendChild(head);
    }
    if (extra) wrap.appendChild(extra);
    node.appendChild(wrap);
    return node;
  }

  var aboutBody = corner(el("div", { class: "window tilt solid prose" }));
  arr(SITE.about && SITE.about.paragraphs).forEach(function (paragraph) {
    aboutBody.appendChild(el("p", { text: paragraph }));
  });
  main.appendChild(section("about", "01", SITE.about, aboutBody));

  var serviceList = el("div", { class: "services" });
  arr(SITE.services && SITE.services.items).forEach(function (item, index) {
    var card = corner(el("article", { class: "window tilt solid service" + (index % 2 ? " blue" : "") }));
    card.appendChild(el("span", { class: "idx", text: pad(index + 1) }));
    card.appendChild(el("h3", { text: item.title }));
    card.appendChild(el("p", { text: item.text }));
    serviceList.appendChild(card);
  });
  main.appendChild(section("work", "02", SITE.services, serviceList));

  var jobs = el("div", { class: "jobs" });
  arr(SITE.experience && SITE.experience.items).forEach(function (item, index) {
    var card = corner(el("article", { class: "window tilt solid job" + (index % 2 ? " blue" : "") }));
    var side = el("div");
    side.appendChild(el("p", { class: "when", text: item.dates }));
    if (item.context) side.appendChild(el("p", { class: "context", text: item.context }));
    card.appendChild(side);
    var body = el("div");
    body.appendChild(el("h3", { text: item.role }));
    var org = item.useHandle ? xAt() : t(item.org);
    if (org) body.appendChild(el("p", { class: "org", text: org }));
    var points = el("ul");
    arr(item.points).forEach(function (point) {
      points.appendChild(el("li", { text: point }));
    });
    body.appendChild(points);
    card.appendChild(body);
    jobs.appendChild(card);
  });
  main.appendChild(section("experience", "03", SITE.experience, jobs));

  var skillsData = SITE.skills || {};
  var pin = el("section", { class: "pin", id: "skills" });
  var sticky = el("div", { class: "pin-sticky" });
  var pinWrap = el("div", { class: "wrap" });
  var pinHead = corner(el("div", { class: "window window-head solid" }));
  pinHead.appendChild(el("p", { class: "eyebrow", text: "04  " + t(skillsData.eyebrow) }));
  pinHead.appendChild(el("h2", { text: skillsData.title }));
  if (skillsData.hint) pinHead.appendChild(el("p", { class: "pin-hint", text: skillsData.hint }));
  var rail = el("div", { class: "pin-rail", "aria-hidden": "true" });
  var railBar = el("span");
  rail.appendChild(railBar);
  pinHead.appendChild(rail);
  pinWrap.appendChild(pinHead);
  var scene = el("div", { class: "globe-scene" });
  var globe = el("div", { class: "globe" });
  arr(skillsData.items).forEach(function (item, index) {
    var card = corner(el("article", { class: "globe-card solid" + (index % 2 ? " blue" : "") }));
    card.appendChild(el("span", { class: "idx", text: pad(index + 1) }));
    card.appendChild(el("h3", { text: item.title }));
    card.appendChild(el("p", { text: item.text }));
    globe.appendChild(card);
  });
  scene.appendChild(globe);
  pinWrap.appendChild(scene);
  sticky.appendChild(pinWrap);
  pin.appendChild(sticky);
  main.appendChild(pin);

  var proof = SITE.proof || {};
  var proofCard = corner(el("div", { class: "window solid proof-card" }));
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
    width: meme.width || 811,
    height: meme.height || 1093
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
    var li = el("li");
    var card = corner(el("div", { class: "window tilt solid step" + (index % 2 ? " blue" : "") }));
    card.appendChild(el("span", { class: "idx", text: pad(index + 1) }));
    card.appendChild(el("h3", { text: item.title }));
    card.appendChild(el("p", { text: item.text }));
    li.appendChild(card);
    steps.appendChild(li);
  });
  processExtra.appendChild(steps);
  if (SITE.process && SITE.process.toolsNote) {
    processExtra.appendChild(corner(el("p", { class: "window solid note", text: SITE.process.toolsNote })));
  }
  if (SITE.process && SITE.process.pricing) {
    processExtra.appendChild(corner(el("p", { class: "window solid callout", text: SITE.process.pricing })));
  }
  main.appendChild(section("process", "06", SITE.process, processExtra));

  var langWrap = corner(el("div", { class: "window solid" }));
  var langList = el("ul", { class: "langs" });
  arr(SITE.languages && SITE.languages.items).forEach(function (language) {
    langList.appendChild(el("li", { text: language }));
  });
  langWrap.appendChild(langList);
  main.appendChild(section("languages", "07", SITE.languages, langWrap));

  var contactExtra = corner(el("div", { class: "window tilt solid contact-panel" }));
  if (SITE.contactBlock && SITE.contactBlock.text) contactExtra.appendChild(el("p", { class: "lead", text: SITE.contactBlock.text }));
  var mail = el("p", { class: "contact-email" });
  mail.appendChild(el("a", { href: "mailto:" + t(contact.email), text: contact.email, "data-cursor": ui.cursorView || "view" }));
  contactExtra.appendChild(mail);
  contactExtra.appendChild(actions());
  if (SITE.contactBlock && SITE.contactBlock.pricing) contactExtra.appendChild(el("p", { class: "callout", text: SITE.contactBlock.pricing }));
  main.appendChild(section("contact", "08", SITE.contactBlock, contactExtra));

  root.appendChild(main);

  var footer = el("footer", { class: "site-footer" });
  var footerInner = el("div", { class: "footer-inner solid" });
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
    if (lenis) lenis.scrollTo(target, { offset: -96 });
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
    if (window.innerWidth > 768) closeMenu();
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
      var nodes = reveal.querySelectorAll("[data-count]");
      if (reduce || !nodes.length) {
        nodes.forEach(function (node) { node.textContent = node.dataset.final || node.textContent; });
        return;
      }
      nodes.forEach(function (node) {
        var parsed = parseStat(node.dataset.final || "");
        if (!parsed) return;
        var start = performance.now();
        function frame(now) {
          var progress = Math.min(1, (now - start) / 1100);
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
    }, reduce ? 0 : 700);
  });

  var skillCards = Array.prototype.slice.call(globe.children);
  var tilts = Array.prototype.slice.call(document.querySelectorAll(".tilt"));
  tilts.forEach(function (node) {
    node._tilt = { x: 0, y: 0 };
  });

  var mouse = { x: -4000, y: -4000 };
  var hoverCard = null;
  var bits = [];
  var solids = [];
  var pxCtx = pixels.getContext("2d", { alpha: true });
  var angle = 0;
  var angVel = 0;
  var last = performance.now();
  var lastScroll = window.scrollY || 0;
  var scrollVel = 0;
  var loopOn = false;
  var poked = false;

  function placePixel(bit, w, h) {
    var edge = Math.random();
    if (edge < 0.25) {
      bit.x = Math.random() * w * 0.2;
      bit.y = Math.random() * h;
    } else if (edge < 0.5) {
      bit.x = w * 0.8 + Math.random() * w * 0.2;
      bit.y = Math.random() * h;
    } else if (edge < 0.75) {
      bit.x = Math.random() * w;
      bit.y = Math.random() * h * 0.16;
    } else {
      bit.x = Math.random() * w;
      bit.y = h * 0.84 + Math.random() * h * 0.16;
    }
    bit.vx = 0;
    bit.vy = 0;
    bit.life = Math.random();
    bit.speed = 0.12 + Math.random() * 0.45;
    bit.s = 16 + Math.floor(Math.random() * 22);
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
    var count = w < 700 ? 22 : 36;
    for (var i = 0; i < count; i++) {
      var bit = {};
      placePixel(bit, w, h);
      bits.push(bit);
    }
    solids = Array.prototype.slice.call(document.querySelectorAll(".solid"));
  }

  function hitsSolid(x, y, s) {
    for (var i = 0; i < solids.length; i++) {
      var r = solids[i].getBoundingClientRect();
      if (x + s > r.left && x < r.right && y + s > r.top && y < r.bottom) return true;
    }
    return false;
  }

  function stepPixels(dt) {
    if (!pxCtx) return;
    var w = window.innerWidth;
    var h = window.innerHeight;
    pxCtx.clearRect(0, 0, w, h);
    var boost = Math.min(0.35, Math.abs(scrollVel) * 0.012);
    for (var i = 0; i < bits.length; i++) {
      var p = bits[i];
      p.life += dt * p.speed + boost;
      if (sawMouse) {
        var dx = p.x - mouse.x;
        var dy = p.y - mouse.y;
        var dist = Math.hypot(dx, dy);
        if (dist < 120 && dist > 0.5) {
          var force = (1 - dist / 120) * 90;
          p.vx += (dx / dist) * force * dt;
          p.vy += (dy / dist) * force * dt;
          p.life += dt * 0.8;
        }
      }
      p.vx *= 0.9;
      p.vy *= 0.9;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.life > 1 || p.x < -40 || p.y < -40 || p.x > w + 40 || p.y > h + 40) {
        placePixel(p, w, h);
        p.life = 0;
      }
      var alpha = p.life < 0.18 ? p.life / 0.18 : p.life > 0.72 ? (1 - p.life) / 0.28 : 1;
      if (alpha < 0.04) continue;
      if (hitsSolid(p.x, p.y, p.s)) continue;
      pxCtx.globalAlpha = alpha;
      pxCtx.fillStyle = (i % 5 === 0) ? "#77CCFF" : "#00AAFF";
      pxCtx.fillRect(p.x, p.y, p.s, p.s);
    }
    pxCtx.globalAlpha = 1;
  }

  function stepGlobe() {
    if (reduce) return;
    var total = pin.offsetHeight - window.innerHeight;
    var scrolled = Math.min(Math.max(-pin.getBoundingClientRect().top, 0), Math.max(total, 0));
    var progress = total > 0 ? scrolled / total : 1;
    railBar.style.width = (progress * 100).toFixed(1) + "%";
    var hint = pin.querySelector(".pin-hint");
    if (hint) hint.style.opacity = String(Math.max(0, 1 - progress * 3));
    var n = skillCards.length || 1;
    var narrow = window.innerWidth < 800;
    var radius = Math.min(520, Math.max(340, window.innerWidth * 0.46));
    var rot = progress * Math.PI * 2;
    var best = -2;
    var bestI = 0;
    var angles = [];
    for (var i = 0; i < n; i++) {
      var a = Math.atan2(Math.sin((i / n) * Math.PI * 2 + rot), Math.cos((i / n) * Math.PI * 2 + rot));
      angles.push(a);
      var facing = Math.cos(a);
      if (facing > best) {
        best = facing;
        bestI = i;
      }
    }
    skillCards.forEach(function (card, i) {
      var ang = angles[i];
      var facing = Math.cos(ang);
      var isFront = i === bestI;
      var neighbor = !isFront && Math.abs(ang) < (Math.PI / n) * 2.3;
      var x = narrow || !neighbor && !isFront ? 0 : Math.sin(ang) * radius;
      var opacity = isFront ? 1 : (narrow || !neighbor ? 0 : 0.42);
      var tilt = narrow || !neighbor ? 0 : -ang * 0.28;
      var scale = isFront ? 1 : 0.82;
      card.classList.toggle("is-back", !isFront);
      card.style.transform = "translate(-50%, -50%) translate3d(" + x.toFixed(1) + "px,0," + ((facing - 1) * 40).toFixed(1) + "px) rotateY(" + tilt.toFixed(3) + "rad) scale(" + scale.toFixed(3) + ")";
      card.style.opacity = String(opacity);
      card.style.zIndex = isFront ? "4" : "1";
      card.style.pointerEvents = isFront ? "auto" : "none";
      if (isFront) card.removeAttribute("aria-hidden");
      else card.setAttribute("aria-hidden", "true");
    });
  }

  function stepTilt() {
    tilts.forEach(function (node) {
      var st = node._tilt;
      var tx = 0;
      var ty = 0;
      if (sawMouse && node === hoverCard) {
        var r = node.getBoundingClientRect();
        if (r.width && r.height) {
          var px = (mouse.x - r.left) / r.width - 0.5;
          var py = (mouse.y - r.top) / r.height - 0.5;
          ty = Math.max(-6, Math.min(6, px * 10));
          tx = Math.max(-6, Math.min(6, -py * 8));
        }
      }
      st.x += (tx - st.x) * 0.12;
      st.y += (ty - st.y) * 0.12;
      if (Math.abs(st.x) < 0.05 && Math.abs(st.y) < 0.05) node.style.transform = "";
      else node.style.transform = "perspective(800px) rotateX(" + st.x.toFixed(2) + "deg) rotateY(" + st.y.toFixed(2) + "deg)";
    });
  }

  function stepMascot(dt, now) {
    if (reduce || hanger.tagName !== "BUTTON") return;
    var idle = Math.sin(now / 1000 * 0.55) * 0.04;
    var acc = -9 * (angle - idle) - 7.5 * angVel;
    angVel += acc * dt;
    angle += angVel * dt;
    if (angle > 0.45) angle = 0.45;
    if (angle < -0.45) angle = -0.45;
    hanger.style.transform = "rotate(" + angle.toFixed(4) + "rad)";
  }

  function stepCursor() {
    if (!sawMouse || reduce) return;
    cursor.style.transform = "translate3d(" + mouse.x.toFixed(1) + "px," + mouse.y.toFixed(1) + "px,0)";
  }

  function markNav() {
    var current = "top";
    document.querySelectorAll("main section[id]").forEach(function (sec) {
      if (sec.getBoundingClientRect().top < 140) current = sec.id;
    });
    nav.querySelectorAll("a").forEach(function (link) {
      var on = link.getAttribute("href") === "#" + current;
      if (on) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  function frame(now) {
    if (!loopOn) return;
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    var y = window.scrollY || 0;
    scrollVel = y - lastScroll;
    lastScroll = y;
    stepCursor();
    stepPixels(dt);
    stepMascot(dt, now);
    stepTilt();
    stepGlobe();
    markNav();
    requestAnimationFrame(frame);
  }

  function startLoop() {
    if (reduce || loopOn) return;
    loopOn = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }

  rebuildPixels();
  if (!reduce) {
    stepGlobe();
    startLoop();
  } else {
    markNav();
  }

  window.addEventListener("pointermove", function (event) {
    if (event.pointerType && event.pointerType !== "mouse") return;
    sawMouse = true;
    if (!reduce) document.documentElement.classList.add("has-cursor");
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    var card = event.target.closest && event.target.closest(".tilt");
    hoverCard = card || null;
    if (!reduce && !loopOn) startLoop();
  });

  document.addEventListener("mouseover", function (event) {
    if (!sawMouse) return;
    var target = event.target.closest && event.target.closest("[data-cursor]");
    if (!target) {
      cursor.classList.remove("is-hot");
      cursorBox.textContent = "";
      return;
    }
    var label = target.getAttribute("data-cursor") || "";
    if (!label) {
      cursor.classList.remove("is-hot");
      cursorBox.textContent = "";
      return;
    }
    cursor.classList.add("is-hot");
    cursorBox.textContent = label;
  });

  if (!reduce && hanger.tagName === "BUTTON") {
    hanger.addEventListener("pointerenter", function (event) {
      if (event.pointerType && event.pointerType !== "mouse") return;
      angVel += angle > 0 ? -0.35 : 0.35;
    });
    hanger.addEventListener("click", function () {
      angVel += poked ? -0.7 : 0.7;
      poked = !poked;
    });
  }

  var resizeTimer = 0;
  window.addEventListener("resize", function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(rebuildPixels, 150);
  });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) loopOn = false;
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
      sameAs: [xUrl(), safeUrl(contact.telegramUrl)].filter(Boolean)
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
