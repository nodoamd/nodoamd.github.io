/*
  Índice de Nodo en tres idiomas.
  El catalán va primero: el estudio está en L'Hospitalet.
  Orden del conmutador: CA · ES · EN.
  El castellano conserva la copia que ya estaba publicada.
*/
(function () {
  var LANGS = ['ca', 'es', 'en'];

  function wa(text) {
    return 'https://wa.me/34622494800?text=' + encodeURIComponent(text);
  }

  var COPY = {
    ca: {
      locale: 'ca-ES',
      ogLocale: 'ca_ES',
      madeBy: 'Feta per Nodo',
      meta: {
        title: 'Nodo Studio — Webs a mida · Nodo Conecta',
        description: 'Nodo Studio a Barcelona. Webs fetes a mida. Nodo Conecta.',
        imageAlt: 'Web a mida de Nodo Studio',
      },
      roi: { one: 'client', many: 'clients' },
      metrics: {
        web: 'Lighthouse',
        branding: 'Record de marca',
        ads: 'ROAS mitjà',
        '3d': 'Temps a la pàgina',
      },
      voices: [
        { url: 'clinicadentalhitachi.com', metric: '×3', label: 'trucades al mes' },
        { url: 'lachiquitana.com', metric: '+30.000', label: 'impressions a Google' },
      ],
      searches: [
        {
          q: 'fleca boliviana barcelona',
          title: 'La Chiquitana — Fleca boliviana artesana',
          url: 'lachiquitana.com',
          desc: 'Salteñas, cuñapés i pa fet a mà a Pubilla Cases.',
          icon: 'img/clientes/chiquitana.png',
        },
        {
          q: "dentista l'hospitalet",
          title: 'Clínica Dental Hitachi — El teu dentista a Can Vidalet',
          url: 'clinicadentalhitachi.com',
          desc: 'Tractaments, equip i cita en un toc.',
          icon: 'img/clientes/hitachi.webp',
        },
        {
          q: 'tatuador realisme barcelona',
          title: 'Javi Pato Tattoo — Realisme · Anime · Oriental',
          url: 'javipato-tattoo',
          desc: 'Tatuatges personalitzats. Galeria i reserva directa.',
          icon: 'img/clientes/javipato.png',
        },
      ],
      reach: {
        wa: wa('Hola Nodo, he vist la vostra web i vull la meva.'),
        waSmall: 'Et respon qui farà la teva web',
        call: 'Trucar',
        talk: 'En parlem?',
      },
      href: {
        'wa.foot': wa('Hola Nodo, vull una web que connecti el meu negoci.'),
        'wa.voice': wa('Hola Nodo, vull que la meva web també funcioni així.'),
      },
      html: {
        'search.h': 'Mentre llegeixes això, algú busca <span class="tg">el que ofereixes.</span>',
        'search.q': 'La pregunta no és si necessites una web. És si et troba <em>a tu</em>… o a la competència.',
        'search.proof': 'vegades han trobat <a href="https://lachiquitana.com" target="_blank" rel="noopener">La Chiquitana</a> a Google en ~2 anys. Sense anuncis.',
        'net.h': 'Tot el que el teu negoci necessita, <span class="tg">connectat.</span>',
        'sys.h': 'Quatre pilars.<br><span class="tg">Un sol sistema.</span>',
        'quote1': 'Des que vam començar amb Nodo, les nostres trucades <em>s\'han triplicat.</em> La web i les campanyes treballen juntes.',
        'quote2': 'No tenia web. Ara qui busca La Chiquitana a Google <em>la troba.</em>',
        'price.h': 'Clar des del <span class="tg">primer</span> missatge',
        'join.kicker': 'Fet a mà <span>·</span> fil a fil',
        'foot.h': 'Connectem el teu negoci amb <em>qui el busca</em>?',
      },
      t: {
        'loader.tag': 'Webs fetes a mà',
        'nav.aria': 'Navegació principal',
        'nav.menu': 'Menú',
        'nav.work': 'Treballs',
        'nav.about': 'Nosaltres',
        'nav.prices': 'Preus',
        'nav.cta': 'En parlem →',
        'lang.aria': 'Idioma',
        'morph.aumenta': 'Augmenta',
        'morph.mejora': 'Millora',
        'morph.conecta': 'Connecta',
        'morph.transforma': 'Transforma',
        'morph.crece': 'Creix',
        'hero.aria': 'Un sistema digital que treballa per tu, atrau mirades i genera confiança',
        'hero.line1': 'Un sistema digital',
        'hero.m1': 'que treballa per tu.',
        'hero.m2': 'que atrau mirades.',
        'hero.m3': 'que genera confiança.',
        'hero.sub': 'Per a propietaris de negoci i startups que necessiten captar clients de qualitat i transmetre confiança — sense muntar un departament digital.',
        'hero.cta1': 'Veure com funciona',
        'hero.cta2': 'Encaixa al teu negoci? →',
        'hero.trust': 'Sense compromís · Sessió estratègica de 30 min · Responem en menys de 24 h',
        'hero.socialEm': '8 negocis',
        'hero.socialRest': 'ja connectats amb qui els busca',
        'spline.aria': 'Canvia el model 3D',
        'spline.abstract': 'Abstracte',
        'rev.1': 'Un',
        'rev.2': 'sistema',
        'rev.3': 'digital',
        'rev.4': 'que',
        'rev.5': 'treballa',
        'rev.6': 'per',
        'rev.7': 'tu.',
        'tag.chiqui': 'Fleca · +30k a Google',
        'tag.hitachi': "Dental · L'Hospitalet",
        'tag.javi': 'Tattoo · Realisme',
        'tag.better': 'Galeria · Gaming',
        'tag.apr': 'Producte · Educació',
        'tag.ent': 'Producte · Natura local',
        'search.now': 'Ara mateix',
        'search.stat': '+30.000',
        'search.foot': 'Cerques reals · Webs fetes per Nodo',
        'net.core': 'El teu negoci',
        'net.count': '/8 connexions',
        'net.n1': 'Disseny web a mà',
        'net.n2': 'Branding',
        'net.n3': 'SEO local',
        'net.n4': 'Google Business',
        'net.n5': 'Google & Meta Ads',
        'net.n6': 'Motion · GSAP',
        'net.n7': '3D · Spline',
        'net.n8': 'Text que ven',
        'net.foot': 'Un sol estudi. Sense intermediaris.',
        'net.footLink': 'Així treballem ↓',
        'sys.badge': 'Sistema Nodo',
        'sys.lead': 'Cada capa treballa perquè el teu negoci capti clients i transmeti confiança.',
        'sys.alt.web': 'Desenvolupament web — cas Aprendalia',
        'sys.alt.brand': 'Branding — La Chiquitana',
        'sys.alt.ads': 'Google & Meta Ads — mètriques de Search Console',
        'sys.alt.3d': '3D i WebGL — Spline',
        'sys.web.h': 'Desenvolupament web',
        'sys.web.p': "Plataformes ultraràpides amb motion design d'agència internacional.",
        'sys.web.link': 'Veure casos →',
        'sys.brand.h': 'Branding',
        'sys.brand.p': 'Identitat visual que projecta autoritat i coherència a cada punt de contacte.',
        'sys.brand.link': 'Com treballem →',
        'sys.ads.h': 'Google & Meta Ads',
        'sys.ads.p': 'Captació mesurada. Cada euro optimitzat per generar negoci real.',
        'sys.ads.link': 'En parlem →',
        'sys.3d.h': '3D i WebGL',
        'sys.3d.p': "Experiències immersives que eleven la percepció de marca a l'instant.",
        'sys.3d.link': 'Veure experiències →',
        'voices.kicker': 'Veus connectades',
        'voices.tabsAria': 'Testimonis',
        'voices.role1': "Clínica dental · L'Hospitalet",
        'voices.role2': 'La Chiquitana · e-commerce',
        'voices.alt1': 'Web de Clínica Hitachi feta per Nodo',
        'voices.alt2': 'Web de La Chiquitana feta per Nodo',
        'voices.m1': 'trucades al mes',
        'voices.more': 'Veure els 9 casos',
        'voices.next': 'Vull ser el proper',
        'price.badge': 'Inversió',
        'price.lead': 'Codi a mà. La meitat en començar. El pack concret el tanquem en 30 min segons el teu negoci.',
        'price.tag': 'Entrada',
        'price.webName': 'Pack web',
        'price.webDesc': '1–3 pàgines fetes a mà. Ràpida al mòbil. Meitat per avançat.',
        'price.web.f1': 'Sense WordPress / plantilles / IA',
        'price.web.f2': 'Disseny + codi a mida',
        'price.web.f3': 'Responsive + SEO de base',
        'price.web.f4': '~2 setmanes',
        'price.talk': 'En parlem →',
        'price.fullDesc': 'El nivell complet: més pàgines, GSAP i Barba/PJAX.',
        'price.full.f1': 'Motion + transicions',
        'price.full.f2': 'Experiència de marca',
        'price.full.f3': 'En trucada, no en fred',
        'price.full.f4': 'A mida',
        'price.session': 'Sessió',
        'price.sessionDesc': 'Sense compromís. Mirem el teu cas i et diem si encaixa.',
        'price.session.f1': 'Revisem la teva web / idea',
        'price.session.f2': 'Et diem quin pack encaixa',
        'price.session.f3': 'Sense compromís',
        'price.session.f4': 'Resposta en 24 h',
        'price.book': 'Concertar →',
        'roi.kicker': 'Quan es paga sola?',
        'roi.label': 'El que et deixa un client nou',
        'roi.before': 'El Pack web es paga amb',
        'roi.after': ". A partir d'aquí, tot el que arribi és teu.",
        'price.more': 'Més detall a Nosaltres →',
        'join.a': 'el teu negoci',
        'join.verb': 'Connecta',
        'join.b': 'qui el busca',
        'join.mouse': 'Passa el cursor pel fil',
        'join.touch': 'Toca el fil',
        'foot.available': 'Disponibles',
        'foot.city': 'a Barcelona',
        'foot.note': '30 min · Sense compromís · Responem en 24 h',
        'foot.nav': 'Peu de pàgina',
        'foot.work': 'Treballs',
        'foot.about': 'Nosaltres',
        'foot.prices': 'Preus',
        'foot.contact': 'Contacte',
        'foot.where': "L'Hospitalet de Llobregat · Barcelona · USA · Dl–Dv 9:00–20:00",
        'foot.made': "Fet a mà a L'Hospitalet",
        'foot.top': 'Torna a dalt',
      },
    },
    es: {
      locale: 'es-ES',
      ogLocale: 'es_ES',
      madeBy: 'Hecha por Nodo',
      meta: {
        title: 'Nodo Studio — Webs a medida · Nodo Conecta',
        description: 'Nodo Studio en Barcelona. Webs hechas a medida. Nodo Conecta.',
        imageAlt: 'Web a medida por Nodo Studio',
      },
      roi: { one: 'cliente', many: 'clientes' },
      metrics: {
        web: 'Lighthouse',
        branding: 'Recuerdo de marca',
        ads: 'ROAS medio',
        '3d': 'Tiempo en página',
      },
      voices: [
        { url: 'clinicadentalhitachi.com', metric: '×3', label: 'llamadas al mes' },
        { url: 'lachiquitana.com', metric: '+30.000', label: 'impresiones en Google' },
      ],
      searches: [
        {
          q: 'panadería boliviana barcelona',
          title: 'La Chiquitana — Panadería boliviana artesana',
          url: 'lachiquitana.com',
          desc: 'Salteñas, cuñapés y pan hecho a mano en Pubilla Cases.',
          icon: 'img/clientes/chiquitana.png',
        },
        {
          q: "dentista l'hospitalet",
          title: 'Clínica Dental Hitachi — Tu dentista en Can Vidalet',
          url: 'clinicadentalhitachi.com',
          desc: 'Tratamientos, equipo y cita en un toque.',
          icon: 'img/clientes/hitachi.webp',
        },
        {
          q: 'tatuador realismo barcelona',
          title: 'Javi Pato Tattoo — Realismo · Anime · Oriental',
          url: 'javipato-tattoo',
          desc: 'Tatuajes personalizados. Galería y reserva directa.',
          icon: 'img/clientes/javipato.png',
        },
      ],
      reach: {
        wa: wa('Hola Nodo, he visto vuestra web y quiero la mía.'),
        waSmall: 'Te responde quien hará tu web',
        call: 'Llamar',
        talk: '¿Hablamos?',
      },
      href: {
        'wa.foot': wa('Hola Nodo, quiero una web que conecte mi negocio.'),
        'wa.voice': wa('Hola Nodo, quiero que mi web también funcione así.'),
      },
      html: {
        'search.h': 'Mientras lees esto, alguien busca <span class="tg">lo que ofreces.</span>',
        'search.q': 'La pregunta no es si necesitas una web. Es si te encuentra <em>a ti</em>… o a tu competencia.',
        'search.proof': 'veces han encontrado <a href="https://lachiquitana.com" target="_blank" rel="noopener">La Chiquitana</a> en Google en ~2 años. Sin anuncios.',
        'net.h': 'Todo lo que tu negocio necesita, <span class="tg">conectado.</span>',
        'sys.h': 'Cuatro pilares.<br><span class="tg">Un solo sistema.</span>',
        'quote1': 'Desde que empezamos con Nodo, nuestras llamadas <em>se triplicaron.</em> La web y las campañas trabajan juntas.',
        'quote2': 'No tenía web. Ahora quien busca La Chiquitana en Google <em>la encuentra.</em>',
        'price.h': 'Claro desde el <span class="tg">primer</span> mensaje',
        'join.kicker': 'Hecho a mano <span>·</span> hilo a hilo',
        'foot.h': '¿Conectamos tu negocio con <em>quien lo busca</em>?',
      },
      t: {
        'loader.tag': 'Webs hechas a mano',
        'nav.aria': 'Navegación principal',
        'nav.menu': 'Menú',
        'nav.work': 'Trabajos',
        'nav.about': 'Nosotros',
        'nav.prices': 'Precios',
        'nav.cta': 'Hablemos →',
        'lang.aria': 'Idioma',
        'morph.aumenta': 'Aumenta',
        'morph.mejora': 'Mejora',
        'morph.conecta': 'Conecta',
        'morph.transforma': 'Transforma',
        'morph.crece': 'Crece',
        'hero.aria': 'Un sistema digital que trabaja para ti, atrae miradas y genera confianza',
        'hero.line1': 'Un sistema digital',
        'hero.m1': 'que trabaja para ti.',
        'hero.m2': 'que atrae miradas.',
        'hero.m3': 'que genera confianza.',
        'hero.sub': 'Para dueños de negocio y startups que necesitan captar clientes de calidad y transmitir confianza — sin montar un departamento digital.',
        'hero.cta1': 'Ver cómo funciona',
        'hero.cta2': '¿Encaja en tu negocio? →',
        'hero.trust': 'Sin compromiso · Sesión estratégica de 30 min · Respondemos en menos de 24h',
        'hero.socialEm': '8 negocios',
        'hero.socialRest': 'ya conectados con quien los busca',
        'spline.aria': 'Cambiar modelo 3D',
        'spline.abstract': 'Abstracto',
        'rev.1': 'Un',
        'rev.2': 'sistema',
        'rev.3': 'digital',
        'rev.4': 'que',
        'rev.5': 'trabaja',
        'rev.6': 'para',
        'rev.7': 'ti.',
        'tag.chiqui': 'Panadería · +30k en Google',
        'tag.hitachi': "Dental · L'Hospitalet",
        'tag.javi': 'Tattoo · Realismo',
        'tag.better': 'Galería · Gaming',
        'tag.apr': 'Producto · Educación',
        'tag.ent': 'Producto · Naturaleza local',
        'search.now': 'Ahora mismo',
        'search.stat': '+30.000',
        'search.foot': 'Búsquedas reales · Webs hechas por Nodo',
        'net.core': 'Tu negocio',
        'net.count': '/8 conexiones',
        'net.n1': 'Diseño web a mano',
        'net.n2': 'Branding',
        'net.n3': 'SEO local',
        'net.n4': 'Google Business',
        'net.n5': 'Google & Meta Ads',
        'net.n6': 'Motion · GSAP',
        'net.n7': '3D · Spline',
        'net.n8': 'Copy que vende',
        'net.foot': 'Un solo estudio. Sin intermediarios.',
        'net.footLink': 'Así trabajamos ↓',
        'sys.badge': 'Sistema Nodo',
        'sys.lead': 'Cada capa trabaja para que tu negocio capte clientes y transmita confianza.',
        'sys.alt.web': 'Web Development — caso Aprendalia',
        'sys.alt.brand': 'Branding — La Chiquitana',
        'sys.alt.ads': 'Google & Meta Ads — métricas Search Console',
        'sys.alt.3d': '3D & WebGL — Spline',
        'sys.web.h': 'Web Development',
        'sys.web.p': 'Plataformas ultrarrápidas con motion design de agencia internacional.',
        'sys.web.link': 'Ver casos →',
        'sys.brand.h': 'Branding',
        'sys.brand.p': 'Identidad visual que proyecta autoridad y coherencia en cada touchpoint.',
        'sys.brand.link': 'Cómo trabajamos →',
        'sys.ads.h': 'Google & Meta Ads',
        'sys.ads.p': 'Captación medida. Cada euro optimizado para generar negocio real.',
        'sys.ads.link': 'Hablemos →',
        'sys.3d.h': '3D & WebGL',
        'sys.3d.p': 'Experiencias inmersivas que elevan la percepción de marca al instante.',
        'sys.3d.link': 'Ver experiencias →',
        'voices.kicker': 'Voces conectadas',
        'voices.tabsAria': 'Testimonios',
        'voices.role1': "Clínica dental · L'Hospitalet",
        'voices.role2': 'La Chiquitana · e-commerce',
        'voices.alt1': 'Web de Clínica Hitachi hecha por Nodo',
        'voices.alt2': 'Web de La Chiquitana hecha por Nodo',
        'voices.m1': 'llamadas al mes',
        'price.badge': 'Inversión',
        'voices.more': 'Ver los 9 casos',
        'voices.next': 'Quiero ser el próximo',
        'price.lead': 'Código a mano. Mitad al empezar. El pack concreto lo cerramos en 30 min según tu negocio.',
        'price.tag': 'Entrada',
        'price.webName': 'Pack web',
        'price.webDesc': '1–3 páginas hechas a mano. Rápida en móvil. Mitad adelanto.',
        'price.web.f1': 'Sin WordPress / plantillas / IA',
        'price.web.f2': 'Diseño + código a medida',
        'price.web.f3': 'Responsive + SEO base',
        'price.web.f4': '~2 semanas',
        'price.talk': 'Hablemos →',
        'price.fullDesc': 'El nivel completo: más páginas, GSAP y Barba/PJAX.',
        'price.full.f1': 'Motion + transiciones',
        'price.full.f2': 'Experiencia de marca',
        'price.full.f3': 'En llamada, no en frío',
        'price.full.f4': 'A medida',
        'price.session': 'Sesión',
        'price.sessionDesc': 'Sin compromiso. Miramos tu caso y te decimos si encaja.',
        'price.session.f1': 'Revisamos tu web / idea',
        'price.session.f2': 'Te decimos qué pack encaja',
        'price.session.f3': 'Sin compromiso',
        'price.session.f4': 'Respuesta en 24h',
        'price.book': 'Agendar →',
        'roi.kicker': '¿Cuándo se paga sola?',
        'roi.label': 'Lo que te deja un cliente nuevo',
        'roi.before': 'El Pack web se paga con',
        'roi.after': '. A partir de ahí, todo lo que llegue es tuyo.',
        'price.more': 'Más detalle en Nosotros →',
        'join.a': 'tu negocio',
        'join.verb': 'Conecta',
        'join.b': 'quien lo busca',
        'join.mouse': 'Pasa el cursor por el hilo',
        'join.touch': 'Toca el hilo',
        'foot.available': 'Disponibles',
        'foot.city': 'en Barcelona',
        'foot.note': '30 min · Sin compromiso · Respondemos en 24h',
        'foot.nav': 'Pie de página',
        'foot.work': 'Trabajos',
        'foot.about': 'Nosotros',
        'foot.prices': 'Precios',
        'foot.contact': 'Contacto',
        'foot.where': "L'Hospitalet de Llobregat · Barcelona · USA · Lun–Vie 9:00–20:00",
        'foot.made': "Hecho a mano en L'Hospitalet",
        'foot.top': 'Volver arriba',
      },
    },
    en: {
      locale: 'en-GB',
      ogLocale: 'en_US',
      madeBy: 'Made by Nodo',
      meta: {
        title: 'Nodo Studio — Custom websites · Nodo Conecta',
        description: 'Nodo Studio in Barcelona. Websites made to measure. Nodo Conecta.',
        imageAlt: 'A custom website by Nodo Studio',
      },
      roi: { one: 'client', many: 'clients' },
      metrics: {
        web: 'Lighthouse',
        branding: 'Brand recall',
        ads: 'Average ROAS',
        '3d': 'Time on page',
      },
      voices: [
        { url: 'clinicadentalhitachi.com', metric: '×3', label: 'calls a month' },
        { url: 'lachiquitana.com', metric: '+30,000', label: 'Google impressions' },
      ],
      searches: [
        {
          q: 'bolivian bakery barcelona',
          title: 'La Chiquitana — Artisan Bolivian bakery',
          url: 'lachiquitana.com',
          desc: 'Salteñas, cuñapés and bread made by hand in Pubilla Cases.',
          icon: 'img/clientes/chiquitana.png',
        },
        {
          q: "dentist l'hospitalet",
          title: 'Clínica Dental Hitachi — Your dentist in Can Vidalet',
          url: 'clinicadentalhitachi.com',
          desc: 'Treatments, the team, and a booking in one tap.',
          icon: 'img/clientes/hitachi.webp',
        },
        {
          q: 'realism tattoo barcelona',
          title: 'Javi Pato Tattoo — Realism · Anime · Oriental',
          url: 'javipato-tattoo',
          desc: 'Custom tattoos. Gallery and direct booking.',
          icon: 'img/clientes/javipato.png',
        },
      ],
      reach: {
        wa: wa("Hi Nodo, I've seen your site and I want mine."),
        waSmall: 'The person who will build your site replies',
        call: 'Call',
        talk: 'Shall we talk?',
      },
      href: {
        'wa.foot': wa('Hi Nodo, I want a website that connects my business.'),
        'wa.voice': wa('Hi Nodo, I want my website to work like this too.'),
      },
      html: {
        'search.h': 'While you read this, someone is searching for <span class="tg">what you offer.</span>',
        'search.q': "The question isn't whether you need a website. It's whether they find <em>you</em>… or the competitor.",
        'search.proof': 'times <a href="https://lachiquitana.com" target="_blank" rel="noopener">La Chiquitana</a> has been found on Google in ~2 years. No ads.',
        'net.h': 'Everything your business needs, <span class="tg">connected.</span>',
        'sys.h': 'Four pillars.<br><span class="tg">One system.</span>',
        'quote1': 'Since we started with Nodo, our calls <em>have tripled.</em> The site and the campaigns work together.',
        'quote2': 'I didn\'t have a website. Now anyone who searches for La Chiquitana on Google <em>finds it.</em>',
        'price.h': 'Clear from the <span class="tg">first</span> message',
        'join.kicker': 'Made by hand <span>·</span> stitch by stitch',
        'foot.h': 'Shall we connect your business with <em>the people looking for it</em>?',
      },
      t: {
        'loader.tag': 'Websites made by hand',
        'nav.aria': 'Main navigation',
        'nav.menu': 'Menu',
        'nav.work': 'Work',
        'nav.about': 'About',
        'nav.prices': 'Pricing',
        'nav.cta': "Let's talk →",
        'lang.aria': 'Language',
        'morph.aumenta': 'Boosts',
        'morph.mejora': 'Improves',
        'morph.conecta': 'Connects',
        'morph.transforma': 'Transforms',
        'morph.crece': 'Grows',
        'hero.aria': 'A digital system that works for you, draws the eye and builds trust',
        'hero.line1': 'A digital system',
        'hero.m1': 'that works for you.',
        'hero.m2': 'that draws the eye.',
        'hero.m3': 'that builds trust.',
        'hero.sub': 'For owners and startups who need quality clients and a sense of trust — without building a digital department.',
        'hero.cta1': 'See how it works',
        'hero.cta2': 'Will it fit your business? →',
        'hero.trust': 'No commitment · 30-min strategy session · We reply in under 24h',
        'hero.socialEm': '8 businesses',
        'hero.socialRest': 'already connected with who is looking',
        'spline.aria': 'Switch 3D model',
        'spline.abstract': 'Abstract',
        'rev.1': 'A',
        'rev.2': 'digital',
        'rev.3': 'system',
        'rev.4': 'that',
        'rev.5': 'works',
        'rev.6': 'for',
        'rev.7': 'you.',
        'tag.chiqui': 'Bakery · +30k on Google',
        'tag.hitachi': "Dental · L'Hospitalet",
        'tag.javi': 'Tattoo · Realism',
        'tag.better': 'Gallery · Gaming',
        'tag.apr': 'Product · Education',
        'tag.ent': 'Product · Local nature',
        'search.now': 'Right now',
        'search.stat': '+30,000',
        'search.foot': 'Real searches · Sites made by Nodo',
        'net.core': 'Your business',
        'net.count': '/8 connections',
        'net.n1': 'Bespoke web design',
        'net.n2': 'Branding',
        'net.n3': 'Local SEO',
        'net.n4': 'Google Business',
        'net.n5': 'Google & Meta Ads',
        'net.n6': 'Motion · GSAP',
        'net.n7': '3D · Spline',
        'net.n8': 'Copy that sells',
        'net.foot': 'One studio. No middlemen.',
        'net.footLink': 'How we work ↓',
        'sys.badge': 'Nodo system',
        'sys.lead': 'Each layer works so your business wins clients and earns trust.',
        'sys.alt.web': 'Web development — Aprendalia',
        'sys.alt.brand': 'Branding — La Chiquitana',
        'sys.alt.ads': 'Google & Meta Ads — Search Console',
        'sys.alt.3d': '3D & WebGL — Spline',
        'sys.web.h': 'Web development',
        'sys.web.p': 'Ultra-fast platforms with the motion design of an international studio.',
        'sys.web.link': 'See the work →',
        'sys.brand.h': 'Branding',
        'sys.brand.p': 'A visual identity that carries authority and consistency at every touchpoint.',
        'sys.brand.link': 'How we work →',
        'sys.ads.h': 'Google & Meta Ads',
        'sys.ads.p': 'Measured acquisition. Every euro tuned for real business.',
        'sys.ads.link': "Let's talk →",
        'sys.3d.h': '3D & WebGL',
        'sys.3d.p': 'Immersive experiences that lift how the brand feels, right away.',
        'sys.3d.link': 'See the experiences →',
        'voices.kicker': 'Connected voices',
        'voices.tabsAria': 'Testimonials',
        'voices.role1': "Dental clinic · L'Hospitalet",
        'voices.role2': 'La Chiquitana · e-commerce',
        'voices.alt1': 'Clínica Hitachi website made by Nodo',
        'voices.alt2': 'La Chiquitana website made by Nodo',
        'voices.m1': 'calls a month',
        'voices.more': 'See all 9 cases',
        'voices.next': 'I want to be next',
        'price.badge': 'Investment',
        'price.lead': 'Code by hand. Half to start. We settle the exact pack in 30 minutes, around your business.',
        'price.tag': 'Entry',
        'price.webName': 'Web pack',
        'price.webDesc': '1–3 pages, made by hand. Fast on mobile. Half up front.',
        'price.web.f1': 'No WordPress / templates / AI',
        'price.web.f2': 'Custom design + code',
        'price.web.f3': 'Responsive + base SEO',
        'price.web.f4': '~2 weeks',
        'price.talk': "Let's talk →",
        'price.fullDesc': 'The full level: more pages, GSAP and Barba/PJAX.',
        'price.full.f1': 'Motion + transitions',
        'price.full.f2': 'Brand experience',
        'price.full.f3': 'On a call, not cold',
        'price.full.f4': 'Made to measure',
        'price.session': 'Session',
        'price.sessionDesc': 'No commitment. We look at your case and tell you if it fits.',
        'price.session.f1': 'We review your site / idea',
        'price.session.f2': 'We say which pack fits',
        'price.session.f3': 'No commitment',
        'price.session.f4': 'Reply within 24h',
        'price.book': 'Book it →',
        'roi.kicker': 'When does it pay for itself?',
        'roi.label': 'What one new client is worth',
        'roi.before': 'The web pack pays for itself with',
        'roi.after': '. After that, whatever comes in is yours.',
        'price.more': 'More on About →',
        'join.a': 'your business',
        'join.verb': 'Connects',
        'join.b': 'who is looking',
        'join.mouse': 'Run the cursor along the thread',
        'join.touch': 'Touch the thread',
        'foot.available': 'Available',
        'foot.city': 'in Barcelona',
        'foot.note': '30 min · No commitment · We reply within 24h',
        'foot.nav': 'Footer',
        'foot.work': 'Work',
        'foot.about': 'About',
        'foot.prices': 'Pricing',
        'foot.contact': 'Contact',
        'foot.where': "L'Hospitalet de Llobregat · Barcelona · USA · Mon–Fri 9:00–20:00",
        'foot.made': "Made by hand in L'Hospitalet",
        'foot.top': 'Back to top',
      },
    },
  };

  function langFromPage() {
    if (window.NODO_LANG && LANGS.indexOf(window.NODO_LANG) >= 0) return window.NODO_LANG;
    return 'ca';
  }

  function setMeta(attr, key, value) {
    var el = document.querySelector('meta[' + attr + '="' + key + '"]');
    if (el && value) el.setAttribute('content', value);
  }

  function apply(lang) {
    var pack = COPY[lang] || COPY.ca;
    document.documentElement.lang = lang === 'en' ? 'en' : lang;
    document.documentElement.dataset.lang = lang;

    document.title = pack.meta.title;
    setMeta('name', 'description', pack.meta.description);
    setMeta('property', 'og:title', pack.meta.title);
    setMeta('property', 'og:description', pack.meta.description);
    setMeta('property', 'og:locale', pack.ogLocale);
    setMeta('property', 'og:image:alt', pack.meta.imageAlt);
    setMeta('name', 'twitter:title', pack.meta.title);
    setMeta('name', 'twitter:description', pack.meta.description);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = pack.t[el.getAttribute('data-i18n')];
      if (val != null) el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var val = pack.html[el.getAttribute('data-i18n-html')];
      if (val != null) el.innerHTML = val;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var val = pack.t[el.getAttribute('data-i18n-aria')];
      if (val != null) el.setAttribute('aria-label', val);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var val = pack.t[el.getAttribute('data-i18n-alt')];
      if (val != null) el.alt = val;
    });
    document.querySelectorAll('[data-i18n-tag]').forEach(function (el) {
      var val = pack.t[el.getAttribute('data-i18n-tag')];
      if (val != null) el.dataset.tag = val;
    });
    document.querySelectorAll('[data-i18n-href]').forEach(function (el) {
      var val = pack.href[el.getAttribute('data-i18n-href')];
      if (val != null) el.href = val;
    });
    document.querySelectorAll('[data-i18n-text]').forEach(function (el) {
      var val = pack.t[el.getAttribute('data-i18n-text')];
      if (val == null) return;
      var text = Array.prototype.find.call(el.childNodes, function (n) { return n.nodeType === 3; });
      if (text) text.nodeValue = val;
      else el.insertBefore(document.createTextNode(val), el.firstChild);
    });

    document.querySelectorAll('[data-set-lang]').forEach(function (a) {
      if (a.getAttribute('data-set-lang') === lang) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });

    window.NODO_I18N = {
      locale: pack.locale,
      madeBy: pack.madeBy,
      searches: pack.searches,
      voices: pack.voices,
      metrics: pack.metrics,
      roi: pack.roi,
      reach: pack.reach,
    };
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-set-lang]');
    if (!a) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    var next = a.getAttribute('data-set-lang');
    if (LANGS.indexOf(next) < 0) return;
    try { localStorage.setItem('nodo-lang', next); } catch (err) { /* private mode */ }
    window.location.assign(a.href);
  }, true);

  try {
    apply(langFromPage());
  } finally {
    document.documentElement.classList.remove('i18n-wait');
    document.documentElement.classList.add('i18n-ready');
  }
})();
