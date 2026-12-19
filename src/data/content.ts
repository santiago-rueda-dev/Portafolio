// Foto de la portada. Vite la incluye en la versión publicada, así no se rompe en Vercel.
import profilePhoto from '../assets/images/perfil-portfolio.jpeg';
import type { TechLogoKey } from './techLogos';
// Captura real de la página de KLINU
import klinuImage from '../assets/images/klinu-1.jpeg';
import villaFlorImage from '../assets/images/villa-flor-1.jpeg';
import estudio3dImage from '../assets/images/arquitectura-1.jpeg';
import rifasImage from '../assets/images/rifas-1.jpeg';
import calzadoImage from '../assets/images/calzado-1.jpeg';

export type Language = 'es' | 'en';

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  /** Etiqueta corta junto a la categoría, ej. "En desarrollo". Opcional. */
  badge?: string;
  /** Color de la etiqueta: 'progress' = ámbar (en desarrollo), 'success' = verde. */
  badgeTone?: 'success' | 'progress';
  description: string;
  /** Puntos clave que se muestran como lista. Opcional. */
  highlights?: string[];
  /** Imagen importada desde src/assets/images. Vacío = se muestra un recuadro con el nombre. */
  image: string;
  /** 'browser' = la imagen se muestra dentro de una ventana de navegador (ideal para capturas de pantalla). */
  imageStyle?: 'cover' | 'browser';
  imageAlt: string;
  technologies: string[];
  /** Vacío = el botón no se muestra. */
  demoUrl: string;
  /** Vacío = el botón no se muestra. */
  codeUrl: string;
  /** Texto que se muestra cuando el código es privado (ej. proyecto de cliente). Opcional. */
  privateCodeNote?: string;
}

export type ServiceIcon = 'web' | 'platform' | 'ai' | 'health' | 'interactive' | 'rocket';

export interface ServiceItem {
  id: string;
  /** Ícono de la tarjeta: 'web' | 'platform' | 'ai' | 'health' | 'interactive' | 'rocket' */
  icon: ServiceIcon;
  title: string;
  description: string;
  deliverables: string[];
  /** Tarjeta destacada (borde y brillo de color). Opcional. */
  featured?: boolean;
  /** Etiqueta corta en la tarjeta, ej. "Con IA". Opcional. */
  badge?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  aiAdvantage: string;
}

export interface TechItem {
  name: string;
  /** Logo de src/data/techLogos.ts */
  logo: TechLogoKey;
}

export interface SiteConfig {
  brandName: string;
  whatsappNumber: string; // Formato internacional sin '+' ni espacios (ej: 573001234567)
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  profileImage: string; // Foto de la portada (src/assets/images/perfil-portfolio.jpeg)
  locationLabel: Record<Language, string>;
  whatsappPrefill: Record<Language, string>;
}

export interface LocalizedContent {
  seo: {
    title: string;
    description: string;
  };
  nav: {
    links: {
      label: string;
      href: string;
    }[];
    contactCta: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    profile: {
      name: string;
      imageAlt: string;
    };
  };
  projects: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    demoLabel: string;
    codeLabel: string;
    slideLabel: string; // "Proyecto" → "Proyecto 1 de 3"
    ofLabel: string;
    items: ProjectItem[];
  };
  services: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    slideLabel: string; // "Servicio" → "Servicio 1 de 6"
    ofLabel: string;
    items: ServiceItem[];
  };
  process: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    steps: ProcessStep[];
  };
  tech: {
    title: string;
    items: TechItem[];
  };
  contact: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    whatsappCta: string;
    emailLabel: string;
    copyEmailLabel: string;
    copiedEmailLabel: string;
    githubLabel: string;
    linkedinLabel: string;
    availabilityNote: string;
  };
  footer: {
    tagline: string;
    rights: string;
    backToTop: string;
  };
  floatingWhatsapp: {
    ariaLabel: string;
    tooltip: string;
  };
}

/**
 * EDITA AQUÍ TUS DATOS DE CONTACTO Y ENLACES GLOBALES
 * Reemplaza el número de WhatsApp, correo, GitHub y LinkedIn por los tuyos reales.
 */
export const siteConfig: SiteConfig = {
  brandName: 'Santiago',
  whatsappNumber: '573173557002', // +57 317 355 7002
  email: 'samorugav@gmail.com',
  githubUrl: '', // Vacío = el botón de GitHub no se muestra. Se agrega cuando el perfil esté listo.
  linkedinUrl: '', // Vacío = el botón de LinkedIn no se muestra. Se agrega cuando el perfil esté creado.
  profileImage: profilePhoto,
  locationLabel: {
    es: 'Colombia · Trabajo remoto global',
    en: 'Colombia · Global remote',
  },
  whatsappPrefill: {
    es: 'Hola Santiago, vi tu portafolio y me gustaría conversar sobre un proyecto web o software.',
    en: 'Hi Santiago, I saw your portfolio and would like to discuss a web or software project.',
  },
};

export function getWhatsAppUrl(lang: Language): string {
  const message = encodeURIComponent(siteConfig.whatsappPrefill[lang]);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${message}`;
}

/**
 * CONTENIDO EDITABLE BILINGÜE (ESPAÑOL POR DEFECTO / INGLÉS)
 * Para agregar o reemplazar proyectos, edita el arreglo `projects.items` en ambos idiomas.
 */
export const content: Record<Language, LocalizedContent> = {
  es: {
    seo: {
      title: 'Santiago — Desarrollador Web & Software con IA',
      description:
        'Desarrollador web colombiano. Construyo software a la medida, plataformas SaaS y sitios web con inteligencia artificial (Claude y Google AI Studio).',
    },
    nav: {
      links: [
        { label: 'Proyectos', href: '#proyectos' },
        { label: 'Servicios', href: '#servicios' },
        { label: 'Proceso', href: '#proceso' },
      ],
      contactCta: 'Contáctame',
      menuOpenLabel: 'Abrir menú de navegación',
      menuCloseLabel: 'Cerrar menú de navegación',
    },
    hero: {
      eyebrow: 'Desarrollador Web & Software · Colombia',
      headline: 'Software y páginas web profesionales, con la velocidad de la IA',
      subtitle:
        'Como desarrollador web, transformo ideas en interfaces interactivas, atractivas y funcionales: desde sitios para negocios hasta plataformas a la medida que resuelven problemas reales.',
      primaryCta: 'Ver proyectos',
      secondaryCta: 'Hablemos',
      profile: {
        name: 'Santiago Rueda',
        imageAlt: 'Foto de Santiago Rueda, desarrollador web y de software',
      },
    },
    projects: {
      sectionLabel: 'Proyectos',
      title: 'Mis Proyectos',
      subtitle:
        'Plataformas, sitios web y experiencias interactivas que he desarrollado de principio a fin, con foco en resultados reales.',
      demoLabel: 'Ver proyecto',
      codeLabel: 'Código',
      slideLabel: 'Proyecto',
      ofLabel: 'de',
      items: [
        {
          id: 'klinu',
          name: 'KLINU — Gestión biomédica',
          category: 'Plataforma web · Sector salud',
          description:
            'Plataforma desarrollada de principio a fin para un equipo de ingenieros biomédicos. Centraliza el control técnico de los equipos médicos y la relación con cada IPS.',
          highlights: [
            'Reportes técnicos en línea generados con apoyo de IA',
            'Inventarios y hojas de vida digitales de equipos',
            'Cronogramas de mantenimiento',
            'Portal de consulta para cada IPS',
          ],
          image: klinuImage,
          imageStyle: 'browser',
          imageAlt: 'Página principal de KLINU, soluciones biomédicas',
          technologies: ['React', 'TypeScript', 'Tailwind CSS', 'IA'],
          demoUrl: 'https://klinu.co',
          codeUrl: '',
        },
        {
          id: 'villa-flor',
          name: 'Villa Flor — Laboratorio de catación',
          category: 'Software a la medida · Sector cafetero',
          badge: 'En desarrollo',
          badgeTone: 'progress',
          description:
            'Software para que un laboratorio de café registre cataciones con el protocolo SCA, calcule el puntaje automáticamente y entregue reportes claros a caficultores y compradores.',
          highlights: [
            'Catación guiada con protocolo SCA y puntaje automático',
            'Registro de caficultores, fincas e historial de cada lote',
            'Reportes en PDF listos para compartir',
            'Panel con estadísticas de calidad',
          ],
          image: villaFlorImage,
          imageStyle: 'browser',
          imageAlt: 'Panel de inicio del software de catación Villa Flor, con gráficas de calidad',
          technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'jsPDF'],
          demoUrl: 'https://villa-flor.rueda-santiago.workers.dev/',
          codeUrl: '',
        },
        {
          id: 'estudio-arquitectura',
          name: 'Estudio de Arquitectura 3D',
          category: 'Experiencia web interactiva',
          description:
            'Sitio para un estudio de arquitectura con un recorrido 3D por una casa: el visitante entra, explora los espacios y descubre los servicios a través de objetos interactivos.',
          highlights: [
            'Recorrido 3D del exterior al interior',
            'Objetos interactivos que abren cada sección',
            'Versión adaptada para equipos sin soporte 3D',
          ],
          image: estudio3dImage,
          imageStyle: 'browser',
          imageAlt: 'Sala principal en 3D del sitio del estudio de arquitectura, con secciones flotantes interactivas',
          technologies: ['React', 'TypeScript', 'React Three Fiber', 'GSAP'],
          demoUrl: 'https://estudio-arquitectura.rueda-santiago.workers.dev/',
          codeUrl: '',
        },
        {
          id: 'rifas',
          name: 'RifaMaster — Plataforma de rifas',
          category: 'Plataforma web · Ventas en línea',
          description:
            'Plataforma para vender boletas de rifas en línea: el comprador elige sus números y los aparta en segundos, y el organizador controla pagos, ventas y sorteos desde un panel privado.',
          highlights: [
            'Selector de boletas del 0000 al 9999, con búsqueda y números al azar',
            'Reserva inmediata con los datos del comprador',
            'Panel de administración para validar pagos y realizar el sorteo',
            'Base de datos en tiempo real e informes descargables',
          ],
          image: rifasImage,
          imageStyle: 'browser',
          imageAlt: 'Página principal de RifaMaster con el premio en promoción y el selector de boletas',
          technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase'],
          demoUrl: 'https://rifamaster.rueda-santiago.workers.dev/',
          codeUrl: '',
        },
        {
          id: 'calzado',
          name: 'Veloce — Tienda de calzado',
          category: 'Tienda en línea · Moda',
          description:
            'Tienda de calzado moderna con un catálogo interactivo y un panel para que el dueño administre productos y precios en tiempo real, sin depender de un programador.',
          highlights: [
            'Catálogo con filtros por categoría, búsqueda y ordenamiento',
            'Carrito de compras y vista detallada de cada producto',
            'Gestión de inventario: agregar, editar y eliminar productos',
            'Edición de precios directamente desde el catálogo',
          ],
          image: calzadoImage,
          imageStyle: 'browser',
          imageAlt: 'Página principal de la tienda de calzado Veloce',
          technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'],
          demoUrl: 'https://veloce-calzado.rueda-santiago.workers.dev/',
          codeUrl: '',
        },
      ],
    },
    services: {
      sectionLabel: 'Servicios',
      title: 'Qué puedo construir para tu negocio o equipo',
      subtitle:
        'Diseño y desarrollo sitios web modernos, con una experiencia de usuario intuitiva, rápida y pensada para convertir visitas en clientes. Analizo los retos técnicos de cada proyecto y los convierto en soluciones creativas y efectivas, enfocadas en resolver cuellos de botella reales desde la primera entrega.',
      slideLabel: 'Servicio',
      ofLabel: 'de',
      items: [
        {
          id: 'paginas-web',
          icon: 'web',
          title: 'Páginas web profesionales',
          description:
            'Tu negocio merece una presencia digital a su altura. Construyo sitios rápidos, modernos y optimizados para Google, diseñados para convertir visitas en clientes.',
          deliverables: [
            'Diseño adaptable a celular y computador',
            'Posicionamiento en Google (SEO)',
            'Contacto directo por WhatsApp',
            'Publicación con dominio propio',
          ],
        },
        {
          id: 'software-medida',
          icon: 'platform',
          title: 'Software a la medida',
          description:
            'Si tu operación depende de hojas de Excel y procesos manuales, es momento de dar el salto. Desarrollo plataformas web que ordenan tu información y agilizan tu día a día.',
          deliverables: [
            'Paneles administrativos',
            'Control de inventarios',
            'Portales privados para clientes',
            'Reportes y métricas en tiempo real',
          ],
        },
        {
          id: 'inteligencia-artificial',
          icon: 'ai',
          title: 'Inteligencia artificial para tu negocio',
          description:
            'Pongo la IA a trabajar por ti: reportes que se redactan solos, asistentes que atienden a tus clientes y tareas que tomaban horas, resueltas en minutos.',
          deliverables: [
            'Reportes generados con IA',
            'Asistentes y chatbots inteligentes',
            'Automatización de tareas repetitivas',
            'Análisis de documentos e información',
          ],
          featured: true,
          badge: 'Con IA',
        },
        {
          id: 'sector-salud',
          icon: 'health',
          title: 'Software para el sector salud',
          description:
            'Conozco de primera mano la gestión biomédica. Desarrollo herramientas para IPS, clínicas y consultorios con trazabilidad completa y orden documental.',
          deliverables: [
            'Gestión de equipos biomédicos',
            'Hojas de vida y cronogramas',
            'Portales para IPS y consultorios',
          ],
        },
        {
          id: 'experiencias-interactivas',
          icon: 'interactive',
          title: 'Experiencias web interactivas',
          description:
            'Haz que tu marca no pase desapercibida. Creo sitios con animaciones, recorridos 3D y elementos interactivos que capturan la atención desde el primer segundo.',
          deliverables: [
            'Recorridos y modelos 3D',
            'Animaciones al hacer scroll',
            'Interacciones que sorprenden',
          ],
        },
        {
          id: 'prototipos',
          icon: 'rocket',
          title: 'Prototipos y MVP en tiempo récord',
          description:
            '¿Tienes una idea y necesitas validarla ya? Con el apoyo de la IA, la convierto en un prototipo funcional en pocos días, listo para mostrar a clientes o inversionistas.',
          deliverables: [
            'Prototipo funcional en pocos días',
            'Ajustes rápidos según tu opinión',
            'Una base sólida para seguir creciendo',
          ],
        },
      ],
    },
    process: {
      sectionLabel: 'Cómo trabajo',
      title: 'De tu idea a producción en cuatro pasos claros',
      subtitle:
        'Un método directo, sin burocracia ni reuniones interminables: avances visibles en cada etapa y resultados reales desde la primera entrega.',
      steps: [
        {
          number: '01',
          title: 'Entiendo tu necesidad',
          description:
            'Conversamos por WhatsApp o llamada corta para definir exactamente qué problema vamos a resolver, qué usuarios lo usarán y el alcance ideal.',
          aiAdvantage: 'Alcance claro desde el día 1',
        },
        {
          number: '02',
          title: 'Prototipo rápido con IA',
          description:
            'Construyo una primera versión visual y navegable en tiempo récord para que pruebes la estructura real antes de invertir semanas en detalles.',
          aiAdvantage: 'Validación en días, no meses',
        },
        {
          number: '03',
          title: 'Desarrollo y ajustes',
          description:
            'Refino la lógica, diseño responsive, validaciones e integraciones con avances frecuentes para que tengas visibilidad total del progreso.',
          aiAdvantage: 'Iteraciones rápidas y código limpio',
        },
        {
          number: '04',
          title: 'Entrega y publicación',
          description:
            'Publico tu sitio o plataforma en producción, optimizada para velocidad y posicionamiento en Google, lista para operar desde el primer día.',
          aiAdvantage: 'Listo para recibir clientes',
        },
      ],
    },
    tech: {
      title: 'Tecnologías con las que trabajo',
      items: [
        { name: 'HTML', logo: 'html' },
        { name: 'CSS', logo: 'css' },
        { name: 'JavaScript', logo: 'javascript' },
        { name: 'TypeScript', logo: 'typescript' },
        { name: 'React', logo: 'react' },
        { name: 'Tailwind CSS', logo: 'tailwind' },
        { name: 'Vite', logo: 'vite' },
        { name: 'Three.js', logo: 'threejs' },
        { name: 'GSAP', logo: 'gsap' },
        { name: 'Git', logo: 'git' },
        { name: 'GitHub', logo: 'github' },
        { name: 'Vercel', logo: 'vercel' },
        { name: 'Claude', logo: 'claude' },
        { name: 'Google AI Studio', logo: 'gemini' },
      ],
    },
    contact: {
      sectionLabel: 'Contacto',
      title: '¿Tienes un proyecto en mente? Construyámoslo',
      subtitle:
        'Disponible para proyectos web, software a la medida para empresas y posiciones remotas. Cuéntame tu idea y te respondo con una propuesta clara y sin compromiso.',
      whatsappCta: 'Escribir por WhatsApp',
      emailLabel: 'Correo directo',
      copyEmailLabel: 'Copiar correo',
      copiedEmailLabel: 'Correo copiado',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      availabilityNote: 'Respuesta habitual en menos de 24 horas · Zona horaria COT (UTC-5)',
    },
    footer: {
      tagline: 'Desarrollo web y software que impulsa tu negocio.',
      rights: 'Todos los derechos reservados.',
      backToTop: 'Volver arriba',
    },
    floatingWhatsapp: {
      ariaLabel: 'Chatear con Santiago por WhatsApp',
      tooltip: 'Hablemos por WhatsApp',
    },
  },
  en: {
    seo: {
      title: 'Santiago — Web & AI-Assisted Software Developer',
      description:
        'Colombian web developer building custom software, SaaS platforms, and websites powered by AI workflows (Claude & Google AI Studio).',
    },
    nav: {
      links: [
        { label: 'Projects', href: '#proyectos' },
        { label: 'Services', href: '#servicios' },
        { label: 'Process', href: '#proceso' },
      ],
      contactCta: 'Contact me',
      menuOpenLabel: 'Open navigation menu',
      menuCloseLabel: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'Web & Software Developer · Colombia',
      headline: 'Professional websites and software, at the speed of AI',
      subtitle:
        'As a web developer, I turn ideas into interactive, engaging and functional interfaces: from business websites to custom platforms that solve real problems.',
      primaryCta: 'View projects',
      secondaryCta: "Let's talk",
      profile: {
        name: 'Santiago Rueda',
        imageAlt: 'Photo of Santiago Rueda, web and software developer',
      },
    },
    projects: {
      sectionLabel: 'Projects',
      title: 'My Projects',
      subtitle:
        'Platforms, websites and interactive experiences I have built end to end, focused on real results.',
      demoLabel: 'View project',
      codeLabel: 'Code',
      slideLabel: 'Project',
      ofLabel: 'of',
      items: [
        {
          id: 'klinu',
          name: 'KLINU — Biomedical management',
          category: 'Web platform · Healthcare',
          description:
            'End-to-end platform built for a team of biomedical engineers. It centralizes the technical control of medical equipment and the relationship with each healthcare provider (IPS).',
          highlights: [
            'Online technical reports generated with AI assistance',
            'Digital equipment inventories and service records',
            'Maintenance schedules',
            'Dedicated portal for each healthcare provider',
          ],
          image: klinuImage,
          imageStyle: 'browser',
          imageAlt: 'KLINU home page, biomedical solutions',
          technologies: ['React', 'TypeScript', 'Tailwind CSS', 'AI'],
          demoUrl: 'https://klinu.co',
          codeUrl: '',
        },
        {
          id: 'villa-flor',
          name: 'Villa Flor — Coffee cupping lab',
          category: 'Custom software · Coffee industry',
          badge: 'In progress',
          badgeTone: 'progress',
          description:
            'Software that lets a coffee lab record cuppings with the SCA protocol, score them automatically and deliver clear reports to coffee growers and buyers.',
          highlights: [
            'Guided cupping with SCA protocol and automatic scoring',
            'Grower, farm and lot history records',
            'Shareable PDF reports',
            'Quality statistics dashboard',
          ],
          image: villaFlorImage,
          imageStyle: 'browser',
          imageAlt: 'Villa Flor cupping software dashboard with quality charts',
          technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'jsPDF'],
          demoUrl: 'https://villa-flor.rueda-santiago.workers.dev/',
          codeUrl: '',
        },
        {
          id: 'estudio-arquitectura',
          name: '3D Architecture Studio',
          category: 'Interactive web experience',
          description:
            'Website for an architecture studio featuring a 3D walkthrough of a house: visitors step inside, explore the spaces and discover the services through interactive objects.',
          highlights: [
            '3D walkthrough from exterior to interior',
            'Interactive objects that open each section',
            'Fallback version for devices without 3D support',
          ],
          image: estudio3dImage,
          imageStyle: 'browser',
          imageAlt: '3D main room of the architecture studio website, with floating interactive sections',
          technologies: ['React', 'TypeScript', 'React Three Fiber', 'GSAP'],
          demoUrl: 'https://estudio-arquitectura.rueda-santiago.workers.dev/',
          codeUrl: '',
        },
        {
          id: 'rifas',
          name: 'RifaMaster — Raffle platform',
          category: 'Web platform · Online sales',
          description:
            'Platform to sell raffle tickets online: buyers pick their numbers and reserve them in seconds, while the organizer manages payments, sales and draws from a private dashboard.',
          highlights: [
            'Ticket picker from 0000 to 9999, with search and random numbers',
            'Instant reservation with buyer details',
            'Admin dashboard to validate payments and run the draw',
            'Real-time database and downloadable reports',
          ],
          image: rifasImage,
          imageStyle: 'browser',
          imageAlt: 'RifaMaster home page with the featured prize and ticket picker',
          technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase'],
          demoUrl: 'https://rifamaster.rueda-santiago.workers.dev/',
          codeUrl: '',
        },
        {
          id: 'calzado',
          name: 'Veloce — Sneaker store',
          category: 'Online store · Fashion',
          description:
            'Modern sneaker store with an interactive catalog and a dashboard that lets the owner manage products and prices in real time, without relying on a developer.',
          highlights: [
            'Catalog with category filters, search and sorting',
            'Shopping cart and detailed product view',
            'Inventory management: add, edit and remove products',
            'Inline price editing right from the catalog',
          ],
          image: calzadoImage,
          imageStyle: 'browser',
          imageAlt: 'Veloce sneaker store home page',
          technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'],
          demoUrl: 'https://veloce-calzado.rueda-santiago.workers.dev/',
          codeUrl: '',
        },
      ],
    },
    services: {
      sectionLabel: 'Services',
      title: 'What I can build for your business or team',
      subtitle:
        'I design and build modern websites with an intuitive, fast user experience designed to turn visitors into clients. I analyze the technical challenges of each project and turn them into creative, effective solutions focused on removing real bottlenecks from the very first delivery.',
      slideLabel: 'Service',
      ofLabel: 'of',
      items: [
        {
          id: 'paginas-web',
          icon: 'web',
          title: 'Professional websites',
          description:
            'Your business deserves an online presence that matches it. I build fast, modern, Google-optimized websites designed to turn visitors into clients.',
          deliverables: [
            'Responsive design for mobile and desktop',
            'Google search optimization (SEO)',
            'Direct contact via WhatsApp',
            'Launch with your own domain',
          ],
        },
        {
          id: 'software-medida',
          icon: 'platform',
          title: 'Custom software',
          description:
            'If your operation runs on spreadsheets and manual processes, it is time to level up. I build web platforms that organize your information and streamline your day-to-day work.',
          deliverables: [
            'Admin dashboards',
            'Inventory management',
            'Private client portals',
            'Real-time reports and metrics',
          ],
        },
        {
          id: 'inteligencia-artificial',
          icon: 'ai',
          title: 'Artificial intelligence for your business',
          description:
            'I put AI to work for you: reports that write themselves, assistants that serve your clients, and tasks that used to take hours, done in minutes.',
          deliverables: [
            'AI-generated reports',
            'Smart assistants and chatbots',
            'Automation of repetitive tasks',
            'Document and data analysis',
          ],
          featured: true,
          badge: 'AI-powered',
        },
        {
          id: 'sector-salud',
          icon: 'health',
          title: 'Healthcare software',
          description:
            'I know biomedical management first-hand. I build tools for healthcare providers, clinics and medical offices with full traceability and organized records.',
          deliverables: [
            'Biomedical equipment management',
            'Equipment records and schedules',
            'Portals for clinics and providers',
          ],
        },
        {
          id: 'experiencias-interactivas',
          icon: 'interactive',
          title: 'Interactive web experiences',
          description:
            'Make your brand impossible to ignore. I create websites with animations, 3D walkthroughs and interactive elements that capture attention from the very first second.',
          deliverables: [
            '3D walkthroughs and models',
            'Scroll-driven animations',
            'Interactions that stand out',
          ],
        },
        {
          id: 'prototipos',
          icon: 'rocket',
          title: 'Prototypes and MVPs, fast',
          description:
            'Have an idea you need to validate now? With the help of AI, I turn it into a working prototype in just a few days, ready to show clients or investors.',
          deliverables: [
            'Working prototype in a few days',
            'Quick iterations based on your feedback',
            'A solid foundation to keep growing',
          ],
        },
      ],
    },
    process: {
      sectionLabel: 'How I Work',
      title: 'From idea to live product in four clear steps',
      subtitle:
        'A straightforward method with no red tape or endless meetings: visible progress at every stage and real results from the very first delivery.',
      steps: [
        {
          number: '01',
          title: 'Understand your needs',
          description:
            'We align over WhatsApp or a brief discovery call to define the exact problem, target users, and practical scope.',
          aiAdvantage: 'Clear scope from day one',
        },
        {
          number: '02',
          title: 'Rapid AI prototype',
          description:
            'I build an interactive visual prototype in record time so you can test real flows before committing weeks to fine-tuning.',
          aiAdvantage: 'Validated in days, not months',
        },
        {
          number: '03',
          title: 'Development & refinements',
          description:
            'I craft the business logic, responsive layouts, and integrations with frequent updates so you always see tangible progress.',
          aiAdvantage: 'Fast iterations & clean code',
        },
        {
          number: '04',
          title: 'Delivery & launch',
          description:
            'I launch your website or platform in production, optimized for speed and Google search, ready to operate from day one.',
          aiAdvantage: 'Ready for real traffic',
        },
      ],
    },
    tech: {
      title: 'Technologies I work with',
      items: [
        { name: 'HTML', logo: 'html' },
        { name: 'CSS', logo: 'css' },
        { name: 'JavaScript', logo: 'javascript' },
        { name: 'TypeScript', logo: 'typescript' },
        { name: 'React', logo: 'react' },
        { name: 'Tailwind CSS', logo: 'tailwind' },
        { name: 'Vite', logo: 'vite' },
        { name: 'Three.js', logo: 'threejs' },
        { name: 'GSAP', logo: 'gsap' },
        { name: 'Git', logo: 'git' },
        { name: 'GitHub', logo: 'github' },
        { name: 'Vercel', logo: 'vercel' },
        { name: 'Claude', logo: 'claude' },
        { name: 'Google AI Studio', logo: 'gemini' },
      ],
    },
    contact: {
      sectionLabel: 'Contact',
      title: "Have a project in mind? Let's build it",
      subtitle:
        'Available for web projects, custom software for businesses and remote positions. Tell me about your idea and I will get back to you with a clear, no-commitment proposal.',
      whatsappCta: 'Message on WhatsApp',
      emailLabel: 'Direct email',
      copyEmailLabel: 'Copy email',
      copiedEmailLabel: 'Email copied',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      availabilityNote: 'Typical response within 24 hours · Timezone COT (UTC-5)',
    },
    footer: {
      tagline: 'Web development and software that drives your business forward.',
      rights: 'All rights reserved.',
      backToTop: 'Back to top',
    },
    floatingWhatsapp: {
      ariaLabel: 'Chat with Santiago on WhatsApp',
      tooltip: 'Chat on WhatsApp',
    },
  },
};
