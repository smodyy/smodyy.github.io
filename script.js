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
    mic: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="24" y="6" width="16" height="28" rx="8" fill="#0B1220"/><path d="M16 28a16 16 0 0 0 32 0" fill="none" stroke="#00AAFF" stroke-width="4"/><path d="M32 44v10M22 54h20" stroke="#0B1220" stroke-width="4" stroke-linecap="round"/></svg>',
    folder: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 18h18l4 6h30v28H6z" fill="#F6C445" stroke="#0B1220" stroke-width="3"/><path d="M6 28h52" stroke="#fff" stroke-width="3" opacity=".7"/></svg>',
    chart: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="34" width="12" height="22" fill="#77CCFF" stroke="#0B1220" stroke-width="3"/><rect x="26" y="20" width="12" height="36" fill="#00AAFF" stroke="#0B1220" stroke-width="3"/><rect x="44" y="10" width="12" height="46" fill="#fff" stroke="#0B1220" stroke-width="3"/></svg>',
    bubble: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 10h40a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H28l-12 12v-12H8a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8z" fill="#fff" stroke="#0B1220" stroke-width="3"/><circle cx="20" cy="27" r="3" fill="#00AAFF"/><circle cx="32" cy="27" r="3" fill="#00AAFF"/><circle cx="44" cy="27" r="3" fill="#00AAFF"/></svg>',
    x: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 10h12l6 10 6-10h12L36 32l16 22H40l-8-12-8 12H12l16-22z" fill="#0B1220"/></svg>',
    can: '<svg viewBox="0 0 64 80" aria-hidden="true"><rect x="20" y="4" width="24" height="10" rx="4" fill="#0B1220"/><rect x="16" y="12" width="32" height="58" rx="10" fill="#ff4f93" stroke="#0B1220" stroke-width="3"/><rect x="22" y="26" width="20" height="22" rx="2" fill="#fff"/><path d="M28 32h8l-2 10h-4z" fill="#0B1220"/></svg>'
  };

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
    el("div", { class: "parallax", "data-depth": "14" },
      el("div", { class: "bob" },
        el("img", { src: "mascot.png", alt: hero.alt || "", width: "698", height: "932" })
      )
    )
  );
  ["pencil", "mic", "folder", "chart", "bubble", "x", "can"].forEach(function (name, index) {
    heroArt.appendChild(el("div", {
      class: "toy toy-" + name,
      "data-depth": String(8 + index * 3),
      html: '<div class="toy-bob">' + ICONS[name] + "</div>"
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

  var aboutSection = el("section", { class: "about", id: about.id || "about" },
    el("div", { class: "about-grid" },
      el("div", {},
        el("p", { class: "kicker", text: about.kicker || "" }),
        el("h2", { class: "display", text: about.title || "" }),
        el("div", { class: "card reveal" },
          el("h3", { text: about.cardTitle || "" }),
          el("p", { text: about.text || "" })
        )
      ),
      el("div", { class: "about-art parallax", "data-depth": "10" },
        el("div", { class: "bob" },
          el("img", { src: "mascot.png", alt: "", width: "698", height: "932" })
        )
      )
    )
  );

  var points = el("ul");
  arr(duel.points).forEach(function (point) {
    points.appendChild(el("li", { text: point }));
  });
  var pond = el("div", { class: "pond", "aria-hidden": "true" });
  for (var d = 0; d < 6; d++) {
    pond.appendChild(el("img", { class: "duck", src: "duck.svg", alt: "" }));
  }
  var duelSection = el("section", { class: "duel", id: duel.id || "duel" },
    el("p", { class: "kicker", text: duel.kicker || "" }),
    el("img", { class: "lockup", src: "duel-lockup.webp", alt: duel.title || "Duel Duck" }),
    el("div", { class: "duel-card reveal" },
      el("h3", { text: duel.role || "" }),
      el("p", { class: "when", text: duel.when || "" }),
      points,
      el("p", { class: "credit", text: duel.credit || "" })
    ),
    pond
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
  var strategySection = el("section", { class: "strategy", id: strategy.id || "strategy" },
    el("p", { class: "kicker", text: strategy.kicker || "" }),
    el("h2", { class: "display", text: strategy.title || "" }),
    stepList
  );

  var cloud = el("div", { class: "skill-cloud" });
  var tilts = [-1.6, 1.4, -0.8, 1.8, -1.2, 0.7, -1.8, 1.1, -0.5];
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
  var contactSection = el("section", { class: "contact", id: contact.id || "contact" },
    el("p", { class: "kicker", text: contact.kicker || "" }),
    el("h2", { class: "display", text: contact.title || "" }),
    el("p", { class: "lede", text: contact.line || "" }),
    pills,
    el("img", { class: "finale", src: "mascot.png", alt: "", width: "698", height: "932" })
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
  app.appendChild(loader);
  app.appendChild(el("a", { class: "skip", href: "#content", text: ui.skip || "Skip to content" }));
  app.appendChild(nav);
  app.appendChild(main);
  app.appendChild(flag);
  app.appendChild(readout);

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
    flag.focus();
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
    }, { threshold: 0.22, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach(function (node) { revealIO.observe(node); });
  }

  if ("IntersectionObserver" in window) {
    var darkIO = new IntersectionObserver(function (entries) {
      document.body.classList.toggle("on-dark", entries[0].isIntersecting && entries[0].intersectionRatio > 0.28);
    }, { threshold: [0.28, 0.5] });
    darkIO.observe(contactSection);
  }

  var ducks = [];
  pond.querySelectorAll(".duck").forEach(function (node, index) {
    ducks.push({
      el: node,
      x: 0,
      speed: 0.55,
      vx: 0.4,
      hop: 0,
      phase: index * 1.2,
      base: 8 + (index % 2) * 10
    });
  });
  function layoutDucks() {
    var width = pond.clientWidth || 1;
    ducks.forEach(function (duck, index) {
      if (!reduce) duck.el.style.left = "0px";
      duck.x = ((index + 0.3) / ducks.length) * width;
    });
  }
  layoutDucks();

  var mouse = { x: -9999, y: -9999 };
  var targets = app.querySelectorAll(".parallax, .toy");
  var running = false;
  function frame(now) {
    if (!running) return;
    var cx = window.innerWidth / 2;
    var cy = window.innerHeight / 2;
    targets.forEach(function (node) {
      var depth = Number(node.getAttribute("data-depth")) || 10;
      var dx = (mouse.x - cx) / cx;
      var dy = (mouse.y - cy) / cy;
      if (mouse.x < -1000) { dx = 0; dy = 0; }
      node.style.transform = "translate3d(" + (dx * depth).toFixed(2) + "px," + (dy * depth * 0.6).toFixed(2) + "px,0)";
    });
    var pondBox = pond.getBoundingClientRect();
    var visible = pondBox.bottom > 0 && pondBox.top < window.innerHeight;
    if (visible) {
      var mx = mouse.x - pondBox.left;
      var my = mouse.y - pondBox.top;
      ducks.forEach(function (duck) {
        duck.x += duck.vx;
        if (duck.x > pondBox.width + 90) duck.x = -100;
        var dx = duck.x - mx;
        var dy = pondBox.height - duck.base - my;
        var dist = Math.hypot(dx, dy);
        if (mouse.x > -1000 && dist < 130) {
          duck.vx = Math.min(3.4, duck.speed + (130 - dist) * 0.02);
          duck.hop = Math.min(42, duck.hop + 1.6);
        } else {
          duck.vx += (duck.speed - duck.vx) * 0.04;
          duck.hop *= 0.9;
        }
        var bobY = Math.sin(now / 220 + duck.phase) * 7;
        var rot = Math.sin(now / 180 + duck.phase) * 8 + (duck.vx - duck.speed) * 6;
        duck.el.style.transform = "translate3d(" + duck.x.toFixed(1) + "px," + (-(bobY + duck.hop)).toFixed(1) + "px,0) rotate(" + rot.toFixed(2) + "deg)";
      });
    }
    requestAnimationFrame(frame);
  }
  function startMotion() {
    if (reduce || running) return;
    running = true;
    requestAnimationFrame(frame);
  }
  window.addEventListener("pointermove", function (event) {
    if (event.pointerType && event.pointerType !== "mouse") return;
    mouse.x = event.clientX;
    mouse.y = event.clientY;
  });
  window.addEventListener("resize", layoutDucks);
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
