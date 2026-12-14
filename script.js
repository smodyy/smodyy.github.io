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
  var folderIds = arr(SITE.folders).map(function (f) { return f.id; });
  var app = document.getElementById("app");
  if (!app) return;

  var field = el("canvas", { class: "field", "aria-hidden": "true" });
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

  var intro = el("section", { class: "intro", id: "top" });
  intro.appendChild(el("h1", { class: "hello", text: (SITE.intro && SITE.intro.hello) || "heyyyy, i'm smodyyyy" }));
  var mascot = el("img", {
    class: "mascot-hero",
    src: (SITE.intro && SITE.intro.mascot) || "mascot.png",
    alt: (SITE.intro && SITE.intro.alt) || "smody",
    width: "640",
    height: "760"
  });
  intro.appendChild(mascot);
  if (!reduce && SITE.intro && SITE.intro.hint) intro.appendChild(el("p", { class: "hint", text: SITE.intro.hint }));
  var world = el("canvas", { class: "world", "aria-hidden": "true" });
  intro.appendChild(world);

  var desk = el("section", { class: "desk", id: "desk", "aria-label": "Folders" });
  var folderButtons = {};
  arr(SITE.folders).forEach(function (folder) {
    var btn = el("button", { type: "button", class: "folder", "data-folder": folder.id, "data-gesture": "point" });
    btn.appendChild(el("span", { class: "folder-icon", "aria-hidden": "true" }));
    btn.appendChild(el("span", { class: "folder-label", text: folder.label }));
    folderButtons[folder.id] = btn;
    desk.appendChild(btn);
  });

  var views = {};
  function addItems(view, block) {
    var inner = el("div", { class: "view-inner" });
    var back = el("button", { type: "button", class: "back", "data-close": "1", "data-gesture": "point", text: ui.back || "Close" });
    inner.appendChild(back);
    inner.appendChild(el("h2", { class: "view-title", text: block.title || "" }));
    if (block.note) inner.appendChild(el("p", { class: "note", text: block.note }));
    arr(block.items).forEach(function (item) {
      var card = el("article", { class: "item" });
      card.appendChild(el("h3", { text: item.name }));
      var caption = el("p");
      if (item.href) {
        var link = el("a", { href: safeUrl(item.href), text: item.caption, "data-gesture": "point", "data-cursor": ui.cursorView || "view" });
        if (/^https?:/i.test(item.href)) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
        if (item.href === "cv.pdf") link.setAttribute("download", "");
        caption.appendChild(link);
      } else if (item.copy) {
        var button = el("button", { type: "button", "data-copy": item.copy, "data-gesture": "point", "data-cursor": ui.cursorCopy || "copy", text: item.caption });
        button.dataset.copyLabel = item.caption;
        caption.appendChild(button);
      } else caption.textContent = item.caption || "";
      card.appendChild(caption);
      inner.appendChild(card);
    });
    view.appendChild(inner);
  }
  ["skills", "work", "proof", "contact", "about"].forEach(function (id) {
    var view = el("section", { class: "view", id: "view-" + id, hidden: "hidden", "aria-label": (SITE[id] && SITE[id].title) || id });
    if (SITE[id]) addItems(view, SITE[id]);
    views[id] = view;
  });

  var ending = el("section", { class: "ending", id: "ending" });
  var endImg = SITE.ending || {};
  ending.appendChild(el("img", { src: endImg.src || "ending.png", alt: endImg.alt || "" }));
  var marquee = el("div", { class: "marquee" });
  var track = el("div", { class: "marquee-track" });
  var line = endImg.line || "";
  track.appendChild(el("span", { text: line }));
  track.appendChild(el("span", { text: line, "aria-hidden": "true" }));
  marquee.appendChild(track);
  ending.appendChild(marquee);

  app.appendChild(field);
  app.appendChild(cursor);
  app.appendChild(intro);
  app.appendChild(desk);
  Object.keys(views).forEach(function (id) { app.appendChild(views[id]); });
  app.appendChild(ending);

  var lenis = null;
  if (!reduce && finePointer && typeof window.Lenis === "function") {
    try {
      lenis = new window.Lenis({ lerp: 0.085, smoothWheel: true, syncTouch: false, wheelMultiplier: 0.95 });
      (function raf(time) { lenis.raf(time); requestAnimationFrame(raf); })(performance.now());
    } catch (error) { lenis = null; }
  }

  var openId = "";
  var diving = false;
  function showView(id) {
    Object.keys(views).forEach(function (key) {
      var node = views[key];
      var on = key === id;
      node.hidden = !on;
      node.classList.toggle("is-open", on);
      if (on) node.scrollTop = 0;
    });
    if (lenis) { if (id) lenis.stop(); else lenis.start(); }
    document.body.classList.toggle("in-folder", !!id);
    document.body.style.overflow = id ? "hidden" : "";
  }
  function reveal(view) {
    var items = view.querySelectorAll(".item");
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach(function (item) { item.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add("is-in");
      });
    }, { root: view, threshold: 0.35 });
    items.forEach(function (item) { io.observe(item); });
  }
  function finishOpen(id) {
    showView(id);
    reveal(views[id]);
    desk.classList.remove("is-dim");
    if (folderButtons[id]) folderButtons[id].classList.remove("is-zooming");
    diving = false;
  }
  function pixelDissolve(done) {
    if (reduce) { done(); return; }
    var c = el("canvas", { class: "dissolve", "aria-hidden": "true" });
    document.body.appendChild(c);
    var ctx = c.getContext("2d");
    var w = window.innerWidth;
    var h = window.innerHeight;
    c.width = w; c.height = h;
    var bits = [];
    for (var i = 0; i < 90; i++) bits.push({ x: Math.random() * w, y: Math.random() * h, s: 8 + Math.random() * 18, v: 40 + Math.random() * 80 });
    var start = performance.now();
    function tick(now) {
      var p = Math.min(1, (now - start) / 520);
      ctx.clearRect(0, 0, w, h);
      bits.forEach(function (bit) {
        ctx.globalAlpha = 1 - p;
        ctx.fillStyle = Math.random() > 0.5 ? "#00AAFF" : "#77CCFF";
        ctx.fillRect(bit.x, bit.y - p * bit.v, bit.s, bit.s);
      });
      if (p < 1) requestAnimationFrame(tick);
      else { c.remove(); done(); }
    }
    requestAnimationFrame(tick);
  }
  function openFolder(id) {
    if (diving || !views[id]) return;
    diving = true;
    openId = id;
    desk.classList.add("is-dim");
    var btn = folderButtons[id];
    if (btn && !reduce) btn.classList.add("is-zooming");
    pixelDissolve(function () { finishOpen(id); });
  }
  function closeFolder() {
    if (!openId && !document.querySelector(".view.is-open")) return;
    openId = "";
    showView("");
    desk.classList.remove("is-dim");
    Object.keys(folderButtons).forEach(function (id) { folderButtons[id].classList.remove("is-zooming"); });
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
  desk.addEventListener("click", function (event) {
    var btn = event.target.closest && event.target.closest("[data-folder]");
    if (!btn) return;
    location.hash = btn.getAttribute("data-folder");
  });
  document.addEventListener("click", function (event) {
    if (event.target.closest && event.target.closest("[data-close]")) location.hash = "";
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && (location.hash || openId)) location.hash = "";
  });
  window.addEventListener("hashchange", syncHash);

  document.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", function () {
      var value = button.getAttribute("data-copy") || "";
      var original = button.dataset.copyLabel || button.textContent;
      var write = navigator.clipboard && window.isSecureContext
        ? navigator.clipboard.writeText(value)
        : Promise.reject();
      write.then(function () {
        button.textContent = ui.copied || "Copied";
        window.setTimeout(function () { button.textContent = original; }, 1200);
      }).catch(function () {});
    });
  });

  var mouse = { x: -4000, y: -4000 };
  var cursorReady = false;
  var bodies = [];
  var MAX = 42;
  var worldOn = true;
  var mini = new Image();
  mini.src = (SITE.intro && SITE.intro.mascot) || "mascot.png";
  var sprites = {};
  function makeSprite(draw) {
    var c = document.createElement("canvas");
    c.width = c.height = 64;
    draw(c.getContext("2d"));
    return c;
  }
  sprites.x = makeSprite(function (g) {
    g.strokeStyle = "#0B1220";
    g.lineWidth = 8;
    g.lineCap = "round";
    g.beginPath(); g.moveTo(16, 16); g.lineTo(48, 48); g.moveTo(48, 16); g.lineTo(16, 48); g.stroke();
  });
  sprites.pencil = makeSprite(function (g) {
    g.fillStyle = "#00AAFF";
    g.fillRect(30, 8, 8, 36);
    g.fillStyle = "#77CCFF";
    g.fillRect(30, 8, 8, 8);
    g.fillStyle = "#0B1220";
    g.beginPath(); g.moveTo(28, 44); g.lineTo(40, 44); g.lineTo(34, 58); g.fill();
  });
  sprites.mic = makeSprite(function (g) {
    g.fillStyle = "#0B1220";
    g.beginPath(); g.arc(32, 22, 10, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "#00AAFF";
    g.lineWidth = 4;
    g.beginPath(); g.arc(32, 24, 16, 0.2, Math.PI - 0.2); g.stroke();
    g.fillRect(30, 36, 4, 14);
    g.fillRect(22, 50, 20, 4);
  });

  function spawn(x, y) {
    var kinds = ["mini", "x", "pencil", "mic"];
    for (var i = 0; i < 8; i++) {
      if (bodies.length >= MAX) bodies.shift();
      bodies.push({
        kind: kinds[(bodies.length + i) % kinds.length],
        x: x + (Math.random() - 0.5) * 36,
        y: y + (Math.random() - 0.5) * 16,
        vx: (Math.random() - 0.5) * 220,
        vy: 40 + Math.random() * 80,
        r: 16 + Math.random() * 6,
        rot: Math.random() * 6,
        vr: (Math.random() - 0.5) * 6
      });
    }
  }
  function stepBodies(dt, w, h) {
    var i, j;
    for (i = 0; i < bodies.length; i++) {
      var b = bodies[i];
      b.vy += 1600 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.rot += b.vr * dt;
      if (b.x < b.r) { b.x = b.r; b.vx *= -0.45; }
      if (b.x > w - b.r) { b.x = w - b.r; b.vx *= -0.45; }
      if (b.y > h - b.r - 8) {
        b.y = h - b.r - 8;
        b.vy *= -0.28;
        b.vx *= 0.82;
        if (Math.abs(b.vy) < 30) b.vy = 0;
      }
    }
    for (var n = 0; n < 2; n++) {
      for (i = 0; i < bodies.length; i++) {
        for (j = i + 1; j < bodies.length; j++) {
          var a = bodies[i];
          var c = bodies[j];
          var dx = c.x - a.x;
          var dy = c.y - a.y;
          var dist = Math.hypot(dx, dy) || 0.01;
          var min = a.r + c.r;
          if (dist < min) {
            var nx = dx / dist;
            var ny = dy / dist;
            var push = (min - dist) / 2;
            a.x -= nx * push; a.y -= ny * push;
            c.x += nx * push; c.y += ny * push;
            var rel = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny;
            if (rel < 0) {
              a.vx += rel * nx * 0.4; a.vy += rel * ny * 0.4;
              c.vx -= rel * nx * 0.4; c.vy -= rel * ny * 0.4;
            }
          }
        }
      }
    }
  }
  function drawWorld() {
    var ctx = world.getContext("2d");
    if (!ctx) return;
    var rect = intro.getBoundingClientRect();
    var w = Math.max(1, world.clientWidth);
    var h = Math.max(1, world.clientHeight);
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    if (world.width !== Math.round(w * dpr)) {
      world.width = Math.round(w * dpr);
      world.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    bodies.forEach(function (b) {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      var s = b.r * 2;
      if (b.kind === "mini" && mini.complete) ctx.drawImage(mini, -s / 2, -s / 2, s, s);
      else if (sprites[b.kind]) ctx.drawImage(sprites[b.kind], -s / 2, -s / 2, s, s);
      ctx.restore();
    });
  }

  intro.addEventListener("pointerdown", function (event) {
    if (openId || reduce) return;
    if (event.target.closest && event.target.closest("a, button, .hello, .mascot-hero")) return;
    var rect = intro.getBoundingClientRect();
    spawn(event.clientX - rect.left, event.clientY - rect.top);
  });

  var dots = [];
  function rebuildField() {
    dots = [];
    var w = window.innerWidth;
    var h = window.innerHeight;
    var count = w < 700 ? 180 : 320;
    for (var i = 0; i < count; i++) {
      dots.push({
        x: Math.random() * w,
        y: Math.random() * h,
        s: 2 + Math.random() * 3.5,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8,
        kind: Math.floor(Math.random() * 3),
        phase: Math.random() * 6
      });
    }
    var dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    field.width = Math.round(w * dpr);
    field.height = Math.round(h * dpr);
    field.style.width = w + "px";
    field.style.height = h + "px";
  }
  function stepField(now) {
    var ctx = field.getContext("2d");
    if (!ctx) return;
    var w = window.innerWidth;
    var h = window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    var R = 150;
    dots.forEach(function (d) {
      d.x += d.vx * 0.016;
      d.y += d.vy * 0.016;
      if (d.x < 0) d.x += w;
      if (d.y < 0) d.y += h;
      if (d.x > w) d.x -= w;
      if (d.y > h) d.y -= h;
      var dx = d.x - mouse.x;
      var dy = d.y - mouse.y;
      var dist = Math.hypot(dx, dy);
      var inside = dist < R && mouse.x > -100;
      if (inside && Math.random() < 0.02) d.kind = (d.kind + 1) % 3;
      ctx.globalAlpha = inside ? 0.95 : 0.45;
      ctx.fillStyle = d.kind === 0 ? "#00AAFF" : d.kind === 1 ? "#77CCFF" : "#FFFFFF";
      if (d.kind === 2 && !inside) ctx.strokeStyle = "#77CCFF";
      if (inside) {
        var cell = 10;
        var gx = Math.floor(d.x / cell);
        var gy = Math.floor(d.y / cell);
        var flick = ((gx * 13 + gy * 7 + Math.floor(now / 180)) % 5);
        ctx.fillStyle = flick < 2 ? "#00AAFF" : flick < 4 ? "#77CCFF" : "#FFFFFF";
        ctx.fillRect(d.x, d.y, cell - 1, cell - 1);
        if (flick === 1) {
          ctx.strokeStyle = "#0B1220";
          ctx.globalAlpha = 0.35;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y + cell);
          ctx.lineTo(d.x + cell, d.y);
          ctx.stroke();
        }
      } else if (d.kind === 0) {
        ctx.fillRect(d.x, d.y, d.s, d.s);
      } else if (d.kind === 1) {
        ctx.fillRect(d.x - 3, d.y, 7, 1.2);
        ctx.fillRect(d.x, d.y - 3, 1.2, 7);
      } else {
        ctx.globalAlpha = 0.35;
        ctx.strokeStyle = "#77CCFF";
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + 7, d.y + 7);
        ctx.stroke();
      }
    });
    if (mouse.x > -100) {
      ctx.globalAlpha = 0.35;
      ctx.strokeStyle = "#00AAFF";
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, R, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  var loopOn = false;
  var last = performance.now();
  function tryEnableCursor() {
    if (cursorReady || reduce) return;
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
  function frame(now) {
    if (!loopOn) return;
    var dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    try {
      if (cursorReady) cursor.style.transform = "translate3d(" + mouse.x.toFixed(1) + "px," + mouse.y.toFixed(1) + "px,0)";
      if (!reduce) stepField(now);
      var rect = intro.getBoundingClientRect();
      worldOn = rect.bottom > 40 && rect.top < window.innerHeight && !openId;
      if (worldOn && bodies.length && !reduce) {
        stepBodies(dt, world.clientWidth || rect.width, world.clientHeight || rect.height);
        drawWorld();
      } else if (!bodies.length) {
        var ctx = world.getContext("2d");
        if (ctx) ctx.clearRect(0, 0, world.width, world.height);
      }
    } catch (error) {
      document.documentElement.classList.remove("cursor-on");
      cursor.style.display = "none";
      cursorReady = false;
    }
    requestAnimationFrame(frame);
  }
  function startLoop() {
    if (loopOn) return;
    loopOn = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }
  rebuildField();
  if (!reduce) startLoop();
  else stepField(0);

  window.addEventListener("pointermove", function (event) {
    if (event.pointerType && event.pointerType !== "mouse") return;
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    tryEnableCursor();
    var grab = event.target.closest && event.target.closest("[data-gesture='grab']");
    var point = event.target.closest && event.target.closest("a, button, .folder");
    cursor.classList.toggle("is-grab", !!grab);
    cursor.classList.toggle("is-point", !!point && !grab);
  });
  window.addEventListener("pointerdown", function (event) {
    if (!event.pointerType || event.pointerType === "mouse") cursor.classList.add("is-down");
  });
  window.addEventListener("pointerup", function () { cursor.classList.remove("is-down"); });
  window.addEventListener("resize", function () { rebuildField(); });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) loopOn = false;
    else startLoop();
  });

  if (SITE.meta && SITE.meta.title) document.title = SITE.meta.title;
  var description = document.querySelector('meta[name="description"]');
  if (description && SITE.meta && SITE.meta.description) description.setAttribute("content", SITE.meta.description);
  syncHash();
})();
