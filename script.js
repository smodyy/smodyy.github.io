(function () {
  "use strict";
  if (typeof SITE !== "object" || SITE === null) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function t(v) { return v == null ? "" : String(v); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function el(tag, attrs) {
    var node = document.createElement(tag);
    var opts = attrs || {};
    Object.keys(opts).forEach(function (key) {
      var value = opts[key];
      if (value == null || value === false) return;
      if (key === "class") node.className = String(value);
      else if (key === "text") node.textContent = String(value);
      else if (key === "html") node.innerHTML = String(value);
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
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }

  var ui = SITE.ui || {};
  var hero = SITE.hero || {};
  var about = SITE.about || {};
  var duel = SITE.duel || {};
  var strategy = SITE.strategy || {};
  var skills = SITE.skills || {};
  var contact = SITE.contact || {};
  var readoutData = SITE.readout || {};
  var app = document.getElementById("app");
  if (!app) return;

  var ICONS = {
    pencil: '<svg viewBox="0 0 80 80" aria-hidden="true"><g transform="rotate(-38 40 40)"><rect x="32" y="8" width="16" height="46" rx="2" fill="#F6C445" stroke="#0B1220" stroke-width="3"/><rect x="32" y="8" width="16" height="12" fill="#77CCFF" stroke="#0B1220" stroke-width="3"/><path d="M32 54h16l-8 16z" fill="#0B1220"/></g></svg>',
    mic: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="24" y="6" width="16" height="28" rx="8" fill="#0B1220"/><path d="M16 28a16 16 0 0 0 32 0" fill="none" stroke="#ff7a45" stroke-width="4"/><path d="M32 44v10M22 54h20" stroke="#0B1220" stroke-width="4" stroke-linecap="round"/></svg>',
    folder: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 18h18l4 6h30v28H6z" fill="#F6C445" stroke="#0B1220" stroke-width="3"/><path d="M6 28h52" stroke="#fff" stroke-width="3" opacity=".7"/></svg>',
    chart: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="34" width="12" height="22" fill="#ff8ec4" stroke="#0B1220" stroke-width="3"/><rect x="26" y="20" width="12" height="36" fill="#00AAFF" stroke="#0B1220" stroke-width="3"/><rect x="44" y="10" width="12" height="46" fill="#ffe566" stroke="#0B1220" stroke-width="3"/></svg>',
    bubble: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 10h40a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H28l-12 12v-12H8a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8z" fill="#fff" stroke="#0B1220" stroke-width="3"/><circle cx="20" cy="27" r="3" fill="#00AAFF"/><circle cx="32" cy="27" r="3" fill="#ff7a45"/><circle cx="44" cy="27" r="3" fill="#ff8ec4"/></svg>',
    x: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 10h12l6 10 6-10h12L36 32l16 22H40l-8-12-8 12H12l16-22z" fill="#0B1220"/></svg>',
    can: '<svg viewBox="0 0 64 80" aria-hidden="true"><rect x="20" y="4" width="24" height="10" rx="4" fill="#0B1220"/><rect x="16" y="12" width="32" height="58" rx="10" fill="#ff4f93" stroke="#0B1220" stroke-width="3"/><rect x="22" y="26" width="20" height="22" rx="2" fill="#fff"/></svg>',
    star: '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#ffe566" stroke="#0B1220" stroke-width="3" d="M32 6l7 16 17 2-13 11 4 17-15-9-15 9 4-17L8 24l17-2z"/></svg>',
    heart: '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#ff8ec4" stroke="#0B1220" stroke-width="3" d="M32 54C12 40 6 26 14 16c6-7 14-4 18 2 4-6 12-9 18-2 8 10 2 24-18 38z"/></svg>',
    note: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="14" y="8" width="28" height="36" rx="3" fill="#fff" stroke="#0B1220" stroke-width="3"/><path d="M22 20h16M22 28h12" stroke="#00AAFF" stroke-width="3"/></svg>',
    spark: '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#c6f25a" stroke="#0B1220" stroke-width="3" d="M32 4l4 20 20 4-20 4-4 20-4-20-20-4 20-4z"/></svg>'
  };
  var DECAL = {
    shades: '<svg class="decal" viewBox="0 0 57 57" aria-hidden="true"><rect x="16" y="18" width="11" height="7" rx="2" fill="#141414"/><rect x="29" y="18" width="11" height="7" rx="2" fill="#141414"/><path d="M27 21h2" stroke="#141414" stroke-width="1.6"/></svg>',
    flower: '<svg class="decal" viewBox="0 0 57 57" aria-hidden="true"><circle cx="36" cy="9" r="3.2" fill="#ff8ec4"/><circle cx="32" cy="12" r="3.2" fill="#ffe566"/><circle cx="40" cy="12" r="3.2" fill="#fff"/><circle cx="36" cy="14" r="2.4" fill="#ff7a45"/><circle cx="36" cy="12" r="1.3" fill="#0B1220"/></svg>'
  };
  function duckNode(kind) {
    var wrap = el("span", { class: "duck-bit duck-" + kind });
    wrap.appendChild(el("img", { src: "duck.svg", alt: "" }));
    if (DECAL[kind]) wrap.insertAdjacentHTML("beforeend", DECAL[kind]);
    return wrap;
  }
  function duckKind(index) {
    return ["plain", "shades", "flower"][index % 3];
  }
  var XMARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#ffffff" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';

  var filters = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  filters.setAttribute("class", "filters");
  filters.setAttribute("aria-hidden", "true");
  filters.innerHTML = ''
    + '<filter id="liquid-go" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">'
    + '<feImage id="liquid-map" result="map" width="96" height="96" preserveAspectRatio="none"/>'
    + '<feDisplacementMap in="SourceGraphic" in2="map" scale="14" xChannelSelector="R" yChannelSelector="G"/>'
    + "</filter>";
  var liquidMap = null;

  var loader = el("div", { class: "loader", role: "status", "aria-label": ui.loading || "Loading" },
    el("img", { src: "duck.svg", alt: "" }),
    el("div", { class: "loader-bar", "aria-hidden": "true" }, el("span"))
  );
  var bar = loader.querySelector(".loader-bar span");

  var nav = el("header", { class: "nav" });
  arr(SITE.nav).forEach(function (item) {
    nav.appendChild(el("a", {
      href: item.href || "#top",
      class: item.logo ? "logo" : "",
      text: item.label || ""
    }));
  });

  var heroWords = el("h1");
  arr(hero.words).forEach(function (word, index) {
    var span = el("span", { class: "word", text: word });
    span.style.transitionDelay = (index * 90) + "ms";
    heroWords.appendChild(span);
  });
  var heroArt = el("div", { class: "hero-art" },
    el("div", { class: "parallax", "data-depth": "10" },
      el("img", {
        class: "hero-mascot",
        src: "mascot.png",
        alt: hero.alt || "",
        width: "698",
        height: "932"
      })
    )
  );
  ["pencil", "mic", "folder", "chart", "bubble", "x", "can", "star", "heart", "note", "spark", "pencil", "star", "bubble"].forEach(function (name) {
    heroArt.appendChild(el("div", {
      class: "toy",
      html: ICONS[name]
    }));
  });
  var heroSection = el("section", { class: "hero", id: "top", "aria-label": SITE.brand || "smody" },
    el("div", { class: "blob blob-a", "aria-hidden": "true" }),
    el("div", { class: "blob blob-b", "aria-hidden": "true" }),
    el("div", { class: "blob blob-c", "aria-hidden": "true" }),
    el("div", { class: "hero-copy" },
      heroWords,
      el("p", { class: "lede", text: hero.line || "" })
    ),
    heroArt
  );

  var name = el("h2", { class: "display fit-name", "aria-label": about.title || "Oleh" });
  t(about.title || "Oleh").split("").forEach(function (letter) {
    name.appendChild(el("span", { text: letter }));
  });
  var aboutSection = el("section", { class: "about", id: about.id || "about" },
    el("p", { class: "kicker", text: about.kicker || "" }),
    name,
    el("p", { class: "about-line", text: about.line || "" }),
    el("p", { class: "about-more", text: about.more || "" })
  );

  var points = el("ul");
  arr(duel.points).forEach(function (point) {
    points.appendChild(el("li", { text: point }));
  });
  var flock = el("div", { class: "flock", "aria-hidden": "true" });
  var pile = el("div", { class: "pile", "aria-hidden": "true" });
  var wanderCount = 8;
  for (var d = 0; d < wanderCount; d++) flock.appendChild(duckNode(duckKind(d)));
  var lawn = el("div", {
    class: "lawn",
    "aria-hidden": "true",
    html: '<svg viewBox="0 0 1440 140" preserveAspectRatio="none"><path fill="#2f7a34" d="M0 64 C 90 28 150 96 250 58 C 340 24 420 92 540 52 C 660 18 740 96 880 50 C 1000 16 1120 90 1260 48 C 1340 28 1400 70 1440 42 L1440 140 L0 140 Z"/><path fill="#B0D356" d="M0 96 C 100 74 170 118 280 92 C 390 68 470 120 600 90 C 730 64 820 122 960 88 C 1100 58 1220 118 1440 84 L1440 140 L0 140 Z"/></svg>'
  });
  var duelSection = el("section", { class: "duel", id: duel.id || "duel" },
    lawn,
    flock,
    pile,
    el("div", { class: "duel-copy" },
      el("p", { class: "kicker", text: duel.kicker || "" }),
      el("img", { class: "lockup", src: "duel-lockup.webp", alt: duel.title || "Duel Duck" }),
      el("div", { class: "duel-card reveal" },
        el("h3", { text: duel.role || "" }),
        el("p", { class: "when", text: duel.when || "" }),
        points
      )
    ),
    el("p", { class: "duckish", text: duel.foot || "" })
  );

  var stepList = el("ol", { class: "steps" });
  arr(strategy.steps).forEach(function (step, index) {
    stepList.appendChild(el("li", { class: "reveal" },
      el("span", { class: "num", text: String(index + 1) }),
      el("div", {},
        el("h3", { text: step.title || "" }),
        el("p", { text: step.text || "" })
      )
    ));
  });
  var xCopy = el("div", { class: "x-copy" },
    el("div", { class: "x-panel" },
      el("p", { class: "kicker", text: strategy.kicker || "" }),
      el("h2", { class: "display", text: strategy.title || "" }),
      stepList
    )
  );
  var xLogo = el("div", { class: "x-logo", html: XMARK, "aria-hidden": "true" });
  var strategySection = el("section", { class: "x-stage", id: strategy.id || "strategy" },
    el("div", { class: "x-logo-wrap" }, xLogo),
    xCopy,
    el("div", { class: "x-spacer", "aria-hidden": "true" })
  );

  var cloud = el("div", { class: "skill-cloud" });
  var tilts = [-1.6, 1.4, -0.8, 1.8, -1.2, 0.7, -1.8, 1.1, -0.5, 1.3, -1.1];
  arr(skills.items).forEach(function (item, index) {
    var sticker = el("article", {
      class: "sticker reveal" + (item.wide ? " wide" : "")
    },
      el("h3", { text: item.name || "" }),
      el("p", { text: item.caption || "" })
    );
    sticker.style.setProperty("--tilt", tilts[index % tilts.length] + "deg");
    cloud.appendChild(sticker);
  });
  var skillsSection = el("section", { class: "skills", id: skills.id || "skills" },
    el("p", { class: "kicker", text: skills.kicker || "" }),
    el("h2", { class: "display", text: skills.title || "" }),
    cloud
  );

  var pills = el("div", { class: "pills" });
  arr(contact.items).forEach(function (item) {
    var href = safeUrl(item.href);
    var node;
    if (item.copy) {
      node = el("button", { type: "button", class: "pill", "data-copy": item.copy });
      node.dataset.copyLabel = item.caption || item.copy;
    } else {
      node = el("a", { class: "pill", href: href || "#" });
      if (/^https?:/i.test(href)) {
        node.target = "_blank";
        node.rel = "noopener noreferrer";
      }
    }
    node.appendChild(el("strong", { text: item.name || "" }));
    node.appendChild(el("span", { text: item.caption || "" }));
    pills.appendChild(node);
  });
  var hypno = el("canvas", { class: "hypno", "aria-hidden": "true" });
  var contactSection = el("section", { class: "contact", id: contact.id || "contact" },
    hypno,
    el("p", { class: "kicker", text: contact.kicker || "" }),
    el("h2", { class: "display", text: contact.title || "" }),
    el("p", { class: "lede", text: contact.line || "" }),
    pills
  );

  var flag = el("button", {
    type: "button",
    class: "flag",
    "aria-haspopup": "dialog",
    "aria-controls": "readout",
    "aria-expanded": "false",
    text: readoutData.label || "important to read"
  });
  var readoutClose = el("button", { type: "button", class: "pill", text: ui.close || "Close" });
  var readout = el("div", {
    class: "readout",
    id: "readout",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": readoutData.label || "important to read",
    hidden: "hidden"
  }, el("div", { class: "readout-card" },
    readoutClose,
    el("p", { text: readoutData.line || "" })
  ));

  var main = el("main", { id: "content" }, heroSection, aboutSection, duelSection, strategySection, skillsSection, contactSection);
  app.appendChild(filters);
  app.appendChild(loader);
  app.appendChild(el("a", { class: "skip", href: "#content", text: ui.skip || "Skip to content" }));
  app.appendChild(nav);
  app.appendChild(main);
  app.appendChild(flag);
  app.appendChild(readout);
  liquidMap = document.getElementById("liquid-map");

  if (SITE.meta && SITE.meta.title) document.title = SITE.meta.title;
  if (SITE.meta && SITE.meta.description) {
    var description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", SITE.meta.description);
  }

  var lenis = null;
  function startLenis() {
    if (reduce || !finePointer || typeof window.Lenis !== "function" || lenis) return;
    try {
      lenis = new window.Lenis({ lerp: 0.085, smoothWheel: true, syncTouch: false, wheelMultiplier: 0.95 });
      (function raf(time) {
        if (lenis) lenis.raf(time);
        requestAnimationFrame(raf);
      })(performance.now());
    } catch (error) {
      lenis = null;
    }
  }

  function syncLock() {
    var locked = !readout.hidden;
    document.body.style.overflow = locked ? "hidden" : "";
    if (lenis) {
      if (locked) lenis.stop();
      else lenis.start();
    }
  }
  function openReadout() {
    readout.hidden = false;
    flag.setAttribute("aria-expanded", "true");
    syncLock();
    readoutClose.focus();
  }
  function closeReadout() {
    if (readout.hidden) return;
    readout.hidden = true;
    flag.setAttribute("aria-expanded", "false");
    syncLock();
    if (flag.classList.contains("is-on")) flag.focus();
  }
  flag.addEventListener("click", openReadout);
  readoutClose.addEventListener("click", closeReadout);
  readout.addEventListener("click", function (event) {
    if (event.target === readout) closeReadout();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeReadout();
  });

  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest("a[href^='#']");
    if (link) {
      var id = (link.getAttribute("href") || "").slice(1);
      var target = document.getElementById(id);
      if (target) {
        event.preventDefault();
        if (lenis) lenis.scrollTo(target, { offset: -72 });
        else target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }
    }
    var copyButton = event.target.closest && event.target.closest("[data-copy]");
    if (!copyButton) return;
    var value = copyButton.getAttribute("data-copy") || "";
    var label = copyButton.querySelector("span");
    var original = copyButton.dataset.copyLabel || (label ? label.textContent : "");
    var write = navigator.clipboard && window.isSecureContext
      ? navigator.clipboard.writeText(value)
      : Promise.reject();
    write.then(function () {
      if (label) label.textContent = ui.copied || "Copied";
      window.setTimeout(function () { if (label) label.textContent = original; }, 1200);
    }).catch(function () {});
  });

  var reveals = app.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (node) { node.classList.add("is-in"); });
  } else {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        revealIO.unobserve(entry.target);
      });
    }, { threshold: 0.2, rootMargin: "0px 0px -4% 0px" });
    reveals.forEach(function (node) { revealIO.observe(node); });
  }

  if ("IntersectionObserver" in window) {
    var darks = [];
    var darkIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var idx = darks.indexOf(entry.target);
        var on = entry.isIntersecting && entry.intersectionRatio > 0.34;
        if (on && idx === -1) darks.push(entry.target);
        if (!on && idx !== -1) darks.splice(idx, 1);
      });
      document.body.classList.toggle("on-dark", darks.length > 0);
    }, { threshold: [0.34, 0.6] });
    darkIO.observe(duelSection);
    darkIO.observe(contactSection);
  }

  var wanderers = [];
  flock.querySelectorAll(".duck-bit").forEach(function (node, index) {
    wanderers.push({
      el: node,
      x: 0,
      y: 0,
      vx: 18 + (index % 3) * 8,
      vy: ((index % 2) ? 1 : -1) * (10 + index),
      phase: index * 0.8
    });
  });
  function layoutFlock() {
    var w = duelSection.clientWidth || 1;
    var h = duelSection.clientHeight || 1;
    wanderers.forEach(function (duck, index) {
      duck.x = ((index + 0.5) / wanderers.length) * w;
      duck.y = (0.15 + ((index * 37) % 70) / 100) * h;
    });
  }
  layoutFlock();

  var drops = [];
  var DROP_MAX = 32;
  function dropDuck(clientX, clientY) {
    var rect = duelSection.getBoundingClientRect();
    var img = duckNode(duckKind(drops.length + 1));
    var size = 34 + Math.round(Math.random() * 18);
    img.style.width = size + "px";
    pile.appendChild(img);
    drops.push({
      el: img,
      x: clientX - rect.left - size / 2,
      y: clientY - rect.top - size / 2,
      vx: (Math.random() - 0.5) * 160,
      vy: 40,
      w: size,
      h: size
    });
    if (drops.length > DROP_MAX) {
      var old = drops.shift();
      if (old.el.parentNode) old.el.remove();
    }
  }
  duelSection.addEventListener("click", function (event) {
    if (reduce) return;
    if (event.target.closest("a, button, .duel-card, .lockup, .duckish")) return;
    dropDuck(event.clientX, event.clientY);
  });

  function stepDrops(dt) {
    if (!drops.length) return;
    var w = duelSection.clientWidth;
    var floor = duelSection.clientHeight - 108;
    var i, j;
    for (i = 0; i < drops.length; i++) {
      var b = drops[i];
      b.vy += 1600 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (b.y > floor - b.h) {
        b.y = floor - b.h;
        b.vy *= -0.32;
        b.vx *= 0.82;
        if (Math.abs(b.vy) < 50) b.vy = 0;
      }
      if (b.x < 4) { b.x = 4; b.vx *= -0.4; }
      if (b.x > w - b.w - 4) { b.x = w - b.w - 4; b.vx *= -0.4; }
    }
    for (i = 0; i < drops.length; i++) {
      for (j = i + 1; j < drops.length; j++) {
        var a = drops[i];
        var c = drops[j];
        var dx = (c.x + c.w / 2) - (a.x + a.w / 2);
        var dy = (c.y + c.h / 2) - (a.y + a.h / 2);
        var dist = Math.hypot(dx, dy) || 0.01;
        var min = (a.w + c.w) * 0.42;
        if (dist < min) {
          var nx = dx / dist;
          var ny = dy / dist;
          var push = (min - dist) / 2;
          a.x -= nx * push;
          a.y -= ny * push;
          c.x += nx * push;
          c.y += ny * push;
          var rel = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny;
          if (rel < 0) {
            a.vx += rel * nx * 0.4;
            a.vy += rel * ny * 0.25;
            c.vx -= rel * nx * 0.4;
            c.vy -= rel * ny * 0.25;
          }
        }
      }
    }
    drops.forEach(function (b) {
      b.el.style.transform = "translate3d(" + b.x.toFixed(1) + "px," + b.y.toFixed(1) + "px,0)";
    });
  }

  var ripples = [];
  var liquidCanvas = document.createElement("canvas");
  liquidCanvas.width = liquidCanvas.height = 96;
  var liquidCtx = liquidCanvas.getContext("2d", { willReadFrequently: true });
  var liquidImage = liquidCtx.createImageData(96, 96);
  var liquidTick = 0;
  function paintLiquid() {
    var s = 96;
    var data = liquidImage.data;
    var n = s * s;
    for (var i = 0; i < n; i++) {
      var o = i * 4;
      data[o] = 128;
      data[o + 1] = 128;
      data[o + 2] = 128;
      data[o + 3] = 255;
    }
    var alive = [];
    ripples.forEach(function (r) {
      r.age += 1;
      if (r.age >= r.life) return;
      alive.push(r);
      var t = r.age / r.life;
      var rad = 3 + t * 30;
      var amp = (1 - t) * 46;
      var cx = r.x * s;
      var cy = r.y * s;
      var y0 = Math.max(0, Math.floor(cy - rad - 3));
      var y1 = Math.min(s - 1, Math.ceil(cy + rad + 3));
      var x0 = Math.max(0, Math.floor(cx - rad - 3));
      var x1 = Math.min(s - 1, Math.ceil(cx + rad + 3));
      for (var y = y0; y <= y1; y += 2) {
        for (var x = x0; x <= x1; x += 2) {
          var dx = x - cx;
          var dy = y - cy;
          var dist = Math.hypot(dx, dy);
          var band = Math.abs(dist - rad);
          if (band > 3.2) continue;
          var fall = 1 - band / 3.2;
          var len = dist || 1;
          var rv = clamp(128 + (dx / len) * amp * fall, 0, 255);
          var gv = clamp(128 + (dy / len) * amp * fall, 0, 255);
          for (var yy = y; yy < y + 2 && yy < s; yy++) {
            for (var xx = x; xx < x + 2 && xx < s; xx++) {
              var p = (yy * s + xx) * 4;
              data[p] = rv;
              data[p + 1] = gv;
            }
          }
        }
      }
    });
    ripples = alive;
    liquidCtx.putImageData(liquidImage, 0, 0);
    if (liquidMap) {
      var url = liquidCanvas.toDataURL("image/png");
      liquidMap.setAttribute("href", url);
      liquidMap.setAttributeNS("http://www.w3.org/1999/xlink", "href", url);
    }
  }
  var neutralMap = "";
  (function bakeNeutral() {
    var s = 96;
    var data = liquidImage.data;
    for (var i = 0; i < s * s; i++) {
      var o = i * 4;
      data[o] = 128;
      data[o + 1] = 128;
      data[o + 2] = 128;
      data[o + 3] = 255;
    }
    liquidCtx.putImageData(liquidImage, 0, 0);
    neutralMap = liquidCanvas.toDataURL("image/png");
    if (liquidMap) {
      liquidMap.setAttribute("href", neutralMap);
      liquidMap.setAttributeNS("http://www.w3.org/1999/xlink", "href", neutralMap);
    }
  })();
  var waterOn = !reduce && !window.matchMedia("(pointer: coarse)").matches;

  var mouse = { x: -9999, y: -9999 };
  var targets = app.querySelectorAll(".parallax, .toy");
  var lastY = 0;
  var running = false;
  var lastTime = performance.now();

  function updateX() {
    if (reduce) return;
    var rect = strategySection.getBoundingClientRect();
    var total = strategySection.offsetHeight - window.innerHeight;
    var p = total > 0 ? clamp(-rect.top / total, 0, 1) : 0;
    var scale = 1 + p * 8;
    var fade = p < 0.62 ? 1 : 1 - (p - 0.62) / 0.38;
    xLogo.style.transform = "translate(-50%,-50%) scale(" + scale.toFixed(3) + ")";
    xLogo.style.opacity = String(clamp(fade, 0, 1));
  }
  function updateFlag() {
    var rect = contactSection.getBoundingClientRect();
    var atEnd = rect.bottom <= window.innerHeight + 24 && rect.top < window.innerHeight * 0.72;
    flag.classList.toggle("is-on", atEnd);
  }
  function onScroll() {
    var y = window.scrollY || 0;
    if (!reduce) {
      if (y > lastY + 6 && y > 90) nav.classList.add("is-hidden");
      else if (y < lastY - 6) nav.classList.remove("is-hidden");
    }
    lastY = y;
    updateX();
    updateFlag();
  }

  function drawHypno(now) {
    var w = hypno.clientWidth;
    var h = hypno.clientHeight;
    if (!w || !h) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    if (hypno.width !== Math.round(w * dpr)) {
      hypno.width = Math.round(w * dpr);
      hypno.height = Math.round(h * dpr);
    }
    var ctx = hypno.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    var nudgeX = mouse.x > -1000 ? (mouse.x / window.innerWidth - 0.5) * 28 : 0;
    var nudgeY = mouse.y > -1000 ? (mouse.y / window.innerHeight - 0.5) * 18 : 0;
    var cx = w / 2 + nudgeX;
    var cy = h * 0.58 + nudgeY;
    var colors = ["rgba(0,170,255,0.55)", "rgba(255,142,196,0.5)", "rgba(255,229,102,0.55)", "rgba(198,242,90,0.45)"];
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(now / 9000);
    for (var i = 0; i < 9; i++) {
      ctx.beginPath();
      ctx.strokeStyle = colors[i % colors.length];
      ctx.lineWidth = 3;
      ctx.arc(0, 0, 36 + i * 34, now / 4000 + i, now / 4000 + i + Math.PI * 1.35);
      ctx.stroke();
    }
    ctx.restore();
    for (var k = 0; k < 5; k++) {
      var ang = now / 2800 + k * 1.25;
      var rad = 70 + k * 28;
      ctx.beginPath();
      ctx.fillStyle = colors[k % colors.length];
      ctx.arc(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad * 0.72, 7, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function frame(now) {
    if (!running) return;
    var dt = Math.min(0.033, (now - lastTime) / 1000);
    lastTime = now;
    var cx = window.innerWidth / 2;
    var cy = window.innerHeight / 2;
    targets.forEach(function (node) {
      var depth = Number(node.getAttribute("data-depth")) || 8;
      var dx = mouse.x < -1000 ? 0 : (mouse.x - cx) / cx;
      var dy = mouse.y < -1000 ? 0 : (mouse.y - cy) / cy;
      node.style.transform = "translate3d(" + (dx * depth).toFixed(2) + "px," + (dy * depth * 0.55).toFixed(2) + "px,0)";
    });

    var box = duelSection.getBoundingClientRect();
    if (box.bottom > 0 && box.top < window.innerHeight) {
      var mx = mouse.x - box.left;
      var my = mouse.y - box.top;
      wanderers.forEach(function (duck) {
        var dx = duck.x - mx;
        var dy = duck.y - my;
        var dist = Math.hypot(dx, dy) || 1;
        if (mouse.x > -1000 && dist < 170) {
          duck.vx += (dx / dist) * 42;
          duck.vy += (dy / dist) * 42;
        }
        duck.vx += Math.sin(now / 700 + duck.phase) * 4;
        duck.vy += Math.cos(now / 900 + duck.phase) * 4;
        duck.vx *= 0.96;
        duck.vy *= 0.96;
        var sp = Math.hypot(duck.vx, duck.vy);
        if (sp > 90) { duck.vx *= 90 / sp; duck.vy *= 90 / sp; }
        duck.x += duck.vx * dt;
        duck.y += duck.vy * dt;
        if (duck.x < -70) duck.x = box.width + 20;
        if (duck.x > box.width + 40) duck.x = -60;
        if (duck.y < 20) duck.y = 20;
        if (duck.y > box.height - 140) duck.y = box.height - 140;
        var rot = Math.sin(now / 200 + duck.phase) * 10;
        duck.el.style.transform = "translate3d(" + duck.x.toFixed(1) + "px," + duck.y.toFixed(1) + "px,0) rotate(" + rot.toFixed(1) + "deg)";
      });
      stepDrops(dt);
    }

    var contactBox = contactSection.getBoundingClientRect();
    if (!reduce && contactBox.bottom > 0 && contactBox.top < window.innerHeight) drawHypno(now);

    if (!reduce) {
      var artW = heroArt.clientWidth || 1;
      var artH = heroArt.clientHeight || 1;
      heroArt.querySelectorAll(".toy").forEach(function (toy, i) {
        var sx = 0.55 + (i % 5) * 0.18;
        var sy = 0.4 + (i % 4) * 0.16;
        var x = (0.5 + 0.46 * Math.sin(now * 0.00028 * sx + i)) * artW - 24;
        var y = (0.48 + 0.42 * Math.cos(now * 0.00022 * sy + i * 1.7)) * artH - 24;
        var rot = Math.sin(now * 0.0009 * sx + i) * (18 + (i % 4) * 8);
        toy.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0) rotate(" + rot.toFixed(1) + "deg)";
      });
      cloud.querySelectorAll(".sticker").forEach(function (card, i) {
        var dx = Math.sin(now / 1700 + i) * 6;
        var dy = Math.cos(now / 2100 + i * 1.2) * 5;
        var tilt = parseFloat(card.style.getPropertyValue("--tilt")) || 0;
        card.style.transform = "translate3d(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px,0) rotate(" + (tilt + Math.sin(now / 2400 + i) * 1.5).toFixed(2) + "deg)";
      });
    }
    if (waterOn && ripples.length) {
      document.documentElement.classList.add("water");
      paintLiquid();
    } else if (document.documentElement.classList.contains("water")) {
      document.documentElement.classList.remove("water");
      if (liquidMap && neutralMap) {
        liquidMap.setAttribute("href", neutralMap);
        liquidMap.setAttributeNS("http://www.w3.org/1999/xlink", "href", neutralMap);
      }
    }
    requestAnimationFrame(frame);
  }
  function startMotion() {
    if (reduce || running) return;
    running = true;
    lastTime = performance.now();
    requestAnimationFrame(frame);
  }

  var cursor = el("div", { class: "cursor", "aria-hidden": "true" });
  cursor.innerHTML = ''
    + '<svg class="hand hand-point" viewBox="0 0 64 80" aria-hidden="true">'
    + '<path fill="#ffffff" stroke="#0B1220" stroke-width="2.5" stroke-linejoin="round" d="M28 3h10v22h8l3 8v12c0 10-8 16-18 16h-4c-10 0-16-6-16-16V33l6-6h7V3z"/>'
    + '<path fill="#00AAFF" d="M31 7h5v20h6l2 6v10c0 7-5 11-12 11h-2c-7 0-11-4-11-11V33l4-4h6V7z"/>'
    + '<path fill="#77CCFF" d="M32 7h3v16h-3z"/>'
    + "</svg>";
  document.body.appendChild(cursor);
  var cursorReady = false;
  function tryEnableCursor(event) {
    if (cursorReady || reduce) return;
    if (event && event.pointerType && event.pointerType !== "mouse") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    cursor.style.display = "block";
    var hand = cursor.querySelector(".hand-point");
    var rect = hand.getBoundingClientRect();
    if (rect.width > 8 && rect.height > 8) {
      document.documentElement.classList.add("cursor-on");
      cursorReady = true;
    } else {
      document.documentElement.classList.remove("cursor-on");
      cursor.style.display = "none";
    }
  }
  function layoutSkills() {
    var cards = Array.prototype.slice.call(cloud.querySelectorAll(".sticker"));
    var w = cloud.clientWidth || 1;
    var cols = w < 980 ? 2 : 3;
    var gap = 32;
    var colW = (w - gap * (cols - 1)) / cols;
    var heights = [];
    for (var c = 0; c < cols; c++) heights.push(8 + (c % cols) * 26);
    cards.forEach(function (card, i) {
      card.style.width = Math.floor(colW - 6) + "px";
      var col = i % cols;
      var x = col * (colW + gap);
      var y = heights[col];
      card.style.left = Math.round(x) + "px";
      card.style.top = Math.round(y) + "px";
      heights[col] = y + card.offsetHeight + gap;
    });
    cloud.style.height = (Math.max.apply(null, heights) + 12) + "px";
  }
  layoutSkills();

  window.addEventListener("pointermove", function (event) {
    if (event.pointerType && event.pointerType !== "mouse") return;
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    tryEnableCursor(event);
    if (cursorReady) cursor.style.transform = "translate3d(" + event.clientX + "px," + event.clientY + "px,0)";
    if (!waterOn) return;
    var rect = main.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (ripples.length > 7) ripples.shift();
    ripples.push({
      x: clamp((event.clientX - rect.left) / rect.width, 0, 1),
      y: clamp((event.clientY - rect.top) / rect.height, 0, 1),
      age: 0,
      life: 28
    });
  });
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () {
    layoutFlock();
    layoutSkills();
    updateX();
    updateFlag();
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) running = false;
    else startMotion();
  });

  function finishLoad() {
    document.body.classList.add("is-ready");
    loader.classList.add("is-done");
    window.setTimeout(function () {
      if (loader.parentNode) loader.remove();
    }, reduce ? 0 : 480);
    startLenis();
    startMotion();
    updateX();
    updateFlag();
  }
  if (reduce) {
    bar.style.transform = "scaleX(1)";
    finishLoad();
  } else {
    var started = performance.now();
    (function grow(now) {
      var p = Math.min(1, (now - started) / 900);
      bar.style.transform = "scaleX(" + p + ")";
      if (p < 1) requestAnimationFrame(grow);
      else finishLoad();
    })(started);
  }
})();
