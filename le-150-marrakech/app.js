/* Le 150 — le panneau-menu, le ticket WhatsApp, le rideau (Africa/Casablanca), FR/EN */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var WA = "212665693772";
  var TZ = "Africa/Casablanca";
  var OPEN_MIN = 11 * 60, CLOSE_MIN = 23 * 60;

  /* ------------------------------------------------------------------
     La carte — relevée sur le panneau du comptoir (photos clients,
     Restaurant Guru, 2026). p: null = prix non lisible -> pas affiché.
     ------------------------------------------------------------------ */
  var MENU = [
    { id: "pizzas", name: { fr: "Pizzas", en: "Pizzas" },
      sub: { fr: "Cuites au feu de bois, dans le four en briques.", en: "Baked in the wood-fired brick oven." },
      groups: [
        { label: { fr: "Sauce tomate", en: "Tomato base" }, items: [
          { id: "pz-marg", n: "Margherita", p: 40, t: ["veg"] },
          { id: "pz-veg", n: { fr: "Végétarienne", en: "Vegetarian" }, p: 50, t: ["veg"] },
          { id: "pz-meat", n: "Meat Lover's", p: 60 },
          { id: "pz-tuna", n: { fr: "Thon & oignon", en: "Tuna & onion" }, p: 60 },
          { id: "pz-pollo", n: "Pollo", p: 60 },
          { id: "pz-reine", n: "Reine", d: { fr: "Jambon de dinde, champignons", en: "Turkey ham, mushrooms" }, p: 60 },
          { id: "pz-calz", n: "Calzone", p: 60 },
          { id: "pz-4f", n: "Quattro Formaggi", p: 60, t: ["veg"] },
          { id: "pz-4s", n: "Quattro Stagioni", d: { fr: "Artichauts, champignons, jambon de dinde, olives", en: "Artichokes, mushrooms, turkey ham, olives" }, p: 60 },
          { id: "pz-napoli", n: "Napoli", d: { fr: "Anchois, câpres", en: "Anchovies, capers" }, p: 70 },
          { id: "pz-pepp", n: "Pepperoni", p: 70 }
        ] },
        { label: { fr: "Base blanche", en: "White base" }, items: [
          { id: "pzb-4f", n: "Quattro Formaggi", cn: { fr: "Pizza Quattro Formaggi, base blanche", en: "Pizza Quattro Formaggi, white base" }, p: 60, t: ["veg"] },
          { id: "pzb-bianca", n: "Bianca", cn: { fr: "Pizza Bianca, base blanche", en: "Pizza Bianca, white base" }, d: { fr: "Jambon de dinde, champignons", en: "Turkey ham, mushrooms" }, p: 50 },
          { id: "pzb-salmon", n: { fr: "Saumon", en: "Salmon" }, cn: { fr: "Pizza Saumon, base blanche", en: "Pizza Salmon, white base" }, p: 70 }
        ] }
      ] },
    { id: "pasta", name: { fr: "Pasta", en: "Pasta" },
      sub: { fr: "Choisissez vos pâtes, puis la sauce.", en: "Pick your pasta, then your sauce." },
      pasta: true,
      groups: [{ items: [
        { id: "pa-napo", n: "Napolitaine", p: 50, t: ["veg"] },
        { id: "pa-arra", n: "Arrabbiata", p: 50, t: ["veg"] },
        { id: "pa-bolo", n: "Bolognaise", p: 60 },
        { id: "pa-carbo", n: "Carbonara", d: { fr: "Jambon de dinde, champignons", en: "Turkey ham, mushrooms" }, p: 60 },
        { id: "pa-4f", n: "Quattro Formaggi", p: 60, t: ["veg"] },
        { id: "pa-pollo", n: { fr: "Poulet & champignons", en: "Chicken & mushroom" }, p: 60 },
        { id: "pa-mare", n: "Frutti di Mare", p: 70 }
      ] }] },
    { id: "tacos", name: { fr: "French tacos", en: "French tacos" },
      sub: { fr: "Servis avec des frites.", en: "Served with fries." },
      groups: [{ items: [
        { id: "ta-chick", n: { fr: "Poulet", en: "Chicken" }, p: 40 },
        { id: "ta-beef", n: { fr: "Bœuf", en: "Beef" }, p: 40 },
        { id: "ta-nug", n: "Nuggets", p: 40 },
        { id: "ta-cordon", n: "Cordon bleu", p: 50 },
        { id: "ta-mixed", n: { fr: "Mixte", en: "Mixed" }, d: { fr: "Bœuf, poulet, nuggets", en: "Beef, chicken, nuggets" }, p: null },
        { id: "ta-150", n: "Le 150", d: { fr: "Bœuf, poulet, jambon de dinde", en: "Beef, chicken, turkey ham" }, p: 50, t: ["sig"] }
      ] }] },
    { id: "burgers", name: { fr: "Burgers", en: "Burgers" },
      sub: { fr: "Servis avec des frites.", en: "Served with fries." },
      groups: [
        { label: { fr: "Bœuf", en: "Beef" }, items: [
          { id: "bb-simple", n: "Simple", p: 35 },
          { id: "bb-cheese", n: "Classic cheese", p: 40 },
          { id: "bb-egg", n: "Egg", p: 50 },
          { id: "bb-smoky", n: "Smoky", p: 55 },
          { id: "bb-double", n: "Double", p: 60 }
        ] },
        { label: { fr: "Poulet", en: "Chicken" }, items: [
          { id: "bc-simple", n: { fr: "Poulet simple", en: "Chicken simple" }, p: 35 },
          { id: "bc-cheese", n: "Chicken & cheese", p: 40 },
          { id: "bc-double", n: "Double chicken & cheese", p: 50 },
          { id: "bc-150", n: "Le 150", d: { fr: "Poulet, bœuf, jambon de dinde", en: "Chicken, beef, turkey ham" }, p: 60, t: ["sig"] }
        ] }
      ] },
    { id: "veggie", name: { fr: "Falafel time", en: "Falafel time" },
      sub: { fr: "Le coin végétarien. Servi avec des frites.", en: "The vegetarian corner. Served with fries." },
      groups: [{ items: [
        { id: "fa-sand", n: { fr: "Sandwich falafel", en: "Falafel sandwich" }, p: 35, t: ["veg"] },
        { id: "fa-burger", n: "Veggie burger", p: 35, t: ["veg"] },
        { id: "fa-tacos", n: "Veggie tacos", p: 40, t: ["veg"] },
        { id: "fa-8", n: { fr: "Falafels, 8 pièces", en: "Falafel, 8 pieces" }, p: 40, t: ["veg"] }
      ] }] },
    { id: "paninis", name: { fr: "Paninis", en: "Paninis" },
      sub: { fr: "Servis avec des frites.", en: "Served with fries." },
      groups: [{ items: [
        { id: "pn-3f", n: "3 fromages", p: 30, t: ["veg"] },
        { id: "pn-tuna", n: { fr: "Thon", en: "Tuna" }, p: 30 },
        { id: "pn-chick", n: { fr: "Poulet", en: "Chicken" }, p: 30 },
        { id: "pn-mixed", n: { fr: "Mixte", en: "Mixed" }, d: { fr: "Bœuf & poulet", en: "Beef & chicken" }, p: 35 }
      ] }] },
    { id: "sandwichs", name: { fr: "Sandwichs", en: "Sandwiches" },
      sub: { fr: "Les classiques, servis avec des frites.", en: "The classics, served with fries." },
      groups: [{ items: [
        { id: "sw-tuna", n: { fr: "Thon", en: "Tuna" }, p: 30 },
        { id: "sw-chick", n: { fr: "Poulet", en: "Chicken" }, p: 35 },
        { id: "sw-beef", n: { fr: "Viande hachée", en: "Minced beef" }, p: 35 },
        { id: "sw-mixed", n: { fr: "Mixte", en: "Mixed" }, d: { fr: "Poulet & viande hachée", en: "Chicken & minced beef" }, p: 40 }
      ] }] },
    { id: "sides", name: { fr: "À côté", en: "Sides" },
      sub: { fr: "Frites et nuggets.", en: "Fries and nuggets." },
      groups: [{ items: [
        { id: "sd-box", n: "Chicken box", d: { fr: "Nuggets + frites", en: "Nuggets + fries" }, p: 40 },
        { id: "sd-fm", n: { fr: "Frites, moyenne", en: "Fries, medium" }, p: 10, t: ["veg"] },
        { id: "sd-fl", n: { fr: "Frites, grande", en: "Fries, large" }, p: 20, t: ["veg"] }
      ] }] },
    { id: "drinks", name: { fr: "Boissons", en: "Drinks" },
      sub: { fr: "Jus frais, sodas, eau.", en: "Fresh juice, sodas, water." },
      groups: [
        { label: { fr: "Jus frais", en: "Fresh juice" }, items: [
          { id: "dj-orange", n: { fr: "Orange", en: "Orange" }, cn: { fr: "Jus d'orange", en: "Orange juice" }, p: 20 },
          { id: "dj-lemon", n: { fr: "Citron", en: "Lemon" }, cn: { fr: "Jus de citron", en: "Lemon juice" }, p: 20 },
          { id: "dj-mojito", n: "Virgin mojito", p: 20 },
          { id: "dj-beet", n: { fr: "Betterave", en: "Beetroot" }, cn: { fr: "Jus de betterave", en: "Beetroot juice" }, p: 20 },
          { id: "dj-cucu", n: { fr: "Concombre", en: "Cucumber" }, cn: { fr: "Jus de concombre", en: "Cucumber juice" }, p: 20 }
        ] },
        { label: { fr: "Sodas & eau", en: "Sodas & water" }, items: [
          { id: "ds-soda", n: "Soda", p: 15 },
          { id: "ds-tea", n: { fr: "Thé glacé", en: "Iced tea" }, p: 15 },
          { id: "dw-05", n: { fr: "Eau plate 0,5 L", en: "Still water 0.5 L" }, p: 5 },
          { id: "dw-15", n: { fr: "Eau plate 1,5 L", en: "Still water 1.5 L" }, p: 10 },
          { id: "dg-05", n: { fr: "Eau gazeuse 0,5 L", en: "Sparkling water 0.5 L" }, p: 10 },
          { id: "dg-1", n: { fr: "Eau gazeuse 1 L", en: "Sparkling water 1 L" }, p: 15 }
        ] }
      ] }
  ];

  /* Les plats qui reviennent dans les avis Google (pizza au feu de bois, french tacos,
     falafels, veggie tacos, frites fraîches) — cf. info.json, points_forts_d_apres_les_avis */
  var FAV = [
    { id: "pz-marg", n: "Margherita", d: { fr: "Pizza au feu de bois", en: "Wood-fired pizza" } },
    { id: "ta-chick", n: { fr: "French taco poulet", en: "Chicken French taco" }, d: { fr: "Servi avec des frites", en: "Served with fries" } },
    { id: "ta-beef", n: { fr: "French taco bœuf", en: "Beef French taco" }, d: { fr: "Servi avec des frites", en: "Served with fries" } },
    { id: "fa-8", n: { fr: "Falafels, 8 pièces", en: "Falafel, 8 pieces" }, d: { fr: "Avec des frites", en: "With fries" } },
    { id: "fa-tacos", n: "Veggie tacos", d: { fr: "Le coin végé, avec des frites", en: "Veggie corner, with fries" } },
    { id: "sd-fl", n: { fr: "Frites, grande", en: "Fries, large" }, d: { fr: "Vraies pommes de terre", en: "Freshly cut potatoes" } }
  ];

  var PASTAS = [
    { v: "rigatoni", fr: "Rigatoni", en: "Rigatoni" },
    { v: "spaghetti", fr: "Spaghetti", en: "Spaghetti" },
    { v: "tagliatelle", fr: "Tagliatelle", en: "Tagliatelle" }
  ];

  var REVIEWS = {
    fr: [
      { q: "Service rapide et sympa, délicieux falafels et veggie tacos.", a: "Julie L.", w: "il y a 3 mois" },
      { q: "L’hygiène est irréprochable et cela se ressent dès l’arrivée.", a: "Najoi K.", w: "il y a 3 mois" },
      { q: "Une belle adresse sur le chemin des souks. À déguster sur place ou à emporter", a: "Emmanuel B.", w: "il y a 11 mois" }
    ],
    en: [
      { q: "Fantastic wood fired pizza, the owner was so kind and friendly.", a: "Elliot H.", w: "2 months ago" },
      { q: "The falafel are super fresh and delicious.", a: "Antonia G.", w: "2 months ago" },
      { q: "…honestly some of the best street food we had on the whole trip.", a: "Ricardo R.", w: "2 months ago" }
    ]
  };

  /* ------------------------------------------------------------------ i18n */
  var T = {
    fr: {
      skip: "Aller à la carte",
      demo: "Proposition de site réalisée par Go Star pour Le 150 — aperçu non officiel",
      demoShort: "Proposition Go Star pour Le 150 — aperçu non officiel",
      demoClose: "Fermer le bandeau", brandAria: "Le 150, retour en haut",
      h1: "Le 150 — pizza au feu de bois, pasta et fast food, médina de Marrakech",
      stub: "Ticket", kicker: "Pizza · Pasta · Fast food",
      ratingNum: "4,9", plaqueOn: "sur Google", plaqueCount: "1 320 avis",
      plaqueAria: "4,9 sur 5 sur Google, 1 320 avis",
      plaqueAriaLink: "4,9 sur 5 sur Google, 1 320 avis — lire les avis sur Google Maps",
      catsAria: "Catégories de la carte",
      boardHint: "Touchez un plat pour l'ajouter au ticket.",
      boardNote: "Prix en dirhams, relevés sur le panneau du comptoir.",
      favName: "Favoris", favTitle: "Les favoris",
      favSub: "Les plats qui reviennent dans les avis Google.",
      rideauUp: "Lever le rideau et voir la carte",
      close: "fermer", ticketClose: "Fermer le ticket",
      tkLine: "Pizza · Pasta · Fast food", tkAddr: "Rte Sidi Abdelaziz · Marrakech",
      ticketTitle: "Votre commande", colQty: "Qté", colItem: "Article",
      ticketEmpty: "Rien pour l'instant. Touchez un plat sur le panneau : il s'imprime ici.",
      total: "Total", modeLegend: "Comment ?", modePlace: "Sur place", modeAway: "À emporter", modeDelivery: "Livraison",
      nameLabel: "Prénom", addrLabel: "Riad ou adresse", noteLabel: "Précision", optional: "(facultatif)",
      notePh: "Sans oignon, sauce à part…",
      send: "Envoyer sur WhatsApp",
      fine: "Rien n'est payé en ligne : la commande s'ouvre dans WhatsApp et Le 150 vous confirme le délai.",
      fourAlt: "Pizza qui cuit au milieu des flammes, dans un four à bois",
      fourT1: "Feu de bois.", fourT2: "Four en briques.", fourT3: "Devant vous.",
      fourK1: "Le four", fourD1: "Les pizzas cuisent à la flamme dans le four en briques, côté ruelle, sous vos yeux.",
      fourK2: "Les frites", fourD2: "Elles sont coupées dans de vraies pommes de terre, et arrivent avec les tacos, les burgers, les paninis et les sandwichs.",
      fourK3: "Les falafels", fourD3: "Frais, recette maison : en sandwich, en veggie burger, en veggie tacos ou à l'assiette.",
      ruelleTitle: "La ruelle",
      ruelleLede: "Le comptoir donne sur la route Sidi Abdelaziz, dans la médina, à deux minutes à pied du musée Dar El Bacha, sur le chemin des souks. Quelques tables dehors, le reste à emporter.",
      directions: "Itinéraire dans Google Maps", call: "Appeler",
      planTitle: "Plan : du musée Dar El Bacha au comptoir du 150",
      planDesc: "Le comptoir est sur la route Sidi Abdelaziz, à deux minutes à pied du musée Dar El Bacha.",
      planStreet: "ROUTE SIDI ABDELAZIZ", planMuseum: "MUSÉE DAR EL BACHA", planWalk: "2 min à pied", planSouks: "vers les souks →",
      planCap: "Plan schématique, pas à l'échelle.",
      hoursTitle: "Horaires", hoursCaption: "Horaires d'ouverture, heure de Marrakech",
      servT: "Service", servD: "Sur place, à emporter, livraison dans le quartier",
      payT: "Paiement", payD: "Espèces, Visa, Mastercard, American Express",
      langT: "On parle", langD: "Français, anglais, darija",
      avisTitle: "Ils en parlent",
      footAddr: "Rte Sidi Abdelaziz, médina", footHours: "Tous les jours<br>11 h – 23 h",
      footDemo: "Aperçu non officiel réalisé par Go Star. Les informations viennent de Google Maps, du panneau affiché au comptoir et des avis clients ; les photos sont des photos d'illustration.",
      dockAria: "Actions rapides", dockCall: "Appeler", dockMap: "Plan",
      /* dynamiques */
      days: ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"],
      today: "aujourd'hui", hoursRange: "11 h – 23 h",
      stOpen: "Ouvert · jusqu'à 23 h", stSoon: "Ferme bientôt · 23 h", stBefore: "Fermé · ouvre à 11 h", stAfter: "Fermé · ouvre demain à 11 h",
      clock: function (t) { return "Il est " + t + " à Marrakech"; },
      rideauSub: function (t) { return "Il est " + t + " à Marrakech. Vous pouvez déjà regarder la carte et préparer votre ticket : le message sera lu à l'ouverture."; },
      ticketTime: function (d, t) { return d + " · " + t; },
      closedNote: "Le 150 est fermé en ce moment : votre message sera lu à l'ouverture, à 11 h.",
      add: function (n, p) { return "Ajouter " + n + (p ? ", " + p : "") + " au ticket"; },
      added: function (n, c, s) { return "Ajouté : " + n + ". Ticket : " + c + (c > 1 ? " articles" : " article") + (s ? ", " + s : "") + "."; },
      priceNone: "prix au comptoir",
      unpriced: function (k) { return "+ " + k + (k > 1 ? " articles" : " article") + " au prix confirmé par Le 150"; },
      less: "Retirer un", more: "Ajouter un",
      pastaLabel: "Vos pâtes :", nextCat: "Ensuite",
      slipSum: function (n, tot) { return n + (n > 1 ? " articles" : " article") + (tot ? " · " + tot : ""); },
      slipOpen: "Voir le ticket",
      moreUp: function (k) { return k + (k > 1 ? " lignes plus haut" : " ligne plus haut"); },
      moreDown: function (k) { return k + (k > 1 ? " lignes plus bas" : " ligne plus bas"); },
      stubAria: function (n) { return n ? "Voir le ticket, " + n + (n > 1 ? " articles" : " article") : "Ticket vide"; },
      tags: { veg: "Végé", sig: "Maison" },
      errEmpty: "Ajoutez au moins un plat.", errName: "Indiquez votre prénom.", errAddr: "Indiquez le riad ou l'adresse de livraison.",
      msg: {
        hello: "Bonjour Le 150 ! Je voudrais commander :", total: "Total", priceTbc: "prix à confirmer",
        place: "Sur place", away: "À emporter", delivery: "Livraison", addr: "Adresse", name: "Prénom", note: "Précision", bye: "Merci !"
      },
      waHello: "Bonjour Le 150 !",
      title: "Le 150 — Pizza au feu de bois, pasta & fast food, médina de Marrakech",
      desc: "Le 150, comptoir de la médina de Marrakech près du musée Dar El Bacha : pizzas au feu de bois, pâtes, french tacos, burgers, falafels. Ouvert tous les jours de 11 h à 23 h. Commande sur WhatsApp."
    },
    en: {
      skip: "Skip to the menu",
      demo: "Website proposal made by Go Star for Le 150 — unofficial preview",
      demoShort: "Go Star proposal for Le 150 — unofficial preview",
      demoClose: "Close banner", brandAria: "Le 150, back to top",
      h1: "Le 150 — wood-fired pizza, pasta and fast food, Marrakech medina",
      stub: "Ticket", kicker: "Pizza · Pasta · Fast food",
      ratingNum: "4.9", plaqueOn: "on Google", plaqueCount: "1,320 reviews",
      plaqueAria: "4.9 out of 5 on Google, 1,320 reviews",
      plaqueAriaLink: "4.9 out of 5 on Google, 1,320 reviews — read them on Google Maps",
      catsAria: "Menu categories",
      boardHint: "Tap a dish to add it to your ticket.",
      boardNote: "Prices in Moroccan dirhams, as on the counter board.",
      favName: "Favourites", favTitle: "Favourites",
      favSub: "The dishes reviewers keep mentioning on Google.",
      rideauUp: "Lift the shutter and see the menu",
      close: "close", ticketClose: "Close ticket",
      tkLine: "Pizza · Pasta · Fast food", tkAddr: "Rte Sidi Abdelaziz · Marrakech",
      ticketTitle: "Your order", colQty: "Qty", colItem: "Item",
      ticketEmpty: "Nothing yet. Tap a dish on the board and it prints here.",
      total: "Total", modeLegend: "How?", modePlace: "Eat in", modeAway: "Take away", modeDelivery: "Delivery",
      nameLabel: "First name", addrLabel: "Riad or address", noteLabel: "Anything to add", optional: "(optional)",
      notePh: "No onion, sauce on the side…",
      send: "Send on WhatsApp",
      fine: "Nothing is paid online: the order opens in WhatsApp and Le 150 confirms the timing.",
      fourAlt: "Pizza baking among the flames of a wood-fired oven",
      fourT1: "Wood fire.", fourT2: "Brick oven.", fourT3: "Right in front of you.",
      fourK1: "The oven", fourD1: "Pizzas bake in the flames of the brick oven, facing the alley, right before your eyes.",
      fourK2: "The fries", fourD2: "Cut from real potatoes, and served with the tacos, burgers, paninis and sandwiches.",
      fourK3: "The falafel", fourD3: "Fresh, house recipe: in a sandwich, a veggie burger, veggie tacos or on their own.",
      ruelleTitle: "The alley",
      ruelleLede: "The counter opens onto Route Sidi Abdelaziz in the medina, a two-minute walk from the Dar El Bacha museum, on the way to the souks. A few tables outside, the rest to take away.",
      directions: "Directions in Google Maps", call: "Call",
      planTitle: "Map: from the Dar El Bacha museum to Le 150",
      planDesc: "The counter is on Route Sidi Abdelaziz, a two-minute walk from the Dar El Bacha museum.",
      planStreet: "ROUTE SIDI ABDELAZIZ", planMuseum: "DAR EL BACHA MUSEUM", planWalk: "2-minute walk", planSouks: "to the souks →",
      planCap: "Sketch map, not to scale.",
      hoursTitle: "Opening hours", hoursCaption: "Opening hours, Marrakech time",
      servT: "Service", servD: "Eat in, take away, delivery nearby",
      payT: "Payment", payD: "Cash, Visa, Mastercard, American Express",
      langT: "We speak", langD: "French, English, Darija",
      avisTitle: "What people say",
      footAddr: "Rte Sidi Abdelaziz, medina", footHours: "Every day<br>11am – 11pm",
      footDemo: "Unofficial preview made by Go Star. Information comes from Google Maps, the counter board and customer reviews; photos are illustrative.",
      dockAria: "Quick actions", dockCall: "Call", dockMap: "Map",
      days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      today: "today", hoursRange: "11am – 11pm",
      stOpen: "Open · until 11pm", stSoon: "Closing soon · 11pm", stBefore: "Closed · opens at 11am", stAfter: "Closed · opens tomorrow at 11am",
      clock: function (t) { return "It's " + t + " in Marrakech"; },
      rideauSub: function (t) { return "It's " + t + " in Marrakech. You can already browse the menu and fill your ticket: the message will be read when we open."; },
      ticketTime: function (d, t) { return d + " · " + t; },
      closedNote: "Le 150 is closed right now: your message will be read when it opens at 11am.",
      add: function (n, p) { return "Add " + n + (p ? ", " + p : "") + " to the ticket"; },
      added: function (n, c, s) { return "Added: " + n + ". Ticket: " + c + (c > 1 ? " items" : " item") + (s ? ", " + s : "") + "."; },
      priceNone: "price at the counter",
      unpriced: function (k) { return "+ " + k + (k > 1 ? " items" : " item") + " priced by Le 150"; },
      less: "Remove one", more: "Add one",
      pastaLabel: "Your pasta:", nextCat: "Next",
      slipSum: function (n, tot) { return n + (n > 1 ? " items" : " item") + (tot ? " · " + tot : ""); },
      slipOpen: "See ticket",
      moreUp: function (k) { return k + (k > 1 ? " more lines above" : " more line above"); },
      moreDown: function (k) { return k + (k > 1 ? " more lines below" : " more line below"); },
      stubAria: function (n) { return n ? "See the ticket, " + n + (n > 1 ? " items" : " item") : "Empty ticket"; },
      tags: { veg: "Veggie", sig: "House" },
      errEmpty: "Add at least one dish.", errName: "Please enter your first name.", errAddr: "Please enter your riad or delivery address.",
      msg: {
        hello: "Hello Le 150! I'd like to order:", total: "Total", priceTbc: "price to confirm",
        place: "Eat in", away: "Take away", delivery: "Delivery", addr: "Address", name: "Name", note: "Note", bye: "Thank you!"
      },
      waHello: "Hello Le 150!",
      title: "Le 150 — Wood-fired pizza, pasta & fast food, Marrakech medina",
      desc: "Le 150, a counter in the Marrakech medina near the Dar El Bacha museum: wood-fired pizza, pasta, French tacos, burgers, falafel. Open every day 11am–11pm. Order on WhatsApp."
    }
  };

  /* ------------------------------------------------------------------ état */
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
  };
  var session = {
    get: function (k) { try { return window.sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.sessionStorage.setItem(k, v); } catch (e) {} }
  };
  var lang = store.get("le150-lang") === "en" ? "en" : "fr";
  var cart = [];
  try { cart = JSON.parse(store.get("le150-cart") || "[]") || []; } catch (e) { cart = []; }
  var pastaChoice = "rigatoni";
  var activeCat = "fav";
  var lastKey = null;

  var ITEMS = {};
  MENU.forEach(function (c) { c.groups.forEach(function (g) { g.items.forEach(function (it) { it.cat = c.id; ITEMS[it.id] = it; }); }); });
  cart = cart.filter(function (l) { return l && ITEMS[l.id] && l.q > 0; });

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var tr = function (v) { return v == null ? "" : (typeof v === "string" ? v : (v[lang] || v.fr)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]; }); };
  var money = function (n) { return (lang === "fr" ? String(n) : n.toLocaleString("en")) + " dh"; };
  var pastaName = function (v) { var p = PASTAS.filter(function (x) { return x.v === v; })[0]; return p ? p[lang] : ""; };
  var catOf = function (id) { return MENU.filter(function (m) { return m.id === id; })[0]; };
  function catPrefix(c) {
    if (c.id === "tacos") return "French taco ";
    if (c.id === "burgers") return "Burger ";
    if (c.id === "paninis") return "Panini ";
    if (c.id === "sandwichs") return "Sandwich ";
    if (c.id === "pizzas") return "Pizza ";
    if (c.id === "pasta") return lang === "fr" ? "Pâtes " : "Pasta ";
    return "";
  }
  var fullName = function (id) {
    var it = ITEMS[id]; if (it.cn) return tr(it.cn);
    var c = catOf(it.cat), n = tr(it.n);
    // « French taco poulet », « Pâtes carbonara » : nom commun après le préfixe
    if (/^(tacos|burgers|paninis|sandwichs|pasta)$/.test(c.id) && !/^Le 150/.test(n)) n = n.charAt(0).toLowerCase() + n.slice(1);
    return catPrefix(c) + n;
  };
  var lineName = function (l) { return fullName(l.id); };
  var mq = window.matchMedia("(min-width: 1100px)");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------ le panneau */
  var TABS = [{ id: "fav" }].concat(MENU);
  function tabName(id) { return id === "fav" ? T[lang].favName : tr(catOf(id).name); }

  function dishHTML(id, opts) {
    opts = opts || {};
    var it = ITEMS[id];
    var name = opts.n ? tr(opts.n) : tr(it.n);
    var desc = opts.d ? tr(opts.d) : tr(it.d);
    var tags = opts.fav ? "" : (it.t || []).map(function (t) { return '<span class="tag tag-' + t + '">' + esc(T[lang].tags[t]) + '</span>'; }).join("");
    var price = it.p == null
      ? '<span class="dish-price is-none">' + esc(T[lang].priceNone) + '</span>'
      : '<span class="dish-price">' + it.p + '</span>';
    return '<li><button class="dish" type="button" data-add="' + id + '" aria-label="' + esc(T[lang].add(fullName(id), it.p == null ? "" : money(it.p))) + '">'
      + '<span class="dish-name">' + esc(name) + tags + '</span>'
      + '<span class="dish-lead" aria-hidden="true"></span>'
      + price
      + '<span class="dish-add" aria-hidden="true">+</span>'
      + (desc ? '<span class="dish-desc">' + esc(desc) + '</span>' : "")
      + '</button></li>';
  }

  function renderMenu() {
    $("[data-tabs]").innerHTML = TABS.map(function (c) {
      var on = c.id === activeCat;
      return '<button type="button" class="tab" role="tab" id="tab-' + c.id + '" aria-controls="cat-' + c.id + '" aria-selected="' + on + '" tabindex="' + (on ? 0 : -1) + '" data-tab="' + c.id + '">' + esc(tabName(c.id)) + '</button>';
    }).join("");

    var html = TABS.map(function (c, ci) {
      var next = TABS[ci + 1];
      var fav = c.id === "fav";
      var out = '<section class="cat' + (fav ? " cat--fav" : "") + '" id="cat-' + c.id + '" role="tabpanel" aria-labelledby="tab-' + c.id + '"' + (c.id === activeCat ? "" : " hidden") + '>';
      out += '<header class="cat-head"><h3 class="cat-title">' + esc(fav ? T[lang].favTitle : tr(c.name)) + '</h3><p class="cat-sub">' + esc(fav ? T[lang].favSub : tr(c.sub)) + '</p></header>';
      if (c.pasta) {
        out += '<div class="opt" role="radiogroup" aria-labelledby="opt-pasta"><span class="opt-label" id="opt-pasta">' + esc(T[lang].pastaLabel) + '</span>';
        out += PASTAS.map(function (p) { return '<label><input type="radio" name="pasta" value="' + p.v + '"' + (p.v === pastaChoice ? " checked" : "") + '><span>' + esc(p[lang]) + '</span></label>'; }).join("");
        out += '</div>';
      }
      out += '<div class="cat-cols">';
      if (fav) {
        out += '<ul class="dish-list">' + FAV.map(function (f) { return dishHTML(f.id, { n: f.n, d: f.d, fav: true }); }).join("") + '</ul>';
      } else {
        c.groups.forEach(function (g) {
          out += '<div class="grp">';
          if (g.label) out += '<h4 class="grp-label">' + esc(tr(g.label)) + '</h4>';
          out += '<ul class="dish-list">' + g.items.map(function (it) { return dishHTML(it.id); }).join("") + '</ul></div>';
        });
      }
      out += '</div>';
      if (next) out += '<button class="cat-next" type="button" data-tab="' + next.id + '" data-tab-scroll><span>' + esc(T[lang].nextCat) + '</span><b>' + esc(tabName(next.id)) + '</b><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M4 10h12m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square"/></svg></button>';
      return out + '</section>';
    }).join("");
    $("[data-menu]").innerHTML = html;
    paintItems();
  }

  function selectCat(id, focusTab, scroll) {
    if (!TABS.some(function (c) { return c.id === id; })) return;
    activeCat = id;
    $$("[data-tabs] [role=tab]").forEach(function (b) {
      var on = b.getAttribute("data-tab") === id;
      b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1;
      if (on) {
        var bar = $("[data-tabs]"); var x = b.offsetLeft - 14;
        if (bar.scrollWidth > bar.clientWidth) { if (bar.scrollTo) bar.scrollTo({ left: x, behavior: reduce.matches ? "auto" : "smooth" }); else bar.scrollLeft = x; }
        if (focusTab) b.focus({ preventScroll: true });
      }
    });
    $$("[data-menu] .cat").forEach(function (sec) { sec.hidden = sec.id !== "cat-" + id; });
    if (scroll) {
      var bar = $("[data-tabs-bar]");
      var top = bar.getBoundingClientRect().top + window.scrollY - (mq.matches ? 16 : 0);
      if (!mq.matches) top = $("[data-menu]").getBoundingClientRect().top + window.scrollY - bar.offsetHeight;
      window.scrollTo({ top: top, behavior: reduce.matches ? "auto" : "smooth" });
    }
  }

  function renderReviews() {
    $("[data-quotes]").innerHTML = REVIEWS[lang].map(function (r) {
      return '<figure class="quote"><blockquote lang="' + lang + '">' + esc(r.q) + '</blockquote><figcaption><b>' + esc(r.a) + '</b><span>' + (lang === "fr" ? "Avis Google · " : "Google review · ") + esc(r.w) + '</span></figcaption></figure>';
    }).join("");
  }

  /* ------------------------------------------------------------------ langue */
  function applyLang() {
    var d = T[lang];
    document.documentElement.lang = lang;
    document.title = d.title;
    var md = $('meta[name="description"]'); if (md) md.setAttribute("content", d.desc);
    $$("[data-i18n]").forEach(function (el) { var k = el.getAttribute("data-i18n"); if (typeof d[k] === "string") { if (/<[a-z]/i.test(d[k])) el.innerHTML = d[k]; else el.textContent = d[k]; } });
    $$("[data-i18n-aria]").forEach(function (el) { var k = el.getAttribute("data-i18n-aria"); if (d[k]) el.setAttribute("aria-label", d[k]); });
    $$("[data-i18n-alt]").forEach(function (el) { var k = el.getAttribute("data-i18n-alt"); if (d[k]) el.setAttribute("alt", d[k]); });
    $$("[data-i18n-ph]").forEach(function (el) { var k = el.getAttribute("data-i18n-ph"); if (d[k]) el.setAttribute("placeholder", d[k]); });
    $$("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    $$("[data-wa-hello]").forEach(function (a) { a.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(d.waHello); });
    renderMenu();
    renderReviews();
    renderHours();
    tick(!booted);
    booted = true;
    renderCart();
  }

  /* ------------------------------------------------------------------ l'heure à Marrakech */
  function nowMarrakech() {
    var parts = {};
    try {
      new Intl.DateTimeFormat("en-GB", { timeZone: TZ, weekday: "short", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false })
        .formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
    } catch (e) {
      var dd = new Date();
      parts = { weekday: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][dd.getDay()], day: String(dd.getDate()), month: String(dd.getMonth() + 1), hour: String(dd.getHours()), minute: String(dd.getMinutes()) };
    }
    var h = parseInt(parts.hour, 10) % 24, m = parseInt(parts.minute, 10);
    var pad = function (x) { x = parseInt(x, 10); return (x < 10 ? "0" : "") + x; };
    return {
      day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday),
      min: h * 60 + m,
      label: pad(h) + ":" + pad(m),
      date: pad(parts.day) + "/" + pad(parts.month)
    };
  }
  function status() {
    var n = nowMarrakech();
    if (n.min >= OPEN_MIN && n.min < CLOSE_MIN) return { open: true, soon: CLOSE_MIN - n.min <= 45, n: n };
    return { open: false, before: n.min < OPEN_MIN, n: n };
  }

  var booted = false;
  function tick(first) {
    var s = status(), d = T[lang];
    var text = s.open ? (s.soon ? d.stSoon : d.stOpen) : (s.before ? d.stBefore : d.stAfter);
    $("[data-status-main]").textContent = text;
    $("[data-clock]").textContent = d.clock(s.n.label);
    $("[data-ticket-time]").textContent = d.ticketTime(s.n.date, s.n.label);
    var cn = $("[data-closed-note]"); cn.hidden = s.open; cn.textContent = d.closedNote;
    $$("[data-hours] tr").forEach(function (tr_) { tr_.classList.toggle("is-today", +tr_.getAttribute("data-day") === s.n.day); });
    $$("[data-hours] tr").forEach(function (tr_) { var tt = tr_.querySelector(".today"); if (tt) tt.hidden = !tr_.classList.contains("is-today"); });
    rideau(s, text, first);
  }

  /* ------------------------------------------------------------------ le rideau */
  var rideauEl = $("[data-rideau]");
  function rideau(s, text, first) {
    var boardEl = $("[data-board]");
    if (s.open) {
      rideauEl.hidden = true; boardEl.inert = false;
      return;
    }
    $("[data-rideau-title]").textContent = text;
    $("[data-rideau-sub]").textContent = T[lang].rideauSub(s.n.label);
    if (session.get("le150-rideau") === "up") { rideauEl.hidden = true; boardEl.inert = false; return; }
    if (!rideauEl.hidden) return;
    rideauEl.hidden = false; boardEl.inert = true;
    if (first !== false && !reduce.matches) {
      rideauEl.classList.add("is-dropping");
      void rideauEl.offsetWidth;
      setTimeout(function () { rideauEl.classList.remove("is-dropping"); }, 350);
    }
  }
  function liftRideau() {
    session.set("le150-rideau", "up");
    $("[data-board]").inert = false;
    rideauEl.classList.add("is-up");
    var done = function () { rideauEl.hidden = true; rideauEl.classList.remove("is-up"); };
    if (reduce.matches) done(); else setTimeout(done, 1200);
    var first = $("[data-tabs] [aria-selected=true]"); if (first) first.focus({ preventScroll: true });
  }

  function renderHours() {
    var d = T[lang];
    $("[data-hours]").innerHTML = [1, 2, 3, 4, 5, 6, 0].map(function (i) {
      return '<tr data-day="' + i + '"><th scope="row">' + d.days[i] + '<span class="today" hidden>' + esc(d.today) + '</span></th><td>' + d.hoursRange + '</td></tr>';
    }).join("");
  }

  /* ------------------------------------------------------------------ le ticket */
  function save() { store.set("le150-cart", JSON.stringify(cart)); }
  function keyOf(id, opt) { return id + (opt ? "|" + opt : ""); }
  function totals() {
    var sum = 0, count = 0, unpriced = 0;
    cart.forEach(function (l) { var it = ITEMS[l.id]; count += l.q; if (it.p == null) unpriced += l.q; else sum += it.p * l.q; });
    return { sum: sum, count: count, unpriced: unpriced };
  }

  function addItem(id, btn) {
    var it = ITEMS[id]; if (!it) return;
    var opt = it.cat === "pasta" ? pastaChoice : "";
    var k = keyOf(id, opt);
    var line = cart.filter(function (l) { return keyOf(l.id, l.o) === k; })[0];
    if (line) line.q++; else cart.push({ id: id, o: opt, q: 1 });
    lastKey = k;
    save(); renderCart(true); paintItems();
    if (btn) { btn.classList.remove("is-hit"); void btn.offsetWidth; btn.classList.add("is-hit"); }
    var name = fullName(id) + (opt ? " (" + pastaName(opt).toLowerCase() + ")" : "");
    var t = totals();
    $("[data-live]").textContent = T[lang].added(name, t.count, t.sum ? money(t.sum) : "");
    printSlip(name, it.p == null ? "—" : String(it.p));
    if (mq.matches) { var tk = $("[data-ticket]"); tk.classList.remove("is-flash"); void tk.offsetWidth; tk.classList.add("is-flash"); }
  }
  function changeQty(i, delta) {
    if (!cart[i]) return;
    cart[i].q += delta;
    lastKey = null;
    if (cart[i].q <= 0) cart.splice(i, 1);
    save(); renderCart(false); paintItems();
    if (!cart.length && !mq.matches) closeTicket();
  }

  function renderCart(printing) {
    var d = T[lang], t = totals();
    $("[data-ticket-empty]").hidden = cart.length > 0;
    $("[data-ticket-lines]").innerHTML = cart.map(function (l, i) {
      var it = ITEMS[l.id];
      var sub = l.o ? '<small>' + esc(pastaName(l.o)) + '</small>' : (it.d ? '<small>' + esc(tr(it.d)) + '</small>' : "");
      return '<li class="tl" data-key="' + esc(keyOf(l.id, l.o)) + '"><span class="tl-qty"><button type="button" data-q="' + i + '" data-d="-1" aria-label="' + esc(d.less + " — " + lineName(l)) + '">−</button><output>' + l.q + '</output><button type="button" data-q="' + i + '" data-d="1" aria-label="' + esc(d.more + " — " + lineName(l)) + '">+</button></span>'
        + '<span class="tl-name">' + esc(lineName(l)) + sub + '</span>'
        + '<span class="tl-price">' + (it.p == null ? "—" : (it.p * l.q)) + '</span></li>';
    }).join("");
    var tot = $("[data-total]"); tot.textContent = money(t.sum);
    var up = $("[data-unpriced]"); up.hidden = t.unpriced === 0; up.textContent = t.unpriced ? d.unpriced(t.unpriced) : "";
    $$("[data-count]").forEach(function (c) { c.textContent = t.count; });
    $$(".stub, .printer-ticket, [data-ticket]").forEach(function (b) { b.classList.toggle("has-items", t.count > 0); });
    $(".stub").setAttribute("aria-label", d.stubAria(t.count));

    var li = printing && lastKey ? $('[data-ticket-lines] [data-key="' + lastKey.replace(/"/g, "") + '"]') : null;
    if (li && !reduce.matches) {
      li.classList.add("is-printing");
      tot.classList.remove("is-tick"); void tot.offsetWidth; tot.classList.add("is-tick");
    }
    // desktop : la fenêtre de lignes se cale sur la ligne qui vient de s'imprimer
    if (li) fitTicket("end", $$(".tl", $("[data-ticket-lines]")).indexOf(li));
    else fitTicket("start", winStart);
    // bande de ticket qui dépasse de l'imprimante (mobile)
    var slip = $("[data-slip]");
    slip.hidden = t.count === 0;
    slip.setAttribute("aria-label", d.slipOpen + " — " + d.slipSum(t.count, t.sum ? money(t.sum) : ""));
    $("[data-slip-sum]").innerHTML = '<span>' + esc(d.slipSum(t.count, t.sum ? money(t.sum) : "")) + '</span><span aria-hidden="true">↑</span>';
    if (!t.count) $("[data-slip-line]").innerHTML = "";
    printerAway();
  }

  /* ticket desktop : la zone des lignes défile sous l'en-tête des colonnes et
     n'affiche que des lignes entières ; ce qui dépasse est annoncé (« 2 lignes plus haut »). */
  var winStart = 0, winEnd = 0;
  function fitTicket(mode, idx) {
    var box = $("[data-ticket-lines]"), up = $('[data-more="up"]'), down = $('[data-more="down"]');
    box.style.height = "";
    up.hidden = true; down.hidden = true;
    var lis = $$(".tl", box), n = lis.length;
    if (!mq.matches || !n) { winStart = 0; winEnd = n; return; }
    var paper = $(".paper");
    var avail = Math.max(560, window.innerHeight - 180) - 8 - (paper.scrollHeight - box.offsetHeight);
    if (box.offsetHeight <= avail) { winStart = 0; winEnd = n; return; }
    avail -= 48; // place des deux mentions « plus haut » / « plus bas »
    var h = lis.map(function (x) { return x.offsetHeight; });
    var s, e, sum;
    if (mode === "end") {            // la fenêtre se termine sur la ligne idx
      e = Math.min(n - 1, Math.max(0, idx)); s = e; sum = h[e];
      while (s > 0 && sum + h[s - 1] <= avail) { s--; sum += h[s]; }
      e++;
      while (e < n && sum + h[e] <= avail) { sum += h[e]; e++; }
    } else {                         // la fenêtre commence à la ligne idx
      s = Math.min(n - 1, Math.max(0, idx)); e = s; sum = 0;
      while (e < n && (e === s || sum + h[e] <= avail)) { sum += h[e]; e++; }
      while (s > 0 && sum + h[s - 1] <= avail) { s--; sum += h[s]; }
    }
    winStart = s; winEnd = e;
    box.style.height = sum + "px";
    box.scrollTop = lis[s].offsetTop - lis[0].offsetTop;
    var d = T[lang];
    up.hidden = s === 0; up.textContent = "↑ " + d.moreUp(s);
    down.hidden = e >= n; down.textContent = "↓ " + d.moreDown(n - e);
  }
  // après un défilement à la molette : on recale la fenêtre sur la ligne du haut
  var linesBox = $("[data-ticket-lines]"), snapTimer;
  function afterLinesScroll() {
    if (!mq.matches) return;
    var lis = $$(".tl", linesBox); if (!lis.length) return;
    var base = lis[0].offsetTop, i = 0;
    while (i < lis.length - 1 && lis[i + 1].offsetTop - base <= linesBox.scrollTop + 2) i++;
    fitTicket("start", i);
  }
  if ("onscrollend" in window) linesBox.addEventListener("scrollend", afterLinesScroll);
  else linesBox.addEventListener("scroll", function () { clearTimeout(snapTimer); snapTimer = setTimeout(afterLinesScroll, 260); }, { passive: true });
  window.addEventListener("resize", function () { fitTicket("start", winStart); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitTicket("start", winStart); });

  var printerEl = $("[data-printer]");
  function printerAway() {
    printerEl.classList.toggle("is-away", window.scrollY < 140 && totals().count === 0);
  }
  window.addEventListener("scroll", printerAway, { passive: true });

  function printSlip(name, price) {
    if (mq.matches) return;
    var slip = $("[data-slip]"), line = $("[data-slip-line]");
    line.innerHTML = '<span>+ ' + esc(name) + '</span><span>' + esc(price) + '</span>';
    if (reduce.matches) return;
    slip.classList.add("is-feeding");
    line.classList.remove("is-printing");
    void slip.offsetWidth;
    requestAnimationFrame(function () { slip.classList.remove("is-feeding"); line.classList.add("is-printing"); });
  }

  function paintItems() {
    var q = {};
    cart.forEach(function (l) { q[l.id] = (q[l.id] || 0) + l.q; });
    $$("[data-add]").forEach(function (b) {
      var n = q[b.getAttribute("data-add")] || 0;
      b.classList.toggle("in-cart", n > 0);
      var mark = b.querySelector(".dish-add");
      if (mark) mark.textContent = n > 0 ? "×" + n : "+";
    });
  }

  /* ------------------------------------------------------------------ ouvrir / fermer le ticket (mobile) */
  var lastFocus = null;
  function openTicket() {
    var tk = $("[data-ticket]");
    if (mq.matches) {
      var target = $("#panneau");
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY, behavior: reduce.matches ? "auto" : "smooth" });
      tk.classList.remove("is-flash"); void tk.offsetWidth; tk.classList.add("is-flash");
      if (cart.length) setTimeout(function () { var f = $("#f-name"); if (f) f.focus({ preventScroll: true }); }, 500);
      return;
    }
    if (!cart.length) { selectCat("fav", false, true); return; }
    lastFocus = document.activeElement;
    tk.setAttribute("role", "dialog"); tk.setAttribute("aria-modal", "true");
    tk.classList.add("is-open");
    document.documentElement.classList.add("ticket-open");
    var sc = $("[data-scrim]"); sc.hidden = false; requestAnimationFrame(function () { sc.classList.add("is-on"); });
    document.body.style.overflow = "hidden";
    setTimeout(function () { tk.focus(); }, 60);
  }
  function closeTicket() {
    var tk = $("[data-ticket]");
    if (!tk.classList.contains("is-open")) return;
    tk.classList.remove("is-open"); tk.removeAttribute("role"); tk.removeAttribute("aria-modal");
    document.documentElement.classList.remove("ticket-open");
    var sc = $("[data-scrim]"); sc.classList.remove("is-on"); setTimeout(function () { sc.hidden = true; }, 300);
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  /* ------------------------------------------------------------------ WhatsApp */
  function send(e) {
    e.preventDefault();
    var d = T[lang], f = $("[data-form]"), err = $("[data-error]");
    var name = f.name.value.trim(), addr = f.addr.value.trim(), note = f.note.value.trim();
    var mode = (f.querySelector('input[name="mode"]:checked') || {}).value || "away";
    f.name.removeAttribute("aria-invalid"); f.addr.removeAttribute("aria-invalid");
    if (!cart.length) { err.textContent = d.errEmpty; return; }
    if (!name) { err.textContent = d.errName; f.name.setAttribute("aria-invalid", "true"); f.name.focus(); return; }
    if (mode === "delivery" && !addr) { err.textContent = d.errAddr; f.addr.setAttribute("aria-invalid", "true"); f.addr.focus(); return; }
    err.textContent = "";
    var t = totals(), m = d.msg, lines = [m.hello, ""];
    cart.forEach(function (l) {
      var it = ITEMS[l.id];
      lines.push("• " + l.q + " × " + lineName(l) + (l.o ? " (" + pastaName(l.o).toLowerCase() + ")" : "") + " — " + (it.p == null ? m.priceTbc : money(it.p * l.q)));
    });
    lines.push("");
    lines.push(m.total + " : " + money(t.sum) + (t.unpriced ? " + " + m.priceTbc : ""));
    lines.push(m[mode] + (mode === "delivery" ? " — " + m.addr + " : " + addr : ""));
    lines.push(m.name + " : " + name);
    if (note) lines.push(m.note + " : " + note);
    lines.push("");
    lines.push(m.bye);
    var text = lines.join("\n");
    if (lang === "en") text = text.replace(/ : /g, ": ");
    store.set("le150-name", name);
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(text), "_blank", "noopener");
  }

  /* ------------------------------------------------------------------ événements */
  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target : null; if (!t) return;
    var add = t.closest("[data-add]"); if (add) { addItem(add.getAttribute("data-add"), add); return; }
    var tab = t.closest("[data-tab]");
    if (tab) {
      var stuck = !mq.matches && $("[data-tabs-bar]").getBoundingClientRect().top <= 1 && $("[data-menu]").getBoundingClientRect().top < 0;
      var above = mq.matches && $("[data-tabs-bar]").getBoundingClientRect().top < 0;
      selectCat(tab.getAttribute("data-tab"), false, tab.hasAttribute("data-tab-scroll") || stuck || above);
      return;
    }
    var q = t.closest("[data-q]"); if (q) { changeQty(+q.getAttribute("data-q"), +q.getAttribute("data-d")); return; }
    var more = t.closest("[data-more]");
    if (more) { if (more.getAttribute("data-more") === "up") fitTicket("start", winStart - 1); else fitTicket("end", winEnd); return; }
    if (t.closest("[data-open-ticket]")) { openTicket(); return; }
    if (t.closest("[data-close-ticket]") || t.closest("[data-scrim]")) { closeTicket(); return; }
    if (t.closest("[data-rideau-up]")) { liftRideau(); return; }
    var lb = t.closest("[data-lang]"); if (lb) { lang = lb.getAttribute("data-lang"); store.set("le150-lang", lang); applyLang(); return; }
    if (t.closest("[data-demo-close]")) { $("[data-demo]").hidden = true; store.set("le150-demo", "off"); return; }
  });
  document.addEventListener("change", function (e) {
    if (e.target.name === "pasta") pastaChoice = e.target.value;
    if (e.target.name === "mode") { $("[data-addr-field]").hidden = e.target.value !== "delivery"; }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeTicket();
    if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && e.target.getAttribute && e.target.getAttribute("role") === "tab") {
      var ids = TABS.map(function (c) { return c.id; });
      var i = ids.indexOf(activeCat) + (e.key === "ArrowRight" ? 1 : -1);
      i = (i + ids.length) % ids.length; selectCat(ids[i], true, false); e.preventDefault();
    }
  });
  $("[data-form]").addEventListener("submit", send);
  if (mq.addEventListener) mq.addEventListener("change", function () { closeTicket(); });

  if (store.get("le150-demo") === "off") $("[data-demo]").hidden = true;
  var savedName = store.get("le150-name"); if (savedName) $("#f-name").value = savedName;

  applyLang();
  setInterval(function () { tick(false); }, 30000);
})();
