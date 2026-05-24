/* ============================================================
   PAN & MÁS — Multi-Language Support
   Languages: ES (default) · CA · EN
   applyLang() uses innerHTML — never textContent
   ============================================================ */

const LANG_KEY = 'pm_lang';

const translations = {

  /* ─────────────────────────────────────────
     ESPAÑOL (default)
  ───────────────────────────────────────── */
  es: {
    /* NAV */
    'nav.about':   'Nosotros',
    'nav.menu':    'Menú',
    'nav.drinks':  'Bebidas',
    'nav.gallery': 'Galería',
    'nav.findus':  'Encuéntranos',
    'nav.reserve': 'Reservar',
    'nav.aria':    'Navegación principal',
    'nav.toggle.open':  'Abrir menú',
    'nav.toggle.close': 'Cerrar menú',

    /* HERO */
    'hero.eyebrow':  'Brunch · Bakery · Coffee · Barcelona',
    'hero.headline': 'Barcelona todavía no lo sabe...<br>pero va a necesitar este brunch.',
    'hero.sub':      'Fusión español-asiática en el corazón de Barcelona.',
    'hero.cta':      'Ver el Menú',
    'hero.cta2':     'Reservar mesa',

    /* ABOUT */
    'about.label':   'Nuestra historia',
    'about.heading': 'Donde Europa se encuentra con Asia, al desayuno.',
    'about.p1':      'En Pan & Más hemos tomado lo mejor del brunch europeo y la cultura café asiática y los hemos mezclado con mucho cariño. El resultado: una carta que no te esperabas, en el sitio donde menos te lo imaginabas.',
    'about.p2':      'Bagels con huevos Benedict, arroz con filete y huevo onsen, bubble teas artesanales, kakigori japonés... Somos raros, lo sabemos. Y por eso nos quieren.',
    'about.badge.title': 'Gran Via, 654',
    'about.badge.sub': 'Barcelona, España',
    'about.cta':     'Ver la carta completa',

    /* MENU */
    'menu.label':   'Lo que servimos',
    'menu.heading': 'Nuestra Carta',
    'menu.sub':     'Ingredientes frescos, recetas que viajan. Disponible de lunes a miércoles y viernes a domingo.',
    'menu.aria':    'Categorías del menú',
    'menu.tab.brunch':  'Brunch',
    'menu.tab.light':   'Light & Saludable',
    'menu.tab.snacks':  'Snacks',
    'menu.tab.pasta':   'Pasta',
    'menu.tab.mains':   'Platos Principales',
    'menu.tab.pizza':   'Mini Pizza',

    /* MENU — Brunch items */
    'menu.brunch.1.name': 'Ciabatta de Aguacate y Setas con Trufa Negra',
    'menu.brunch.1.en':   'Black Truffle Avocado &amp; Mushroom Ciabatta',
    'menu.brunch.2.name': 'Huevos Benedict con Aguacate y Panceta',
    'menu.brunch.2.en':   'Avocado &amp; Bacon Eggs Benedict',
    'menu.brunch.3.name': 'Tostada con Tomate Confitado y Ragú de Ternera',
    'menu.brunch.3.en':   'Confit Tomato &amp; Beef Ragú Tostada',
    'menu.brunch.4.name': 'Bagel con Arándanos y Queso Crema',
    'menu.brunch.4.en':   'Blueberry Cream Cheese Bagel',
    'menu.brunch.5.name': 'Bagel con Huevos Benedict y Ternera Especiada',
    'menu.brunch.5.en':   'Spicy Beef Eggs Benedict Bagel',
    'menu.brunch.6.name': 'Bagel Dúo',
    'menu.brunch.6.en':   'Duo Bagel',

    /* MENU — Light & Saludable */
    'menu.light.1.name': 'Ensalada de Pollo Crujiente',
    'menu.light.1.en':   'Crispy Chicken Cutlet Salad',
    'menu.light.2.name': 'Ensalada con Filete de Ternera',
    'menu.light.2.en':   'Steak Salad',
    'menu.light.3.name': 'Ensalada Templada de Muslo de Pollo con Miel',
    'menu.light.3.en':   'Honey-Glazed Chicken Drumstick Warm Salad',

    /* MENU — Snacks */
    'menu.snacks.1.name': 'Patatas Fritas',
    'menu.snacks.1.en':   'French Fries',
    'menu.snacks.2.name': 'Patatas Fritas con Trufa Negra',
    'menu.snacks.2.en':   'Black Truffle Fries',
    'menu.snacks.3.name': 'Alitas de Pollo con Miel',
    'menu.snacks.3.en':   'Honey Chicken Wings',
    'menu.snacks.4.name': 'Bocaditos Coreanos de Queso',
    'menu.snacks.4.en':   'Korean Cheese Balls',
    'menu.snacks.5.name': 'Combo Crujiente',
    'menu.snacks.5.en':   'Crispy Platter',

    /* MENU — Pasta */
    'menu.pasta.1.name': 'Pasta de Mariscos con Crema Picante',
    'menu.pasta.1.en':   'Spicy Cream Seafood Pasta',
    'menu.pasta.2.name': 'Ñoquis de Patata con Pesto de Albahaca',
    'menu.pasta.2.en':   'Potato Gnocchi with Basil Pesto',
    'menu.pasta.3.name': 'Tagliatelle con Ragú de Ternera y Albahaca',
    'menu.pasta.3.en':   'Tagliatelle with Beef Ragú and Basil',
    'menu.pasta.4.name': 'Pasta con Trufa Negra y Setas',
    'menu.pasta.4.en':   'Black Truffle &amp; Mushroom Pasta',

    /* MENU — Mains */
    'menu.mains.1.name':  'Pollo Asado',
    'menu.mains.1.en':    'Roasted Chicken',
    'menu.mains.1.note':  'Medio / Entero',
    'menu.mains.2.name':  'Arroz al Horno con Pollo al Curry',
    'menu.mains.2.en':    'Baked Curry Chicken Rice',
    'menu.mains.3.name':  'Hamburguesa de Ternera con Queso',
    'menu.mains.3.en':    'Beef Cheeseburger',
    'menu.mains.4.name':  'Arroz con Pollo al Curry',
    'menu.mains.4.en':    'Curry Chicken Rice',
    'menu.mains.5.name':  'Arroz con Chuleta de Cerdo al Curry',
    'menu.mains.5.en':    'Pork Cutlet Rice',
    'menu.mains.6.name':  'Arroz con Filete de Ternera y Huevo Onsen',
    'menu.mains.6.en':    'Steak Rice with Onsen Egg',

    /* MENU — Mini Pizza */
    'menu.pizza.1.name': 'Pizza de Queso',
    'menu.pizza.1.en':   'Cheese Pizza',
    'menu.pizza.2.name': 'Pizza de Maíz',
    'menu.pizza.2.en':   'Sweet Corn Pizza',
    'menu.pizza.3.name': 'Pizza de Pollo Picante',
    'menu.pizza.3.en':   'Spicy Chicken Pizza',
    'menu.pizza.4.name': 'Pizza Mixta',
    'menu.pizza.4.en':   'Mixed Pizza',

    /* DRINKS */
    'drinks.label':   'Nuestras Bebidas',
    'drinks.heading': 'Tés, Lattes & Bubble Tea',
    'drinks.sub':     'Desde el café de siempre hasta tés de temporada y bubble teas artesanales. Hay uno para ti.',
    'drinks.aria':    'Categorías de bebidas',
    'drinks.tab.lattes': 'Lattes Especiales',
    'drinks.tab.top':    'Bebidas Top',
    'drinks.tab.bubble': 'Bubble Tea',
    'drinks.tab.fruit':  'Tés con Frutas',
    'drinks.new':        'NUEVO',

    /* DRINKS — Lattes */
    'drinks.latte.1.name': 'Café Vienés',
    'drinks.latte.2.name': 'Latte de Pistacho',
    'drinks.latte.3.name': 'Latte de Maíz',
    'drinks.latte.4.name': 'Latte Rosa',

    /* DRINKS — Top */
    'drinks.top.1.name': 'Latte de Matcha y Fresa',
    'drinks.top.2.name': 'Latte de Menta',
    'drinks.top.3.name': 'Té Rojo con Leche y Tapioca',
    'drinks.top.4.name': 'Jazmín con Leche y Tapioca',

    /* DRINKS — Bubble Tea */
    'drinks.bubble.1.name': 'Tapioca Milk Tea',
    'drinks.bubble.1.sub':  'Té con leche y tapioca',
    'drinks.bubble.2.name': 'Jasmine Milk Green Tea',
    'drinks.bubble.2.sub':  'Té verde de jazmín con leche',
    'drinks.bubble.3.name': 'Lychee Milk Green Tea',
    'drinks.bubble.3.sub':  'Té verde de lichi con leche',
    'drinks.bubble.4.name': 'Oolong Milk Tea with Whipped Cream',
    'drinks.bubble.4.sub':  'Té oolong con nata montada',
    'drinks.bubble.5.name': 'Mint Jasmine Milk Tea',
    'drinks.bubble.5.sub':  'Té de menta y jazmín con leche',
    'drinks.bubble.6.name': 'Taro Cream Milk Tea',
    'drinks.bubble.6.sub':  'Té con leche y crema de taro',
    'drinks.bubble.7.name': 'Mochi Crème Brûlée Milk Tea',
    'drinks.bubble.7.sub':  'Té con mochi y crema brûlée',
    'drinks.bubble.8.name': 'Grass Jelly Milk Tea',
    'drinks.bubble.8.sub':  'Té con gelatina de hierbas',

    /* DRINKS — Fruit Teas */
    'drinks.fruit.1.name': 'Té Verde de Jazmín con Limón',
    'drinks.fruit.2.name': 'Té Verde de Jazmín con Pomelo',
    'drinks.fruit.3.name': 'Té Verde de Jazmín con Limón y Fresa',
    'drinks.fruit.4.name': 'Té Verde con Osmanthus y Limón',
    'drinks.fruit.5.name': 'Té Verde con Piña Maracuyá',

    /* DESSERTS */
    'desserts.label':   'Dulces & Kakigori',
    'desserts.heading': 'El Rincón Dulce',
    'desserts.sub':     'De los postres asiáticos que te cambian la vida al kakigori japonés que no sabías que necesitabas.',
    'kakigori.title':   'Kakigori — Hielo Raspado Japonés',
    'kakigori.desc':    'El kakigori es el postre del verano japonés: hielo raspado finísimo, siropes naturales y toppings sorprendentes. En Pan & Más lo hacemos con ingredientes de verdad y combinaciones que no encontrarás en ningún otro sitio de Barcelona.',

    /* GALLERY */
    'gallery.label':   'Momentos',
    'gallery.heading': 'El Ambiente',
    'gallery.ig':      'Síguenos en Instagram',
    'gallery.ig.aria': 'Síguenos en Instagram @panymasbarcelona',

    /* FIND US */
    'findus.label':   'Encuéntranos',
    'findus.heading': 'Ven a Vernos',
    'findus.address.title': 'Pan & Más',
    'findus.address.street': 'Gran Via de les Corts Catalanes, 654',
    'findus.address.city':   'Barcelona, 08010',
    'findus.hours.label':    'Horario',
    'findus.hours.monwed':   'Lun – Mié',
    'findus.hours.thu':      'Jueves',
    'findus.hours.closed':   'Cerrado',
    'findus.hours.frisun':   'Vie – Dom',
    'findus.hours.time':     '08:00 – 22:00',
    'findus.wa.title':       '¿Vamos a por el brunch?',
    'findus.wa.sub':         'Reserva por WhatsApp y te aseguramos mesa. Fácil, rápido, sin formularios.',
    'findus.wa.cta':         'Reservar por WhatsApp',
    'findus.map.link':       'Abrir en Google Maps',
    'findus.social.label':   'Síguenos',
    'findus.social.ig':      '@panymasbarcelona en Instagram',

    /* FOOTER */
    'footer.tagline':  'Fusión español-asiática. Brunch, bakery y café en Gran Via, Barcelona.',
    'footer.nav.title': 'Navegar',
    'footer.hours.title': 'Horario',
    'footer.copy':     '&copy; {year} Pan &amp; Más Barcelona. Todos los derechos reservados.',
    'footer.privacy':  'Política de Privacidad',

    /* COOKIE */
    'cookie.desc':      'Usamos cookies para analizar el tráfico y mejorar tu experiencia. Requerido por el RGPD.',
    'cookie.accept':    'Aceptar',
    'cookie.necessary': 'Solo necesarias',

    /* LOADING */
    'loader.sub': 'Brunch · Bakery · Coffee',

    /* WHATSAPP */
    'whatsapp.message': 'Hola! Me gustaría reservar una mesa en Pan & Más Barcelona. 😊',
    'whatsapp.aria':    'Reservar por WhatsApp',
    'back.top.aria':    'Volver arriba',

    /* REVIEWS */
    'reviews.label':    'RESEÑAS',
    'reviews.heading':  'Lo que dicen nuestros clientes',
    'reviews.score':    '5.0',
    'reviews.source':   'Google Reviews',
    'reviews.cta':      'Ver en Google',
    'reviews.1.name':   'Andrej Ch',
    'reviews.1.text':   'Porción perfecta, carne muy bien cocinada y gran salsa. Ambiente tranquilo y acogedor. El precio también es muy bueno.',
    'reviews.2.name':   'Maria Mosquera',
    'reviews.2.text':   'Nos alojamos en el hotel de al lado y encontramos este lugar muy amigable. Disfrutamos de nuestros cafés y almuerzos diarios aquí, el ambiente es genial. Lo recomiendo totalmente a locales y viajeros.',
    'reviews.3.name':   'Mario Mosquera',
    'reviews.3.text':   'Nos alojamos al lado de Pan y Más y hemos desayunado y almorzado aquí. ¡El servicio es excelente! ¡La comida es increíble! Les doy un 5 sobre 5. ❤️',
    'reviews.4.name':   'Sandra Pajares',
    'reviews.4.text':   'La comida estaba buenísima, intento visitarlos cada vez que vengo a Barcelona. Recomiendo su latte de matcha con fresa 🩷',
  },

  /* ─────────────────────────────────────────
     CATALÀ
  ───────────────────────────────────────── */
  ca: {
    /* NAV */
    'nav.about':   'Nosaltres',
    'nav.menu':    'Carta',
    'nav.drinks':  'Begudes',
    'nav.gallery': 'Galeria',
    'nav.findus':  'Troba\'ns',
    'nav.reserve': 'Reservar',
    'nav.aria':    'Navegació principal',
    'nav.toggle.open':  'Obrir menú',
    'nav.toggle.close': 'Tancar menú',

    /* HERO */
    'hero.eyebrow':  'Brunch · Bakery · Coffee · Barcelona',
    'hero.headline': 'Barcelona encara no ho sap...<br>però necessitarà aquest brunch.',
    'hero.sub':      'Fusió hispano-asiàtica al cor de Barcelona.',
    'hero.cta':      'Veure la Carta',
    'hero.cta2':     'Reservar taula',

    /* ABOUT */
    'about.label':   'La nostra història',
    'about.heading': 'On Europa es troba amb Àsia, a l\'esmorzar.',
    'about.p1':      'A Pan & Más hem agafat el millor del brunch europeu i la cultura cafè asiàtica i els hem barrejat amb molt de cor. El resultat: una carta que no t\'esperaves, al lloc on menys t\'ho imaginaves.',
    'about.p2':      'Bagels amb ous Benedict, arròs amb bistec i ou onsen, bubble teas artesanals, kakigori japonès... Som estranys, ho sabem. I per això ens estimen.',
    'about.badge.title': 'Gran Via, 654',
    'about.badge.sub': 'Barcelona, Espanya',
    'about.cta':     'Veure la carta completa',

    /* MENU */
    'menu.label':   'El que servim',
    'menu.heading': 'La Nostra Carta',
    'menu.sub':     'Ingredients frescos, receptes que viatgen. Disponible de dilluns a dimecres i divendres a diumenge.',
    'menu.aria':    'Categories del menú',
    'menu.tab.brunch':  'Brunch',
    'menu.tab.light':   'Light & Saludable',
    'menu.tab.snacks':  'Snacks',
    'menu.tab.pasta':   'Pasta',
    'menu.tab.mains':   'Plats Principals',
    'menu.tab.pizza':   'Mini Pizza',

    /* MENU — Brunch items */
    'menu.brunch.1.name': 'Ciabatta d\'Alvocat i Bolets amb Tòfona Negra',
    'menu.brunch.1.en':   'Black Truffle Avocado &amp; Mushroom Ciabatta',
    'menu.brunch.2.name': 'Ous Benedict amb Alvocat i Bacó',
    'menu.brunch.2.en':   'Avocado &amp; Bacon Eggs Benedict',
    'menu.brunch.3.name': 'Torrada amb Tomàquet Confitat i Ragú de Vedella',
    'menu.brunch.3.en':   'Confit Tomato &amp; Beef Ragú Tostada',
    'menu.brunch.4.name': 'Bagel amb Nabius i Formatge Crema',
    'menu.brunch.4.en':   'Blueberry Cream Cheese Bagel',
    'menu.brunch.5.name': 'Bagel amb Ous Benedict i Vedella Especiada',
    'menu.brunch.5.en':   'Spicy Beef Eggs Benedict Bagel',
    'menu.brunch.6.name': 'Bagel Duo',
    'menu.brunch.6.en':   'Duo Bagel',

    /* MENU — Light */
    'menu.light.1.name': 'Amanida de Pollastre Cruixent',
    'menu.light.1.en':   'Crispy Chicken Cutlet Salad',
    'menu.light.2.name': 'Amanida amb Filet de Vedella',
    'menu.light.2.en':   'Steak Salad',
    'menu.light.3.name': 'Amanida Tèbia de Cuixa de Pollastre amb Mel',
    'menu.light.3.en':   'Honey-Glazed Chicken Drumstick Warm Salad',

    /* MENU — Snacks */
    'menu.snacks.1.name': 'Patates Fregides',
    'menu.snacks.1.en':   'French Fries',
    'menu.snacks.2.name': 'Patates Fregides amb Tòfona Negra',
    'menu.snacks.2.en':   'Black Truffle Fries',
    'menu.snacks.3.name': 'Aletes de Pollastre amb Mel',
    'menu.snacks.3.en':   'Honey Chicken Wings',
    'menu.snacks.4.name': 'Bocins Coreans de Formatge',
    'menu.snacks.4.en':   'Korean Cheese Balls',
    'menu.snacks.5.name': 'Combo Cruixent',
    'menu.snacks.5.en':   'Crispy Platter',

    /* MENU — Pasta */
    'menu.pasta.1.name': 'Pasta de Mariscs amb Crema Picant',
    'menu.pasta.1.en':   'Spicy Cream Seafood Pasta',
    'menu.pasta.2.name': 'Nyoquis de Patata amb Pesto d\'Alfàbrega',
    'menu.pasta.2.en':   'Potato Gnocchi with Basil Pesto',
    'menu.pasta.3.name': 'Tagliatelle amb Ragú de Vedella i Alfàbrega',
    'menu.pasta.3.en':   'Tagliatelle with Beef Ragú and Basil',
    'menu.pasta.4.name': 'Pasta amb Tòfona Negra i Bolets',
    'menu.pasta.4.en':   'Black Truffle &amp; Mushroom Pasta',

    /* MENU — Mains */
    'menu.mains.1.name':  'Pollastre Rostit',
    'menu.mains.1.en':    'Roasted Chicken',
    'menu.mains.1.note':  'Mig / Sencer',
    'menu.mains.2.name':  'Arròs al Forn amb Pollastre al Curri',
    'menu.mains.2.en':    'Baked Curry Chicken Rice',
    'menu.mains.3.name':  'Hamburguesa de Vedella amb Formatge',
    'menu.mains.3.en':    'Beef Cheeseburger',
    'menu.mains.4.name':  'Arròs amb Pollastre al Curri',
    'menu.mains.4.en':    'Curry Chicken Rice',
    'menu.mains.5.name':  'Arròs amb Costella de Porc al Curri',
    'menu.mains.5.en':    'Pork Cutlet Rice',
    'menu.mains.6.name':  'Arròs amb Filet de Vedella i Ou Onsen',
    'menu.mains.6.en':    'Steak Rice with Onsen Egg',

    /* MENU — Mini Pizza */
    'menu.pizza.1.name': 'Pizza de Formatge',
    'menu.pizza.1.en':   'Cheese Pizza',
    'menu.pizza.2.name': 'Pizza de Blat de Moro',
    'menu.pizza.2.en':   'Sweet Corn Pizza',
    'menu.pizza.3.name': 'Pizza de Pollastre Picant',
    'menu.pizza.3.en':   'Spicy Chicken Pizza',
    'menu.pizza.4.name': 'Pizza Mixta',
    'menu.pizza.4.en':   'Mixed Pizza',

    /* DRINKS */
    'drinks.label':   'Les Nostres Begudes',
    'drinks.heading': 'Tes, Lattes i Bubble Tea',
    'drinks.sub':     'Del cafè de sempre als tes de temporada i bubble teas artesanals. N\'hi ha un per a tu.',
    'drinks.aria':    'Categories de begudes',
    'drinks.tab.lattes': 'Lattes Especials',
    'drinks.tab.top':    'Begudes Top',
    'drinks.tab.bubble': 'Bubble Tea',
    'drinks.tab.fruit':  'Tes amb Fruites',
    'drinks.new':        'NOU',

    /* DRINKS — Lattes */
    'drinks.latte.1.name': 'Cafè Vienès',
    'drinks.latte.2.name': 'Latte de Pistatx',
    'drinks.latte.3.name': 'Latte de Blat de Moro',
    'drinks.latte.4.name': 'Latte Rosa',

    /* DRINKS — Top */
    'drinks.top.1.name': 'Latte de Matcha i Maduixa',
    'drinks.top.2.name': 'Latte de Menta',
    'drinks.top.3.name': 'Te Vermell amb Llet i Tapioca',
    'drinks.top.4.name': 'Gessamí amb Llet i Tapioca',

    /* DRINKS — Bubble Tea */
    'drinks.bubble.1.name': 'Tapioca Milk Tea',
    'drinks.bubble.1.sub':  'Te amb llet i tapioca',
    'drinks.bubble.2.name': 'Jasmine Milk Green Tea',
    'drinks.bubble.2.sub':  'Te verd de gessamí amb llet',
    'drinks.bubble.3.name': 'Lychee Milk Green Tea',
    'drinks.bubble.3.sub':  'Te verd de litxi amb llet',
    'drinks.bubble.4.name': 'Oolong Milk Tea with Whipped Cream',
    'drinks.bubble.4.sub':  'Te oolong amb nata',
    'drinks.bubble.5.name': 'Mint Jasmine Milk Tea',
    'drinks.bubble.5.sub':  'Te de menta i gessamí amb llet',
    'drinks.bubble.6.name': 'Taro Cream Milk Tea',
    'drinks.bubble.6.sub':  'Te amb llet i crema de taro',
    'drinks.bubble.7.name': 'Mochi Crème Brûlée Milk Tea',
    'drinks.bubble.7.sub':  'Te amb mochi i crema cremada',
    'drinks.bubble.8.name': 'Grass Jelly Milk Tea',
    'drinks.bubble.8.sub':  'Te amb gelatina d\'herbes',

    /* DRINKS — Fruit Teas */
    'drinks.fruit.1.name': 'Te Verd de Gessamí amb Llimona',
    'drinks.fruit.2.name': 'Te Verd de Gessamí amb Pomelo',
    'drinks.fruit.3.name': 'Te Verd de Gessamí amb Llimona i Maduixa',
    'drinks.fruit.4.name': 'Te Verd amb Osmanthus i Llimona',
    'drinks.fruit.5.name': 'Te Verd amb Pinya i Maracujà',

    /* DESSERTS */
    'desserts.label':   'Dolços i Kakigori',
    'desserts.heading': 'El Racó Dolç',
    'desserts.sub':     'Dels postres asiàtics que et canvien la vida al kakigori japonès que no sabies que necessitaves.',
    'kakigori.title':   'Kakigori — Gel Ratllat Japonès',
    'kakigori.desc':    'El kakigori és el postre de l\'estiu japonès: gel ratllat finíssim, sirops naturals i toppings sorprenents. A Pan & Más el fem amb ingredients de debò i combinacions que no trobaràs a cap altre lloc de Barcelona.',

    /* GALLERY */
    'gallery.label':   'Moments',
    'gallery.heading': 'L\'Ambient',
    'gallery.ig':      'Segueix-nos a Instagram',
    'gallery.ig.aria': 'Segueix-nos a Instagram @panymasbarcelona',

    /* FIND US */
    'findus.label':   'Troba\'ns',
    'findus.heading': 'Vine a Veure\'ns',
    'findus.address.title': 'Pan & Más',
    'findus.address.street': 'Gran Via de les Corts Catalanes, 654',
    'findus.address.city':   'Barcelona, 08010',
    'findus.hours.label':    'Horari',
    'findus.hours.monwed':   'Dll – Dim',
    'findus.hours.thu':      'Dijous',
    'findus.hours.closed':   'Tancat',
    'findus.hours.frisun':   'Div – Diu',
    'findus.hours.time':     '08:00 – 22:00',
    'findus.wa.title':       'Anem a per el brunch?',
    'findus.wa.sub':         'Reserva per WhatsApp i t\'assegurem taula. Fàcil, ràpid, sense formularis.',
    'findus.wa.cta':         'Reservar per WhatsApp',
    'findus.map.link':       'Obrir a Google Maps',
    'findus.social.label':   'Segueix-nos',
    'findus.social.ig':      '@panymasbarcelona a Instagram',

    /* FOOTER */
    'footer.tagline':  'Fusió hispano-asiàtica. Brunch, bakery i cafè a Gran Via, Barcelona.',
    'footer.nav.title': 'Navegar',
    'footer.hours.title': 'Horari',
    'footer.copy':     '&copy; {year} Pan &amp; Más Barcelona. Tots els drets reservats.',
    'footer.privacy':  'Política de Privacitat',

    /* COOKIE */
    'cookie.desc':      'Fem servir cookies per analitzar el tràfic i millorar la teva experiència. Requerit pel RGPD.',
    'cookie.accept':    'Acceptar',
    'cookie.necessary': 'Només necessàries',

    /* LOADING */
    'loader.sub': 'Brunch · Bakery · Coffee',

    /* WHATSAPP */
    'whatsapp.message': 'Hola! M\'agradaria reservar una taula a Pan & Más Barcelona. 😊',
    'whatsapp.aria':    'Reservar per WhatsApp',
    'back.top.aria':    'Tornar a dalt',

    /* REVIEWS */
    'reviews.label':    'RESSENYES',
    'reviews.heading':  'El que diuen els nostres clients',
    'reviews.score':    '5.0',
    'reviews.source':   'Google Reviews',
    'reviews.cta':      'Veure a Google',
    'reviews.1.name':   'Andrej Ch',
    'reviews.1.text':   'Porció perfecta, carn molt ben cuinada i gran salsa. Ambient tranquil i acollidor. El preu també és molt bo.',
    'reviews.2.name':   'Maria Mosquera',
    'reviews.2.text':   'Ens allotgem a l\'hotel del costat i hem trobat aquest lloc molt acollidor. Gaudim dels nostres cafès i dinars aquí cada dia. El recomanem totalment a locals i viatgers.',
    'reviews.3.name':   'Mario Mosquera',
    'reviews.3.text':   'Ens allotgem al costat de Pan y Más i hem esmorzat i dinat aquí. El servei és excel·lent! El menjar és increïble! Els dono un 5 sobre 5. ❤️',
    'reviews.4.name':   'Sandra Pajares',
    'reviews.4.text':   'El menjar estava boníssim, intento visitar-los cada vegada que vinc a Barcelona. Recomano el seu latte de matcha amb maduixa 🩷',
  },

  /* ─────────────────────────────────────────
     ENGLISH
  ───────────────────────────────────────── */
  en: {
    /* NAV */
    'nav.about':   'About',
    'nav.menu':    'Menu',
    'nav.drinks':  'Drinks',
    'nav.gallery': 'Gallery',
    'nav.findus':  'Find Us',
    'nav.reserve': 'Reserve',
    'nav.aria':    'Main navigation',
    'nav.toggle.open':  'Open menu',
    'nav.toggle.close': 'Close menu',

    /* HERO */
    'hero.eyebrow':  'Brunch · Bakery · Coffee · Barcelona',
    'hero.headline': 'Barcelona doesn\'t know it yet...<br>but it\'s going to need this brunch.',
    'hero.sub':      'Spanish-Asian fusion in the heart of Barcelona.',
    'hero.cta':      'See the Menu',
    'hero.cta2':     'Reserve a table',

    /* ABOUT */
    'about.label':   'Our story',
    'about.heading': 'Where Europe meets Asia, over brunch.',
    'about.p1':      'At Pan & Más we took the best of European brunch culture and Asian café traditions and mixed them with a lot of heart. The result: a menu you didn\'t expect, in a place you never imagined.',
    'about.p2':      'Eggs Benedict bagels, steak and onsen egg rice, artisan bubble teas, Japanese kakigori... We\'re a bit unusual, we know. That\'s exactly why people love us.',
    'about.badge.title': 'Gran Via, 654',
    'about.badge.sub': 'Barcelona, Spain',
    'about.cta':     'See the full menu',

    /* MENU */
    'menu.label':   'What we serve',
    'menu.heading': 'Our Menu',
    'menu.sub':     'Fresh ingredients, globe-trotting recipes. Available Monday–Wednesday and Friday–Sunday.',
    'menu.aria':    'Menu categories',
    'menu.tab.brunch':  'Brunch',
    'menu.tab.light':   'Light &amp; Healthy',
    'menu.tab.snacks':  'Snacks',
    'menu.tab.pasta':   'Pasta',
    'menu.tab.mains':   'Main Dishes',
    'menu.tab.pizza':   'Mini Pizza',

    /* MENU — Brunch items */
    'menu.brunch.1.name': 'Black Truffle Avocado &amp; Mushroom Ciabatta',
    'menu.brunch.1.en':   'Ciabatta de aguacate y setas con trufa negra',
    'menu.brunch.2.name': 'Avocado &amp; Bacon Eggs Benedict',
    'menu.brunch.2.en':   'Huevos Benedict con aguacate y panceta',
    'menu.brunch.3.name': 'Confit Tomato &amp; Beef Ragú Tostada',
    'menu.brunch.3.en':   'Tostada con tomate confitado y ragú de ternera',
    'menu.brunch.4.name': 'Blueberry Cream Cheese Bagel',
    'menu.brunch.4.en':   'Bagel con arándanos y queso crema',
    'menu.brunch.5.name': 'Spicy Beef Eggs Benedict Bagel',
    'menu.brunch.5.en':   'Bagel con huevos Benedict y ternera especiada',
    'menu.brunch.6.name': 'Duo Bagel',
    'menu.brunch.6.en':   'Bagel dúo',

    /* MENU — Light */
    'menu.light.1.name': 'Crispy Chicken Cutlet Salad',
    'menu.light.1.en':   'Ensalada de pollo crujiente',
    'menu.light.2.name': 'Steak Salad',
    'menu.light.2.en':   'Ensalada con filete de ternera',
    'menu.light.3.name': 'Honey-Glazed Chicken Drumstick Warm Salad',
    'menu.light.3.en':   'Ensalada templada de muslo de pollo con miel',

    /* MENU — Snacks */
    'menu.snacks.1.name': 'French Fries',
    'menu.snacks.1.en':   'Patatas fritas',
    'menu.snacks.2.name': 'Black Truffle Fries',
    'menu.snacks.2.en':   'Patatas fritas con trufa negra',
    'menu.snacks.3.name': 'Honey Chicken Wings',
    'menu.snacks.3.en':   'Alitas de pollo con miel',
    'menu.snacks.4.name': 'Korean Cheese Balls',
    'menu.snacks.4.en':   'Bocaditos coreanos de queso',
    'menu.snacks.5.name': 'Crispy Platter',
    'menu.snacks.5.en':   'Combo crujiente',

    /* MENU — Pasta */
    'menu.pasta.1.name': 'Spicy Cream Seafood Pasta',
    'menu.pasta.1.en':   'Pasta de mariscos con crema picante',
    'menu.pasta.2.name': 'Potato Gnocchi with Basil Pesto',
    'menu.pasta.2.en':   'Ñoquis de patata con pesto de albahaca',
    'menu.pasta.3.name': 'Tagliatelle with Beef Ragú and Basil',
    'menu.pasta.3.en':   'Tagliatelle con ragú de ternera y albahaca',
    'menu.pasta.4.name': 'Black Truffle &amp; Mushroom Pasta',
    'menu.pasta.4.en':   'Pasta con trufa negra y setas',

    /* MENU — Mains */
    'menu.mains.1.name':  'Roasted Chicken',
    'menu.mains.1.en':    'Pollo asado',
    'menu.mains.1.note':  'Half / Whole',
    'menu.mains.2.name':  'Baked Curry Chicken Rice',
    'menu.mains.2.en':    'Arroz al horno con pollo al curry',
    'menu.mains.3.name':  'Beef Cheeseburger',
    'menu.mains.3.en':    'Hamburguesa de ternera con queso',
    'menu.mains.4.name':  'Curry Chicken Rice',
    'menu.mains.4.en':    'Arroz con pollo al curry',
    'menu.mains.5.name':  'Pork Cutlet Rice',
    'menu.mains.5.en':    'Arroz con chuleta de cerdo al curry',
    'menu.mains.6.name':  'Steak Rice with Onsen Egg',
    'menu.mains.6.en':    'Arroz con filete de ternera y huevo onsen',

    /* MENU — Mini Pizza */
    'menu.pizza.1.name': 'Cheese Pizza',
    'menu.pizza.1.en':   'Pizza de queso',
    'menu.pizza.2.name': 'Sweet Corn Pizza',
    'menu.pizza.2.en':   'Pizza de maíz',
    'menu.pizza.3.name': 'Spicy Chicken Pizza',
    'menu.pizza.3.en':   'Pizza de pollo picante',
    'menu.pizza.4.name': 'Mixed Pizza',
    'menu.pizza.4.en':   'Pizza mixta',

    /* DRINKS */
    'drinks.label':   'Our Drinks',
    'drinks.heading': 'Teas, Lattes &amp; Bubble Tea',
    'drinks.sub':     'From classic coffee to seasonal teas and artisan bubble teas. There\'s one for you.',
    'drinks.aria':    'Drinks categories',
    'drinks.tab.lattes': 'Specialty Lattes',
    'drinks.tab.top':    'Top Drinks',
    'drinks.tab.bubble': 'Bubble Tea',
    'drinks.tab.fruit':  'Fruit Teas',
    'drinks.new':        'NEW',

    /* DRINKS — Lattes */
    'drinks.latte.1.name': 'Viennese Coffee',
    'drinks.latte.2.name': 'Pistachio Latte',
    'drinks.latte.3.name': 'Corn Latte',
    'drinks.latte.4.name': 'Pink Latte',

    /* DRINKS — Top */
    'drinks.top.1.name': 'Matcha &amp; Strawberry Latte',
    'drinks.top.2.name': 'Mint Latte',
    'drinks.top.3.name': 'Red Tea with Milk &amp; Tapioca',
    'drinks.top.4.name': 'Jasmine with Milk &amp; Tapioca',

    /* DRINKS — Bubble Tea */
    'drinks.bubble.1.name': 'Tapioca Milk Tea',
    'drinks.bubble.1.sub':  'Tea with milk and tapioca',
    'drinks.bubble.2.name': 'Jasmine Milk Green Tea',
    'drinks.bubble.2.sub':  'Jasmine green tea with milk',
    'drinks.bubble.3.name': 'Lychee Milk Green Tea',
    'drinks.bubble.3.sub':  'Lychee green tea with milk',
    'drinks.bubble.4.name': 'Oolong Milk Tea with Whipped Cream',
    'drinks.bubble.4.sub':  'Oolong tea with whipped cream',
    'drinks.bubble.5.name': 'Mint Jasmine Milk Tea',
    'drinks.bubble.5.sub':  'Mint and jasmine milk tea',
    'drinks.bubble.6.name': 'Taro Cream Milk Tea',
    'drinks.bubble.6.sub':  'Tea with milk and taro cream',
    'drinks.bubble.7.name': 'Mochi Crème Brûlée Milk Tea',
    'drinks.bubble.7.sub':  'Tea with mochi and crème brûlée',
    'drinks.bubble.8.name': 'Grass Jelly Milk Tea',
    'drinks.bubble.8.sub':  'Tea with grass jelly',

    /* DRINKS — Fruit Teas */
    'drinks.fruit.1.name': 'Jasmine Green Tea with Lemon',
    'drinks.fruit.2.name': 'Jasmine Green Tea with Grapefruit',
    'drinks.fruit.3.name': 'Jasmine Green Tea with Lemon &amp; Strawberry',
    'drinks.fruit.4.name': 'Osmanthus Green Tea with Lemon',
    'drinks.fruit.5.name': 'Green Tea with Pineapple &amp; Passionfruit',

    /* DESSERTS */
    'desserts.label':   'Sweets &amp; Kakigori',
    'desserts.heading': 'The Sweet Corner',
    'desserts.sub':     'From life-changing Asian desserts to Japanese kakigori you didn\'t know you needed.',
    'kakigori.title':   'Kakigori — Japanese Shaved Ice',
    'kakigori.desc':    'Kakigori is the dessert of the Japanese summer: ultra-fine shaved ice, natural syrups and surprising toppings. At Pan & Más we make it with real ingredients and combinations you won\'t find anywhere else in Barcelona.',

    /* GALLERY */
    'gallery.label':   'Moments',
    'gallery.heading': 'The Atmosphere',
    'gallery.ig':      'Follow us on Instagram',
    'gallery.ig.aria': 'Follow us on Instagram @panymasbarcelona',

    /* FIND US */
    'findus.label':   'Find Us',
    'findus.heading': 'Come See Us',
    'findus.address.title': 'Pan & Más',
    'findus.address.street': 'Gran Via de les Corts Catalanes, 654',
    'findus.address.city':   'Barcelona, 08010',
    'findus.hours.label':    'Opening Hours',
    'findus.hours.monwed':   'Mon – Wed',
    'findus.hours.thu':      'Thursday',
    'findus.hours.closed':   'Closed',
    'findus.hours.frisun':   'Fri – Sun',
    'findus.hours.time':     '08:00 – 22:00',
    'findus.wa.title':       'Ready for brunch?',
    'findus.wa.sub':         'Book via WhatsApp and we\'ll guarantee your table. Easy, fast, no forms.',
    'findus.wa.cta':         'Book via WhatsApp',
    'findus.map.link':       'Open in Google Maps',
    'findus.social.label':   'Follow Us',
    'findus.social.ig':      '@panymasbarcelona on Instagram',

    /* FOOTER */
    'footer.tagline':  'Spanish-Asian fusion. Brunch, bakery and coffee on Gran Via, Barcelona.',
    'footer.nav.title': 'Navigate',
    'footer.hours.title': 'Hours',
    'footer.copy':     '&copy; {year} Pan &amp; Más Barcelona. All rights reserved.',
    'footer.privacy':  'Privacy Policy',

    /* COOKIE */
    'cookie.desc':      'We use cookies to analyse traffic and improve your experience. Required by GDPR for EU visitors.',
    'cookie.accept':    'Accept',
    'cookie.necessary': 'Necessary only',

    /* LOADING */
    'loader.sub': 'Brunch · Bakery · Coffee',

    /* WHATSAPP */
    'whatsapp.message': 'Hello! I\'d like to book a table at Pan & Más Barcelona. 😊',
    'whatsapp.aria':    'Book via WhatsApp',
    'back.top.aria':    'Back to top',

    /* REVIEWS */
    'reviews.label':    'REVIEWS',
    'reviews.heading':  'What our guests say',
    'reviews.score':    '5.0',
    'reviews.source':   'Google Reviews',
    'reviews.cta':      'View on Google',
    'reviews.1.name':   'Andrej Ch',
    'reviews.1.text':   'Perfect portion, very well cooked meat and great sauce. Quiet and cozy atmosphere. Price is also very good.',
    'reviews.2.name':   'Maria Mosquera',
    'reviews.2.text':   'We are staying at a hotel next door and found this place to be very friendly. We are enjoying our daily coffees and lunches here as the atmosphere is great. Thoroughly recommend it to locals as well as travellers.',
    'reviews.3.name':   'Mario Mosquera',
    'reviews.3.text':   'We are staying next door to Pan y Más and have had breakfast and lunch at this place. The service is excellent!! The food amazing!! I give them a 5 out of 5. ❤️',
    'reviews.4.name':   'Sandra Pajares',
    'reviews.4.text':   'Food was super tasty, I try to visit every time I come to Barcelona. I recommend their strawberry matcha latte 🩷',
  },
};

/* ─────────────────────────────────────────
   PUBLIC API
───────────────────────────────────────── */

function getLang() {
  return localStorage.getItem(LANG_KEY) || 'es';
}

function applyLang(lang) {
  const t = translations[lang];
  if (!t) return;

  const yr = String(new Date().getFullYear());

  /* Swap translated text — always innerHTML, never textContent */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.innerHTML = t[key].replace(/{year}/g, yr);
  });

  /* Swap aria-labels */
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    if (t[key] !== undefined) el.setAttribute('aria-label', t[key]);
  });

  /* Update WhatsApp links */
  document.querySelectorAll('[data-wa-link]').forEach(el => {
    const phone = el.dataset.phone || '+34600000000';
    const msg   = t['whatsapp.message'] || '';
    el.href = `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;
  });

  /* Sync lang buttons */
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('lang-btn--active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  /* Update html[lang] */
  document.documentElement.lang = lang === 'ca' ? 'ca' : lang === 'en' ? 'en' : 'es';

  localStorage.setItem(LANG_KEY, lang);
}

function initLang() {
  applyLang(getLang());
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });
}

initLang();
