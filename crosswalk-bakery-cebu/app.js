/* Crosswalk Bakery + Cafe — « The corner ». Go Star proposal. Vanilla JS, no dependencies. */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var PAGE = "crosswalkcafecebu";
  var PHONE = "+639171635167";
  var TZ = "Asia/Manila";
  var OPEN = 10 * 3600, CLOSE = 21 * 3600;        // seconds from midnight, Manila time
  var DAYS_OPEN = [false, true, true, true, true, true, true]; // 0 = Sunday
  var SOON = 30 * 60;                              // flashing hand for the last 30 minutes
  var DAY_S = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var DAY_L = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function pad(n) { return String(n).padStart(2, "0"); }
  function store(key, val) {
    try {
      if (val === undefined) return window.sessionStorage.getItem(key);
      window.sessionStorage.setItem(key, val);
    } catch (e) { return null; }
  }

  /* ---------- demo notice ---------- */
  var demo = $("#demo");
  if (demo) {
    if (store("cw-demo") === "1") demo.hidden = true;
    $(".demo__close", demo).addEventListener("click", function () { demo.hidden = true; store("cw-demo", "1"); });
  }

  /* ---------- Manila clock (?at=2026-12-01T20:45 simulates a Manila wall time, for testing) ---------- */
  var offset = 0;
  var at = /[?&]at=(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(location.search);
  if (at) offset = Date.UTC(+at[1], +at[2] - 1, +at[3], +at[4] - 8, +at[5]) - Date.now();

  var fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ, year: "numeric", month: "numeric", day: "numeric", weekday: "short",
    hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23"
  });
  function manila() {
    var o = {};
    fmt.formatToParts(new Date(Date.now() + offset)).forEach(function (p) { o[p.type] = p.value; });
    var h = +o.hour % 24;
    return { y: +o.year, m: +o.month, d: +o.day, dow: DAY_S.indexOf(o.weekday), secs: h * 3600 + (+o.minute) * 60 + (+o.second) };
  }
  function hms(s) {
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
    return h + ":" + pad(m) + ":" + pad(x);
  }

  function signalState() {
    var now = manila();
    if (DAYS_OPEN[now.dow] && now.secs >= OPEN && now.secs < CLOSE) {
      var left = CLOSE - now.secs;
      return { mode: left <= SOON ? "soon" : "walk", label: "Closes in", bar: "Closes in", isIn: false, digits: hms(left), dow: now.dow,
        note: left <= SOON ? "<b>Closing soon.</b> Open until 21:00 today." : "<b>Open now.</b> Until 21:00 today.",
        sr: left <= SOON ? "Open, closing soon at 21:00." : "Open now, until 21:00." };
    }
    var wait, day;
    if (DAYS_OPEN[now.dow] && now.secs < OPEN) { wait = OPEN - now.secs; day = "today"; }
    else {
      for (var i = 1; i <= 7; i++) {
        var dw = (now.dow + i) % 7;
        if (DAYS_OPEN[dw]) { wait = (86400 - now.secs) + (i - 1) * 86400 + OPEN; day = DAY_S[dw]; break; }
      }
    }
    return { mode: "hand", label: "Opens " + day + " 10:00", bar: "Opens " + day + " 10:00", isIn: true, digits: hms(wait), dow: now.dow,
      note: "<b>Closed now.</b> Open Mon–Sat, 10:00–21:00.",
      sr: "Closed now. Opens " + (day === "today" ? "today" : DAY_L[DAY_S.indexOf(day)]) + " at 10:00." };
  }

  var sig = $("[data-signal]");
  var bar = $("[data-bar]");
  var sigLabel = $("[data-sig-label]"), sigDigits = $("[data-sig-digits]"), sigIn = $("[data-sig-in]"), sigNote = $("[data-sig-note]"), sigSr = $("[data-sig-sr]");
  var barLabel = $("[data-bar-label]"), barDigits = $("[data-bar-digits]");
  var lastMode = "", lastSr = "";

  function paintSignal() {
    var s = signalState();
    if (s.mode !== lastMode) {
      [sig, bar].forEach(function (el) {
        el.classList.remove("is-walk", "is-hand", "is-soon");
        el.classList.add(s.mode === "walk" ? "is-walk" : "is-hand");
        if (s.mode === "soon") el.classList.add("is-soon");
      });
      sigNote.innerHTML = s.note;
      lastMode = s.mode;
      $$(".hours tr").forEach(function (tr) { tr.classList.toggle("is-today", +tr.getAttribute("data-day") === s.dow); });
    }
    sigLabel.textContent = s.label;
    sigDigits.textContent = s.digits;
    sigIn.hidden = !s.isIn;
    barLabel.textContent = s.bar;
    barDigits.textContent = s.digits;
    if (s.sr !== lastSr) { sigSr.textContent = s.sr; lastSr = s.sr; }
  }
  paintSignal();
  // tick on the second boundary
  setTimeout(function () { paintSignal(); setInterval(paintSignal, 1000); }, 1000 - ((Date.now() + offset) % 1000));

  /* the signal shrinks into the bar once the corner scrolls away */
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) {
      bar.classList.toggle("is-shown", !en[0].isIntersecting);
    }, { threshold: 0 }).observe(sig);
  } else {
    bar.classList.add("is-shown");
  }

  /* ---------- the cake case ---------- */
  var track = $("[data-track]");
  var items = $$(".cake", track);
  var nowEl = $("[data-case-now]"), totalEl = $("[data-case-total]");
  var prev = $("[data-case-prev]"), next = $("[data-case-next]");
  totalEl.textContent = pad(items.length);

  function step() {
    var a = items[0].getBoundingClientRect(), b = items[1].getBoundingClientRect();
    return b.left - a.left;
  }
  function paintCase() {
    var st = step();
    var i = Math.min(items.length - 1, Math.round(track.scrollLeft / st));
    nowEl.textContent = pad(i + 1);
    var max = track.scrollWidth - track.clientWidth - 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max;
  }
  function slide(dir) {
    var st = step();
    var per = Math.max(1, Math.floor(track.clientWidth / st) - 0);
    track.scrollBy({ left: dir * st * per, behavior: reduced.matches ? "auto" : "smooth" });
  }
  var raf = 0;
  track.addEventListener("scroll", function () {
    if (raf) return;
    raf = requestAnimationFrame(function () { raf = 0; paintCase(); });
  }, { passive: true });
  prev.addEventListener("click", function () { slide(-1); });
  next.addEventListener("click", function () { slide(1); });
  track.addEventListener("keydown", function (e) {
    if (e.target !== track) return;
    if (e.key === "ArrowRight") { e.preventDefault(); track.scrollBy({ left: step(), behavior: reduced.matches ? "auto" : "smooth" }); }
    if (e.key === "ArrowLeft") { e.preventDefault(); track.scrollBy({ left: -step(), behavior: reduced.matches ? "auto" : "smooth" }); }
  });
  window.addEventListener("resize", paintCase);
  paintCase();

  /* ---------- dates (Manila) ---------- */
  function iso(y, m, d) { var t = new Date(Date.UTC(y, m - 1, d)); return t.getUTCFullYear() + "-" + pad(t.getUTCMonth() + 1) + "-" + pad(t.getUTCDate()); }
  var today = manila();
  var minISO = iso(today.y, today.m, today.d + 1);
  var maxISO = iso(today.y, today.m + 6, today.d);
  function parse(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || "");
    if (!m) return null;
    return { iso: v, y: +m[1], m: +m[2], d: +m[3], dow: new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])).getUTCDay() };
  }
  function longDate(p) { return DAY_L[p.dow] + ", " + p.d + " " + MON[p.m - 1] + " " + p.y; }
  function shortDate(p) { return DAY_S[p.dow] + " " + p.d + " " + MON[p.m - 1].slice(0, 3); }
  ["#f-date", "#e-date"].forEach(function (s) {
    var el = $(s);
    el.min = minISO; el.max = maxISO;
    function mark() { el.parentNode.classList.toggle("is-empty", !el.value); }
    el.addEventListener("input", mark); el.addEventListener("change", mark); mark();
  });

  /* ---------- helpers ---------- */
  function setErr(form, key, msg, info) {
    var el = form.querySelector('[data-err="' + key + '"]');
    if (!el) return;
    el.textContent = msg || "";
    el.classList.toggle("is-info", !!info);
  }
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function messenger(text) {
    var url = "https://m.me/" + PAGE + "?text=" + encodeURIComponent(text);
    var w = window.open(url, "_blank");   // no "noopener" feature: it would make open() return null
    if (w) { try { w.opener = null; } catch (e) {} }
    else window.location.href = url;
  }
  function sms(text) { return "sms:" + PHONE + "?&body=" + encodeURIComponent(text); }

  /* ---------- order drawer ---------- */
  var order = $("#order");
  var panel = $(".order__panel", order);
  var form = $("#cake-form");
  var lastFocus = null;

  function focusables() {
    return $$('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])', panel)
      .filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
  }
  function openOrder(cake, opener) {
    if (cake) { form.cake.value = cake; }
    renderLabel(true);
    lastFocus = opener || document.activeElement;
    order.classList.add("is-open");
    root.classList.add("is-locked");
    $(".order__body", order).scrollTop = 0;
    setTimeout(function () { panel.focus({ preventScroll: true }); }, reduced.matches ? 0 : 60);
    if (location.hash !== "#order") history.replaceState(null, "", "#order");
  }
  function closeOrder() {
    order.classList.remove("is-open");
    root.classList.remove("is-locked");
    if (location.hash === "#order") history.replaceState(null, "", location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener("click", function (e) {
    var o = e.target.closest("[data-order]");
    if (o) { e.preventDefault(); closeMenu(); openOrder(null, o); return; }
    var c = e.target.closest("[data-cake]");
    if (c) { openOrder(c.getAttribute("data-cake"), c); return; }
    if (e.target.closest("[data-order-close]")) closeOrder();
  });
  document.addEventListener("keydown", function (e) {
    if (!order.classList.contains("is-open")) return;
    if (e.key === "Escape") { e.preventDefault(); closeOrder(); return; }
    if (e.key === "Tab") {
      var f = focusables();
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* live box label */
  var L = {};
  $$("[data-l]").forEach(function (el) { L[el.getAttribute("data-l")] = el; });
  var labelSr = $("[data-l-sr]");
  var count = $("[data-count]");
  var smsLink = $("[data-sms]");
  var prevVals = {};
  var mini = $("[data-mini]"), miniText = $("[data-mini-text]");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) {
      mini.classList.toggle("is-on", !en[0].isIntersecting && order.classList.contains("is-open"));
    }, { root: $(".order__body", order), threshold: 0, rootMargin: "-60px 0px 0px 0px" }).observe($(".lid", order));
  }

  function sizeData() {
    var r = form.querySelector('input[name="size"]:checked');
    return r ? { v: r.value, serves: r.getAttribute("data-serves") } : null;
  }
  function cakeData() {
    var d = parse(form.date.value);
    return {
      cake: form.cake.value,
      size: sizeData(),
      date: d,
      dateOk: !!d && d.iso >= minISO && d.iso <= maxISO && DAYS_OPEN[d.dow],
      time: form.time.value,
      message: form.message.value.trim(),
      name: form.name.value.trim(),
      notes: form.notes.value.trim()
    };
  }
  function setL(key, text, empty) {
    var el = L[key];
    var v = empty ? "" : text;
    el.textContent = text;
    el.classList.toggle("is-empty", !!empty);
    if (prevVals[key] !== undefined && prevVals[key] !== v && v && !reduced.matches) {
      el.classList.remove("is-flash"); void el.offsetWidth; el.classList.add("is-flash");
    }
    prevVals[key] = v;
  }
  function cakeText(d) {
    var lines = ["Hi Crosswalk! I'd like to pre-order a whole cake."];
    lines.push("• Cake: " + d.cake);
    if (d.size) lines.push("• Size: " + d.size.v + " (" + d.size.serves + ")");
    if (d.date && d.dateOk) lines.push("• Pick-up: " + longDate(d.date) + ", around " + d.time);
    lines.push("• Message on the cake: " + (d.message ? "“" + d.message + "”" : "none"));
    if (d.name) lines.push("• Name: " + d.name);
    if (d.notes) lines.push("• Notes: " + d.notes);
    lines.push("", "Could you confirm the price and availability? Thank you!");
    return lines.join("\n");
  }
  function renderLabel(silent) {
    var d = cakeData();
    if (silent) prevVals = {};
    setL("cake", d.cake);
    setL("size", d.size ? d.size.v + " round · " + d.size.serves : "choose a size", !d.size);
    setL("date", d.dateOk ? shortDate(d.date) + " · " + d.time : (d.date ? "Monday to Saturday only" : "day & time"), !d.dateOk);
    setL("msg", d.message ? "“" + d.message + "”" : "your message", !d.message);
    setL("name", d.name || "your name", !d.name);
    miniText.textContent = [d.cake, d.size ? d.size.v : "", d.dateOk ? shortDate(d.date) + " " + d.time : "", d.message ? "“" + d.message + "”" : "", d.name]
      .filter(Boolean).join("  ·  ");
    count.textContent = form.message.value.length + "/32";
    smsLink.href = sms(cakeText(d));
    labelSr.textContent = "";
  }
  function checkDate(strict) {
    var d = cakeData();
    if (!d.date) { if (strict) setErr(form, "date", "Choose a pick-up day."); form.date.setAttribute("aria-invalid", strict ? "true" : "false"); return !strict; }
    var msg = "";
    if (d.date.iso < minISO) msg = "Pick-up is possible from tomorrow onwards.";
    else if (d.date.iso > maxISO) msg = "We take orders up to six months ahead.";
    else if (!DAYS_OPEN[d.date.dow]) msg = "We’re closed on Sundays. Choose Monday to Saturday.";
    setErr(form, "date", msg);
    form.date.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  }
  form.addEventListener("input", function (e) {
    renderLabel();
    if (e.target.name === "name" && e.target.value.trim()) { setErr(form, "name", ""); e.target.removeAttribute("aria-invalid"); }
  });
  form.addEventListener("change", function (e) {
    if (e.target.name === "date") checkDate(false);
    renderLabel();
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var done = $('[data-done="cake"]');
    var ok = true, first = null;
    if (!checkDate(true)) { ok = false; first = form.date; }
    if (!form.name.value.trim()) {
      setErr(form, "name", "Add your first name so we know who it’s for.");
      form.name.setAttribute("aria-invalid", "true"); ok = false; first = first || form.name;
    }
    if (!ok) { done.textContent = ""; first.focus(); return; }
    var text = cakeText(cakeData());
    copyText(text);
    messenger(text);
    done.textContent = "Messenger is opening with your order. If the text doesn’t appear, paste it: we’ve copied it for you.";
  });
  $('[data-copy="cake"]').addEventListener("click", function () {
    var done = $('[data-done="cake"]');
    copyText(cakeText(cakeData())).then(function (ok) {
      done.textContent = ok ? "Order copied. Paste it in Messenger or in a text." : "Couldn’t copy automatically. Please select the text by hand.";
    });
  });
  renderLabel(true);
  if (location.hash === "#order") openOrder(null, null);

  /* ---------- reserve the corner ---------- */
  var ev = $("#event-form");
  var guests = $("#e-guests");
  $$("[data-step]", ev).forEach(function (b) {
    b.addEventListener("click", function () {
      var v = parseInt(guests.value, 10) || 0;
      guests.value = Math.min(+guests.max, Math.max(+guests.min, v + (+b.getAttribute("data-step"))));
    });
  });
  function eventData() {
    var t = ev.querySelector('input[name="type"]:checked');
    return {
      type: t ? t.value : "",
      date: parse(ev.date.value),
      guests: Math.min(60, Math.max(2, parseInt(ev.guests.value, 10) || 2)),
      time: ev.time.value,
      extras: $$('input[name="extra"]:checked', ev).map(function (c) { return c.value; }),
      name: ev.name.value.trim(),
      notes: ev.notes.value.trim()
    };
  }
  function eventText(d) {
    var lines = ["Hi Crosswalk! I'd like to ask about hosting a small private event at the café."];
    lines.push("• Occasion: " + (d.type || "(not chosen yet)"));
    if (d.date) lines.push("• Date: " + longDate(d.date));
    lines.push("• Time: " + d.time);
    lines.push("• Guests: about " + d.guests);
    if (d.extras.length) lines.push("• Also interested in: " + d.extras.join(", "));
    if (d.name) lines.push("• Name: " + d.name);
    if (d.notes) lines.push("• Notes: " + d.notes);
    lines.push("", "Is that date available? Thank you!");
    return lines.join("\n");
  }
  function checkEvDate(strict) {
    var p = parse(ev.date.value);
    if (!p) { if (strict) setErr(ev, "evdate", "Choose a date."); return !strict; }
    if (p.iso < minISO) { setErr(ev, "evdate", "Choose a date from tomorrow onwards."); return false; }
    if (!DAYS_OPEN[p.dow]) { setErr(ev, "evdate", "We’re usually closed on Sundays. Send the request anyway and we’ll tell you if it’s possible.", true); return true; }
    setErr(ev, "evdate", "");
    return true;
  }
  ev.addEventListener("change", function (e) {
    if (e.target.name === "type") setErr(ev, "type", "");
    if (e.target.name === "date") checkEvDate(false);
  });
  ev.addEventListener("input", function (e) {
    if (e.target.name === "name" && e.target.value.trim()) { setErr(ev, "evname", ""); e.target.removeAttribute("aria-invalid"); }
  });
  ev.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = eventData(), first = null;
    var done = $('[data-done="event"]');
    if (!d.type) { setErr(ev, "type", "Tell us the occasion."); first = ev.querySelector('input[name="type"]'); }
    if (!checkEvDate(true)) { first = first || ev.date; }
    if (!d.name) { setErr(ev, "evname", "Add your first name."); ev.name.setAttribute("aria-invalid", "true"); first = first || ev.name; }
    if (first) { done.textContent = ""; first.focus(); return; }
    var text = eventText(d);
    copyText(text);
    messenger(text);
    done.textContent = "Messenger is opening with your request. If the text doesn’t appear, paste it: we’ve copied it for you.";
  });
  $('[data-copy="event"]').addEventListener("click", function () {
    var done = $('[data-done="event"]');
    copyText(eventText(eventData())).then(function (ok) {
      done.textContent = ok ? "Request copied. Paste it in Messenger or in a text." : "Couldn’t copy automatically. Please select the text by hand.";
    });
  });

  /* ---------- terrazzo: a seeded scatter of stone chips ---------- */
  (function () {
    var band = $(".terrazzo");
    if (!band) return;
    var seed = 23;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    function pick(a) { return a[Math.floor(rnd() * a.length)]; }
    var pal = [["#DCD2C8", 20], ["#CABDB0", 16], ["#E9E2DA", 12], ["#FFFFFF", 16], ["#B2A497", 8], ["#978A7E", 3],
      ["#2E5A4B", 6], ["#6E9283", 5], ["#B5643F", 4], ["#CC8C6B", 4], ["#E6BDA9", 9], ["#C9AB7A", 4], ["#9CC3B7", 3]];
    var cols = [];
    pal.forEach(function (p) { for (var i = 0; i < p[1]; i++) cols.push(p[0]); });
    var sizes = [1, 1, 1, 1.4, 1.4, 1.4, 1.9, 1.9, 1.9, 2.5, 2.5, 2.5, 3.2, 3.2, 4.2, 5.5, 7];
    var W = 300, H = 200, out = [];
    for (var k = 0; k < 330; k++) {
      var r = pick(sizes), cx = rnd() * W, cy = rnd() * H, c = pick(cols), n = 5 + Math.floor(rnd() * 4);
      var a0 = rnd() * 6.28, sq = 0.6 + rnd() * 0.4, pts = [];
      for (var i = 0; i < n; i++) {
        var a = a0 + i * 6.283 / n + (rnd() - 0.5) * 0.6, rr = r * (0.65 + rnd() * 0.47);
        pts.push((rr * Math.cos(a)).toFixed(1) + " " + (rr * Math.sin(a) * sq).toFixed(1));
      }
      var d = "M" + pts.join("L") + "z";
      [0, -W, W].forEach(function (dx) {
        [0, -H, H].forEach(function (dy) {
          var x = cx + dx, y = cy + dy;
          if (x + r < 0 || x - r > W || y + r < 0 || y - r > H) return;
          out.push("<path fill='" + c + "' transform='translate(" + x.toFixed(0) + " " + y.toFixed(0) + ")' d='" + d + "'/>");
        });
      });
    }
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='" + W + "' height='" + H + "'>" + out.join("") + "</svg>";
    band.style.backgroundImage = 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  })();

  /* ---------- smooth anchor scroll ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute("data-order") || e.defaultPrevented) return;
    var id = a.getAttribute("href").slice(1);
    var t = id ? document.getElementById(id) : null;
    if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: reduced.matches ? "auto" : "smooth", block: "start" });
    if (t.tabIndex < 0 && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(t.tagName)) t.setAttribute("tabindex", "-1");
    t.focus({ preventScroll: true });
  });

  /* ---------- discreet menu ---------- */
  var menu = $("#menu");
  var menuBtn = $("[data-menu-open]");
  function openMenu() {
    menu.hidden = false; menuBtn.setAttribute("aria-expanded", "true"); root.classList.add("is-locked");
    $("[data-menu-close]", menu).focus();
  }
  function closeMenu() {
    if (menu.hidden) return;
    menu.hidden = true; menuBtn.setAttribute("aria-expanded", "false");
    if (!order.classList.contains("is-open")) root.classList.remove("is-locked");
  }
  menuBtn.addEventListener("click", openMenu);
  $("[data-menu-close]", menu).addEventListener("click", function () { closeMenu(); menuBtn.focus(); });
  $$("a", menu).forEach(function (a) { if (!a.hasAttribute("data-order")) a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { closeMenu(); menuBtn.focus(); } });
})();
