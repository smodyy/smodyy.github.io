(function () {
  "use strict";

  if (typeof SITE !== "object" || SITE === null) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches
    || (navigator.maxTouchPoints === 0 && !window.matchMedia("(pointer: coarse)").matches);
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

  var ui = SITE.ui || {};
  var contact = SITE.contact || {};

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

  var names = splitDisplay(SITE.displayName || SITE.brand);
  var root = document.createDocumentFragment();

  root.appendChild(el("a", { class: "skip", href: "#main", text: ui.skip || "Skip to content" }));
  root.appendChild(el("div", { class: "grain", "aria-hidden": "true" }));
  var fx = el("canvas", { class: "fx", "aria-hidden": "true" });
  root.appendChild(fx);

  var cursor = el("div", { class: "cursor", "aria-hidden": "true" });
  var cursorRing = el("div", { class: "cursor-ring" });
  var cursorLabel = el("span", { class: "cursor-label" });
  cursorRing.appendChild(cursorLabel);
  cursor.appendChild(cursorRing);
  root.appendChild(cursor);

  var header = el("header", { class: "site-header" });
  var pill = el("div", { class: "nav-pill" });
  pill.appendChild(el("a", { class: "logo", href: "#top", text: SITE.brand || "smody", "data-cursor": "" }));
  var toggle = el("button", {
    class: "nav-toggle",
    type: "button",
    "aria-expanded": "false",
    "aria-controls": "site-nav"
  });
  var toggleLabel = el("span", { class: "sr-only", text: ui.menu || "Menu" });
  toggle.appendChild(toggleLabel);
  toggle.appendChild(el("span", { class: "burger", "aria-hidden": "true" }));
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
  pill.appendChild(toggle);
  header.appendChild(pill);
  root.appendChild(header);

  var main = el("main", { id: "main" });
  var hero = el("section", { class: "hero", id: "top" });
  var gl = el("canvas", { class: "hero-gl", "aria-hidden": "true" });
  hero.appendChild(gl);
  var heroInner = el("div", { class: "hero-inner" });
  var avatar = SITE.avatar || {};
  var hanger = el("div", { class: "hanger" });
  hanger.appendChild(el("span", { class: "string", "aria-hidden": "true" }));
  hanger.appendChild(el("img", {
    class: "hang-img",
    src: safeSrc(avatar.src) || "mascot.png",
    alt: "",
    width: avatar.width || 278,
    height: avatar.height || 394
  }));
  hanger.setAttribute("aria-hidden", "true");
  heroInner.appendChild(hanger);

  var heroCopy = el("div", { class: "hero-copy" });
  var h1 = el("h1");
  var word = el("span", { class: "word", text: names.word });
  h1.appendChild(word);
  if (names.aka) h1.appendChild(el("span", { class: "aka", text: names.aka }));
  heroCopy.appendChild(h1);

  var position = el("p", { class: "position" });
  splitPosition(SITE.positioning).forEach(function (part, index) {
    if (index > 0) position.appendChild(el("span", { class: "position-dot", "aria-hidden": "true" }));
    if (index === 0) position.appendChild(el("span", { text: part }));
    else position.appendChild(el("em", { text: part }));
  });
  heroCopy.appendChild(position);
  heroCopy.appendChild(el("p", { class: "full-name", text: SITE.fullName }));
  var chips = el("ul", { class: "chips" });
  [SITE.location, SITE.availability, SITE.hours].forEach(function (chip) {
    if (t(chip).trim()) chips.appendChild(el("li", { class: "chip", text: chip }));
  });
  heroCopy.appendChild(chips);
  heroCopy.appendChild(actions());
  heroInner.appendChild(heroCopy);
  hero.appendChild(heroInner);
  main.appendChild(hero);

  function section(id, num, data, extra) {
    var node = el("section", { class: "section", id: id });
    var wrap = el("div", { class: "wrap" });
    if (data) {
      wrap.appendChild(el("p", { class: "eyebrow", text: (num ? num + "  " : "") + t(data.eyebrow) }));
      wrap.appendChild(titleNode(data.title));
    }
    if (extra) wrap.appendChild(extra);
    node.appendChild(wrap);
    return node;
  }

  var aboutBody = el("div", { class: "prose" });
  arr(SITE.about && SITE.about.paragraphs).forEach(function (paragraph) {
    aboutBody.appendChild(el("p", { text: paragraph }));
  });
  main.appendChild(section("about", "01", SITE.about, aboutBody));

  var serviceList = el("div", { class: "services" });
  arr(SITE.services && SITE.services.items).forEach(function (item, index) {
    var card = el("article", { class: "service" });
    card.appendChild(el("div", { class: "idx", text: pad(index + 1) }));
    var copy = el("div");
    copy.appendChild(el("h3", { text: item.title }));
    copy.appendChild(el("p", { text: item.text }));
    card.appendChild(copy);
    serviceList.appendChild(card);
  });
  main.appendChild(section("work", "02", SITE.services, serviceList));

  var jobs = el("div", { class: "jobs" });
  arr(SITE.experience && SITE.experience.items).forEach(function (item) {
    var job = el("article", { class: "job" });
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
  main.appendChild(section("experience", "03", SITE.experience, jobs));

  var proof = SITE.proof || {};
  var proofExtra = el("div");
  var see = el("button", {
    type: "button",
    class: "see",
    id: "see-numbers",
    "aria-controls": "proof-reveal",
    "aria-expanded": "false",
    "data-cursor": ui.cursorOpen || "open",
    text: proof.revealLabel || "see numbers"
  });
  proofExtra.appendChild(see);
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
  proofExtra.appendChild(reveal);
  main.appendChild(section("proof", "04", proof, proofExtra));

  var postsExtra = el("div");
  if (SITE.posts && SITE.posts.intro) postsExtra.appendChild(el("p", { class: "lead", text: SITE.posts.intro }));
  var postGrid = el("div", { class: "posts" });
  arr(SITE.posts && SITE.posts.items).forEach(function (item, index) {
    var href = safeUrl(item.url);
    var card = el("a", {
      class: "post",
      href: href || "#",
      "data-cursor": ui.cursorOpen || "open"
    });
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
    postGrid.appendChild(card);
  });
  postsExtra.appendChild(postGrid);
  main.appendChild(section("posts", "05", SITE.posts, postsExtra));

  var processExtra = el("div");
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
  processExtra.appendChild(steps);
  if (SITE.process && SITE.process.toolsNote) processExtra.appendChild(el("p", { class: "tools-note", text: SITE.process.toolsNote }));
  if (SITE.process && SITE.process.pricing) processExtra.appendChild(el("p", { class: "callout", text: SITE.process.pricing }));
  main.appendChild(section("process", "06", SITE.process, processExtra));

  var langList = el("ul", { class: "langs" });
  arr(SITE.languages && SITE.languages.items).forEach(function (language) {
    langList.appendChild(el("li", { text: language }));
  });
  main.appendChild(section("languages", "07", SITE.languages, langList));

  var contactExtra = el("div", { class: "contact-panel" });
  if (SITE.contactBlock && SITE.contactBlock.text) contactExtra.appendChild(el("p", { class: "lead", text: SITE.contactBlock.text }));
  var mail = el("p", { class: "contact-email" });
  mail.appendChild(el("a", { href: "mailto:" + t(contact.email), text: contact.email, "data-cursor": ui.cursorView || "view" }));
  contactExtra.appendChild(mail);
  contactExtra.appendChild(actions());
  if (SITE.contactBlock && SITE.contactBlock.pricing) contactExtra.appendChild(el("p", { class: "callout", text: SITE.contactBlock.pricing }));
  main.appendChild(section("contact", "08", SITE.contactBlock, contactExtra));

  root.appendChild(main);

  var footer = el("footer", { class: "site-footer" });
  var footerInner = el("div", { class: "wrap footer-inner" });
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
    var link = event.target.closest('a[href^="#"]');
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
    if (window.innerWidth > 900) closeMenu();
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
    }, reduce ? 0 : 1000);
  });

  function initCursor() {
    if (!finePointer || reduce) return;
    var cx = 0;
    var cy = 0;
    var tx = -100;
    var ty = -100;
    var running = false;
    function loop() {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      cursor.style.transform = "translate3d(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px,0)";
      if (Math.abs(tx - cx) < 0.4 && Math.abs(ty - cy) < 0.4) {
        running = false;
        return;
      }
      requestAnimationFrame(loop);
    }
    window.addEventListener("mousemove", function (event) {
      tx = event.clientX;
      ty = event.clientY;
      if (!running) {
        running = true;
        requestAnimationFrame(loop);
      }
    });
    document.addEventListener("mouseover", function (event) {
      var target = event.target.closest("[data-cursor]");
      if (!target) {
        cursor.classList.remove("is-hot");
        cursorLabel.textContent = "";
        return;
      }
      cursor.classList.add("is-hot");
      cursorLabel.textContent = target.getAttribute("data-cursor") || "";
    });
    document.addEventListener("mouseout", function (event) {
      if (event.relatedTarget && event.relatedTarget.closest && event.relatedTarget.closest("[data-cursor]")) return;
      if (!event.relatedTarget) {
        cursor.classList.remove("is-hot");
        cursorLabel.textContent = "";
      }
    });
  }

  function initWebGL() {
    var canvas = gl;
    var context = null;
    try {
      context = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    } catch (error) {
      context = null;
    }
    if (!context) {
      canvas.style.display = "none";
      return;
    }
    var vsSource = "attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }";
    var fsSource = [
      "precision mediump float;",
      "uniform vec2 u_res;",
      "uniform vec2 u_mouse;",
      "uniform float u_time;",
      "void main(){",
      "  vec2 uv = gl_FragCoord.xy / u_res;",
      "  vec2 m = u_mouse;",
      "  float md = distance(uv, m);",
      "  vec2 p = uv + (m - uv) * (0.02 * exp(-md * 2.4));",
      "  vec2 g = floor(p * u_res / 18.0);",
      "  float n = fract(sin(dot(g, vec2(127.1, 311.7))) * 43758.5453);",
      "  float field = max(smoothstep(0.64, 0.74, uv.x), smoothstep(0.86, 0.96, uv.y));",
      "  float on = step(0.8, n) * field;",
      "  vec3 cream = vec3(0.9569, 0.9490, 0.9333);",
      "  vec3 red = vec3(0.9020, 0.2314, 0.1804);",
      "  vec3 ink = vec3(0.067, 0.067, 0.067);",
      "  vec3 pix = mix(ink, red, step(0.48, fract(n * 6.3)));",
      "  float rip = 0.5 + 0.5 * sin(md * 26.0 - u_time * 2.1);",
      "  pix = mix(pix, red, rip * exp(-md * 2.2) * 0.65);",
      "  gl_FragColor = vec4(mix(cream, pix, on), 1.0);",
      "}"
    ].join("\n");
    function shader(type, source) {
      var sh = context.createShader(type);
      context.shaderSource(sh, source);
      context.compileShader(sh);
      if (!context.getShaderParameter(sh, context.COMPILE_STATUS)) return null;
      return sh;
    }
    var program = context.createProgram();
    var vs = shader(context.VERTEX_SHADER, vsSource);
    var fs = shader(context.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) {
      canvas.style.display = "none";
      return;
    }
    context.attachShader(program, vs);
    context.attachShader(program, fs);
    context.bindAttribLocation(program, 0, "a");
    context.linkProgram(program);
    if (!context.getProgramParameter(program, context.LINK_STATUS)) {
      canvas.style.display = "none";
      return;
    }
    var buffer = context.createBuffer();
    context.bindBuffer(context.ARRAY_BUFFER, buffer);
    context.bufferData(context.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), context.STATIC_DRAW);
    var mouse = { x: 0.72, y: 0.62 };
    var start = performance.now();
    var running = true;
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, finePointer ? 1.5 : 1);
      var w = Math.max(1, canvas.clientWidth);
      var h = Math.max(1, canvas.clientHeight);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      context.viewport(0, 0, canvas.width, canvas.height);
    }
    function draw(now) {
      if (!running) return;
      context.useProgram(program);
      context.bindBuffer(context.ARRAY_BUFFER, buffer);
      context.enableVertexAttribArray(0);
      context.vertexAttribPointer(0, 2, context.FLOAT, false, 0, 0);
      context.uniform2f(context.getUniformLocation(program, "u_res"), canvas.width, canvas.height);
      context.uniform2f(context.getUniformLocation(program, "u_mouse"), mouse.x, mouse.y);
      context.uniform1f(context.getUniformLocation(program, "u_time"), reduce ? 0 : (now - start) / 1000);
      context.drawArrays(context.TRIANGLES, 0, 6);
      if (!reduce && finePointer) requestAnimationFrame(draw);
    }
    resize();
    requestAnimationFrame(draw);
    window.addEventListener("resize", function () {
      resize();
      if (reduce || !finePointer) requestAnimationFrame(draw);
    });
    hero.addEventListener("pointermove", function (event) {
      if (event.pointerType && event.pointerType !== "mouse") return;
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      mouse.x = (event.clientX - rect.left) / rect.width;
      mouse.y = 1 - (event.clientY - rect.top) / rect.height;
    });
    if ("IntersectionObserver" in window) {
      var watch = new IntersectionObserver(function (entries) {
        running = entries[0].isIntersecting;
        if (running && !reduce && finePointer) requestAnimationFrame(draw);
      });
      watch.observe(hero);
    }
  }

  function initWordPixels() {
    if (reduce) return;
    var canvas = document.createElement("canvas");
    canvas.className = "word-fx";
    canvas.setAttribute("aria-hidden", "true");
    var rect = word.getBoundingClientRect();
    if (rect.width < 8 || rect.height < 8) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    canvas.style.width = rect.width + "px";
    canvas.style.height = rect.height + "px";
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    var cs = getComputedStyle(word);
    ctx.font = cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
    ctx.fillStyle = "#111111";
    ctx.textBaseline = "top";
    ctx.fillText(word.textContent || "", 0, 0);
    var data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    var step = Math.max(4, Math.round(4 * dpr));
    var parts = [];
    for (var y = 0; y < canvas.height; y += step) {
      for (var x = 0; x < canvas.width; x += step) {
        if (data[(y * canvas.width + x) * 4 + 3] > 140) {
          parts.push({
            x: x / dpr,
            y: y / dpr,
            sx: (Math.random() - 0.5) * rect.width * 1.4,
            sy: (Math.random() - 0.2) * rect.height * 3
          });
        }
      }
    }
    if (!parts.length) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    word.classList.add("is-assembling");
    word.appendChild(canvas);
    var start = performance.now();
    var size = Math.max(3, 4 / dpr * dpr);
    function frame(now) {
      var progress = Math.min(1, (now - start) / 900);
      var eased = 1 - Math.pow(1 - progress, 3);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#111111";
      parts.forEach(function (part) {
        var px = part.sx + (part.x - part.sx) * eased;
        var py = part.sy + (part.y - part.sy) * eased;
        ctx.fillRect(px * dpr, py * dpr, step * 0.85, step * 0.85);
      });
      if (progress < 1) requestAnimationFrame(frame);
      else {
        word.classList.remove("is-assembling");
        if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
      }
    }
    requestAnimationFrame(frame);
    window.setTimeout(function () { word.classList.remove("is-assembling"); }, 1600);
  }

  var dissolveBusy = false;
  function dissolve() {
    if (reduce || dissolveBusy) return;
    dissolveBusy = true;
    var ctx = fx.getContext("2d");
    if (!ctx) {
      dissolveBusy = false;
      return;
    }
    var w = window.innerWidth;
    var h = window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    fx.width = Math.round(w * dpr);
    fx.height = Math.round(h * dpr);
    fx.style.width = w + "px";
    fx.style.height = h + "px";
    var cell = 14;
    var cols = Math.ceil(w / cell);
    var rows = Math.ceil(h / cell);
    var bits = [];
    for (var y = 0; y < rows; y++) {
      for (var x = 0; x < cols; x++) {
        if (Math.random() > 0.16) continue;
        bits.push({
          x: x * cell,
          y: y * cell,
          delay: Math.random() * 0.45,
          red: Math.random() > 0.45
        });
      }
    }
    var start = performance.now();
    function frame(now) {
      var t = Math.min(1, (now - start) / 820);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      bits.forEach(function (bit) {
        var local = Math.min(1, Math.max(0, (t - bit.delay) / 0.5));
        var fade = 1 - local;
        if (fade <= 0) return;
        var drift = local * 28;
        ctx.globalAlpha = fade;
        ctx.fillStyle = bit.red ? "#E63B2E" : "#111111";
        ctx.fillRect(bit.x, bit.y - drift, cell - 3, cell - 3);
      });
      ctx.globalAlpha = 1;
      if (t < 1) requestAnimationFrame(frame);
      else {
        ctx.clearRect(0, 0, w, h);
        dissolveBusy = false;
      }
    }
    requestAnimationFrame(frame);
  }

  function initSections() {
    if (reduce || !("IntersectionObserver" in window)) return;
    var nodes = Array.prototype.slice.call(document.querySelectorAll("main section"));
    var seen = {};
    var watch = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting || seen[entry.target.id]) return;
        seen[entry.target.id] = true;
        if (entry.target.id !== "top") dissolve();
        var links = nav.querySelectorAll("a");
        links.forEach(function (link) {
          var on = link.getAttribute("href") === "#" + entry.target.id;
          if (on) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    }, { threshold: 0.35 });
    nodes.forEach(function (node) { watch.observe(node); });
  }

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
      alternateName: [t(SITE.brand), t(SITE.displayName)].filter(Boolean),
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

  initCursor();
  initWebGL();
  initSections();
  initMeta();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { initWordPixels(); }).catch(function () { initWordPixels(); });
  } else {
    window.setTimeout(initWordPixels, 300);
  }
})();
