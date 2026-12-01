/* FLOX Burger — maquette Go Star. Vanilla JS. */
(function () {
  'use strict';

  var PHONE = '212650020248';
  var TZ = 'Africa/Casablanca';
  var OPEN = 11 * 60, CLOSE = 23 * 60, LAST_SLOT = 22 * 60 + 30;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- carte (info.json, sans prix) ---------- */
  var MENU = [
    { id: 'smash', fr: 'Smash', en: 'Smash', smash: true, items: [
      { id: 'smash', n: 'Smash Burger', fr: 'Steak smashé, fromage, pickles, oignons, sauce FLOX', en: 'Smashed patty, cheese, pickles, onions, FLOX sauce' },
      { id: 'double', n: 'Double Smash', fr: 'Double steak smashé, cheddar, oignons caramélisés, pickles, laitue, sauce FLOX, bun brioché', en: 'Two smashed patties, cheddar, caramelised onions, pickles, lettuce, FLOX sauce, brioche bun' },
      { id: 'triple', n: 'Triple Smash', fr: 'Triple steak smashé, cheddar, oignons caramélisés, pickles, laitue, sauce FLOX, frites', en: 'Three smashed patties, cheddar, caramelised onions, pickles, lettuce, FLOX sauce, fries' },
      { id: 'bbq', n: 'Double BBQ', fr: 'Double steak smashé, cheddar, oignons caramélisés, pickles, laitue, sauce BBQ texas, frites', en: 'Two smashed patties, cheddar, caramelised onions, pickles, lettuce, Texas BBQ sauce, fries' },
      { id: 'big', n: 'Big Flox', fr: '400 g de steak haché de bœuf, cheddar, oignons confits, laitue, sauce FLOX, bun brioché', en: '400 g of ground beef, cheddar, onion confit, lettuce, FLOX sauce, brioche bun' }
    ]},
    { id: 'gourmet', fr: 'Gourmets', en: 'Signature', items: [
      { id: 'truffle', n: 'Black Truffle', fr: 'Steak haché de bœuf, champignons grillés, oignons confits, laitue, sauce truffe, bun brioché', en: 'Beef patty, grilled mushrooms, onion confit, lettuce, truffle sauce, brioche bun' },
      { id: 'blue', n: 'Blue Burger', fr: 'Steak haché de bœuf, blue cheese, dinde fumée, oignons confits, laitue, sauce FLOX', en: 'Beef patty, blue cheese, smoked turkey, onion confit, lettuce, FLOX sauce' },
      { id: 'raklette', n: 'Raklette', fr: 'Steak haché de bœuf, raclette des montagnes, dinde fumée, oignons confits, pickles, sauce FLOX', en: 'Beef patty, mountain raclette, smoked turkey, onion confit, pickles, FLOX sauce' }
    ]},
    { id: 'poulet', fr: 'Poulet', en: 'Chicken', items: [
      { id: 'korean', n: 'Korean Krispy Chicken', fr: 'Poulet croustillant, pickles de chou, coriandre, oignons confits, mayo sésame, bun brioché', en: 'Crispy chicken, pickled cabbage, coriander, onion confit, sesame mayo, brioche bun' }
    ]},
    { id: 'cote', fr: 'À côté', en: 'On the side', items: [
      { id: 'fcheddar', n: 'Frites cheddar', nen: 'Cheddar fries', fr: 'Frites maison croustillantes, cheddar fondu', en: 'Crispy house fries, melted cheddar' },
      { id: 'ftruffe', n: 'Frites truffe & parmesan', nen: 'Truffle & parmesan fries', fr: 'Frites maison, truffe, parmesan', en: 'House fries, truffle, parmesan' },
      { id: 'nuggets', n: '6 nuggets maison & BBQ', nen: '6 house nuggets & BBQ', fr: 'Nuggets croustillants faits maison, sauce barbecue', en: 'Crispy homemade nuggets, barbecue sauce' }
    ]},
    { id: 'dessert', fr: 'Desserts', en: 'Desserts', items: [
      { id: 'cookie', n: 'Cookie', fr: 'Gros cookie au chocolat', en: 'Big chocolate cookie' },
      { id: 'mousse', n: 'Mousse au chocolat', nen: 'Chocolate mousse', fr: 'Aérienne, chocolat noir', en: 'Airy, dark chocolate' }
    ]}
  ];
  var BYID = {};
  MENU.forEach(function (g) { g.items.forEach(function (it) { it.smash = !!g.smash; BYID[it.id] = it; }); });

  var REVIEWS = [
    { a: 'M B', fr: 'Mention spéciale pour le Double Smash et le Truffle Burger : une viande incroyablement juteuse à l’intérieur, croustillante à l’extérieur…', en: 'Special mention for the Double Smash and the Truffle Burger: incredibly juicy inside, crispy outside…' },
    { a: 'aurelie bonhomme', fr: 'J’ai pris le blue burger ! Parfaitement emballé, du papier aluminium plus du papier craft comme on aime.', en: 'I had the blue burger! Perfectly wrapped, foil plus kraft paper, just how we like it.' },
    { a: 'Ali Idrissi', fr: 'Franchement, l’un des meilleurs smash burgers que j’ai goûtés !… On sent vraiment la qualité et le savoir-faire.', en: 'Honestly, one of the best smash burgers I’ve had!… You can really taste the quality and the skill.' },
    { a: 'Mèg Dust', fr: 'Très bon accueil et délicieux burgers, frites maison pour de vrai !', en: 'Warm welcome and delicious burgers, truly homemade fries!' }
  ];

  /* ---------- textes ---------- */
  var T = {
    fr: {
      skip: 'Aller à la carte', demo: 'Proposition de site réalisée par Go Star pour FLOX Burger — aperçu non officiel', demoClose: 'Fermer le bandeau',
      myBag: 'Mon sac', fact1: 'Smash burgers · Guéliz', fact2: '4,7 sur Google · 306 avis', fact3: 'Service continu, 11 h – 23 h', order: 'Commander',
      planchaT: 'La plancha', planchaP: 'Choisissez, on smashe. Le sac part sur WhatsApp, l’équipe vous confirme le total et l’heure.',
      planchaNote: 'Carte relevée en ligne, susceptible d’évoluer. Les prix vous sont confirmés par message.',
      idle: 'Touchez « Smasher » : la boule de viande passe sous la spatule, puis file dans le sac.', smashBtn: 'Smasher', addBtn: 'Ajouter', lastSmash: 'Sur la plancha', inBag: 'Dans le sac',
      bagT: 'Le sac', bagSub: 'Alu + papier kraft, comme au comptoir.', bagEmpty: 'Le sac est vide. Passez par la plancha.',
      mode: 'Comment ?', mPlace: 'Sur place', mTake: 'À emporter', mDeliv: 'Livraison', addr: 'Adresse de livraison', addrPh: 'Rue, immeuble, repère…',
      glovoHint: 'FLOX est aussi disponible sur les applis de livraison de Marrakech.', name: 'Prénom', slot: 'Heure souhaitée', note: 'Note', optional: '(facultatif)',
      notePh: 'Sans oignons, sauce à part…', send: 'Envoyer la commande sur WhatsApp',
      sendHint: 'Rien n’est payé en ligne. Le message s’ouvre dans WhatsApp, FLOX vous confirme le total.',
      sendHintClosed: 'FLOX est fermé pour l’instant : votre message sera lu à la réouverture, à 11 h.',
      trayAlt: 'Double smash burger au cheddar et pickles, bun brioché', trayCap: 'Photo d’illustration',
      plateauT: 'Ce qui arrive sur le plateau', t1: 'Les steaks sont smashés sur la plancha, en cuisine ouverte, sous vos yeux.', t2: 'Bun brioché, sauce FLOX maison, frites maison.', t3: 'Aux fourneaux, un cuisinier formé à l’école Ferrandi, à Paris.',
      avisT: 'Ce qu’ils en disent', avisScore: 'sur Google, 306 avis', avisSrc: 'avis Google',
      mapNote: 'Plan schématique, non à l’échelle', venirT: 'Venir', hoursAria: 'Horaires', route: 'Itinéraire dans Maps', routeShort: 'Itinéraire',
      traiteur: 'Traiteur et événements :', footDemo: 'Maquette non officielle réalisée par Go Star. Photo : Unsplash.', mbarAria: 'Actions rapides',
      open: 'Ouvert · service continu jusqu’à 23 h', closed: 'Fermé · on rallume la plancha à 11 h',
      days: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
      asap: 'Dès que possible', today: 'aujourd’hui', tomorrow: 'demain', passed: 'passé',
      added: ' est dans le sac', errEmpty: 'Ajoutez au moins un plat depuis la plancha.', errName: 'Indiquez votre prénom.', errAddr: 'Indiquez l’adresse de livraison.',
      dec: 'Retirer un', inc: 'Ajouter un',
      waHello: 'Bonjour FLOX Burger,', waOrder: 'Je voudrais commander :', waMode: 'Mode', waAddr: 'Adresse', waName: 'Prénom', waSlot: 'Heure souhaitée', waNote: 'Note',
      waEnd: 'Merci de me confirmer le total et l’heure.', waPlain: 'Bonjour FLOX Burger, '
    },
    en: {
      skip: 'Skip to the menu', demo: 'Website proposal made by Go Star for FLOX Burger — unofficial preview', demoClose: 'Close banner',
      myBag: 'My bag', fact1: 'Smash burgers · Guéliz', fact2: '4.7 on Google · 306 reviews', fact3: 'Non-stop service, 11 am – 11 pm', order: 'Order',
      planchaT: 'The griddle', planchaP: 'Pick, we smash. The bag goes out on WhatsApp and the team confirms the total and the time.',
      planchaNote: 'Menu collected online and may change. Prices are confirmed by message.',
      idle: 'Tap “Smash”: the ball of beef goes under the spatula, then into the bag.', smashBtn: 'Smash', addBtn: 'Add', lastSmash: 'On the griddle', inBag: 'In the bag',
      bagT: 'The bag', bagSub: 'Foil + kraft paper, just like at the counter.', bagEmpty: 'The bag is empty. Head to the griddle.',
      mode: 'How?', mPlace: 'Eat in', mTake: 'Takeaway', mDeliv: 'Delivery', addr: 'Delivery address', addrPh: 'Street, building, landmark…',
      glovoHint: 'FLOX is also on Marrakech delivery apps.', name: 'First name', slot: 'Preferred time', note: 'Note', optional: '(optional)',
      notePh: 'No onions, sauce on the side…', send: 'Send the order on WhatsApp',
      sendHint: 'Nothing is paid online. The message opens in WhatsApp and FLOX confirms the total.',
      sendHintClosed: 'FLOX is closed right now: your message will be read when they reopen at 11 am.',
      trayAlt: 'Double smash burger with cheddar and pickles, brioche bun', trayCap: 'Illustrative photo',
      plateauT: 'What lands on the tray', t1: 'Patties are smashed on the griddle, in the open kitchen, right in front of you.', t2: 'Brioche bun, house FLOX sauce, homemade fries.', t3: 'At the stove, a cook trained at the École Ferrandi in Paris.',
      avisT: 'What people say', avisScore: 'on Google, 306 reviews', avisSrc: 'Google review, translated from French',
      mapNote: 'Schematic map, not to scale', venirT: 'Find us', hoursAria: 'Opening hours', route: 'Directions in Maps', routeShort: 'Directions',
      traiteur: 'Catering and events:', footDemo: 'Unofficial mock-up made by Go Star. Photo: Unsplash.', mbarAria: 'Quick actions',
      open: 'Open · non-stop until 11 pm', closed: 'Closed · griddle back on at 11 am',
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      asap: 'As soon as possible', today: 'today', tomorrow: 'tomorrow', passed: 'past',
      added: ' is in the bag', errEmpty: 'Add at least one item from the griddle.', errName: 'Please enter your first name.', errAddr: 'Please enter the delivery address.',
      dec: 'Remove one', inc: 'Add one',
      waHello: 'Bonjour FLOX Burger,', waOrder: 'Je voudrais commander :', waMode: 'Mode', waAddr: 'Adresse', waName: 'Prénom', waSlot: 'Heure souhaitée', waNote: 'Note',
      waEnd: 'Merci de me confirmer le total et l’heure.', waPlain: 'Hello FLOX Burger, '
    }
  };
  var MODE_FR = { place: 'Sur place', emporter: 'À emporter', livraison: 'Livraison' };

  /* ---------- stockage (facultatif) ---------- */
  function sget(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function sset(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var lang = sget('flox-lang') === 'en' ? 'en' : 'fr';
  var bag = {};
  try { bag = JSON.parse(sget('flox-bag') || '{}') || {}; } catch (e) { bag = {}; }
  Object.keys(bag).forEach(function (k) { if (!BYID[k] || !(bag[k] > 0)) delete bag[k]; });

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function t(k) { return T[lang][k]; }
  function itemName(it) { return lang === 'en' && it.nen ? it.nen : it.n; }

  /* ---------- heure de Marrakech ---------- */
  // ?heure=23:30 (et ?jour=0-6) pour simuler, utile en test.
  function marrakechNow() {
    var q = new URLSearchParams(location.search);
    var parts = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', weekday: 'short', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
    var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday);
    var mins = (+parts.hour % 24) * 60 + (+parts.minute);
    var h = q.get('heure');
    if (h && /^\d{1,2}:\d{2}$/.test(h)) { var s = h.split(':'); mins = (+s[0]) * 60 + (+s[1]); }
    if (q.get('jour') && /^[0-6]$/.test(q.get('jour'))) day = +q.get('jour');
    return { day: day, mins: mins };
  }
  function isOpen(n) { return n.mins >= OPEN && n.mins < CLOSE; }
  function hhmm(m) { return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }

  /* ---------- rendu ---------- */
  function renderMenu() {
    var html = '';
    MENU.forEach(function (g) {
      html += '<section class="grp" aria-labelledby="g-' + g.id + '"><h3 class="grp__t" id="g-' + g.id + '">' + g[lang] + '</h3>';
      g.items.forEach(function (it) {
        var q = bag[it.id] || 0;
        html += '<div class="item"><div><p class="item__n">' + itemName(it) +
          (q ? '<span class="item__q">× ' + q + '</span>' : '') + '</p><p class="item__d">' + it[lang] + '</p></div>' +
          '<button type="button" class="add" data-add="' + it.id + '" aria-label="' + (it.smash ? t('smashBtn') : t('addBtn')) + ' : ' + itemName(it) + '">' +
          (it.smash ? t('smashBtn') : t('addBtn')) + ' <i aria-hidden="true">+</i></button></div>';
      });
      html += '</section>';
    });
    $('#menu').innerHTML = html;
  }

  function count() { return Object.keys(bag).reduce(function (s, k) { return s + bag[k]; }, 0); }

  function renderBag() {
    var ids = Object.keys(bag);
    $('#bagEmpty').hidden = ids.length > 0;
    $('#bagList').innerHTML = ids.map(function (id) {
      var it = BYID[id];
      return '<li><span class="bag__n">' + itemName(it) + '</span><span class="qty">' +
        '<button type="button" data-dec="' + id + '" aria-label="' + t('dec') + ' : ' + itemName(it) + '">−</button>' +
        '<output aria-live="polite">' + bag[id] + '</output>' +
        '<button type="button" data-inc="' + id + '" aria-label="' + t('inc') + ' : ' + itemName(it) + '">+</button></span></li>';
    }).join('');
    var c = count();
    $$('.js-count').forEach(function (el) { el.textContent = c; });
    sset('flox-bag', JSON.stringify(bag));
  }

  function renderReviews() {
    $('#tags').innerHTML = REVIEWS.map(function (r) {
      return '<li class="tag"><blockquote lang="' + (lang === 'en' ? 'en' : 'fr') + '">' + r[lang] + '</blockquote><footer>' + r.a +
        ' <small style="font:400 12px var(--sans);color:#4a3520">· ' + t('avisSrc') + '</small></footer></li>';
    }).join('');
  }

  function renderHours(n) {
    var order = [1, 2, 3, 4, 5, 6, 0];
    $('#hours').innerHTML = order.map(function (d) {
      return '<tr' + (d === n.day ? ' class="today"' : '') + '><td>' + t('days')[d] + '</td><td>11:00 – 23:00</td></tr>';
    }).join('');
  }

  function renderSlots(n) {
    var sel = $('#slot'), prev = sel.value, opts = [];
    var open = isOpen(n);
    if (open) opts.push('<option value="asap">' + t('asap') + '</option>');
    var tomorrow = n.mins >= CLOSE || (n.mins > LAST_SLOT);
    for (var m = OPEN; m <= LAST_SLOT; m += 30) {
      var past = !tomorrow && m <= n.mins;
      var label = hhmm(m) + (tomorrow ? ' (' + t('tomorrow') + ')' : '');
      opts.push('<option value="' + hhmm(m) + (tomorrow ? '|d' : '') + '"' + (past ? ' disabled' : '') + '>' + label + (past ? ' — ' + t('passed') : '') + '</option>');
    }
    sel.innerHTML = opts.join('');
    if (prev && sel.querySelector('option[value="' + prev + '"]:not([disabled])')) sel.value = prev;
    else { var f = sel.querySelector('option:not([disabled])'); if (f) sel.value = f.value; }
  }

  function renderState() {
    var n = marrakechNow(), open = isOpen(n);
    var v = $('#vinyl');
    $('.js-state', v).textContent = open ? t('open') : t('closed');
    v.classList.toggle('is-closed', !open);
    $('#sendHint').textContent = open ? t('sendHint') : t('sendHintClosed');
    renderHours(n);
    renderSlots(n);
  }

  function applyLang() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(function (el) { var v = t(el.getAttribute('data-i18n')); if (v) el.textContent = v; });
    $$('[data-i18n-ph]').forEach(function (el) { el.placeholder = t(el.getAttribute('data-i18n-ph')); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-alt]').forEach(function (el) { el.alt = t(el.getAttribute('data-i18n-alt')); });
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    $$('.js-wa-plain').forEach(function (a) { a.href = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(t('waPlain')); });
    var last = $('.js-last'); if (last.dataset.id) last.textContent = itemName(BYID[last.dataset.id]);
    renderMenu(); renderBag(); renderReviews(); renderState();
  }

  /* ---------- l'interaction « smash » ---------- */
  var stage = $('#stage'), hideT;
  var mobile = window.matchMedia('(max-width: 1023px)');
  function smash(it) {
    var idle = $('.stage__idle'); if (idle) idle.style.display = 'none';
    var last = $('.js-last'); last.dataset.id = it.id; last.textContent = itemName(it);
    var ball = $('.stage__ball'), spat = $('.stage__spat'), patty = $('.stage__patty');
    if (mobile.matches) { stage.classList.add('show'); clearTimeout(hideT); hideT = setTimeout(function () { stage.classList.remove('show'); }, reduce ? 1400 : 1700); }
    if (reduce || !ball.animate) {
      patty.style.opacity = 1; patty.style.fill = '#B8743A'; ball.style.opacity = 0;
      return;
    }
    [ball, spat, patty].forEach(function (el) { el.getAnimations && el.getAnimations().forEach(function (a) { a.cancel(); }); });
    if (it.smash) {
      ball.animate([{ opacity: 0, transform: 'translateY(-26px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 120, fill: 'forwards' });
      spat.animate([
        { opacity: 0, transform: 'translateY(0)' }, { opacity: 1, transform: 'translateY(0)', offset: .2 },
        { opacity: 1, transform: 'translateY(' + (mobile.matches ? 66 : 112) + 'px)', offset: .5 },
        { opacity: 1, transform: 'translateY(' + (mobile.matches ? 66 : 112) + 'px)', offset: .62 },
        { opacity: 0, transform: 'translateY(0)' }
      ], { duration: 560, delay: 60, easing: 'cubic-bezier(.5,0,.2,1)' });
      ball.animate([{ opacity: 1, transform: 'scale(1,1)' }, { opacity: 0, transform: 'scale(1.6,.3)' }], { duration: 110, delay: 300, fill: 'forwards' });
      patty.animate([
        { opacity: 0, transform: 'scale(.55,.6)', fill: '#7a3f24' },
        { opacity: 1, transform: 'scale(1,1)', fill: '#8a4826', offset: .25 },
        { opacity: 1, transform: 'scale(1,1)', fill: '#B8743A', offset: .7 },
        { opacity: 0, transform: 'translateX(160px) scale(.6)', fill: '#B8743A' }
      ], { duration: 900, delay: 330, easing: 'ease-out', fill: 'forwards' });
    } else {
      patty.animate([{ opacity: 0 }], { duration: 1, fill: 'forwards' });
      ball.animate([
        { opacity: 0, transform: 'translateY(-30px)', background: '#C49A6C' },
        { opacity: 1, transform: 'translateY(0)', background: '#C49A6C', offset: .4 },
        { opacity: 0, transform: 'translateX(140px) scale(.5)', background: '#C49A6C' }
      ], { duration: 700, easing: 'ease-out', fill: 'forwards' });
    }
  }

  var toastT;
  function toast(msg) {
    var el = $('#toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('show'); }, 1600);
  }

  /* ---------- événements ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-add],[data-inc],[data-dec],[data-lang]');
    if (!b) return;
    if (b.dataset.lang) { lang = b.dataset.lang; sset('flox-lang', lang); applyLang(); return; }
    var id = b.dataset.add || b.dataset.inc || b.dataset.dec;
    if (b.dataset.dec) { bag[id] = (bag[id] || 0) - 1; if (bag[id] <= 0) delete bag[id]; }
    else { bag[id] = (bag[id] || 0) + 1; }
    renderBag();
    if (b.dataset.add) {
      var y = window.scrollY; renderMenu(); window.scrollTo(0, y);
      var again = document.querySelector('[data-add="' + id + '"]'); if (again) again.focus({ preventScroll: true });
      smash(BYID[id]);
      if (!mobile.matches) toast(itemName(BYID[id]) + t('added'));
      $$('.bagbtn').forEach(function (x) { x.classList.remove('bump'); void x.offsetWidth; x.classList.add('bump'); });
    } else { renderMenu(); }
  });

  $$('input[name="mode"]').forEach(function (r) {
    r.addEventListener('change', function () { $('#addrField').hidden = $('input[name="mode"]:checked').value !== 'livraison'; });
  });

  function buildMessage() {
    var mode = $('input[name="mode"]:checked').value;
    var slot = $('#slot').value;
    var slotTxt = slot === 'asap' ? 'Dès que possible' : slot.replace('|d', ' (demain)');
    var lines = [T.fr.waHello, '', T.fr.waOrder];
    Object.keys(bag).forEach(function (id) { lines.push('- ' + bag[id] + ' × ' + BYID[id].n); });
    lines.push('');
    lines.push(T.fr.waMode + ' : ' + MODE_FR[mode]);
    if (mode === 'livraison') lines.push(T.fr.waAddr + ' : ' + $('#addr').value.trim());
    lines.push(T.fr.waName + ' : ' + $('#name').value.trim());
    lines.push(T.fr.waSlot + ' : ' + slotTxt);
    if ($('#note').value.trim()) lines.push(T.fr.waNote + ' : ' + $('#note').value.trim());
    if (lang === 'en') lines.push('Client anglophone (English speaker)');
    lines.push('');
    lines.push(T.fr.waEnd);
    return lines.join('\n');
  }
  window.floxBuildWaUrl = function () { return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(buildMessage()); };

  $('#orderForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var err = $('#formErr'), msg = '';
    if (!count()) msg = t('errEmpty');
    else if (!$('#name').value.trim()) { msg = t('errName'); $('#name').focus(); }
    else if ($('input[name="mode"]:checked').value === 'livraison' && !$('#addr').value.trim()) { msg = t('errAddr'); $('#addr').focus(); }
    err.textContent = msg;
    if (msg) return;
    window.open(window.floxBuildWaUrl(), '_blank', 'noopener');
  });

  /* bandeau démo */
  $('#demoClose').addEventListener('click', function () { $('#demo').remove(); });

  /* néon : une seule ondulation d'allumage */
  if (!reduce) (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { $('.neon').classList.add('flicker'); });

  applyLang();
  setInterval(renderState, 60000);
})();
