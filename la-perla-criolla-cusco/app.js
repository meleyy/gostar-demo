/* La Perla Criolla — «El diccionario criollo». Maqueta Go Star. Vanilla JS. */
(function () {
  "use strict";

  var WA = "51979306972";
  var TZ = "America/Lima";
  var OPEN = 8 * 60;            // 8:00
  var CLOSE = 22 * 60 + 30;     // 22:30
  var LAST_BOOK = 21 * 60 + 30; // última mesa
  var IMG = function (id, w, h) { return "https://images.unsplash.com/" + id + "?w=" + w + "&h=" + h + "&q=80&auto=format&fit=crop"; };

  /* =========================================================
     Textos de interfaz
     ========================================================= */
  var T = {
    es: {
      title: "La Perla Criolla · Comida peruana en Cusco",
      skip: "Ir al diccionario",
      demo: "Propuesta de sitio web hecha por Go Star para La Perla Criolla — vista previa no oficial",
      demoShort: "Propuesta de Go Star para La Perla Criolla · no oficial",
      demoClose: "Cerrar aviso",
      rhFood: "Comida peruana", rhBook: "Reservar",
      logoAlt: "Logotipo de La Perla Criolla, con una olla en lugar de la o",
      imprint: "Pequeño diccionario de la cocina criolla", edition: "ed. 2026",
      heroGram: "loc. f.",
      s1: "Restaurante de comida peruana criolla y marina en la calle Recoleta 737, Cusco.",
      s2: 'Local pequeño, de mesas de madera, donde se piden el <a class="xr" href="#e-lomo">lomo saltado</a>, la <a class="xr" href="#e-causa">causa de langostinos</a>, el <a class="xr" href="#e-ceviche">ceviche</a> y la <a class="xr" href="#e-trucha">trucha con quinua</a>.',
      s3: "Cocina tradicional hecha al momento, con opciones vegetarianas y veganas.",
      s4: "<i>Lema:</i> «La ruta del sabor».",
      today: "Hoy:", rating: "Valoración:", ratingTxt: '4,8 sobre 5 en Google <span class="nw">(625 reseñas)</span>',
      goDict: "Ver el diccionario", goBook: "Reservar mesa",
      altFig1: "Lomo saltado con papas fritas y arroz, sobre mantel rojo", cap1: "Lomo saltado",
      gM: "m.", gF: "f.", gVtr: "v. tr.", gLocv: "loc. verb.", gAdv: "adv.",
      dictDef: 'Los platos de la casa, de la A a la T: cómo se dicen, qué llevan y cuánto pican. Pulse <span class="sc">+ para llevar</span> para armar un pedido. Precios en el local.',
      filterLabel: "Filtrar el diccionario", show: "Ver:",
      fAll: "todo", fMar: "marino", fCrio: "criollo", fVeg: "vegetariano", fMild: "sin picante",
      abbr: '<i>Abreviaturas:</i> <b>m.</b> masculino · <b>f.</b> femenino · <b>loc.</b> locución · <b>Tb.</b> también · <b>~</b> repite la palabra · <b>→</b> véase · <span class="aji-key">ají <span class="aji" aria-hidden="true"><b>•</b><b>•</b><b class="off">•</b></span></span> picor de 0 a 3, según la receta tradicional.',
      indexLabel: "Índice alfabético",
      appendix: '<span class="sc">Apéndice.</span> <b>Bebidas:</b> vino, cerveza y bebidas de la casa. Para el vino, pida consejo según el plato.',
      phTake: "pedir para llevar",
      r1: 'Pedir mesa en La Perla Criolla para un día, una hora y un número de personas. <i class="ex">El local es pequeño y a veces se llena: mejor reservar.</i>',
      r2: 'Encargar platos del diccionario (→ <span class="sc">+ para llevar</span>) y recogerlos en el local.',
      rUse: '<i>Uso:</i> la ficha abre WhatsApp con el mensaje listo; la casa confirma por ahí. ¿Prefiere llamar? → <a class="tel" href="tel:+51979306972">979 306 972</a>.',
      modeLabel: "Tipo de ficha", modeTable: "Mesa", modeTake: "Para llevar",
      fichaMesa: "Ficha de reserva", fichaTake: "Ficha de pedido",
      fDate: "Fecha", fTime: "Hora", fPax: "Personas", fOrder: "Pedido", fPick: "Recojo", fName: "Nombre", fNote: "Nota",
      paxMinus: "Una persona menos", paxPlus: "Una persona más",
      phNote: "p. ej., opción vegana",
      orderEmpty: "Aún no hay platos. Elíjalos en el diccionario con",
      proof: "Así llegará el mensaje", send: "Enviar la ficha por WhatsApp",
      citDef: "Palabras de quienes ya comieron aquí, copiadas de Google Maps tal como se escribieron.",
      score: "<i>Valoración:</i> 4,8 sobre 5 · 625 reseñas · 544 con cinco estrellas.",
      d1: 'En la calle Recoleta 737, Cusco, tras la cervecería. <span class="sc">Plus Code</span> F2MH+72.',
      d2: "Se reconoce por la fachada crema, el letrero de madera clara con letras azules, las rejas negras y los toritos de Pucará en la vitrina.",
      goMap: "Cómo llegar, en el plano de Google", goCall: "Llamar al 979 306 972",
      hHours: "Horario", rHours: "Horario:", hEvery: "Todos los días, de 8:00 a 22:30.", hContact: "Contacto", hCalls: "Llamadas y WhatsApp:",
      hPlace: "En el local", hServices: "Mesas, para llevar, opciones vegetarianas y veganas, wifi, pago con Visa.",
      colo1: "Edición 2026. Calle Recoleta 737, Cusco.",
      colo2: "Compuesto en Vollkorn y Source Sans 3. Fotografías ilustrativas: Unsplash. Citas: sus autores, en Google Maps.",
      colo3: "Maqueta de demostración realizada por Go Star. No es el sitio oficial del restaurante.",
      fnGo: "ver la ficha", fnTxt: "Para llevar: {n}", dish1: "plato", dishN: "platos",
      barLabel: "Acciones rápidas", barBook: "Reservar", barCall: "Llamar", barGo: "Cómo llegar",
      takeL: "para llevar", addAria: "Añadir {d} al pedido para llevar", minusAria: "Quitar un {d}", plusAria: "Añadir otro {d}",
      ajiAria: "Picante: {n} de 3", ej: "Ej.", figL: "fig.", seeFig: "V. fig. 1",
      pageAria: "Página {n} del diccionario", empty: "Ningún plato con este filtro.",
      asap: "Lo antes posible", hoy: "hoy", manana: "mañana",
      errName: "Escriba su nombre para la ficha.",
      errDate: "Elija una fecha y una hora que no hayan pasado.",
      errOrder: "Añada al menos un plato desde el diccionario.",
      closedNote: "Ahora el local está cerrado: leerán su mensaje al abrir, a las 8:00.",
      sOpen: "abierto hasta las 22:30", sSoon: "abierto; cierra pronto, a las 22:30",
      sBefore: "cerrado; abre hoy a las 8:00", sAfter: "cerrado; abre mañana a las 8:00",
      src: "Google", lEs: "esp.", lEn: "ingl."
    },
    en: {
      title: "La Perla Criolla · Peruvian food in Cusco",
      skip: "Skip to the dictionary",
      demo: "Website proposal made by Go Star for La Perla Criolla — unofficial preview",
      demoShort: "Go Star proposal for La Perla Criolla · unofficial",
      demoClose: "Close notice",
      rhFood: "Peruvian food", rhBook: "Book",
      logoAlt: "La Perla Criolla logo, with a cooking pot in place of the o",
      imprint: "A little dictionary of Creole cooking", edition: "2026 edition",
      heroGram: "proper n.",
      s1: "Restaurant serving Peruvian Creole and seafood cooking at Calle Recoleta 737, Cusco.",
      s2: 'A small room of wooden tables where people order <a class="xr" href="#e-lomo">lomo saltado</a>, <a class="xr" href="#e-causa">prawn causa</a>, <a class="xr" href="#e-ceviche">ceviche</a> and <a class="xr" href="#e-trucha">trout with quinoa</a>.',
      s3: "Traditional food cooked to order, with vegetarian and vegan options.",
      s4: "<i>Motto:</i> «La ruta del sabor», the flavour route.",
      today: "Today:", rating: "Rating:", ratingTxt: '4.8 out of 5 on Google <span class="nw">(625 reviews)</span>',
      goDict: "See the dictionary", goBook: "Book a table",
      altFig1: "Lomo saltado with chips and rice on a red tablecloth", cap1: "Lomo saltado",
      gM: "n.", gF: "n.", gVtr: "vb.", gLocv: "phr.", gAdv: "adv.",
      dictDef: 'The house dishes from A to T: how to say them, what is in them and how hot they are. Tap <span class="sc">+ takeaway</span> to build an order. Prices at the restaurant.',
      filterLabel: "Filter the dictionary", show: "Show:",
      fAll: "all", fMar: "seafood", fCrio: "creole", fVeg: "vegetarian", fMild: "not spicy",
      abbr: '<i>Abbreviations:</i> <b>n.</b> noun · <b>vb.</b> verb · <b>phr.</b> phrase · <b>~</b> repeats the headword · <b>→</b> see · <span class="aji-key">ají <span class="aji" aria-hidden="true"><b>•</b><b>•</b><b class="off">•</b></span></span> heat from 0 to 3, as in the traditional recipe.',
      indexLabel: "Alphabetical index",
      appendix: '<span class="sc">Appendix.</span> <b>Drinks:</b> wine, beer and house drinks. For wine, ask what goes with your dish.',
      phTake: "pedir para llevar",
      r1: 'To book a table at La Perla Criolla for a day, a time and a number of guests. <i class="ex">It is a small room and it does fill up: booking helps.</i>',
      r2: 'To order dishes from the dictionary (→ <span class="sc">+ takeaway</span>) and pick them up at the restaurant.',
      rUse: '<i>How to:</i> the slip opens WhatsApp with the message ready (in Spanish); the house confirms there. Rather call? → <a class="tel" href="tel:+51979306972">979 306 972</a>.',
      modeLabel: "Type of slip", modeTable: "Table", modeTake: "Takeaway",
      fichaMesa: "Booking slip", fichaTake: "Takeaway slip",
      fDate: "Date", fTime: "Time", fPax: "Guests", fOrder: "Order", fPick: "Pick-up", fName: "Name", fNote: "Note",
      paxMinus: "One guest fewer", paxPlus: "One guest more",
      phNote: "e.g. vegan option",
      orderEmpty: "No dishes yet. Pick them in the dictionary with",
      proof: "Your message, as it will arrive (in Spanish)", send: "Send the slip on WhatsApp",
      citDef: "Words from people who have eaten here, copied from Google Maps exactly as written.",
      score: "<i>Rating:</i> 4.8 out of 5 · 625 reviews · 544 of them five-star.",
      d1: 'At Calle Recoleta 737, Cusco, behind the brewery. <span class="sc">Plus Code</span> F2MH+72.',
      d2: "Look for the cream front, the light wooden sign with blue letters, the black window grilles and the little Pucará bulls in the window.",
      goMap: "Directions, on Google Maps", goCall: "Call 979 306 972",
      hHours: "Hours", rHours: "Hours:", hEvery: "Every day, 8 am to 10:30 pm.", hContact: "Contact", hCalls: "Calls and WhatsApp:",
      hPlace: "On site", hServices: "Dine-in, takeaway, vegetarian and vegan options, Wi-Fi, Visa accepted.",
      colo1: "2026 edition. Calle Recoleta 737, Cusco.",
      colo2: "Set in Vollkorn and Source Sans 3. Illustrative photographs: Unsplash. Quotations: their authors, on Google Maps.",
      colo3: "Demo mock-up made by Go Star. This is not the restaurant’s official website.",
      fnGo: "see the slip", fnTxt: "Takeaway: {n}", dish1: "dish", dishN: "dishes",
      barLabel: "Quick actions", barBook: "Book", barCall: "Call", barGo: "Directions",
      takeL: "takeaway", addAria: "Add {d} to the takeaway order", minusAria: "Remove one {d}", plusAria: "Add another {d}",
      ajiAria: "Heat: {n} of 3", ej: "e.g.", figL: "fig.", seeFig: "see fig. 1",
      pageAria: "Dictionary page {n}", empty: "No dish matches this filter.",
      asap: "As soon as possible", hoy: "today", manana: "tomorrow",
      errName: "Please write your name on the slip.",
      errDate: "Pick a date and time that have not passed.",
      errOrder: "Add at least one dish from the dictionary.",
      closedNote: "The restaurant is closed right now: they will read your message when they open at 8 am.",
      sOpen: "open until 10:30 pm", sSoon: "open; closing soon, at 10:30 pm",
      sBefore: "closed; opens today at 8 am", sAfter: "closed; opens tomorrow at 8 am",
      src: "Google", lEs: "Spanish", lEn: "English"
    }
  };

  var LBL = {
    entrada: { es: "entrada", en: "starter" },
    fondo: { es: "fondo", en: "main" },
    sopa: { es: "sopa", en: "soup" },
    mar: { es: "marino", en: "seafood" },
    crio: { es: "criollo", en: "creole" },
    veg: { es: "vegetariano", en: "vegetarian" }
  };

  /* =========================================================
     El diccionario. Platos: solo los confirmados (cartel de la
     fachada, reseñas, HappyCow). Definiciones: cultura culinaria
     general. Sin precios.
     ========================================================= */
  var DICT = [
    { id: "aji", L: "A", hw: "a·jí", ipa: "aˈxi", g: "m",
      def: { es: "Nombre que se da en el Perú al chile. El amarillo, el panca, el limo y el rocoto dan color y picor a casi toda la cocina criolla.",
             en: "Peruvian name for chilli pepper. Ají amarillo, panca, limo and rocoto give colour and heat to most Creole cooking." },
      subs: [
        { id: "aji-de-gallina", name: "Ají de gallina", w: "de gallina", ipa: "aˈxi de ɡaˈʎi.na", c: "fondo", t: ["crio"], aji: 1,
          def: { es: "Gallina deshilachada en una crema de ají amarillo espesada con pan y leche. Se sirve con arroz.",
                 en: "Shredded hen in a creamy yellow-chilli sauce thickened with bread and milk. Served with rice." } }
      ] },
    { id: "causa", L: "C", hw: "cau·sa", ipa: "ˈkaw.sa", g: "f",
      def: { es: "Pastel frío de papa amarilla prensada, sazonada con ají amarillo y limón, que se arma en capas con un relleno.",
             en: "Cold cake of pressed yellow potato seasoned with ají amarillo and lime, built in layers around a filling." },
      subs: [
        { id: "causa-langostinos", name: "Causa de langostinos", w: "de langostinos", ipa: "ˈkaw.sa de lan.ɡosˈti.nos", c: "entrada", t: ["mar"], aji: 1,
          def: { es: "Con langostinos.", en: "With prawns." },
          ej: { q: "…the shrimp Causa, really good size for sharing and also delicious.", a: "Stefania", l: "en" } },
        { id: "causa-pollo", name: "Causa de pollo", w: "de pollo", ipa: "ˈkaw.sa de ˈpo.ʎo", c: "entrada", t: ["crio"], aji: 1,
          def: { es: "Rellena de pollo.", en: "Filled with chicken." } },
        { id: "causa-veggie", name: "Causa veggie", w: "veggie", c: "entrada", t: ["veg"], aji: 1,
          def: { es: "Sin carne, rellena de verduras.", en: "Meat-free, filled with vegetables." } }
      ],
      fig: { n: 2, img: "photo-1766456127047-806cdecdc139", cap: { es: "Causa", en: "Causa" },
             alt: { es: "Causa de papa amarilla en capas, con salsa de ají y maíz", en: "Layered yellow-potato causa with chilli sauce and corn" } } },
    { id: "ceviche", L: "C", hw: "ce·vi·che", ipa: "seˈbi.tʃe", g: "m", note: { es: "Tb. cebiche.", en: "Also cebiche." },
      def: { es: "Pescado crudo en trozos, «cocido» en jugo de limón con cebolla morada, ají y sal; se acompaña de camote y choclo. Su jugo es la leche de tigre.",
             en: "Raw fish in chunks, “cooked” in lime juice with red onion, chilli and salt; served with sweet potato and corn. Its juice is leche de tigre, tiger’s milk." },
      dish: { id: "ceviche", name: "Ceviche", c: "entrada", t: ["mar"], aji: 2,
              ej: { q: "…probamos el ceviche, churrasco a la brasa, causa de langostinos y la trucha, ninguno nos decepcionó.", a: "Raquel S.", l: "es" } },
      subs: [
        { id: "ceviche-mixto", name: "Ceviche mixto", w: "mixto", ipa: "seˈbi.tʃe ˈmiks.to", c: "entrada", t: ["mar"], aji: 2,
          def: { es: "Con pescado y mariscos.", en: "With fish and mixed seafood." } }
      ],
      fig: { n: 3, img: "photo-1535399831218-d5bd36d1a6b3", cap: { es: "Ceviche", en: "Ceviche" },
             alt: { es: "Ceviche de pescado con camote, choclo y lechuga", en: "Fish ceviche with sweet potato, corn and lettuce" } } },
    { id: "chupe", L: "C", hw: "chu·pe", ipa: "ˈtʃu.pe", g: "m",
      def: { es: "Sopa espesa y cremosa de los Andes, con papa, leche y queso fresco.",
             en: "Thick, creamy Andean soup with potato, milk and fresh cheese." },
      subs: [
        { id: "chupe-quinua", name: "Chupe de quinua", w: "de quinua", ipa: "ˈtʃu.pe de ˈki.nwa", c: "sopa", t: ["veg"], aji: 0,
          def: { es: "Hecho con quinua ({quinua}).", en: "Made with quinoa ({quinua})." } }
      ] },
    { id: "churrasco", L: "C", hw: "chu·rras·co", ipa: "tʃuˈras.ko", g: "m",
      def: { es: "Filete grueso de res, sazonado y dorado a la brasa o a la sartén.",
             en: "Thick beef steak, seasoned and cooked over charcoal or in the pan." },
      dish: { id: "churrasco", name: "Churrasco", c: "fondo", t: ["crio"], aji: 0,
              ej: { q: "…una de las carnes más ricas que he comido, muy bien condimentada y la cebolla le da el toque.", a: "Giovanni V.", l: "es" } } },
    { id: "cuy", L: "C", hw: "cuy", ipa: "kuj", g: "m",
      def: { es: "Cobayo criado en los Andes desde tiempos prehispánicos. En Cusco es plato de fiesta; suele servirse entero, al horno o frito.",
             en: "Guinea pig, raised in the Andes since pre-Hispanic times. A festive dish in Cusco, usually served whole, roasted or fried." },
      dish: { id: "cuy", name: "Cuy", c: "fondo", t: [], aji: 1 } },
    { id: "huancaina", L: "H", hw: "huan·ca·í·na", ipa: "wan.kaˈi.na", g: "f",
      def: { es: "Salsa fría de ají amarillo y queso fresco, a la manera de Huancayo. Acompaña papas y tallarines.",
             en: "Cold sauce of yellow chilli and fresh cheese, in the style of Huancayo. Goes with potatoes and noodles." },
      subs: [
        { id: "huancaina-con-lomo", name: "Huancaína con lomo", w: "con lomo", ipa: "wan.kaˈi.na kon ˈlo.mo", c: "fondo", t: ["crio"], aji: 1,
          def: { es: "Tallarines en salsa huancaína con lomo saltado ({lomo}).", en: "Noodles in huancaína sauce with lomo saltado ({lomo})." } }
      ] },
    { id: "lomo", L: "L", hw: "lo·mo", ipa: "ˈlo.mo", g: "m",
      def: { es: "Lomo fino de res, el corte más tierno.", en: "Beef tenderloin, the most tender cut." },
      subs: [
        { id: "lomo-saltado", name: "Lomo saltado", w: "saltado", ipa: "ˈlo.mo salˈta.do", c: "fondo", t: ["crio"], aji: 1,
          def: { es: "Tiras de lomo salteadas a fuego vivo con cebolla, tomate, ají amarillo y sillao; con papas fritas y arroz. Hijo de la cocina china y la criolla. {fig1}.",
                 en: "Strips of beef flash-fried with onion, tomato, yellow chilli and soy sauce; with chips and rice. Child of Chinese and Creole cooking. {fig1}." },
          ej: { q: "The Lomo Saltado was good and the quinoa was excellent.", a: "Dee G.", l: "en" } },
        { id: "lomo-a-lo-pobre", name: "Lomo a lo pobre", w: "a lo pobre", ipa: "ˈlo.mo a lo ˈpo.bɾe", c: "fondo", t: ["crio"], aji: 0,
          def: { es: "Lomo con huevo frito, plátano frito, papas fritas y arroz.", en: "Beef with a fried egg, fried plantain, chips and rice." } }
      ] },
    { id: "palta", L: "P", hw: "pal·ta", ipa: "ˈpal.ta", g: "f",
      def: { es: "Nombre peruano del aguacate.", en: "Peruvian word for avocado." },
      subs: [
        { id: "palta-reina", name: "Palta reina", w: "reina", ipa: "ˈpal.ta ˈrej.na", c: "entrada", t: ["crio"], aji: 0,
          def: { es: "Media palta rellena de ensalada de pollo.", en: "Half an avocado filled with chicken salad." } }
      ] },
    { id: "pollo", L: "P", hw: "po·llo", ipa: "ˈpo.ʎo", g: "m",
      def: { es: "La carne más consumida en el Perú.", en: "Chicken, the most eaten meat in Peru." },
      subs: [
        { id: "pollo-a-la-plancha", name: "Pollo a la plancha", w: "a la plancha", ipa: "ˈpo.ʎo a la ˈplan.tʃa", c: "fondo", t: [], aji: 0,
          def: { es: "Pechuga de pollo hecha a la plancha.", en: "Chicken breast cooked on the griddle." },
          ej: { q: "Also we had Pollo a la plancha which was delicious.", a: "Sinanovic", l: "en" } }
      ] },
    { id: "quinua", L: "Q", hw: "qui·nua", ipa: "ˈki.nwa", g: "f", note: { es: "Tb. quinoa.", en: "Also quinoa." },
      def: { es: "Semilla andina cultivada desde hace miles de años, rica en proteína. Se come como el arroz o en sopas: {chupe}, {trucha}.",
             en: "Andean seed grown for thousands of years, rich in protein. Eaten like rice or in soups: {chupe}, {trucha}." } },
    { id: "salteado", L: "S", hw: "sal·te·a·do", ipa: "sal.teˈa.do", g: "m",
      def: { es: "Técnica de origen chino que adoptó la cocina criolla: saltear a fuego muy vivo, en wok.",
             en: "Technique of Chinese origin taken up by Creole cooking: tossing over a fierce flame in a wok." },
      subs: [
        { id: "salteado-de-verduras", name: "Salteado de verduras", w: "de verduras", ipa: "sal.teˈa.do de beɾˈdu.ɾas", c: "fondo", t: ["veg"], aji: 1,
          def: { es: "Verduras salteadas al wok.", en: "Wok-tossed vegetables." } }
      ] },
    { id: "sopa", L: "S", hw: "so·pa", ipa: "ˈso.pa", g: "f",
      def: { es: "Plato de caldo caliente. En las reseñas de la casa, la palabra que más se repite.",
             en: "A bowl of hot broth. In reviews of the house, the word that comes up most." },
      subs: [
        { id: "sopa-criolla", name: "Sopa criolla", w: "criolla", ipa: "ˈso.pa ˈkɾjo.ʎa", c: "sopa", t: ["crio"], aji: 1,
          def: { es: "Caldo de res con fideos, leche y huevo, perfumado con ají panca.", en: "Beef broth with noodles, milk and egg, scented with ají panca." } },
        { id: "sopa-de-pollo", name: "Sopa de pollo", w: "de pollo", ipa: "ˈso.pa de ˈpo.ʎo", c: "sopa", t: [], aji: 0,
          def: { es: "Caldo de pollo con fideos y verduras.", en: "Chicken broth with noodles and vegetables." } },
        { id: "sopa-de-verduras", name: "Sopa de verduras con fideos", w: "de verduras con fideos", ipa: "ˈso.pa de beɾˈdu.ɾas kon fiˈde.os", c: "sopa", t: ["veg"], aji: 0,
          def: { es: "Caldo de verduras con fideos, en versión vegana.", en: "Vegetable broth with noodles, made vegan." } }
      ],
      fig: { n: 4, img: "photo-1505253668822-42074d58a7c6", cap: { es: "Sopa", en: "Sopa, soup" },
             alt: { es: "Sopas con fideos servidas en cuencos de barro", en: "Noodle soups served in clay bowls" } } },
    { id: "tallarin", L: "T", hw: "ta·lla·rín", ipa: "ta.ʎaˈɾin", g: "m", note: { es: "pl. tallarines.", en: "pl. tallarines." },
      def: { es: "Fideo largo y plano. La cocina criolla lo saltea al wok o lo baña en salsas peruanas.",
             en: "Long flat noodle. Creole cooking tosses it in the wok or dresses it in Peruvian sauces." },
      subs: [
        { id: "tallarin-saltado", name: "Tallarín saltado", w: "saltado", ipa: "ta.ʎaˈɾin salˈta.do", c: "fondo", t: ["crio"], aji: 1,
          def: { es: "Tallarines salteados al wok con carne, cebolla, tomate y sillao.", en: "Noodles wok-tossed with beef, onion, tomato and soy sauce." } },
        { id: "tallarines-a-la-huancaina", name: "Tallarines a la huancaína", full: "tallarines a la huancaína", ipa: "ta.ʎaˈɾi.nes a la wan.kaˈi.na", c: "fondo", t: ["crio"], aji: 1,
          def: { es: "Bañados en salsa huancaína ({huancaina}).", en: "Dressed in huancaína sauce ({huancaina})." } },
        { id: "tallarines-al-pesto", name: "Tallarines al pesto", full: "tallarines al pesto", ipa: "ta.ʎaˈɾi.nes al ˈpes.to", c: "fondo", t: ["crio"], aji: 0,
          note: { es: "Tb. tallarines verdes.", en: "Also tallarines verdes." },
          def: { es: "Con pesto a la peruana, de albahaca, espinaca y queso fresco.", en: "With Peruvian-style pesto of basil, spinach and fresh cheese." } }
      ] },
    { id: "trucha", L: "T", hw: "tru·cha", ipa: "ˈtɾu.tʃa", g: "f",
      def: { es: "Pez de agua dulce criado en los ríos y lagos fríos de los Andes.", en: "Freshwater fish raised in the cold rivers and lakes of the Andes." },
      subs: [
        { id: "trucha-con-quinua", name: "Trucha con quinua", w: "con quinua", ipa: "ˈtɾu.tʃa kon ˈki.nwa", c: "fondo", t: ["mar"], tl: { es: "pescado", en: "fish" }, aji: 0,
          def: { es: "Trucha acompañada de quinua ({quinua}).", en: "Trout served with quinoa ({quinua})." },
          ej: { q: "…la trucha con quinoa y los tallarines a la huancaina fueron los favoritos.", a: "Chiara M.", l: "es" } }
      ] }
  ];

  var PAGES = [
    { folio: 2, letters: ["A", "C"] },
    { folio: 3, letters: ["H", "L", "P", "Q"] },
    { folio: 4, letters: ["S", "T"] }
  ];

  /* Citas (Google Maps, sin traducir; acortadas con «…») */
  var QUOTES = [
    { a: "Raquel S.", l: "es", q: "Sitio acogedor, con una carta variada de platos típicos peruanos y precios asequibles." },
    { a: "Chiara M.", l: "es", q: "Excelente sitio para comer rico y no muy caro." },
    { a: "Elba L.", l: "es", q: "…comida tradicional hecha al momento. … y excelente relación calidad-precio." },
    { a: "Giovanni V.", l: "es", q: "Recomendado al 100, saludos desde Chile" },
    { a: "Stefania", l: "en", q: "Wow! Seriously we didn’t expect the food were sooo good!" },
    { a: "Dee G.", l: "en", q: "It is probably the best place we have found in the area." },
    { a: "Sinanovic", l: "en", q: "Excellent food, perfectly cooked … The waiter Erika was super kind." },
    { a: "Elmita A.", l: "en", q: "The food was delicious! A bit of a wait but it was a full house. Small place. Highly recommended" }
  ];

  /* =========================================================
     Estado y utilidades
     ========================================================= */
  var lang = "es", filter = "all", mode = "mesa", pax = 2;
  var cart = {};   // id -> cantidad
  var DISH = {};   // id -> plato
  DICT.forEach(function (e) {
    if (e.dish) DISH[e.dish.id] = e.dish;
    (e.subs || []).forEach(function (s) { DISH[s.id] = s; });
  });
  var DISH_ORDER = Object.keys(DISH);

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var t = function (k) { var v = T[lang][k]; return v == null ? T.es[k] : v; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var plain = function (hw) { return hw.replace(/·/g, ""); };
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
  };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Hora de Lima ---------- */
  function limaNow() {
    var parts = {};
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", weekday: "short", hourCycle: "h23" })
        .formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
    } catch (e) {
      var d = new Date(Date.now() - 5 * 3600 * 1000);
      return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), wd: d.getUTCDay(), min: d.getUTCHours() * 60 + d.getUTCMinutes() };
    }
    var wd = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { y: +parts.year, m: +parts.month, d: +parts.day, wd: wd[parts.weekday], min: (+parts.hour % 24) * 60 + (+parts.minute) };
  }
  function ymd(o) { return o.y + "-" + String(o.m).padStart(2, "0") + "-" + String(o.d).padStart(2, "0"); }
  function addDays(iso, n) { var d = new Date(iso + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function hhmm(min) { return Math.floor(min / 60) + ":" + String(min % 60).padStart(2, "0"); }
  function fmtTime(min) {
    if (lang === "es") return hhmm(min);
    var h = Math.floor(min / 60), m = min % 60;
    return ((h % 12) || 12) + (m ? ":" + String(m).padStart(2, "0") : "") + (h < 12 ? " am" : " pm");
  }
  function longDate(iso) {
    try { return new Intl.DateTimeFormat("es-PE", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(iso + "T12:00:00Z")); }
    catch (e) { return iso; }
  }

  /* =========================================================
     Abierto / cerrado
     ========================================================= */
  function statusKey() {
    var n = limaNow();
    if (n.min >= OPEN && n.min < CLOSE) return CLOSE - n.min <= 45 ? "sSoon" : "sOpen";
    return n.min < OPEN ? "sBefore" : "sAfter";
  }
  function renderStatus() {
    var k = statusKey();
    $$("[data-status]").forEach(function (el) { el.textContent = t(k); el.setAttribute("data-state", k); });
    var c = $("[data-closed]");
    if (c) { c.hidden = !(k === "sBefore" || k === "sAfter"); c.textContent = t("closedNote"); }
  }

  /* =========================================================
     Diccionario
     ========================================================= */
  function syl(hw) { return esc(hw).replace(/·/g, '<span class="syl">·</span>'); }
  function xr(txt) {
    return esc(txt).replace(/\{(\w+)\}/g, function (_, id) {
      if (id === "fig1") return '<a class="xr" href="#fig1">' + esc(t("seeFig")).replace(/(\d)/, '<span class="ln">$1</span>') + "</a>";
      var e = DICT.filter(function (x) { return x.id === id; })[0];
      return e ? '<a class="xr" href="#e-' + id + '">→ ' + esc(plain(e.hw)) + "</a>" : "";
    });
  }
  function ipaHTML(s) {
    var w = ("/" + s + "/").split(" ");
    return '<span class="ipa" lang="es-PE">' + w.map(function (x) { return '<span class="nw">' + x + "</span>"; }).join(" ") + "</span>";
  }
  function ajiHTML(n) {
    var dots = "";
    for (var i = 0; i < 3; i++) dots += i < n ? "<b>•</b>" : '<b class="off">•</b>';
    return '<span class="aji" role="img" aria-label="' + esc(t("ajiAria").replace("{n}", n)) + '">ají ' + dots + "</span>";
  }
  function catHTML(d) {
    var bits = [LBL[d.c][lang]];
    if (d.tl) bits.push(d.tl[lang]);
    else d.t.forEach(function (k) { bits.push(LBL[k][lang]); });
    return '<span class="meta"><i class="cat">' + esc(bits.join(" · ")) + "</i> · " + ajiHTML(d.aji) + ".</span>";
  }
  function takeHTML(d) {
    var q = cart[d.id] || 0;
    if (!q) return '<button type="button" class="take__add" data-add="' + d.id + '" aria-label="' + esc(t("addAria").replace("{d}", d.name)) + '">+ ' + esc(t("takeL")) + "</button>";
    return '<span class="take__on"><button type="button" data-q="-1" data-id="' + d.id + '" aria-label="' + esc(t("minusAria").replace("{d}", d.name)) + '">−</button>' +
      '<span class="take__n" aria-live="polite">' + q + '</span><button type="button" data-q="1" data-id="' + d.id + '" aria-label="' + esc(t("plusAria").replace("{d}", d.name)) + '">+</button>' +
      '<span class="take__l">' + esc(t("takeL")) + "</span></span>";
  }
  function takeSlot(d) { return ' <span class="take" data-take="' + d.id + '">' + takeHTML(d) + "</span>"; }
  function ejHTML(ej) {
    if (!ej) return "";
    var o = ej.l === "es" ? "«" : "“", c = ej.l === "es" ? "»" : "”";
    return '<p class="ej"><span class="ej__l">' + esc(t("ej")) + '</span> <i lang="' + ej.l + '">' + o + esc(ej.q) + c + '</i> <span class="ej__a">— ' + esc(ej.a) + ", Google</span></p>";
  }
  function dishAttrs(d) {
    return ' data-dish="' + d.id + '" data-t="' + d.t.join(" ") + '" data-aji="' + d.aji + '"';
  }
  function entryHTML(e) {
    var g = e.g === "f" ? t("gF") : t("gM");
    var d = e.dish;
    var h = '<article class="entry" id="e-' + e.id + '" data-entry="' + e.id + '" data-l="' + e.L + '">';
    h += '<p class="ehead' + (d ? ' self"' + dishAttrs(d) : '"') + '><dfn class="hw">' + syl(e.hw) + "</dfn> " + ipaHTML(e.ipa) + ' <i class="gram">' + g + "</i>" +
      (e.note && /^pl\./.test(e.note.es) ? ' <i class="note">' + esc(e.note[lang]) + "</i>" : "") +
      (d ? " " + catHTML(d) : "") +
      " " + xr(e.def[lang]) +
      (e.note && !/^pl\./.test(e.note.es) ? ' <i class="note">' + esc(e.note[lang]) + "</i>" : "") +
      (d ? takeSlot(d) : "") + "</p>";
    if (e.fig) {
      var f = e.fig;
      h += '<figure class="fig" data-fig-of="' + e.id + '"><img loading="lazy" src="' + IMG(f.img, 600, 600) + '" srcset="' + IMG(f.img, 360, 360) + " 360w, " + IMG(f.img, 600, 600) + ' 600w" sizes="(min-width: 1100px) 240px, (min-width: 760px) 20vw, 42vw" width="600" height="600" alt="' + esc(f.alt[lang]) + '">' +
        '<figcaption><span class="fig__n">' + esc(t("figL")) + " " + f.n + "</span> — " + esc(f.cap[lang]) + "</figcaption></figure>";
    }
    if (d) h += ejHTML(d.ej);
    (e.subs || []).forEach(function (s) {
      var label = s.full ? esc(s.full) : "~ " + esc(s.w);
      h += '<div class="sub"' + dishAttrs(s) + '><p class="sub__p"><b class="sub__w">' + label + "</b>" +
        (s.ipa ? " " + ipaHTML(s.ipa) : "") +
        " " + catHTML(s) + " " + xr(s.def[lang]) +
        (s.note ? ' <i class="note">' + esc(s.note[lang]) + "</i>" : "") +
        takeSlot(s) + "</p>" + ejHTML(s.ej) + "</div>";
    });
    h += "</article>";
    return h;
  }
  function renderDict() {
    var html = PAGES.map(function (p) {
      var last = "", body = "";
      DICT.filter(function (e) { return p.letters.indexOf(e.L) > -1; }).forEach(function (e) {
        if (e.L !== last) { body += '<h3 class="lt" id="l-' + e.L.toLowerCase() + '" data-lt="' + e.L + '">' + e.L + "</h3>"; last = e.L; }
        body += entryHTML(e);
      });
      return '<section class="dpage" data-page="' + p.folio + '" data-folio="' + p.folio + '" aria-label="' + esc(t("pageAria").replace("{n}", p.folio)) + '">' +
        '<div class="pagehead"><span class="pagehead__g" data-guide></span><span class="pagehead__f">' + p.folio + "</span></div>" +
        '<div class="cols">' + body + "</div></section>";
    }).join("") + '<p class="empty" data-empty hidden></p>';
    $("[data-pages]").innerHTML = html;
    $("[data-index]").innerHTML = PAGES.map(function (p) { return p.letters; }).reduce(function (a, b) { return a.concat(b); }, [])
      .map(function (L) { return '<a href="#l-' + L.toLowerCase() + '" data-letter="' + L + '">' + L + "</a>"; }).join("");
    applyFilter();
    if (pageObs) observePages();
  }
  function matches(el) {
    if (filter === "all") return true;
    if (filter === "mild") return el.getAttribute("data-aji") === "0";
    return (" " + el.getAttribute("data-t") + " ").indexOf(" " + filter + " ") > -1;
  }
  function applyFilter() {
    var shown = 0;
    $$(".entry").forEach(function (en) {
      var dishes = $$("[data-dish]", en), any = false;
      dishes.forEach(function (d) {
        var ok = matches(d);
        if (!d.classList.contains("self")) d.hidden = !ok;
        if (ok) { any = true; shown++; }
      });
      en.hidden = filter !== "all" && !any;
    });
    var letters = {};
    $$(".lt").forEach(function (lt) {
      var L = lt.getAttribute("data-lt");
      var vis = $$('.entry[data-l="' + L + '"]').some(function (e) { return !e.hidden; });
      lt.hidden = !vis; letters[L] = vis;
    });
    $$(".dpage").forEach(function (pg) {
      var vis = $$(".entry", pg).filter(function (e) { return !e.hidden; });
      pg.hidden = !vis.length;
      var g = vis.length ? plain(DICT.filter(function (x) { return x.id === vis[0].getAttribute("data-entry"); })[0].hw) : "";
      if (vis.length > 1) g += " — " + plain(DICT.filter(function (x) { return x.id === vis[vis.length - 1].getAttribute("data-entry"); })[0].hw);
      $("[data-guide]", pg).textContent = g;
    });
    var firstVis = $$(".dpage").filter(function (p) { return !p.hidden; })[0];
    var gf = $("[data-guide-first]");
    if (gf) gf.innerHTML = "<i>" + esc(firstVis ? $("[data-guide]", firstVis).textContent : t("fAll")) + "</i>";
    $$("[data-index] a").forEach(function (a) {
      var on = !!letters[a.getAttribute("data-letter")];
      a.classList.toggle("is-off", !on);
      if (on) { a.removeAttribute("aria-disabled"); a.removeAttribute("tabindex"); } else { a.setAttribute("aria-disabled", "true"); a.tabIndex = -1; }
    });
    var empty = $("[data-empty]");
    empty.hidden = shown > 0; empty.textContent = t("empty");
    $$("[data-f]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-f") === filter)); });
  }
  function renderCounts() {
    var c = { all: 0, mar: 0, crio: 0, veg: 0, mild: 0 };
    DISH_ORDER.forEach(function (id) {
      var d = DISH[id]; c.all++;
      d.t.forEach(function (k) { c[k]++; });
      if (d.aji === 0) c.mild++;
    });
    $$("[data-count]").forEach(function (s) { s.textContent = c[s.getAttribute("data-count")]; });
  }

  /* =========================================================
     Pedido para llevar
     ========================================================= */
  function cartCount() { return Object.keys(cart).reduce(function (s, k) { return s + cart[k]; }, 0); }
  function setQty(id, q) {
    if (!DISH[id]) return;
    if (q <= 0) delete cart[id]; else cart[id] = Math.min(q, 20);
    var box = $('[data-take="' + id + '"]');
    if (box) {
      var hadFocus = box.contains(document.activeElement) ? document.activeElement.getAttribute("data-q") || "add" : null;
      box.innerHTML = takeHTML(DISH[id]);
      var on = $(".take__on", box);
      if (on && !reduceMotion) { on.classList.add("pop"); setTimeout(function () { on.classList.remove("pop"); }, 260); }
      if (hadFocus) {
        var target = cart[id] ? $('[data-q="' + (hadFocus === "add" ? "1" : hadFocus) + '"]', box) : $("[data-add]", box);
        if (target) target.focus();
      }
    }
    renderOrder(); renderFootnote(); updatePreview();
  }
  function renderFootnote() {
    var n = cartCount(), fn = $("[data-fn]");
    fn.hidden = n === 0;
    $("[data-fn-txt]").textContent = t("fnTxt").replace("{n}", n + " " + (n === 1 ? t("dish1") : t("dishN")));
  }
  function renderOrder() {
    var ul = $("[data-order]"), empty = $("[data-order-empty]");
    var ids = DISH_ORDER.filter(function (id) { return cart[id]; });
    empty.hidden = ids.length > 0;
    ul.innerHTML = ids.map(function (id) {
      var d = DISH[id];
      return '<li><span class="o-n">' + esc(d.name) + '</span><span class="take__on"><button type="button" data-q="-1" data-id="' + id + '" aria-label="' + esc(t("minusAria").replace("{d}", d.name)) + '">−</button><span class="take__n">' + cart[id] +
        '</span><button type="button" data-q="1" data-id="' + id + '" aria-label="' + esc(t("plusAria").replace("{d}", d.name)) + '">+</button></span></li>';
    }).join("");
  }

  /* =========================================================
     Ficha (reserva / para llevar) → WhatsApp
     ========================================================= */
  var form = $("#ficha");
  function fillTimes() {
    var sel = form.hora, date = form.fecha, now = limaNow(), today = ymd(now);
    date.min = today;
    if (!date.value || date.value < today) date.value = now.min > LAST_BOOK - 30 ? addDays(today, 1) : today;
    var prev = sel.value;
    var first = date.value === today ? Math.max(OPEN, Math.ceil((now.min + 30) / 30) * 30) : OPEN;
    var opts = [];
    for (var m = OPEN; m <= LAST_BOOK; m += 30) if (m >= first) opts.push('<option value="' + hhmm(m) + '">' + fmtTime(m) + "</option>");
    if (!opts.length) { date.value = addDays(today, 1); return fillTimes(); }
    sel.innerHTML = opts.join("");
    sel.value = prev && $('option[value="' + prev + '"]', sel) ? prev : ($('option[value="20:00"]', sel) ? "20:00" : sel.options[0].value);
  }
  function pickupBase() {
    var now = limaNow(), today = ymd(now);
    if (now.min >= OPEN && now.min < CLOSE - 30) return { rel: "hoy", start: Math.max(OPEN + 30, Math.ceil((now.min + 30) / 15) * 15), asap: true };
    if (now.min < OPEN) return { rel: "hoy", start: OPEN + 30, asap: false };
    return { rel: "manana", start: OPEN + 30, asap: false, day: addDays(today, 1) };
  }
  function fillPickup() {
    var sel = form.recojo, b = pickupBase(), prev = sel.value, html = [];
    if (b.asap) html.push('<option value="asap">' + esc(t("asap")) + "</option>");
    for (var m = b.start; m <= CLOSE - 30; m += 15) html.push('<option value="' + hhmm(m) + '">' + fmtTime(m) + " · " + t(b.rel) + "</option>");
    sel.innerHTML = html.join("");
    if (prev && $('option[value="' + prev + '"]', sel)) sel.value = prev;
  }
  function buildMessage() {
    var name = form.nombre.value.trim(), note = form.nota.value.trim(), L = [];
    if (mode === "mesa") {
      L.push("Hola, La Perla Criolla. Quisiera reservar una mesa:");
      L.push("• Fecha: " + longDate(form.fecha.value));
      L.push("• Hora: " + form.hora.value);
      L.push("• Personas: " + pax);
    } else {
      L.push("Hola, La Perla Criolla. Quisiera hacer un pedido para llevar:");
      var ids = DISH_ORDER.filter(function (id) { return cart[id]; });
      if (ids.length) ids.forEach(function (id) { L.push("• " + cart[id] + " × " + DISH[id].name); });
      else L.push("• (sin platos todavía)");
      var b = pickupBase(), v = form.recojo.value;
      L.push("• Recojo: " + (v === "asap" ? "lo antes posible" : v + " (" + (b.rel === "hoy" ? "hoy" : "mañana") + ")"));
    }
    L.push("• Nombre: " + (name || "…"));
    if (note) L.push("• Nota: " + note);
    if (lang === "en") L.push("(Cliente habla inglés)");
    L.push("");
    L.push("Enviado desde la web");
    return L.join("\n");
  }
  function updatePreview() { $("[data-preview]").textContent = buildMessage(); }
  function setMode(m, focus) {
    mode = m === "llevar" ? "llevar" : "mesa";
    $$('input[name="modo"]', form).forEach(function (r) { r.checked = r.value === mode; });
    $$("[data-for]", form).forEach(function (f) { f.hidden = f.getAttribute("data-for") !== mode; });
    $("[data-ficha-title]").textContent = mode === "mesa" ? t("fichaMesa") : t("fichaTake");
    showErr("");
    updatePreview();
    if (focus) $('input[name="modo"][value="' + mode + '"]', form).focus({ preventScroll: true });
  }
  function showErr(msg, field) {
    $("[data-err]").textContent = msg;
    $$("[aria-invalid]", form).forEach(function (el) { el.removeAttribute("aria-invalid"); });
    if (field) { field.setAttribute("aria-invalid", "true"); field.focus(); }
  }
  function validate() {
    var now = limaNow(), today = ymd(now);
    if (mode === "mesa") {
      var d = form.fecha.value, h = form.hora.value;
      if (!d || d < today) { showErr(t("errDate"), form.fecha); return false; }
      if (d === today && h) { var p = h.split(":"); if (+p[0] * 60 + (+p[1]) <= now.min) { showErr(t("errDate"), form.hora); return false; } }
    } else if (!cartCount()) { showErr(t("errOrder")); return false; }
    if (!form.nombre.value.trim()) { showErr(t("errName"), form.nombre); return false; }
    showErr(""); return true;
  }
  function setPax(n) {
    pax = Math.max(1, Math.min(20, n));
    form.pax.value = pax;
    $$("[data-step]", form).forEach(function (b) { b.disabled = (b.getAttribute("data-step") === "-1" && pax <= 1) || (b.getAttribute("data-step") === "1" && pax >= 20); });
    updatePreview();
  }

  /* =========================================================
     Citas
     ========================================================= */
  function renderQuotes() {
    var list = QUOTES.filter(function (q) { return q.l === lang; }).concat(QUOTES.filter(function (q) { return q.l !== lang; }));
    $("[data-quotes]").innerHTML = list.map(function (q) {
      var o = q.l === "es" ? "«" : "“", c = q.l === "es" ? "»" : "”";
      return '<li class="quote"><blockquote lang="' + q.l + '"><p>' + o + esc(q.q) + c + '</p></blockquote> <cite>— ' + esc(q.a) + ", " + esc(t("src")) +
        (q.l !== lang ? ' <span class="sc">(' + esc(q.l === "es" ? t("lEs") : t("lEn")) + ")</span>" : "") + "</cite></li>";
    }).join("");
  }

  /* =========================================================
     Idioma
     ========================================================= */
  function applyLang(L, save) {
    lang = L === "en" ? "en" : "es";
    document.documentElement.lang = lang;
    document.title = t("title");
    $$("[data-i18n]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (v == null) return;
      if (v.indexOf("<") > -1) el.innerHTML = v; else el.textContent = v;
    });
    $$("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    $$("[data-i18n-ph]").forEach(function (el) { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))); });
    $$("[data-i18n-alt]").forEach(function (el) { el.setAttribute("alt", t(el.getAttribute("data-i18n-alt"))); });
    $$("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    renderDict(); renderCounts(); renderQuotes(); renderStatus();
    fillTimes(); fillPickup(); renderOrder(); renderFootnote(); setMode(mode);
    if (save) {
      store.set("lpc-lang", lang);
      try { var u = new URL(location.href); u.searchParams.set("lang", lang); history.replaceState(null, "", u); } catch (e) {}
    }
  }

  /* =========================================================
     Folio, uñeros activos
     ========================================================= */
  var pageObs = null, currentFolio = "1";
  function setActive(el) {
    var folio = el.getAttribute("data-folio") || "1";
    if (folio !== currentFolio) { currentFolio = folio; $(".rh__folio").textContent = folio; }
    var letters = [];
    if (el.classList.contains("dpage")) {
      var pg = PAGES.filter(function (p) { return String(p.folio) === folio; })[0];
      letters = pg ? pg.letters : [];
    }
    $$("[data-index] a").forEach(function (a) { a.classList.toggle("is-here", letters.indexOf(a.getAttribute("data-letter")) > -1); });
  }
  function observePages() {
    if (!("IntersectionObserver" in window)) return;
    if (pageObs) pageObs.disconnect();
    pageObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target); });
    }, { rootMargin: "-38% 0px -58% 0px" });
    $$(".hero, .dicc > .sect, .dpage, .reserva, .citas, .donde, .colophon").forEach(function (el) { pageObs.observe(el); });
  }

  /* =========================================================
     Eventos
     ========================================================= */
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-lang],[data-f],[data-add],[data-q],[data-step],.demo__x,[data-fn],[data-index] a,.order__empty a");
    if (!el) return;
    if (el.hasAttribute("data-lang")) applyLang(el.getAttribute("data-lang"), true);
    else if (el.hasAttribute("data-f")) { filter = el.getAttribute("data-f"); applyFilter(); }
    else if (el.hasAttribute("data-add")) setQty(el.getAttribute("data-add"), 1);
    else if (el.hasAttribute("data-q")) { var id = el.getAttribute("data-id"); setQty(id, (cart[id] || 0) + (+el.getAttribute("data-q"))); }
    else if (el.hasAttribute("data-step")) setPax(pax + (+el.getAttribute("data-step")));
    else if (el.classList.contains("demo__x")) { $("#demo").classList.add("is-off"); store.set("lpc-demo", "off"); }
    else if (el.hasAttribute("data-fn")) setMode("llevar");
    else if (el.closest("[data-index]")) {
      if (el.classList.contains("is-off")) { e.preventDefault(); return; }
      var lt = document.getElementById(el.getAttribute("href").slice(1));
      if (lt) { e.preventDefault(); lt.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" }); history.replaceState(null, "", "#" + lt.id); }
    }
  });
  form.addEventListener("change", function (e) {
    if (e.target.name === "modo") setMode(e.target.value);
    if (e.target === form.fecha) fillTimes();
    updatePreview();
  });
  form.addEventListener("input", function () { updatePreview(); });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validate()) return;
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(buildMessage()), "_blank", "noopener");
  });

  /* la nota al pie se aparta cuando la ficha está a la vista */
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { $("[data-fn]").classList.toggle("is-away", en[0].isIntersecting); }, { threshold: 0.15 }).observe(form);
  }

  /* =========================================================
     Inicio
     ========================================================= */
  if (store.get("lpc-demo") === "off") $("#demo").classList.add("is-off");
  var qp = null; try { qp = new URL(location.href).searchParams.get("lang"); } catch (e) {}
  applyLang(qp || store.get("lpc-lang") || "es", false);
  setPax(2);
  var proofBox = $("[data-proof]");
  if (proofBox && window.matchMedia("(min-width: 760px)").matches) proofBox.open = true;
  observePages();
  setInterval(function () { renderStatus(); }, 60000);
})();
