import type { ReactNode } from "react";
import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Nestjs } from "@/components/ui/svgs/Nestjs";
import { Vue } from "@/components/ui/svgs/Vue";
import { Astro } from "@/components/ui/svgs/Astro";
import { Laravel } from "@/components/ui/svgs/Laravel";
import { Spring } from "@/components/ui/svgs/Spring";
import { Loopback } from "@/components/ui/svgs/Loopback";
import { Mysql } from "@/components/ui/svgs/Mysql";
import { Mongodb } from "@/components/ui/svgs/Mongodb";
import { SqlServer } from "@/components/ui/svgs/SqlServer";
import { Rabbitmq } from "@/components/ui/svgs/Rabbitmq";
import { Quasar } from "@/components/ui/svgs/Quasar";
import { Git } from "@/components/ui/svgs/Git";
import { Kafka } from "@/components/ui/svgs/Kafka";
import { Graphql } from "@/components/ui/svgs/Graphql";
import { Redis } from "@/components/ui/svgs/Redis";
import { Prisma } from "@/components/ui/svgs/Prisma";
import { UxUi } from "@/components/ui/svgs/UxUi";

export type Locale = "es" | "en";

export interface WorkEntry {
  company: string;
  href: string;
  badges: readonly string[];
  location: string;
  title: string;
  logoUrl: string;
  start: string;
  end: string;
  description: string;
}

export interface EducationEntry {
  school: string;
  href: string;
  degree: string;
  logoUrl: string;
  start: string;
  end: string;
}

export interface ProjectEntry {
  title: string;
  href: string;
  dates: string;
  active: boolean;
  description: string;
  technologies: readonly string[];
  links: readonly {
    icon: ReactNode;
    type: string;
    href: string;
  }[];
  image: string;
  video: string;
}

export interface ActivityEntry {
  title: string;
  dates: string;
  location: string;
  description: string;
  image: string;
}

export interface LocalizedContent {
  hero: string;
  summary: string;
  work: WorkEntry[];
  education: EducationEntry[];
  projects: ProjectEntry[];
  activities: ActivityEntry[];
}

export const DATA = {
  name: "Juan Daniel Rafael Torrez",
  initials: "JDRT",
  url: "https://www.linkedin.com/in/juan-daniel-rt/",
  location: "La Paz, Bolivia",
  locationLink: "https://www.google.com/maps/place/La+Paz,+Bolivia",
  avatarUrl: "/me.jpeg",
  skills: [
    { name: "Next.js", icon: NextjsIconDark },
    { name: "React", icon: ReactLight },
    { name: "NestJS", icon: Nestjs },
    { name: "GraphQL", icon: Graphql },
    { name: "Vue.js", icon: Vue },
    { name: "Astro", icon: Astro },
    { name: "TypeScript", icon: Icons.typescript },
    { name: "Laravel", icon: Laravel },
    { name: "Spring Framework", icon: Spring },
    { name: "LoopBack 4", icon: Loopback },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "MySQL", icon: Mysql },
    { name: "MongoDB", icon: Mongodb },
    { name: "SQL Server", icon: SqlServer },
    { name: "Redis", icon: Redis },
    { name: "Prisma", icon: Prisma },
    { name: "Docker", icon: Docker },
    { name: "RabbitMQ", icon: Rabbitmq },
    { name: "Kafka", icon: Kafka },
    { name: "Tailwind CSS", icon: Icons.tailwindcss },
    { name: "Quasar Framework", icon: Quasar },
    { name: "Git", icon: Git },
    { name: "UX/UI", icon: UxUi },
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "jdrt.1012@gmail.com",
    tel: "+59178238841",
    social: {
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/juan-daniel-rt/",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:jdrt.1012@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
} as const;

export const CONTENT: Record<Locale, LocalizedContent> = {
  es: {
    hero:
      "Desarrollador de Software Full-Stack enfocado en la optimización de procesos digitales y la automatización. Diseño APIs, microservicios y bases de datos SQL/NoSQL, y construyo interfaces modernas con Vue.js, React y Next.js.",
    summary:
      "Desarrollador de Software especializado en la optimización de procesos digitales y automatización, con experiencia en el diseño de APIs, microservicios y bases de datos SQL y NoSQL, y en el desarrollo de interfaces modernas con Vue.js y React.js. Lideré el desarrollo y la arquitectura de una plataforma web crítica para el Ministerio de Salud de Bolivia, actualmente operativa y de uso obligatorio en más de 7,000 establecimientos de salud a nivel nacional. Me interesa colaborar con empresas que apuesten por la innovación y la mejora continua en tecnología.\n\nEstudié Ingeniería Informática en la [Universidad Autónoma Juan Misael Saracho](/#education) en Tarija y actualmente curso un Diplomado en Desarrollo de Software Avanzado.",
    work: [
      {
        company: "Organizacion Panamericana de la Salud (OPS)",
        href: "",
        badges: ["Project Manager", "Arquitecto de Software"],
        location: "La Paz, Bolivia",
        title: "Project Manager / Desarrollador Full-Stack",
        logoUrl: "",
        start: "May 2024",
        end: "Mar 2026",
        description:
          "Lideré el desarrollo y la arquitectura de una plataforma web crítica para el **Organizacion Panamericana de la Salud (OPS)**, actualmente operativa y de uso obligatorio en **más de 7,000 establecimientos de salud** a nivel nacional. El sistema se destaca como uno de los más modernos de la institución gracias a su arquitectura escalable y su capacidad de procesamiento.\n\n- **Digitalización del Acto Vacunal:** Estructuración técnica del proceso clínico basado en los requerimientos del personal sanitario.\n- **Esquema de Vacunación Parametrizable:** Implementación de un motor lógico para gestionar dosis, esquemas y logística de vacunas de forma dinámica.\n- **Logística y control de insumos:** Implementación y mejoramiento de un módulo logístico para un adecuado control de stock de insumos.\n- **Gestión Territorial (SNIS):** Modelado de la estructura jerárquica nacional (SEDES, RED, Municipio y Establecimiento).\n- **Seguridad y Normativa:** Control de acceso granular basado en niveles de gestión y normativas legales vigentes.\n- **Business Intelligence & Reporting:** Generación automatizada de reportes críticos como SNIS 301, Esquema Regular, Kardex de lotes y seguimiento de ESAVIs.\n- **Liderazgo y Arquitectura:** Project Manager & Arquitecto de Software; diseño de microservicios y arquitectura distribuida para alta disponibilidad.\n- **Stack:** Backend con NestJS, frontend con Next.js y contenerización de servicios mediante Docker y configuración de entornos optimizados.",
      },
      {
        company: "Ministerio de Salud (Cochabamba)",
        href: "",
        badges: ["Project Manager"],
        location: "La Paz, Bolivia",
        title: "Project Manager / Desarrollador Full-Stack",
        logoUrl: "",
        start: "Sep 2025",
        end: "Dic 2025",
        description:
          "Desarrollo de una **Plataforma de Inteligencia Geoespacial** para Ministerio de Salud (Cochabamba).\n\n- **Arquitectura y Visualización:** Diseñé y construí una aplicación web avanzada para la gestión de servicios de salud, integrando mapas interactivos que delimitan áreas de influencia y el estado operativo de los establecimientos en tiempo real.\n- **Gestión de Datos:** Implementé un sistema de configuraciones dinámicas que otorga autonomía total al administrador para gestionar la información institucional sin intervención técnica.\n- **Ingeniería de Datos:** Lideré el proceso de recopilación, limpieza (ETL) y migración de datos históricos provenientes de diversas redes departamentales.\n- **Análisis Estratégico:** Desarrollé visualizaciones analíticas y filtros complejos para optimizar la toma de decisiones basada en la distribución geográfica de los puestos de salud.",
      },
      {
        company: "HANSA ltda",
        href: "",
        badges: ["Project Manager"],
        location: "La Paz, Bolivia",
        title: "Desarrollador Full-Stack · Project Manager",
        logoUrl: "",
        start: "Abr 2022",
        end: "Feb 2024",
        description:
          "**Desarrollador Full-Stack** · Abr 2022 - Dic 2022\n- Desarrollo y modernización de un CRM SaaS comercial.\n- **Arquitectura:** Diseño e implementación de microservicios robustos utilizando LoopBack 4 y NestJS, integrados con un backend central basado en SuiteCRM v8.\n- **Frontend:** Desarrollo de interfaces dinámicas y responsivas mediante Vue.js 3 y Quasar Framework, siguiendo prototipos de alta fidelidad creados en Figma.\n- **Infraestructura de Datos:** Gestión de bases de datos transaccionales de alto rendimiento (PostgreSQL y MongoDB).\n- **Integración y Comunicación:** Implementación de flujos de trabajo asíncronos mediante RabbitMQ y MuleSoft para garantizar la escalabilidad y sincronización de servicios.\n- **Gestión y Colaboración:** Uso de Jira y Confluence para el ciclo de vida del desarrollo (SDLC) y Bitbucket para el control de versiones, manteniendo la comunicación técnica alineada a través de Slack.\n\n**Project Manager / Desarrollador Full-Stack** · Dic 2022 - Jun 2023\n- Se construyó un software para hacer el seguimiento a proyectos y cargar su avance respecto a tareas designadas a los técnicos de campo.\n- Recolección de requerimientos y gestión de proyectos con metodología ágil SCRUM.\n- PMBOK y elaboración de actas de procesos en Confluence.\n- Habilidades de comunicación con el equipo y el cliente.\n- Construcción de microfrontend con Vue.js 3 y Quasar Framework, y microservicios con NestJS.\n- Diseño UX/UI.\n\n**Desarrollador Backend** · Jul 2023 - Feb 2024\n- Desarrollé un sistema con arquitectura distribuida integrando 3 sistemas distintos en una sola aplicación e-commerce, distribuida a todos los puntos de venta de la empresa y a clientes partner, pensada para un alto grado de concurrencia de usuarios y pedidos.\n- **Arquitectura de Microservicios:** Lideré el desarrollo de una arquitectura distribuida que integró tres sistemas críticos en una solución unificada de e-commerce, diseñada para soportar altos volúmenes de concurrencia y transacciones simultáneas.\n- **Integración de Sistemas (Middleware):** Diseñé e implementé diagramas de integración complejos para conectar el flujo de negocio con SAP (ERP), Process Maker (BPM) y Suite CRM, garantizando la sincronización de datos en tiempo real.\n- **Infraestructura y Orquestación:** Configuré entornos con NACOS para la gestión dinámica de servicios y el descubrimiento de instancias, asegurando la resiliencia del sistema.\n- **Desarrollo Reactivo:** Implementé una arquitectura basada en eventos utilizando NestJS y Firebase Event Listeners, optimizando la comunicación asíncrona entre los puntos de venta y los clientes partner.\n- **Trazabilidad y Resiliencia:** Establecí sistemas avanzados de logging y gestión de errores transaccionales, asegurando la consistencia de los datos desde el pedido hasta la facturación final.",
      },
      {
        company: "Wellnes Gym & Fitness",
        href: "",
        badges: [],
        location: "Tarija, Bolivia",
        title: "Desarrollador Backend",
        logoUrl: "",
        start: "Ago 2021",
        end: "Dic 2021",
        description:
          "Desarrollador Backend · Sistema de Gestión Administrativa.\n\n- **Arquitectura de Software:** Lideré el diseño y desarrollo del ecosistema backend para una plataforma administrativa integral, utilizando Spring Framework bajo estándares de alta disponibilidad.\n- **Modelado de Datos:** Diseñé y modelé la arquitectura de persistencia en PostgreSQL, optimizando consultas complejas y garantizando la integridad referencial de la información crítica del negocio.\n- **Lógica de Negocio:** Implementé servicios RESTful y módulos de procesamiento de datos para la automatización de flujos administrativos.\n- **Despliegue y Hosting:** Gestioné el ciclo de vida de despliegue en entornos de producción (GoDaddy), asegurando la configuración correcta del servidor y la accesibilidad del sistema.",
      },
      {
        company: "Le Petit K-Boutique",
        href: "",
        badges: [],
        location: "Tarija, Bolivia",
        title: "Desarrollador Full-Stack",
        logoUrl: "",
        start: "Abr 2021",
        end: "Sep 2021",
        description:
          "Desarrollo de un sistema de control de ventas e inventarios para la tienda de cosméticos, automatizando los procesos internos del negocio.\n\n- **Automatización de Procesos:** Desarrollé e implementé un sistema integral de control de inventarios y ventas, optimizando el flujo operativo y reduciendo errores manuales en la gestión de stock.\n- **Desarrollo Moderno:** Construí una interfaz dinámica y reactiva utilizando Laravel 8 y Livewire, logrando una experiencia de usuario fluida sin recargas de página.\n- **Diseño de Datos:** Estructuré la base de datos en MySQL, garantizando la integridad de la información y la rapidez en las consultas de ventas y reportes.\n- **Seguridad y Resiliencia:** Implementé un sistema automatizado de respaldos mediante la integración con la API de Google Drive, asegurando la continuidad del negocio ante posibles fallos locales.",
      },
      {
        company: "Di Baldi Cowork",
        href: "",
        badges: [],
        location: "Tarija, Bolivia",
        title: "Desarrollador Full-Stack",
        logoUrl: "",
        start: "Abr 2019",
        end: "Ago 2019",
        description:
          "Desarrollo de un blog para publicar y socializar las actividades desarrolladas por el coworking.\n\n- Construcción del sistema en Laravel 6 y Vue.js 2.\n- Base de datos en MySQL.\n- Bootstrap para las vistas.\n- Despliegue del sistema en la plataforma Hostinger.",
      },
      {
        company: "Fundación LittleHand",
        href: "",
        badges: [],
        location: "Tarija, Bolivia",
        title: "Desarrollador Frontend",
        logoUrl: "",
        start: "Mar 2018",
        end: "Sep 2018",
        description:
          "Se actualizó el sistema desarrollado previamente para la fundación.\n\n- Actualización del diseño para el cliente, brindando una mejor experiencia de usuario.\n- Implementación y refactorización de funcionalidades del sistema.\n- Implementación de responsive design en todas las vistas del cliente.\n- Actualización del panel administrativo para gestionar los distintos módulos que se publican.",
      },
    ],
    education: [
      {
        school: "Universidad Autónoma Juan Misael Saracho",
        href: "https://www.uajms.edu.bo/",
        degree: "Ingeniería Informática — Ciencias y Tecnología",
        logoUrl: "https://www.uajms.edu.bo/wp-content/uploads/2022/05/logowebl-1.png",
        start: "Ene 2012",
        end: "Nov 2019",
      },
      {
        school: "Universidad Siglo XXI",
        href: "",
        degree:
          "Diplomado en Desarrollo de Software Avanzado — Ingeniería de Software (titulación pendiente)",
        logoUrl: "",
        start: "Feb 2025",
        end: "Oct 2025",
      },
    ],
    projects: [
      {
        title: "Plataforma Nacional de Vacunación",
        href: "",
        dates: "May 2024 - Mar 2026",
        active: true,
        description:
          "Lideré la arquitectura y el desarrollo de una plataforma web crítica para el **Ministerio de Salud**, actualmente operativa y de uso obligatorio en **más de 7,000 establecimientos de salud** a nivel nacional. Incluye la digitalización del acto vacunal, un motor de esquemas de vacunación parametrizable, logística y control de stock de insumos, gestión territorial SNIS, control de acceso granular y reportes automatizados (SNIS 301, Esquema Regular, Kardex de lotes y seguimiento de ESAVIs).",
        technologies: [
          "NestJS",
          "Next.js",
          "Docker",
          "Microservicios",
          "Business Intelligence",
        ],
        links: [],
        image: "/projects/01_Plataforma_Nacional_de_Vacunacion.png",
        video: "",
      },
      {
        title: "Inteligencia Geoespacial en Salud",
        href: "",
        dates: "Sep 2025 - Dic 2025",
        active: true,
        description:
          "Construí una plataforma web avanzada para **SEDES Cochabamba** que permite gestionar servicios de salud con mapas interactivos que delimitan áreas de influencia y muestran el estado operativo de los establecimientos en tiempo real. Implementé configuraciones dinámicas, procesos de ETL y migración de datos históricos de redes departamentales, y visualizaciones analíticas con filtros complejos para la toma de decisiones.",
        technologies: [
          "Mapas Interactivos",
          "ETL",
          "Análisis de Datos",
          "Visualización de Datos",
          "Configuración Dinámica",
        ],
        links: [],
        image: "/projects/02_Inteligencia_Geoespacial_SEDES.png",
        video: "",
      },
      {
        title: "Integración E-Commerce Distribuida",
        href: "",
        dates: "Jul 2023 - Feb 2024",
        active: true,
        description:
          "Lideré una arquitectura de microservicios distribuida que unificó **tres sistemas críticos** en una sola solución e-commerce para todos los puntos de venta de HANSA y clientes partner. Integré SAP (ERP), Process Maker (BPM) y Suite CRM con sincronización en tiempo real, descubrimiento de servicios con NACOS y comunicación basada en eventos con NestJS y Firebase.",
        technologies: [
          "NestJS",
          "Firebase",
          "NACOS",
          "SAP",
          "Suite CRM",
          "Process Maker",
          "Microservicios",
        ],
        links: [],
        image: "/projects/03_Ecommerce_Distribuido_HANSA.png",
        video: "",
      },
      {
        title: "Modernización de CRM SaaS",
        href: "",
        dates: "Abr 2022 - Dic 2023",
        active: true,
        description:
          "Desarrollé y modernicé un CRM SaaS comercial con microservicios en **LoopBack 4** y **NestJS** integrados con SuiteCRM v8. Construí interfaces dinámicas y responsivas con Vue.js 3 y Quasar siguiendo prototipos de Figma, gestioné bases de datos PostgreSQL y MongoDB e implementé flujos asíncronos con RabbitMQ y MuleSoft.",
        technologies: [
          "LoopBack 4",
          "NestJS",
          "Vue.js 3",
          "Quasar",
          "SuiteCRM",
          "PostgreSQL",
          "MongoDB",
          "RabbitMQ",
          "MuleSoft",
        ],
        links: [],
        image: "/projects/04_CRM_SaaS_Comercial_HANSA.png",
        video: "",
      },
      {
        title: "Seguimiento de Proyectos HANSA",
        href: "",
        dates: "Dic 2022 - Jun 2023",
        active: true,
        description:
          "Desarrollé una plataforma para el **seguimiento de proyectos** y el registro del avance de tareas asignadas a técnicos de campo en HANSA. Gestioné requerimientos con metodología ágil **SCRUM** y prácticas PMBOK, y construí un microfrontend con Vue.js 3 y Quasar Framework junto a microservicios con NestJS, incluyendo diseño UX/UI y documentación de procesos en Confluence.",
        technologies: [
          "Vue.js 3",
          "Quasar",
          "NestJS",
          "Microfrontend",
          "SCRUM",
          "UX/UI",
        ],
        links: [],
        image: "/projects/05_Seguimiento_de_Proyectos_HANSA.png",
        video: "",
      },
      {
        title: "Sistema de Gestión Administrativa",
        href: "",
        dates: "Ago 2021 - Dic 2021",
        active: true,
        description:
          "Diseñé y lideré el ecosistema backend de una plataforma administrativa integral en **Wellnes Gym & Fitness** con Spring Framework. Modelé la persistencia en PostgreSQL con consultas complejas optimizadas, implementé servicios RESTful y módulos de automatización de flujos administrativos, y gestioné despliegues en producción en GoDaddy.",
        technologies: [
          "Spring Framework",
          "PostgreSQL",
          "REST API",
          "GoDaddy",
        ],
        links: [],
        image: "/projects/06_Gestion_Administrativa_Gym.png",
        video: "",
      },
      {
        title: "Control de Ventas e Inventarios",
        href: "",
        dates: "Abr 2021 - Sep 2021",
        active: true,
        description:
          "Construí un sistema de control de ventas e inventarios para **Le Petit K-Boutique**, automatizando procesos internos con una interfaz dinámica y reactiva en Laravel 8 y Livewire. Estructuré la base de datos MySQL e implementé respaldos automatizados mediante la API de Google Drive para garantizar la continuidad del negocio.",
        technologies: [
          "Laravel 8",
          "Livewire",
          "MySQL",
          "Bootstrap",
          "Google Drive API",
        ],
        links: [],
        image: "/projects/07_Ventas_e_Inventario_Le_Petit.png",
        video: "",
      },
      {
        title: "Blog Di Baldi Cowork",
        href: "",
        dates: "Abr 2019 - Ago 2019",
        active: true,
        description:
          "Desarrollé un blog para publicar y socializar las actividades del coworking **Di Baldi Cowork**. Construí el sistema con Laravel 6 y Vue.js 2, estructuré la base de datos en MySQL, maqueté las vistas con Bootstrap y desplegué la aplicación en Hostinger.",
        technologies: [
          "Laravel 6",
          "Vue.js 2",
          "MySQL",
          "Bootstrap",
          "Hostinger",
        ],
        links: [],
        image: "/projects/08_Blog_Di_Baldi_Cowork.png",
        video: "",
      },
      {
        title: "Rediseño Web Fundación LittleHand",
        href: "",
        dates: "Mar 2018 - Sep 2018",
        active: true,
        description:
          "Actualicé el sistema de la **Fundación LittleHand** mejorando la experiencia de usuario con un nuevo diseño. Refactoricé funcionalidades, implementé diseño responsive en todas las vistas y actualicé el panel administrativo para gestionar los módulos publicados.",
        technologies: [
          "Rediseño Web",
          "Responsive Design",
          "Panel Administrativo",
          "Refactorización",
          "UX/UI",
        ],
        links: [],
        image: "/projects/09_Rediseno_Web_Fundacion_LittleHand.png",
        video: "",
      },
    ],
    activities: [
      {
        title: "Ayudante de Cátedra — Base de Datos II, Programación IV y Taller I",
        dates: "",
        location: "Universidad Autónoma Juan Misael Saracho · Tarija, Bolivia",
        description:
          "Ayudante de cátedra en las asignaturas Base de Datos II, Programación IV y Taller I durante mis estudios de Ingeniería Informática.",
        image: "",
      },
      {
        title: "Miembro — GDG Tarija",
        dates: "",
        location: "Tarija, Bolivia",
        description:
          "Miembro de Google Developer Group Tarija, participando en charlas, talleres y eventos tecnológicos de la comunidad.",
        image: "",
      },
      {
        title: "Miembro — Sociedad Científica de la Carrera",
        dates: "",
        location: "Universidad Autónoma Juan Misael Saracho · Tarija, Bolivia",
        description:
          "Miembro de la Sociedad Científica de la carrera de Ingeniería Informática.",
        image: "",
      },
      {
        title: "Idiomas",
        dates: "",
        location: "",
        description: "Español — Nativo (C2) · Inglés — Intermedio (B1)",
        image: "",
      },
    ],
  },
  en: {
    hero:
      "Full-Stack Software Developer focused on process optimization and automation. I design APIs, microservices and SQL/NoSQL databases, and build modern interfaces with Vue.js, React and Next.js.",
    summary:
      "Software Developer specializing in the optimization of digital processes and automation, with experience designing APIs, microservices and SQL/NoSQL databases, and developing modern interfaces with Vue.js and React.js. I led the development and architecture of a critical web platform for Bolivia's Ministry of Health, currently operating and mandatory in more than 7,000 health establishments nationwide. I am interested in collaborating with companies committed to innovation and continuous improvement in technology.\n\nI studied Computer Engineering at [Universidad Autónoma Juan Misael Saracho](/#education) in Tarija, and I am currently pursuing a Diploma in Advanced Software Development.",
    work: [
      {
        company: "Organizacion Panamericana de la Salud (OPS)",
        href: "",
        badges: ["Project Manager", "Software Architect"],
        location: "La Paz, Bolivia",
        title: "Project Manager / Full-Stack Developer",
        logoUrl: "",
        start: "May 2024",
        end: "Mar 2026",
        description:
          "Led the development and architecture of a critical web platform for the **Organizacion Panamericana de la Salud (OPS)**, currently operating and mandatory in **more than 7,000 health establishments** nationwide. The system stands out as one of the institution's most modern thanks to its scalable architecture and processing capacity.\n\n- **Vaccination Record Digitization:** Technical structuring of the clinical process based on health personnel requirements.\n- **Parameterizable Vaccination Scheme:** Implemented a logic engine to dynamically manage doses, schemes and vaccine logistics.\n- **Logistics & Supply Control:** Implemented and improved a logistics module for adequate stock control of supplies.\n- **Territorial Management (SNIS):** Modeled the national hierarchical structure (SEDES, RED, Municipality and Establishment).\n- **Security & Compliance:** Granular access control based on management levels and current legal regulations.\n- **Business Intelligence & Reporting:** Automated generation of critical reports such as SNIS 301, Regular Scheme, Batch Kardex and ESAVI tracking.\n- **Leadership & Architecture:** Project Manager & Software Architect; designed microservices and a distributed architecture for high availability.\n- **Stack:** NestJS backend, Next.js frontend and Docker containerization for optimized environments.",
      },
      {
        company: "Ministerio de Salud (Cochabamba)",
        href: "",
        badges: ["Project Manager"],
        location: "La Paz, Bolivia",
        title: "Project Manager / Full-Stack Developer",
        logoUrl: "",
        start: "Sep 2025",
        end: "Dec 2025",
        description:
          "Development of a **Geospatial Intelligence Platform** for Ministerio de Salud (Cochabamba).\n\n- **Architecture & Visualization:** Designed and built an advanced web application for health service management, integrating interactive maps that delimit areas of influence and the real-time operational status of health establishments.\n- **Data Management:** Implemented a dynamic configuration system that gives administrators full autonomy to manage institutional information without technical intervention.\n- **Data Engineering:** Led the collection, cleaning (ETL) and migration of historical data from several departmental networks.\n- **Strategic Analysis:** Developed analytical visualizations and complex filters to improve decision-making based on the geographic distribution of health posts.",
      },
      {
        company: "HANSA ltda",
        href: "",
        badges: ["Project Manager"],
        location: "La Paz, Bolivia",
        title: "Full-Stack Developer · Project Manager",
        logoUrl: "",
        start: "Apr 2022",
        end: "Feb 2024",
        description:
          "**Full-Stack Developer** · Apr 2022 - Dec 2022\n- Development and modernization of a commercial SaaS CRM.\n- **Architecture:** Designed and implemented robust microservices using LoopBack 4 and NestJS, integrated with a central backend based on SuiteCRM v8.\n- **Frontend:** Developed dynamic and responsive interfaces using Vue.js 3 and Quasar Framework, following high-fidelity prototypes created in Figma.\n- **Data Infrastructure:** Managed high-performance transactional databases (PostgreSQL and MongoDB).\n- **Integration & Communication:** Implemented asynchronous workflows with RabbitMQ and MuleSoft to guarantee scalability and service synchronization.\n- **Management & Collaboration:** Used Jira and Confluence for the software development lifecycle (SDLC) and Bitbucket for version control, keeping technical communication aligned through Slack.\n\n**Project Manager / Full-Stack Developer** · Dec 2022 - Jun 2023\n- Built software to track projects and record their progress on tasks assigned to field technicians.\n- Requirements gathering and project management with the agile SCRUM methodology.\n- PMBOK practices and process documentation in Confluence.\n- Communication skills with the team and the client.\n- Built a microfrontend with Vue.js 3 and Quasar Framework, and microservices with NestJS.\n- UX/UI design.\n\n**Backend Developer** · Jul 2023 - Feb 2024\n- Built a distributed architecture integrating three different systems into a single e-commerce application distributed to all company points of sale and partner clients, designed for high concurrency of users and orders.\n- **Microservices Architecture:** Led the development of a distributed architecture that integrated three critical systems into a unified e-commerce solution, designed to support high volumes of concurrency and simultaneous transactions.\n- **System Integration (Middleware):** Designed and implemented complex integration diagrams connecting the business flow with SAP (ERP), Process Maker (BPM) and Suite CRM, guaranteeing real-time data synchronization.\n- **Infrastructure & Orchestration:** Configured environments with NACOS for dynamic service management and instance discovery, ensuring system resilience.\n- **Reactive Development:** Implemented an event-driven architecture using NestJS and Firebase Event Listeners, optimizing asynchronous communication between points of sale and partner clients.\n- **Traceability & Resilience:** Established advanced logging and transactional error management, ensuring data consistency from order to final invoicing.",
      },
      {
        company: "Wellnes Gym & Fitness",
        href: "",
        badges: [],
        location: "Tarija, Bolivia",
        title: "Backend Developer",
        logoUrl: "",
        start: "Aug 2021",
        end: "Dec 2021",
        description:
          "Backend Developer · Administrative Management System.\n\n- **Software Architecture:** Led the design and development of the backend ecosystem for a comprehensive administrative platform using Spring Framework under high-availability standards.\n- **Data Modeling:** Designed and modeled the persistence architecture in PostgreSQL, optimizing complex queries and guaranteeing the referential integrity of critical business information.\n- **Business Logic:** Implemented RESTful services and data processing modules to automate administrative workflows.\n- **Deployment & Hosting:** Managed the deployment lifecycle in production environments (GoDaddy), ensuring correct server configuration and system accessibility.",
      },
      {
        company: "Le Petit K-Boutique",
        href: "",
        badges: [],
        location: "Tarija, Bolivia",
        title: "Full-Stack Developer",
        logoUrl: "",
        start: "Apr 2021",
        end: "Sep 2021",
        description:
          "Built a sales and inventory control system for the cosmetics store, automating internal business processes.\n\n- **Process Automation:** Developed and implemented a comprehensive inventory and sales control system, optimizing the operational flow and reducing manual errors in stock management.\n- **Modern Development:** Built a dynamic, reactive interface using Laravel 8 and Livewire, achieving a fluid user experience without page reloads.\n- **Data Design:** Structured the MySQL database, guaranteeing information integrity and fast sales and reporting queries.\n- **Security & Resilience:** Implemented an automated backup system through the Google Drive API, ensuring business continuity against possible local failures.",
      },
      {
        company: "Di Baldi Cowork",
        href: "",
        badges: [],
        location: "Tarija, Bolivia",
        title: "Full-Stack Developer",
        logoUrl: "",
        start: "Apr 2019",
        end: "Aug 2019",
        description:
          "Built a blog to publish and share the activities developed by the coworking space.\n\n- Built the system with Laravel 6 and Vue.js 2.\n- MySQL database.\n- Bootstrap for the views.\n- Deployed the system on Hostinger.",
      },
      {
        company: "Fundación LittleHand",
        href: "",
        badges: [],
        location: "Tarija, Bolivia",
        title: "Frontend Developer",
        logoUrl: "",
        start: "Mar 2018",
        end: "Sep 2018",
        description:
          "Updated an existing system developed previously for the foundation.\n\n- Updated the design for the client, providing a better user experience.\n- Implemented and refactored system functionalities.\n- Implemented responsive design across all client views.\n- Updated the administrative panel to manage the different published modules.",
      },
    ],
    education: [
      {
        school: "Universidad Autónoma Juan Misael Saracho",
        href: "https://www.uajms.edu.bo/",
        degree: "Computer Engineering — Science & Technology",
        logoUrl: "",
        start: "Jan 2012",
        end: "Nov 2019",
      },
      {
        school: "Universidad Siglo XXI",
        href: "",
        degree:
          "Diploma in Advanced Software Development — Software Engineering (pending)",
        logoUrl: "",
        start: "Feb 2025",
        end: "Oct 2025",
      },
    ],
    projects: [
      {
        title: "National Vaccination Platform",
        href: "",
        dates: "May 2024 - Mar 2026",
        active: true,
        description:
          "Led the architecture and development of a critical web platform for Bolivia's **Ministry of Health**, currently operating and mandatory in **more than 7,000 health establishments** nationwide. Includes vaccination record digitization, a parameterizable vaccination scheme engine, supply and stock logistics, SNIS territorial management, granular access control and automated reports (SNIS 301, Regular Scheme, Batch Kardex and ESAVI tracking).",
        technologies: [
          "NestJS",
          "Next.js",
          "Docker",
          "Microservices",
          "Business Intelligence",
        ],
        links: [],
        image: "/projects/01_Plataforma_Nacional_de_Vacunacion.png",
        video: "",
      },
      {
        title: "Geospatial Health Intelligence",
        href: "",
        dates: "Sep 2025 - Dec 2025",
        active: true,
        description:
          "Built an advanced web platform for **SEDES Cochabamba** to manage health services with interactive maps that delimit areas of influence and show the real-time operational status of health establishments. Implemented dynamic configurations, ETL and migration of historical data from departmental networks, and analytical visualizations with complex filters for decision-making.",
        technologies: [
          "Interactive Maps",
          "ETL",
          "Data Analytics",
          "Data Visualization",
          "Dynamic Configuration",
        ],
        links: [],
        image: "/projects/02_Inteligencia_Geoespacial_SEDES.png",
        video: "",
      },
      {
        title: "Distributed E-Commerce Integration",
        href: "",
        dates: "Jul 2023 - Feb 2024",
        active: true,
        description:
          "Led a distributed microservices architecture that unified **three critical systems** into a single e-commerce solution for all HANSA points of sale and partner clients. Integrated SAP (ERP), Process Maker (BPM) and Suite CRM with real-time synchronization, NACOS service discovery and event-driven communication with NestJS and Firebase.",
        technologies: [
          "NestJS",
          "Firebase",
          "NACOS",
          "SAP",
          "Suite CRM",
          "Process Maker",
          "Microservices",
        ],
        links: [],
        image: "/projects/03_Ecommerce_Distribuido_HANSA.png",
        video: "",
      },
      {
        title: "SaaS CRM Modernization",
        href: "",
        dates: "Apr 2022 - Dec 2023",
        active: true,
        description:
          "Developed and modernized a commercial SaaS CRM with **LoopBack 4** and **NestJS** microservices integrated with SuiteCRM v8. Built dynamic, responsive interfaces with Vue.js 3 and Quasar following Figma prototypes, managed PostgreSQL and MongoDB databases, and implemented asynchronous workflows with RabbitMQ and MuleSoft.",
        technologies: [
          "LoopBack 4",
          "NestJS",
          "Vue.js 3",
          "Quasar",
          "SuiteCRM",
          "PostgreSQL",
          "MongoDB",
          "RabbitMQ",
          "MuleSoft",
        ],
        links: [],
        image: "/projects/04_CRM_SaaS_Comercial_HANSA.png",
        video: "",
      },
      {
        title: "HANSA Project Tracking",
        href: "",
        dates: "Dec 2022 - Jun 2023",
        active: true,
        description:
          "Built a platform for **project tracking** and progress recording of tasks assigned to field technicians at HANSA. Managed requirements with agile **SCRUM** methodology and PMBOK practices, and built a microfrontend with Vue.js 3 and Quasar Framework alongside NestJS microservices, including UX/UI design and process documentation in Confluence.",
        technologies: [
          "Vue.js 3",
          "Quasar",
          "NestJS",
          "Microfrontend",
          "SCRUM",
          "UX/UI",
        ],
        links: [],
        image: "/projects/05_Seguimiento_de_Proyectos_HANSA.png",
        video: "",
      },
      {
        title: "Administrative Management System",
        href: "",
        dates: "Aug 2021 - Dec 2021",
        active: true,
        description:
          "Designed and led the backend ecosystem for an integral administrative platform at **Wellnes Gym & Fitness** using Spring Framework. Modeled a PostgreSQL persistence architecture with optimized complex queries, implemented RESTful services and automated administrative workflows, and managed production deployments on GoDaddy.",
        technologies: [
          "Spring Framework",
          "PostgreSQL",
          "REST API",
          "GoDaddy",
        ],
        links: [],
        image: "/projects/06_Gestion_Administrativa_Gym.png",
        video: "",
      },
      {
        title: "Sales & Inventory Control",
        href: "",
        dates: "Apr 2021 - Sep 2021",
        active: true,
        description:
          "Built a sales and inventory control system for **Le Petit K-Boutique**, automating internal processes with a dynamic, reactive interface in Laravel 8 and Livewire. Structured the MySQL database and implemented automated backups through the Google Drive API to guarantee business continuity.",
        technologies: [
          "Laravel 8",
          "Livewire",
          "MySQL",
          "Bootstrap",
          "Google Drive API",
        ],
        links: [],
        image: "/projects/07_Ventas_e_Inventario_Le_Petit.png",
        video: "",
      },
      {
        title: "Di Baldi Cowork Blog",
        href: "",
        dates: "Apr 2019 - Aug 2019",
        active: true,
        description:
          "Built a blog to publish and share the activities of the **Di Baldi Cowork** coworking space. Built the system with Laravel 6 and Vue.js 2, structured the MySQL database, laid out the views with Bootstrap and deployed the application on Hostinger.",
        technologies: [
          "Laravel 6",
          "Vue.js 2",
          "MySQL",
          "Bootstrap",
          "Hostinger",
        ],
        links: [],
        image: "/projects/08_Blog_Di_Baldi_Cowork.png",
        video: "",
      },
      {
        title: "LittleHand Foundation Website Redesign",
        href: "",
        dates: "Mar 2018 - Sep 2018",
        active: true,
        description:
          "Updated the **LittleHand Foundation** system, improving the user experience with a new design. Refactored functionalities, implemented responsive design across all views and updated the administrative panel to manage the published modules.",
        technologies: [
          "Website Redesign",
          "Responsive Design",
          "Admin Panel",
          "Refactoring",
          "UX/UI",
        ],
        links: [],
        image: "/projects/09_Rediseno_Web_Fundacion_LittleHand.png",
        video: "",
      },
    ],
    activities: [
      {
        title: "Teaching Assistant — Databases II, Programming IV & Workshop I",
        dates: "",
        location: "Universidad Autónoma Juan Misael Saracho · Tarija, Bolivia",
        description:
          "Teaching assistant for Databases II, Programming IV and Workshop I during my Computer Engineering studies.",
        image: "",
      },
      {
        title: "Member — GDG Tarija",
        dates: "",
        location: "Tarija, Bolivia",
        description:
          "Member of Google Developer Group Tarija, participating in community talks, workshops and technology events.",
        image: "",
      },
      {
        title: "Member — Scientific Society of the Computer Engineering Program",
        dates: "",
        location: "Universidad Autónoma Juan Misael Saracho · Tarija, Bolivia",
        description:
          "Member of the student scientific society of the Computer Engineering program.",
        image: "",
      },
      {
        title: "Languages",
        dates: "",
        location: "",
        description: "Spanish — Native (C2) · English — Intermediate (B1)",
        image: "",
      },
    ],
  },
};

export const UI = {
  es: {
    greeting: "Hola, soy",
    sections: {
      about: "Sobre mí",
      work: "Experiencia laboral",
      education: "Formación académica",
      skills: "Habilidades",
    },
    work: {
      present: "Presente",
    },
    projects: {
      badge: "Mis proyectos",
      title: "Conoce algunos de mis proyectos",
      description:
        "He trabajado en una variedad de proyectos, desde sitios web sencillos hasta complejas aplicaciones empresariales y plataformas de salud pública. Estos son algunos de mis favoritos.",
    },
    highlights: {
      badge: "Destacados",
      title: "Docencia, comunidad e idiomas",
      description:
        "Más allá del desarrollo de software, disfruto compartir conocimientos con mi comunidad universitaria, participar en encuentros tecnológicos y seguir aprendiendo. Estos son algunos hitos de mi trayectoria académica.",
    },
    contact: {
      badge: "Contacto",
      title: "Ponte en contacto",
      beforeEmail: "¿Quieres conversar? Escríbeme a",
      between: "o conéctate conmigo en",
      after: ". Te responderé lo antes posible.",
      emailLabel: "Enviar correo",
    },
    navbar: {
      home: "Inicio",
      theme: "Tema",
      language: "Idioma",
      email: "Correo",
      spanish: "Español",
      english: "English",
    },
  },
  en: {
    greeting: "Hi, I'm",
    sections: {
      about: "About",
      work: "Work Experience",
      education: "Education",
      skills: "Skills",
    },
    work: {
      present: "Present",
    },
    projects: {
      badge: "My Projects",
      title: "Check out some of my work",
      description:
        "I've worked on a variety of projects, from simple websites to complex enterprise applications and public health platforms. Here are a few of my favorites.",
    },
    highlights: {
      badge: "Highlights",
      title: "Teaching, community & languages",
      description:
        "Beyond software development, I enjoy sharing knowledge with my university community, taking part in tech meetups and continuously learning. Here are a few highlights from my academic journey.",
    },
    contact: {
      badge: "Contact",
      title: "Get in Touch",
      beforeEmail: "Want to chat? Send me an email at",
      between: "or connect with me on",
      after: ". I'll respond as soon as I can.",
      emailLabel: "Send Email",
    },
    navbar: {
      home: "Home",
      theme: "Theme",
      language: "Language",
      email: "Email",
      spanish: "Español",
      english: "English",
    },
  },
} as const;
