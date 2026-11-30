/* Modou — la caja, el neón y el horario (hora de Bogotá) */
(function () {
  "use strict";

  var WA = "573017950285";
  var TZ = "America/Bogota";
  var OPEN = 10 * 60, CLOSE = 18 * 60;      // lunes a sábado
  var LAST_SLOT = 17 * 60 + 30, STEP = 30, LEAD = 60; // retiro: cada 30 min, con 1 h de margen

  var PRODUCTS = {
    croissant: "Croissant", medialunas: "Medialunas", medialunarellena: "Medialuna rellena",
    facturas: "Facturas", chocolate: "Pain au chocolat", rollos: "Rollos de canela", scones: "Scones",
    masamadre: "Pan de masa madre", baguette: "Baguette", baguetin: "Baguetín con mozzarella",
    bagel: "Bagel", pretzel: "Pretzel", muffin: "English muffin",
    canele: "Canelé", alfajor: "Alfajor", galletaschoco: "Galletas bañadas en chocolate",
    galletasmani: "Galletas de mantequilla de maní", keylime: "Key lime pie", redvelvet: "Red velvet",
    cheesecake: "Cheesecake", manzana: "Tarta de manzana",
    acelga: "Hojaldre de acelga y parmesano", jamonqueso: "Hojaldre de jamón y queso",
    tinto: "Café", jugo: "Jugo o limonada", milo: "Milo", cerveza: "Cerveza artesanal"
  };
  var DAYS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  var DAYS_S = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
  var MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  var MONTHS_S = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var hhmm = function (m) { return pad(Math.floor(m / 60)) + ":" + pad(m % 60); };

  /* ------------------------------------------------ la hora en Bogotá (o ?now=AAAA-MM-DDTHH:MM para probar) */
  var debugNow = null;
  (function () {
    var q = /[?&]now=(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(location.search);
    if (q) debugNow = { y: +q[1], m: +q[2], d: +q[3], min: (+q[4]) * 60 + (+q[5]) };
  })();

  function bogota() {
    var n = debugNow;
    if (!n) {
      var p = {};
      try {
        new Intl.DateTimeFormat("en-US", { timeZone: TZ, year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hourCycle: "h23" })
          .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
      } catch (e) {
        var u = new Date(Date.now() - 5 * 3600e3); // Bogotá = UTC-5, sin horario de verano
        p = { year: u.getUTCFullYear(), month: u.getUTCMonth() + 1, day: u.getUTCDate(), hour: u.getUTCHours(), minute: u.getUTCMinutes() };
      }
      n = { y: +p.year, m: +p.month, d: +p.day, min: (+p.hour % 24) * 60 + (+p.minute) };
    }
    return { y: n.y, m: n.m, d: n.d, min: n.min, dow: new Date(Date.UTC(n.y, n.m - 1, n.d)).getUTCDay() };
  }
  function dayInfo(base, offset) {
    var t = new Date(Date.UTC(base.y, base.m - 1, base.d + offset));
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), dow: t.getUTCDay(), offset: offset };
  }
  var isOpenDay = function (dow) { return dow !== 0; };

  /* ------------------------------------------------ el neón = el estado */
  var storeEl = $("[data-store]"), neon = $("[data-neon]");
  var lastOpen = null;
  function status() {
    var n = bogota();
    var open = isOpenDay(n.dow) && n.min >= OPEN && n.min < CLOSE;
    var kicker, main;
    if (open) {
      kicker = "Abierto ahora";
      main = CLOSE - n.min <= 45 ? "Últimas horneadas: cerramos a las 18:00" : "Hoy horneamos hasta las 18:00";
    } else {
      kicker = "Medellín · " + hhmm(n.min);
      if (isOpenDay(n.dow) && n.min < OPEN) main = "Cerrado · abrimos hoy a las 10:00";
      else if (n.dow === 6) main = "Cerrado · abrimos el lunes a las 10:00";
      else if (n.dow === 0) main = "Cerrado · abrimos mañana lunes a las 10:00";
      else main = "Cerrado · abrimos mañana a las 10:00";
    }
    $("[data-st-kicker]").textContent = kicker;
    $("[data-st-main]").textContent = main;
    storeEl.classList.toggle("is-closed", !open);
    document.documentElement.classList.toggle("is-closed", !open);
    if (open && lastOpen !== true && !reduce.matches) {
      neon.classList.remove("is-igniting"); void neon.offsetWidth; neon.classList.add("is-igniting");
    }
    lastOpen = open;
    $$("[data-hours] tr").forEach(function (tr) { tr.classList.toggle("is-today", +tr.getAttribute("data-day") === n.dow); });
  }

  /* ------------------------------------------------ días y horas de recogida */
  var diaSel = $("[data-dia]"), horaSel = $("[data-hora]");
  function slotsFor(day, now) {
    var out = [];
    if (!isOpenDay(day.dow)) return out;
    var min = day.offset === 0 ? now.min + LEAD : OPEN;
    for (var t = OPEN; t <= LAST_SLOT; t += STEP) if (t >= min) out.push(t);
    return out;
  }
  function pickupDays() {
    var now = bogota(), days = [];
    for (var i = 0; i < 10 && days.length < 6; i++) {
      var d = dayInfo(now, i);
      var s = slotsFor(d, now);
      if (s.length) { d.slots = s; days.push(d); }
    }
    return days;
  }
  var DAYLIST = [];
  function fillDays() {
    var prevKey = diaSel.value;
    DAYLIST = pickupDays();
    diaSel.innerHTML = DAYLIST.map(function (d, i) {
      var pre = d.offset === 0 ? "Hoy · " : d.offset === 1 ? "Mañana · " : "";
      var key = d.y + "-" + pad(d.m) + "-" + pad(d.d);
      return '<option value="' + key + '" data-i="' + i + '">' + pre + DAYS_S[d.dow] + " " + d.d + " " + MONTHS_S[d.m - 1] + "</option>";
    }).join("");
    if (prevKey && $$("option", diaSel).some(function (o) { return o.value === prevKey; })) diaSel.value = prevKey;
    fillHours();
  }
  function currentDay() { var o = diaSel.options[diaSel.selectedIndex]; return o ? DAYLIST[+o.getAttribute("data-i")] : null; }
  function fillHours() {
    var prev = horaSel.value, d = currentDay();
    if (!d) { horaSel.innerHTML = ""; return; }
    horaSel.innerHTML = d.slots.map(function (t) { return '<option value="' + hhmm(t) + '">' + hhmm(t) + "</option>"; }).join("");
    if (prev && d.slots.map(hhmm).indexOf(prev) > -1) horaSel.value = prev;
  }
  diaSel.addEventListener("change", fillHours);

  /* ------------------------------------------------ la caja */
  var cart = [];
  try { cart = JSON.parse(store.get("modou-caja") || "[]").filter(function (l) { return PRODUCTS[l.id] && l.q > 0; }); } catch (e) { cart = []; }
  var lastAdded = null;
  function save() { store.set("modou-caja", JSON.stringify(cart)); }
  function count() { return cart.reduce(function (s, l) { return s + l.q; }, 0); }
  function qtyOf(id) { var l = cart.filter(function (x) { return x.id === id; })[0]; return l ? l.q : 0; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function add(id, btn) {
    if (!PRODUCTS[id]) return;
    var l = cart.filter(function (x) { return x.id === id; })[0];
    if (l) l.q++; else cart.push({ id: id, q: 1 });
    lastAdded = id;
    save(); render();
    if (btn && !reduce.matches) { btn.classList.remove("is-hit"); void btn.offsetWidth; btn.classList.add("is-hit"); }
    $("[data-live]").textContent = PRODUCTS[id] + " en la caja. Total: " + count() + ".";
    rise(id);
  }
  function setQty(id, q) {
    cart = cart.map(function (l) { if (l.id === id) l.q = q; return l; }).filter(function (l) { return l.q > 0; });
    lastAdded = null; save(); render();
  }

  function render() {
    var n = count();
    $$("[data-count]").forEach(function (el) { el.textContent = "(" + n + ")"; });
    // líneas con stepper
    var lines = $("[data-lines]");
    lines.innerHTML = cart.length ? cart.map(function (l) {
      var name = esc(PRODUCTS[l.id]);
      return '<div class="linea"><span class="linea-n">' + name + '</span>' +
        '<span class="stepper"><button type="button" data-step="-1" data-id="' + l.id + '" aria-label="Quitar un ' + name + '">−</button>' +
        '<output aria-label="Cantidad de ' + name + '">' + l.q + '</output>' +
        '<button type="button" data-step="1" data-id="' + l.id + '" aria-label="Agregar un ' + name + '">+</button></span></div>';
    }).join("") : "";
    lines.hidden = !cart.length;
    // etiquetas en la caja
    var rots = [-2.2, 1.6, -0.8, 2.4, -1.6, 0.9, -2.8, 1.2];
    $("[data-labels]").innerHTML = cart.map(function (l, i) {
      return '<li class="etiqueta' + (l.id === lastAdded ? " is-new" : "") + '" style="--r:' + rots[i % rots.length] + 'deg">' +
        (l.q > 1 ? "<b>" + l.q + "×</b>" : "") + esc(PRODUCTS[l.id]) + "</li>";
    }).join("");
    $("[data-empty]").hidden = cart.length > 0;
    $("[data-summary]").textContent = n === 0 ? "Recoges en Cra. 64B #51-60" : n + (n === 1 ? " producto" : " productos") + " · recoges en Cra. 64B #51-60";
    // carteles marcados
    $$("[data-add]").forEach(function (b) {
      var q = qtyOf(b.getAttribute("data-add"));
      b.classList.toggle("is-in", q > 0);
      if (b.classList.contains("mini")) b.setAttribute("data-q", q);
      var pie = $("[data-pie]", b);
      if (pie) pie.textContent = q > 0 ? "en la caja: " + q : "+ a la caja";
      b.setAttribute("aria-label", "Agregar " + PRODUCTS[b.getAttribute("data-add")] + " a la caja" + (q ? " (ya hay " + q + ")" : ""));
    });
    var lc = $(".lateral-caja");
    if (lastAdded && !reduce.matches) { lc.classList.remove("is-bump"); void lc.offsetWidth; lc.classList.add("is-bump"); }
  }

  /* la caja sube desde abajo */
  var sube = $("[data-sube]"), subeTimer = null, cajaVisible = false;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e) { cajaVisible = e[0].isIntersecting; if (cajaVisible && !sube.hidden) hideRise(); }, { threshold: .25 }).observe($("[data-caja]"));
  }
  function rise(id) {
    if (cajaVisible) return;
    var n = count();
    $("[data-sube-txt]").innerHTML = "<b>" + esc(PRODUCTS[id]) + "</b> entró a la caja · " + n + (n === 1 ? " producto" : " productos");
    clearTimeout(subeTimer);
    sube.hidden = false; sube.classList.add("is-out"); void sube.offsetWidth; sube.classList.remove("is-out");
    subeTimer = setTimeout(hideRise, 4200);
  }
  function hideRise() {
    sube.classList.add("is-out");
    setTimeout(function () { sube.hidden = true; }, reduce.matches ? 0 : 350);
  }
  $("[data-sube-ver]").addEventListener("click", hideRise);

  /* ------------------------------------------------ mensaje de WhatsApp */
  function message(d) {
    var lines = ["Hola Modou, quiero encargar para recoger en la panadería:", ""];
    cart.forEach(function (l) { lines.push("• " + l.q + " × " + PRODUCTS[l.id]); });
    lines.push("", "Recojo: " + d.day + ", " + d.hour);
    lines.push("A nombre de: " + d.name);
    if (d.note) lines.push("Nota: " + d.note);
    lines.push("", "¿Me confirman el total y si hay de todo? ¡Gracias!");
    return lines.join("\n");
  }
  function waLink(text) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text); }
  window.__modou = { message: message, waLink: waLink, pickupDays: pickupDays, bogota: bogota, cart: function () { return cart; } };

  var form = $("[data-form]"), err = $("[data-error]"), nombre = $("[data-nombre]");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    err.hidden = true; nombre.removeAttribute("aria-invalid");
    if (!cart.length) { err.textContent = "La caja está vacía: toca un cartelito del muro o de la vitrina."; err.hidden = false; return; }
    var name = nombre.value.trim();
    if (!name) { err.textContent = "Escribe tu nombre para que Modou sepa de quién es la caja."; err.hidden = false; nombre.setAttribute("aria-invalid", "true"); nombre.focus(); return; }
    fillDays(); // por si cambió la hora mientras tanto
    var d = currentDay();
    if (!d || !horaSel.value) { err.textContent = "No quedan horas de recogida disponibles: escríbenos por WhatsApp."; err.hidden = false; return; }
    var dayTxt = (d.offset === 0 ? "hoy " : d.offset === 1 ? "mañana " : "") + DAYS[d.dow] + " " + d.d + " de " + MONTHS[d.m - 1];
    var url = waLink(message({ name: name, day: dayTxt, hour: horaSel.value, note: $("[data-nota]").value.trim() }));
    form.setAttribute("data-last-url", url);
    window.open(url, "_blank", "noopener");
  });

  /* ------------------------------------------------ clics */
  document.addEventListener("click", function (e) {
    var t = e.target;
    var a = t.closest("[data-add]");
    if (a) { add(a.getAttribute("data-add"), a); return; }
    var s = t.closest("[data-step]");
    if (s) { var id = s.getAttribute("data-id"); setQty(id, qtyOf(id) + (+s.getAttribute("data-step"))); return; }
    if (t.closest("[data-demo-close]")) { $("[data-demo]").hidden = true; store.set("modou-demo", "off"); }
  });
  if (store.get("modou-demo") === "off") $("[data-demo]").hidden = true;

  var hello = "Hola Modou, les escribo desde su página web.";
  $$("[data-wa-hello]").forEach(function (el) { el.href = waLink(hello); });

  status(); fillDays(); render();
  if (!debugNow) setInterval(function () { status(); fillDays(); }, 60000);
})();
