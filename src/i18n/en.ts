/**
 * English dictionary. Same shape as es.ts (the type is checked at build time).
 * The landing demos stay in Spanish: they are built for businesses in Mexico.
 */
import type { Diccionario } from './index';

export const en: Diccionario = {
  locale: 'en-US',

  meta: {
    inicioTitulo: 'Custom software so your business runs itself',
    inicioDescripcion:
      'We make the repetitive work in your business happen on its own: invoices, inventory, appointments and reports. Custom systems, apps and landing pages. We work with companies in Mexico, the United States and Spain.',
    ogAlt: 'Tigemsha: your business, running itself',
  },

  nav: {
    saltar: 'Skip to content',
    inicioAria: 'Tigemsha, go to home page',
    principal: 'Main',
    landings: 'Landing pages',
    landingsCorto: 'Landings',
    servicios: 'Services',
    clientes: 'Clients',
    preguntas: 'FAQ',
    whatsapp: 'WhatsApp',
    whatsappAria: 'Message Tigemsha on WhatsApp',
  },

  idioma: {
    etiqueta: 'Language',
    nombres: { es: 'Español', en: 'English' },
  },

  hero: {
    titulo: 'Your business, running itself.',
    rotaInicio: 'A computer',
    rota: [
      'enters your invoices',
      'counts your inventory',
      'books your appointments',
      'builds your reports',
      'reminds who owes you',
    ],
    rotaAccesible:
      'A computer enters your invoices, counts your inventory, books your appointments, builds your reports and reminds who owes you.',
    sub: 'What you copy, count or answer by hand today, we set up to run on its own.',
    ctaPrincipal: 'Tell us what eats your time',
    ctaSecundario: 'See landing pages',
    prueba: 'Companies in Mexico, the United States and Spain.',
    pausar: 'Pause the animation',
    repetir: 'Show the before again',
  },

  antesDespues: {
    aria: 'Animation: invoices, a spreadsheet full of errors and loose notes arrange themselves into a tidy dashboard with entered invoices, inventory, today’s appointments and collections.',
    factura: 'Invoice',
    monto: '$1,240.00',
    sat: 'TAX',
    excel: ['Client', 'Amount', 'Paid?'],
    excelFilas: [
      ['Ruiz', '#REF!', '?'],
      ['Lopez', '3,400', 'yes?'],
      ['Ruiz', '1,240', '??'],
    ],
    nota: 'Did Ruiz pay?',
    mensajes: '37 unread',
    panel: 'Your business today',
    filas: [
      { tema: 'November invoices', valor: '200 entered' },
      { tema: 'Inventory', valor: '3 running low' },
      { tema: 'Today’s appointments', valor: '12 confirmed' },
      { tema: 'Collections', valor: '4 reminders sent' },
    ],
    ventas: 'Sales this week',
    aviso: 'Sales report ready',
    ejemplo: 'Example',
  },

  personajes: {
    titulo: 'Who does this in your business?',
    sub: 'Tap a card to see what changes.',
    hoy: 'Today',
    ahora: 'With Tigemsha',
    verAhora: 'See what changes',
    verAntes: 'See how it was',
    horas: 'hours a month back',
    estimacion: 'Estimate',
    nota: 'Hours estimated from similar tasks.',
    cierre: 'Who is the Anita in your business?',
    cta: 'Tell us what eats your time',
    lista: [
      {
        id: 'anita',
        nombre: 'Anita',
        puesto: 'Accounting',
        cifra: '200 invoices a month',
        dolor:
          'She copies tax invoices into Excel one by one. One typo and the books don’t balance.',
        ahora:
          'Invoices land in her spreadsheet every morning. Anita just checks.',
        horas: 12,
        cta: 'I have an Anita',
        mensaje:
          'Hi, someone in my business copies invoices into Excel by hand (like Anita). Can you help make it happen on its own?',
      },
      {
        id: 'luis',
        nombre: 'Luis',
        puesto: 'Inventory',
        cifra: 'Weekly count in a notebook',
        dolor:
          'He counts boxes in a notebook and learns something ran out when a customer asks.',
        ahora:
          'Every sale updates inventory. When stock runs low, he gets a WhatsApp.',
        horas: 10,
        cta: 'I have a Luis',
        mensaje:
          'Hi, in my business we count inventory by hand and run out of products without warning (like Luis). Can you help?',
      },
      {
        id: 'marta',
        nombre: 'Marta',
        puesto: 'Appointments',
        cifra: '80 WhatsApps a day',
        dolor:
          'She answers messages all day to book appointments. Two clients get double-booked.',
        ahora:
          'Clients pick a time from a link and get their confirmation on their own.',
        horas: 25,
        cta: 'I have a Marta',
        mensaje:
          'Hi, someone in my business books appointments by hand on WhatsApp all day (like Marta). Can you help make it happen on its own?',
      },
      {
        id: 'jorge',
        nombre: 'Jorge',
        puesto: 'Reports',
        cifra: 'Every Monday, all morning',
        dolor:
          'He pulls sales from three spreadsheets for the weekly report. By then it’s lunchtime.',
        ahora:
          'Monday 8:00: the report is already in his inbox. Jorge comes in to decide, not to copy.',
        horas: 12,
        cta: 'I have a Jorge',
        mensaje:
          'Hi, in my business we build reports by hand every week (like Jorge). Can you help make them come out on their own?',
      },
    ],
  },

  vitrina: {
    titulo: 'Landing pages ready for your business.',
    tenue: 'A new one every other day.',
    sub: (precio: string, plazo: string) =>
      `See them working and we publish yours with your details in ${plazo}. From ${precio} MXN.`,
    buscarEtiqueta: 'Search templates by type of business',
    placeholder: 'Search a template for your business, e.g. Gym',
    buscar: 'Search',
    resumen: (publicadas: number, enCamino: number) =>
      `${publicadas} published · ${enCamino} on the way`,
    resultados: (n: number, q: string) =>
      n === 1 ? `1 template for “${q}”` : `${n} templates for “${q}”`,
    sinResultados: (q: string) => `No template for “${q}” yet`,
    carrusel: 'Landing pages for sale',
    anterior: 'Previous',
    siguiente: 'Next',
    verTodas: (n: number) => `See all landing pages (${n})`,
    vacioTitulo: 'Your business isn’t here? We’ll build it.',
    vacioTexto: (plazo: string) => `Tell us your business and we build it in ${plazo}.`,
    vacioProxima: (giro: string) => `${giro} is already in line. Ask for it and we’ll let you know.`,
    vacioCta: 'Request my landing page',
    pideTitulo: 'Your business isn’t here?',
    pideTexto: 'We build it with your details and colors.',
    pideCta: 'Request my business',
    salePronto: 'Coming soon',
    proximaCta: 'Notify me',
    proximaAria: (giro: string) => `Notify me when the landing page for ${giro} is out`,
    desde: 'from',
    modelo: 'Model',
    verDemo: 'See demo',
    tarjetaAria: (codigo: string) => `: see demo and price of ${codigo}`,
    colores: 'Color schemes',
  },

  landingsPagina: {
    titulo: 'Landing pages for sale',
    descripcion: (precio: string) =>
      `Landing pages ready for your business. From ${precio} MXN.`,
    sub: (precio: string) =>
      `See them working and we publish yours with your details. From ${precio} MXN.`,
    filtros: 'Filter by category',
    todas: 'All',
    orden: 'Sort',
    ordenNuevas: 'Newest',
    ordenAZ: 'A to Z',
    contador: (n: number, total: number) =>
      n === total
        ? `${total === 1 ? '1 landing page' : `${total} landing pages`}`
        : `${n} of ${total} landing pages`,
    mostrarMas: 'Show more',
    unaNuevaCadaDia: 'A new one every other day',
  },

  familias: {
    fitness: 'Fitness',
    salud: 'Health',
    belleza: 'Beauty',
    educacion: 'Education',
    servicios: 'Services',
    hogar: 'Home',
    eventos: 'Events',
    hospedaje: 'Hospitality',
  },

  clientes: {
    titulo: 'Companies we have worked with',
    sub: 'Mexico, the United States and Spain.',
    tambien: 'Also: Mares de Papel (Spain) and Soluciones Integrales Silva.',
    pausar: 'Pause the logos',
    marcas: 'Names and logos are trademarks of their owners.',
  },

  redes: {
    titulo: 'Learn with us',
    sub: 'Tech tips, security alerts and developer humor (in Spanish).',
    seguirInstagram: 'Follow on Instagram',
    seguirTiktok: 'Follow on TikTok',
    postAria: (tema: string) => `Instagram post: ${tema}`,
    tiktokTitulo: 'Deploy on a Friday',
    tiktokTexto: 'The first developer humor video on our TikTok.',
    tiktokCta: 'Watch the video',
    posts: {
      'ig-nextjs-seguridad': 'security alert, is your Next.js site up to date?',
      'ig-structuredclone': 'JavaScript tip, stop cloning objects with JSON.parse',
      'ig-github-cli': 'tool, 6 GitHub CLI commands that save you clicks',
      'ig-java4shell': 'security alert, Java4Shell: patch your Java today',
      'ig-automatizar-empresa': 'for businesses, 5 tasks your company still does by hand',
      'ig-vale-la-pena-automatizar': 'for businesses, is it worth automating that task?',
    },
  },

  preguntas: {
    titulo: 'Frequently asked questions',
    ayuda: 'If your question isn’t here,',
    ayudaEnlace: 'ask us on WhatsApp',
    landing: (plazo: string, mantenimiento: string) => [
      {
        pregunta: 'Is the code mine?',
        respuesta:
          'Yes. When you pay, we hand you the source code with your details, to publish wherever you like.',
      },
      {
        pregunta: 'Where is it hosted?',
        respuesta: `Any static hosting. Or we publish and maintain it, from ${mantenimiento} MXN a month.`,
      },
      {
        pregunta: 'Can I use my own domain?',
        respuesta:
          'Yes. We connect yours, or help you register one in your name (yearly fee is separate).',
      },
      {
        pregunta: 'Can I ask for changes later?',
        respuesta:
          'Yes. Text, photos, colors, hours and prices change without touching the design. New sections are quoted separately.',
      },
      {
        pregunta: 'How long does it take?',
        respuesta: `${plazo} from when you send us your logo, photos, hours and prices.`,
      },
    ],
    software: {
      pregunta: 'How do you quote a custom software project?',
      respuesta:
        'Tell us on WhatsApp which task to automate and we send scope, timeline and price in writing.',
    },
  },

  cierre: {
    titulo: 'Tell us what eats your time',
    texto: 'Message us on WhatsApp.',
    whatsapp: 'Message on WhatsApp',
    aviso: 'What you send us is only used to help you. Read the',
    avisoEnlace: 'privacy notice',
  },

  pie: {
    aria: 'Footer',
    enlaces: {
      landings: 'Landing pages for sale',
      servicios: 'Services',
      mercadoLibre: 'For Mercado Libre sellers (in Spanish)',
      preguntas: 'FAQ',
      aviso: 'Privacy notice',
    },
    redes: 'Social and contact',
    instagram: 'Tigemsha on Instagram',
    tiktok: 'Tigemsha on TikTok',
    whatsapp: 'Tigemsha on WhatsApp',
    correo: 'Email Tigemsha',
    legal: (anio: number) =>
      `© ${anio} Tigemsha. Showcase demos are watermarked samples; copying or redistributing them is prohibited.`,
  },

  flotante: 'Message on WhatsApp',

  ficha: {
    migas: 'Breadcrumb',
    titulo: (giro: string) => `Landing page for ${giro}`,
    tituloPagina: (giro: string, codigo: string) => `Landing page for ${giro} ${codigo}`,
    descripcion: (resumen: string, precio: string) =>
      `${resumen} From ${precio} MXN. See it working and try it in other colors.`,
    modelo: 'Model',
    publicada: 'Published on',
    demoAria: 'Live demo',
    precioTitulo: 'Price and purchase',
    desde: 'from',
    mantenimiento: 'Maintenance:',
    alMes: 'MXN a month',
    laQuiero: 'I want it for my business',
    laQuieroCorto: 'I want it',
    pregunta: 'I have a question',
    plazo: 'Timeline',
    plazoSufijo: 'from when we have your details',
    para: 'For',
    incluye: 'What’s included',
    codigoTuyo: 'The source code, in your name, when you pay',
    tecnica: 'Technical sheet',
    tecnicaTexto: 'What changes between businesses lives in one configuration file.',
    editable: 'What you can edit',
    datos: 'Technical details',
    peso: 'Page weight',
    lighthouse: 'Lighthouse on mobile',
    deCien: 'out of 100',
    pendiente: 'Measured when the demo is published',
    tecnologia: 'Technology',
    tecnologiaValor: 'Static HTML and CSS built with Astro, almost no JavaScript',
    hosting: 'Hosting',
    hostingValor: 'Any static hosting: Netlify, Vercel, Cloudflare Pages or your own',
    otras: 'Other landing pages',
    cierreTitulo: 'Get it for your business',
    cierreTexto: (codigo: string) =>
      `Send us a WhatsApp with the code ${codigo}.`,
    barraAria: 'Buy this landing page',
    demoEnEspanol: 'The demo is in Spanish, the way your customers in Mexico see it. We can translate it.',
  },

  visor: {
    dispositivos: 'Demo screen size',
    celular: 'Phone',
    tablet: 'Tablet',
    escritorio: 'Desktop',
    abrir: 'Open the demo in a new tab',
    temasTitulo: 'Try it in other colors',
    temasNota: 'Changes the colors of the live demo.',
    cargando: 'Loading the live demo…',
    sinDemo: 'The live demo is coming soon. Meanwhile, see the screenshot.',
    sinDemoTema: (nombre: string) => `The live demo isn’t published yet. ${nombre} is selected.`,
    conTema: (nombre: string) => `Demo with the ${nombre} scheme.`,
    iframe: (codigo: string) => `Live demo of landing page ${codigo}`,
  },

  captura: {
    alt: (vista: 'movil' | 'escritorio', codigo: string, giro: string) =>
      `${vista === 'movil' ? 'Phone' : 'Desktop'} screenshot of landing page ${codigo} for ${giro}`,
    sello: 'Sample',
  },

  error404: {
    titulo: 'Page not found',
    descripcion: 'This address doesn’t exist on tigemsha.com.',
    h1: 'This page doesn’t exist',
    texto: 'The link may be mistyped or the page may have moved. You can continue from here:',
    landings: 'See landing pages for sale',
    inicio: 'Go to home page',
    ayuda: 'Looking for something in particular?',
    ayudaEnlace: 'Message us on WhatsApp',
  },

  whatsapp: {
    hero: 'Hi, I want a task in my business to run on its own. Today this takes up our time: ',
    cotizar: 'Hi, I would like a quote for a software project with Tigemsha.',
    contacto: 'Hi, I would like a quote from Tigemsha.',
    personajes: 'Hi, there is a repetitive task in my business that I want to run on its own: ',
    privacidad: 'Hi, I have a request about my personal data (privacy notice).',
    landings: 'Hi, I want a landing page for my business. My type of business is: ',
    busqueda: (q: string) =>
      `Hi, I searched for a landing page for "${q}" on tigemsha.com and couldn’t find it. Can you build it?`,
    proxima: (giro: string) =>
      `Hi, I want the landing page for ${giro} when it’s out. Please let me know.`,
    flotante: 'Hi, I saw tigemsha.com and want to talk about my business.',
    laQuiero: (codigo: string, giro: string, url: string) =>
      `Hi, I want landing page ${codigo} (${giro}) for my business. I saw it at ${url}`,
    pregunta: (codigo: string, giro: string) =>
      `Hi, I have a question about landing page ${codigo} (${giro}).`,
  },
};
