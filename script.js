(function () {
  "use strict";
  if (typeof SITE !== "object" || SITE === null) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!reduce) document.documentElement.classList.add("motion");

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
  var heroData = SITE.hero || {};
  var scene = SITE.scene || {};
  var strategy = SITE.strategy || {};
  var skills = SITE.skills || {};
  var contactData = SITE.contact || {};
  var readoutData = SITE.readout || {};
  var folderIds = arr(SITE.folders).map(function (folder) { return folder.id; });
  var app = document.getElementById("app");
  if (!app) return;

  var field = el("canvas", { class: "field", "aria-hidden": "true" });
  var cursor = el("div", { class: "cursor", "aria-hidden": "true" });
  cursor.innerHTML = ""
    + '<svg class="hand hand-point" viewBox="0 0 64 80" aria-hidden="true">'
    + '<path fill="#ffffff" stroke="#0B1220" stroke-width="2.5" stroke-linejoin="round" d="M28 3h10v22h8l3 8v12c0 10-8 16-18 16h-4c-10 0-16-6-16-16V33l6-6h7V3z"/>'
    + '<path fill="#00AAFF" d="M31 7h5v20h6l2 6v10c0 7-5 11-12 11h-2c-7 0-11-4-11-11V33l4-4h6V7z"/>'
    + '<path fill="#77CCFF" d="M32 7h3v16h-3z"/>'
    + "</svg>"
    + '<svg class="hand hand-grab" viewBox="0 0 64 80" aria-hidden="true">'
    + '<path fill="#ffffff" stroke="#0B1220" stroke-width="3" d="M10 28h44v34c0 6-6 10-14 10H22c-8 0-14-4-14-12z"/>'
    + '<path fill="#00AAFF" d="M14 32h36v26c0 4-4 7-10 7H24c-6 0-10-3-10-8z"/>'
    + '<path fill="#77CCFF" d="M18 32h6v16h-6zM28 32h6v16h-6zM38 32h6v16h-6z"/>'
    + "</svg>";

  var skip = el("a", { class: "skip", href: "#content", text: ui.skip || "Skip to content" });

  var hero = el("header", { class: "hero", id: "top" });
  hero.appendChild(el("div", { class: "hero-copy panel" },
    el("p", { class: "kicker", text: heroData.kicker || "" }),
    el("h1", { text: heroData.title || SITE.brand || "smody" }),
    el("p", { class: "lede", text: heroData.line || "" }),
    el("p", { class: "hero-meta", text: heroData.meta || "" })
  ));
  var mascotSrc = safeUrl(scene.mascot) || "mascot.png";
  hero.appendChild(el("div", { class: "scene" },
    el("div", { class: "scene-stage" },
      el("div", { class: "terminal", "aria-hidden": "true" },
        el("div", { class: "term-bar" }),
        el("div", { class: "term-screen" }, el("i"), el("i"), el("i"))
      ),
      el("img", {
        class: "scene-mascot",
        src: mascotSrc,
        alt: scene.alt || "",
        width: "427",
        height: "552"
      }),
      el("div", { class: "platform", "aria-hidden": "true" })
    )
  ));

  var stepList = el("ol", { class: "steps" });
  arr(strategy.steps).forEach(function (step, index) {
    stepList.appendChild(el("li", { class: "panel" },
      el("span", { class: "num", text: String(index + 1) }),
      el("div", {},
        el("h3", { text: step.title || "" }),
        el("p", { text: step.text || "" })
      )
    ));
  });
  var strategySection = el("section", { class: "section", id: "strategy" },
    el("div", { class: "wrap" },
      el("p", { class: "kicker", text: strategy.eyebrow || "" }),
      el("h2", { text: strategy.title || "" }),
      stepList
    )
  );

  var skillGrid = el("div", { class: "skill-grid" });
  arr(skills.items).forEach(function (item) {
    skillGrid.appendChild(el("article", { class: "skill panel" },
      el("h3", { text: item.name || "" }),
      el("p", { text: item.caption || "" })
    ));
  });
  var skillsSection = el("section", { class: "section", id: "skills" },
    el("div", { class: "wrap" },
      el("p", { class: "kicker", text: skills.eyebrow || "" }),
      el("h2", { text: skills.title || "" }),
      skillGrid
    )
  );

  var desk = el("div", { class: "desk" });
  var folderButtons = {};
  arr(SITE.folders).forEach(function (folder) {
    var button = el("button", {
      type: "button",
      class: "folder",
      "data-folder": folder.id,
      text: ""
    });
    button.appendChild(el("span", { class: "folder-icon", "aria-hidden": "true" }));
    button.appendChild(el("span", { class: "folder-label", text: folder.label || folder.id }));
    folderButtons[folder.id] = button;
    desk.appendChild(button);
  });
  var filesSection = el("section", { class: "section files", id: "files", "aria-label": ui.files || "Files" },
    el("div", { class: "wrap" },
      el("h2", { text: ui.files || "Files" }),
      desk
    )
  );

  function external(href) { return /^https?:/i.test(href); }
  function makeTile(item) {
    var href = safeUrl(item.href);
    var node;
    if (item.copy) {
      node = el("button", { type: "button", class: "tile", "data-copy": item.copy });
      node.dataset.copyLabel = item.caption || item.copy;
    } else if (href) {
      node = el("a", { class: "tile", href: href });
      if (external(href)) {
        node.target = "_blank";
        node.rel = "noopener noreferrer";
      }
      if (/\.pdf($|\?)/i.test(href)) node.setAttribute("download", "");
    } else {
      node = el("div", { class: "tile" });
    }
    node.appendChild(el("span", { text: item.name || "" }));
    node.appendChild(captionStrong(item.caption || ""));
    return node;
  }
  function captionStrong(text) {
    var strong = el("strong");
    var at = text.indexOf("@");
    if (at > 1 && text.indexOf(" ") === -1) {
      strong.appendChild(document.createTextNode(text.slice(0, at + 1)));
      strong.appendChild(document.createElement("wbr"));
      strong.appendChild(document.createTextNode(text.slice(at + 1)));
    } else {
      strong.textContent = text;
    }
    return strong;
  }

  var contactGrid = el("div", { class: "contact-grid" });
  arr(contactData.items).forEach(function (item) { contactGrid.appendChild(makeTile(item)); });
  var contact = el("section", { class: "section contact", id: "contact" },
    el("div", { class: "wrap" },
      el("p", { class: "kicker", text: contactData.eyebrow || "" }),
      el("h2", { text: contactData.title || "" }),
      el("p", { class: "section-intro", text: contactData.line || "" }),
      contactGrid
    )
  );

  var flag = el("button", {
    type: "button",
    class: "flag",
    "aria-haspopup": "dialog",
    "aria-controls": "readout",
    "aria-expanded": "false",
    text: readoutData.label || "important to read"
  });
  var readoutClose = el("button", { type: "button", class: "back", text: ui.close || "Close" });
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

  var views = {};
  function addItems(view, block) {
    var inner = el("div", { class: "view-inner" });
    inner.appendChild(el("button", {
      type: "button",
      class: "back",
      "data-close": "1",
      text: ui.back || "Close"
    }));
    inner.appendChild(el("h2", { class: "view-title", text: block.title || "" }));
    arr(block.items).forEach(function (item) {
      var card = el("article", { class: "item" });
      card.appendChild(el("h3", { text: item.name || "" }));
      var caption = el("p");
      var href = safeUrl(item.href);
      if (href) {
        var link = el("a", { href: href, text: item.caption || "" });
        if (external(href)) {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
        if (/\.pdf($|\?)/i.test(href)) link.setAttribute("download", "");
        caption.appendChild(link);
      } else if (item.copy) {
        var button = el("button", { type: "button", "data-copy": item.copy, text: item.caption || "" });
        button.dataset.copyLabel = item.caption || item.copy;
        caption.appendChild(button);
      } else {
        caption.textContent = item.caption || "";
      }
      card.appendChild(caption);
      inner.appendChild(card);
    });
    view.appendChild(inner);
  }
  arr(SITE.folders).forEach(function (folder) {
    var block = SITE[folder.id];
    if (!block) return;
    var view = el("section", {
      class: "view",
      id: "view-" + folder.id,
      hidden: "hidden",
      "aria-label": block.title || folder.label || folder.id
    });
    addItems(view, block);
    views[folder.id] = view;
  });

  var main = el("main", { id: "content" }, hero, strategySection, skillsSection, filesSection, contact);
  app.appendChild(field);
  app.appendChild(cursor);
  app.appendChild(skip);
  app.appendChild(main);
  app.appendChild(flag);
  app.appendChild(readout);
  Object.keys(views).forEach(function (id) { app.appendChild(views[id]); });

  if (SITE.meta && SITE.meta.title) document.title = SITE.meta.title;
  if (SITE.meta && SITE.meta.description) {
    var description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", SITE.meta.description);
  }

  var lenis = null;
  if (!reduce && finePointer && typeof window.Lenis === "function") {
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

  var openId = "";
  var diving = false;
  var diveTimer = 0;
  var dissolveNode = null;

  function syncLock() {
    var locked = !!openId || !readout.hidden;
    document.body.classList.toggle("in-folder", !!openId);
    document.body.style.overflow = locked ? "hidden" : "";
    if (lenis) {
      if (locked) lenis.stop();
      else lenis.start();
    }
  }
  function showView(id) {
    Object.keys(views).forEach(function (key) {
      var node = views[key];
      var on = key === id;
      if (on) node.hidden = false;
      node.classList.toggle("is-open", on);
      if (on) node.scrollTop = 0;
      else node.hidden = true;
    });
    syncLock();
  }
  function reveal(view) {
    var items = view.querySelectorAll(".item");
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach(function (item) { item.classList.add("is-in"); });
      return;
    }
    if (items[0]) items[0].classList.add("is-in");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add("is-in");
      });
    }, { root: view, threshold: 0.35 });
    items.forEach(function (item) { io.observe(item); });
  }
  function finishOpen(id) {
    if (openId !== id) return;
    var wanted = (location.hash || "").replace("#", "");
    if (wanted !== id) {
      diving = false;
      openId = "";
      desk.classList.remove("is-dim");
      Object.keys(folderButtons).forEach(function (key) {
        folderButtons[key].classList.remove("is-zooming");
      });
      showView("");
      syncHash();
      return;
    }
    showView(id);
    reveal(views[id]);
    desk.classList.remove("is-dim");
    if (folderButtons[id]) folderButtons[id].classList.remove("is-zooming");
    diving = false;
    var closeBtn = views[id].querySelector("[data-close]");
    if (closeBtn) closeBtn.focus();
  }
  function pixelDissolve(done) {
    if (reduce) { done(); return; }
    if (dissolveNode) dissolveNode.remove();
    var canvas = el("canvas", { class: "dissolve", "aria-hidden": "true" });
    dissolveNode = canvas;
    document.body.appendChild(canvas);
    var ctx = canvas.getContext("2d");
    var w = window.innerWidth;
    var h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;
    var bits = [];
    for (var i = 0; i < 90; i++) {
      bits.push({
        x: Math.random() * w,
        y: Math.random() * h,
        s: 8 + Math.random() * 18,
        v: 40 + Math.random() * 80,
        color: i % 2 ? "#00AAFF" : "#77CCFF"
      });
    }
    var start = performance.now();
    function tick(now) {
      if (dissolveNode !== canvas) return;
      var p = Math.min(1, (now - start) / 520);
      ctx.clearRect(0, 0, w, h);
      bits.forEach(function (bit) {
        ctx.globalAlpha = 1 - p;
        ctx.fillStyle = bit.color;
        ctx.fillRect(bit.x, bit.y - p * bit.v, bit.s, bit.s);
      });
      if (p < 1) requestAnimationFrame(tick);
      else {
        canvas.remove();
        if (dissolveNode === canvas) dissolveNode = null;
        done();
      }
    }
    requestAnimationFrame(tick);
  }
  function openFolder(id) {
    if (!views[id] || openId === id) return;
    if (diving) return;
    diving = true;
    openId = id;
    desk.classList.add("is-dim");
    var button = folderButtons[id];
    if (button && !reduce) button.classList.add("is-zooming");
    window.clearTimeout(diveTimer);
    diveTimer = window.setTimeout(function () {
      if (openId !== id) return;
      pixelDissolve(function () { finishOpen(id); });
    }, reduce ? 0 : 420);
  }
  function closeFolder() {
    window.clearTimeout(diveTimer);
    if (dissolveNode) {
      dissolveNode.remove();
      dissolveNode = null;
    }
    openId = "";
    showView("");
    desk.classList.remove("is-dim");
    Object.keys(folderButtons).forEach(function (id) {
      folderButtons[id].classList.remove("is-zooming");
    });
    diving = false;
  }
  function syncHash() {
    var id = (location.hash || "").replace("#", "");
    if (folderIds.indexOf(id) === -1) {
      if (openId || document.querySelector(".view.is-open")) closeFolder();
      return;
    }
    if (id !== openId) openFolder(id);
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
  desk.addEventListener("click", function (event) {
    var button = event.target.closest && event.target.closest("[data-folder]");
    if (!button) return;
    location.hash = button.getAttribute("data-folder");
  });
  document.addEventListener("click", function (event) {
    if (event.target.closest && event.target.closest("[data-close]")) {
      if (location.hash) location.hash = "";
      else closeFolder();
    }
    var copyButton = event.target.closest && event.target.closest("[data-copy]");
    if (!copyButton || copyButton === event.target.closest("[data-close]")) return;
    var value = copyButton.getAttribute("data-copy") || "";
    var strong = copyButton.querySelector("strong");
    var original = copyButton.dataset.copyLabel || (strong ? strong.textContent : copyButton.textContent);
    var write = navigator.clipboard && window.isSecureContext
      ? navigator.clipboard.writeText(value)
      : Promise.reject();
    write.then(function () {
      if (strong) strong.textContent = ui.copied || "Copied";
      else copyButton.textContent = ui.copied || "Copied";
      window.setTimeout(function () {
        if (strong) strong.textContent = original;
        else copyButton.textContent = original;
      }, 1200);
    }).catch(function () {});
  });
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    if (!readout.hidden) {
      closeReadout();
      return;
    }
    if (location.hash || openId) location.hash = "";
  });
  window.addEventListener("hashchange", syncHash);

  var mouse = { x: -4000, y: -4000 };
  var cursorReady = false;
  var fieldCtx = field.getContext("2d");

  function cellHash(x, y) {
    var n = Math.imul(x, 374761393) + Math.imul(y, 668265263);
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return (n ^ (n >>> 16)) >>> 0;
  }
  function resizeField() {
    var w = window.innerWidth;
    var h = window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    field.width = Math.max(1, Math.round(w * dpr));
    field.height = Math.max(1, Math.round(h * dpr));
  }
  function drawGlyph(ctx, x, y, size, kind, color, alpha, weight) {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    var stroke = weight;
    ctx.fillRect(x, y, size, stroke);
    ctx.fillRect(x, y + size - stroke, size, stroke);
    ctx.fillRect(x, y, stroke, size);
    ctx.fillRect(x + size - stroke, y, stroke, size);
    var pad = Math.max(7, size * 0.24);
    var x0 = x + pad;
    var y0 = y + pad;
    var inner = size - pad * 2;
    var midX = x + (size - stroke) / 2;
    var midY = y + (size - stroke) / 2;
    if (kind === 0 || kind === 2) ctx.fillRect(x0, midY, inner, stroke);
    if (kind === 1 || kind === 2) ctx.fillRect(midX, y0, stroke, inner);
    if (kind === 3 || kind === 5) {
      for (var i = 0; i < 6; i++) ctx.fillRect(x0 + (inner * i) / 6, y0 + (inner * i) / 6, stroke + 1, stroke + 1);
    }
    if (kind === 4 || kind === 5) {
      for (var j = 0; j < 6; j++) ctx.fillRect(x0 + inner - stroke - (inner * j) / 6, y0 + (inner * j) / 6, stroke + 1, stroke + 1);
    }
    if (kind === 6) ctx.fillRect(x0, y0, inner, inner);
  }
  function stepField(now) {
    if (!fieldCtx) return;
    var w = window.innerWidth;
    var h = window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    fieldCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fieldCtx.fillStyle = "#8fd0ff";
    fieldCtx.fillRect(0, 0, w, h);
    var cell = w < 700 ? 36 : 48;
    var ox = now * 0.006;
    var oy = now * 0.004;
    var radius = w < 700 ? 118 : 176;
    var colors = ["#00AAFF", "#ffffff", "#e7f6ff", "#0677c8"];
    var gx0 = Math.floor(ox / cell) - 1;
    var gy0 = Math.floor(oy / cell) - 1;
    var gx1 = gx0 + Math.ceil(w / cell) + 3;
    var gy1 = gy0 + Math.ceil(h / cell) + 3;
    var gx, gy, hash, x, y, dist, inside, wave, alpha, color, weight;
    for (gy = gy0; gy <= gy1; gy++) {
      for (gx = gx0; gx <= gx1; gx++) {
        hash = cellHash(gx, gy);
        x = gx * cell - ox;
        y = gy * cell - oy;
        dist = Math.hypot(x + cell * 0.5 - mouse.x, y + cell * 0.5 - mouse.y);
        inside = mouse.x > -1000 && dist < radius;
        wave = 0.5 + 0.5 * Math.sin(now * 0.00045 + (hash % 628) * 0.01);
        alpha = inside ? 0.72 + 0.28 * (1 - dist / radius) : 0.22 + wave * 0.28;
        color = inside ? (hash % 2 ? "#ffffff" : "#00AAFF") : colors[hash % 4];
        weight = inside ? 3 : 2;
        drawGlyph(fieldCtx, x, y, cell, hash % 7, color, alpha, weight);
      }
    }
    if (mouse.x > -1000) {
      fieldCtx.globalAlpha = 0.9;
      fieldCtx.strokeStyle = "#ffffff";
      fieldCtx.lineWidth = 2;
      fieldCtx.beginPath();
      fieldCtx.arc(mouse.x, mouse.y, radius, 0, Math.PI * 2);
      fieldCtx.stroke();
    }
    fieldCtx.globalAlpha = 1;
  }

  function placeCursor() {
    if (!cursorReady) return;
    cursor.style.transform = "translate3d(" + mouse.x.toFixed(1) + "px," + mouse.y.toFixed(1) + "px,0)";
  }
  function tryEnableCursor() {
    if (cursorReady) return;
    if (window.matchMedia("(pointer: coarse)").matches && !finePointer) return;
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

  var loopOn = false;
  function frame(now) {
    if (!loopOn) return;
    placeCursor();
    if (!reduce) stepField(now);
    requestAnimationFrame(frame);
  }
  function startLoop() {
    if (reduce || loopOn) return;
    loopOn = true;
    requestAnimationFrame(frame);
  }
  resizeField();
  if (!reduce) {
    stepField(performance.now());
    startLoop();
  }

  window.addEventListener("pointermove", function (event) {
    if (event.pointerType && event.pointerType !== "mouse") return;
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    tryEnableCursor();
    placeCursor();
    var grab = event.target.closest && event.target.closest("[data-gesture='grab']");
    cursor.classList.toggle("is-grab", !!grab);
  });
  window.addEventListener("pointerdown", function (event) {
    if (!event.pointerType || event.pointerType === "mouse") cursor.classList.add("is-down");
  });
  window.addEventListener("pointerup", function () { cursor.classList.remove("is-down"); });
  window.addEventListener("pointercancel", function () { cursor.classList.remove("is-down"); });
  window.addEventListener("resize", resizeField);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) loopOn = false;
    else startLoop();
  });

  syncHash();
})();
