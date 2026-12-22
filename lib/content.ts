export type Lang = "es" | "en";

export const links = {
  github: "https://github.com/JulianDCediel",
  linkedin: "https://www.linkedin.com/in/julianced/",
  email: "d.avid123jdcg@gmail.com",
  cv: "/cv/HV_JulianCediel.pdf",
};

type Project = {
  title: string;
  date: string;
  description: string;
  tags: string[];
  links?: { label: string; href: string }[];
};

type Content = {
  nav: { projects: string; skills: string; education: string; contact: string };
  hero: { role: string; intro: string; cv: string; location: string };
  featured: {
    label: string;
    title: string;
    date: string;
    description: string[];
    tags: string[];
    links?: { label: string; href: string }[];
    shots: { src: string; caption: string }[];
  };
  projects: { title: string; dev: string; infra: string; dev_items: Project[]; infra_items: Project[] };
  skills: { title: string; groups: { name: string; items: string }[] };
  education: {
    title: string;
    items: { degree: string; school: string; date: string; note?: string }[];
    certsTitle: string;
    certs: { name: string; issuer: string; date: string }[];
    langsTitle: string;
    langs: string;
  };
  contact: { title: string; text: string; email: string };
  footer: string;
  close: string;
};

const es: Content = {
  nav: { projects: "Proyectos", skills: "Habilidades", education: "Formación", contact: "Contacto" },
  hero: {
    role: "Desarrollador backend y full stack",
    intro:
      "Soy tecnólogo en Sistematización de Datos y estudio Ingeniería en Telemática en la Universidad Distrital. Trabajo sobre todo con Python, FastAPI, Django, Next.js y PostgreSQL, y me gusta construir sistemas completos que resuelvan problemas reales de un negocio, desde la base de datos hasta la pantalla que usa el cliente.",
    cv: "Descargar hoja de vida",
    location: "Bogotá, Colombia",
  },
  featured: {
    label: "Proyecto destacado",
    title: "ERP y tienda en línea para pastelerías",
    date: "Ago 2026 – Dic 2026",
    description: [
      "Rediseñé la plataforma de una pastelería, que empezó como un monolito en Django, para convertirla en 9 microservicios en FastAPI (autenticación, inventario, ventas, clientes, finanzas, nómina, catálogo web y bot de WhatsApp) detrás de un API Gateway con JWT y límite de peticiones, todo orquestado con Docker Compose.",
      "Tiene dos frontends en Next.js, TypeScript y Tailwind, que son un panel interno con punto de venta, caja, pedidos, cocina, inventario con recetas y reportes, y una tienda web para los clientes. Las ventas generan factura electrónica ante la DIAN con Factus, los pagos por transferencia se cobran con QR y el cliente recibe avisos por WhatsApp cuando llega su pago, cuando su pedido está listo y cuando se entrega.",
      "La tienda tiene un asistente virtual hecho con la API de Google Gemini y function calling, que le responde al cliente cómo va su pedido, los precios, las sedes y las formas de pago con los datos reales del sistema, consultando desde el servidor con la sesión del propio cliente.",
      "Los datos viven en PostgreSQL y el catálogo público se lee desde MongoDB (patrón CQRS). El nombre, el logo, los colores y los textos de la tienda se cambian desde el panel, así que sirve para cualquier pastelería.",
    ],
    tags: ["FastAPI", "Next.js", "TypeScript", "PostgreSQL", "MongoDB", "Docker", "Factus DIAN", "WhatsApp API", "Gemini AI"],
    links: [{ label: "Código", href: "https://github.com/JulianDCediel/proyecto-pasteleria" }],
    shots: [
      { src: "/img/tienda-inicio.webp", caption: "Tienda web para los clientes" },
      { src: "/img/tienda-producto.webp", caption: "Detalle de producto con reseñas" },
      { src: "/img/tienda-asistente.webp", caption: "Asistente virtual con Gemini" },
      { src: "/img/interno-pos.webp", caption: "Punto de venta" },
      { src: "/img/interno-cocina.webp", caption: "Pedidos en cocina" },
      { src: "/img/interno-reportes.webp", caption: "Reportes de ventas" },
      { src: "/img/interno-personalizar.webp", caption: "Personalización de la tienda" },
    ],
  },
  projects: {
    title: "Otros proyectos",
    dev: "Desarrollo",
    infra: "Redes e infraestructura",
    dev_items: [
      {
        title: "Pastelería Morita, versión inicial",
        date: "Feb 2025 – Jun 2025",
        description:
          "Tienda en línea con Django y PostgreSQL desplegada en Render, hecha en un equipo de 3 con Scrum, donde fui Scrum Master y desarrollador backend. Incluye pagos con Mercado Pago, pedidos y facturas automáticas, carrito y un panel financiero.",
        tags: ["Django", "PostgreSQL", "Mercado Pago"],
        links: [{ label: "Código", href: "https://github.com/JulianDCediel/PasteleriaMorita" }],
      },
      {
        title: "Gestor de tareas full stack",
        date: "Feb 2026 – Jun 2026",
        description:
          "Prueba técnica para ElvaAI, con backend en FastAPI, frontend en React y PostgreSQL, usuarios con roles, tareas con estados y scripts de respaldo de la base de datos.",
        tags: ["FastAPI", "React", "PostgreSQL"],
        links: [{ label: "Código", href: "https://github.com/JulianDCediel/PruebaTecnicaELVAAI" }],
      },
      {
        title: "API REST de tareas",
        date: "2026",
        description:
          "API con FastAPI, autenticación JWT, contraseñas con Argon2, migraciones con Alembic y paginación, publicada en Render.",
        tags: ["FastAPI", "PostgreSQL", "Alembic", "JWT"],
        links: [
          { label: "Código", href: "https://github.com/JulianDCediel/PruebaTecnica" },
          { label: "Demo", href: "https://pruebatecnica-kjmp.onrender.com/docs" },
        ],
      },
      {
        title: "SimFinanciero",
        date: "2026",
        description:
          "Simulador de créditos e inversiones para la materia de Ingeniería Económica, que convierte tasas efectivas y nominales y muestra las tablas de amortización y capitalización.",
        tags: ["JavaScript", "HTML", "CSS"],
        links: [{ label: "Código", href: "https://github.com/JulianDCediel/IngenieriaEconomica2" }],
      },
      {
        title: "Sitio web de colegio técnico",
        date: "2025",
        description:
          "Sitio informativo del Colegio Técnico Aldemar Rojas Plazas, con sus programas técnicos en convenio con el SENA, noticias y admisiones.",
        tags: ["HTML", "CSS"],
        links: [
          { label: "Código", href: "https://github.com/JulianDCediel/Colegio" },
          { label: "Ver sitio", href: "https://juliandcediel.github.io/Colegio/" },
        ],
      },
    ],
    infra_items: [
      {
        title: "Intranet corporativa con Active Directory",
        date: "Ago 2026 – Oct 2026",
        description:
          "Intranet para la empresa DistriMuebles montada en una red aislada entre dos computadores. En uno corre DC01, un Windows Server 2022 virtualizado con KVM que tiene Active Directory organizado por áreas y roles, DNS, DHCP y servidor de archivos. En el otro, con VirtualBox, está APP01, otro Windows Server 2022 donde publiqué con Apache la intranet, SuiteCRM, OrangeHRM, osTicket, Moodle, Dolibarr y el correo, cada uno con su nombre interno, junto con un equipo cliente con Windows unido al dominio.",
        tags: ["Windows Server", "Active Directory", "DNS", "DHCP", "KVM", "VirtualBox"],
        links: [
          { label: "Código", href: "https://github.com/JulianDCediel/intranet-corporativa-distrimuebles" },
          { label: "Documento final", href: "https://github.com/JulianDCediel/intranet-corporativa-distrimuebles/blob/main/docs/Documento-Final-Intranet-DistriMuebles.pdf" },
        ],
      },
      {
        title: "Diseño de red celular",
        date: "Feb 2025 – Jun 2025",
        description:
          "Planificación de una red móvil de unos 700 km² en Radio Mobile, con un plan de reuso de frecuencias de 8 grupos y cerca de 50 antenas configuradas, analizando la cobertura en zonas de alta y baja densidad.",
        tags: ["Radio Mobile", "Redes inalámbricas"],
      },
      {
        title: "Redes conmutadas y enrutadas",
        date: "Feb 2025 – Jun 2025",
        description:
          "Topologías jerárquicas en Packet Tracer con VLANs por área, troncales 802.1Q, EtherChannel, Rapid-PVST, enrutamiento entre VLANs con RIPv2, HSRP para redundancia y DHCP centralizado.",
        tags: ["Cisco Packet Tracer", "VLAN", "HSRP", "RIPv2"],
      },
    ],
  },
  skills: {
    title: "Habilidades",
    groups: [
      { name: "Backend", items: "Python, Java, PHP, FastAPI, Django, Spring Boot, Node.js, microservicios, API Gateway, JWT" },
      { name: "Frontend", items: "JavaScript, TypeScript, React, Next.js, Tailwind CSS, HTML, CSS" },
      { name: "Bases de datos", items: "PostgreSQL, MySQL, MongoDB, SQL Server" },
      { name: "Nube y despliegue", items: "Docker, Docker Compose, AWS (SES), Azure DevOps, Render" },
      { name: "Infraestructura", items: "Windows Server 2022, Active Directory, DNS, DHCP, VirtualBox, KVM" },
      { name: "Redes", items: "Cisco Packet Tracer (VLAN, 802.1Q, EtherChannel, STP, HSRP, RIP), Radio Mobile" },
      { name: "Integraciones", items: "Factus (facturación DIAN), Factus Pay (QR Bre-B), WhatsApp Cloud API, Google Gemini, Mercado Pago" },
      { name: "Herramientas", items: "Git, GitHub, Scrum" },
    ],
  },
  education: {
    title: "Formación",
    items: [
      {
        degree: "Ingeniería en Telemática",
        school: "Universidad Distrital Francisco José de Caldas",
        date: "Feb 2026 – actualidad",
        note: "Grado esperado en noviembre de 2027",
      },
      {
        degree: "Tecnología en Sistematización de Datos",
        school: "Universidad Distrital Francisco José de Caldas",
        date: "Feb 2022 – Jun 2025",
      },
    ],
    certsTitle: "Certificaciones",
    certs: [
      { name: "Data Analytics Certificate, programa de analítica de datos SDDE ", issuer: "IBM SkillsBuild", date: "Dic 2026" },
      { name: "Cybersecurity Professional Certificate", issuer: "IBM SkillsBuild", date: "Sep 2026" },
      { name: "AI Fundamentals", issuer: "IBM SkillsBuild", date: "Ago 2026" },
      { name: "Data Fundamentals", issuer: "IBM SkillsBuild", date: "Ago 2026" },
      { name: "Networking Basics", issuer: "Cisco Networking Academy", date: "Ene 2026" },
      { name: "Universidad Python, de cero a experto (114 h)", issuer: "Udemy", date: "Dic 2025" },
    ],
    langsTitle: "Idiomas",
    langs: "Español nativo, inglés intermedio (B1, lectura técnica)",
  },
  contact: {
    title: "Contacto",
    text: "Estoy buscando oportunidades como desarrollador backend o full stack. Si tienes una vacante o un proyecto, escríbeme y con gusto hablamos.",
    email: "Escríbeme",
  },
  footer: "Hecho con Next.js y Tailwind CSS",
  close: "Cerrar",
};

const en: Content = {
  nav: { projects: "Projects", skills: "Skills", education: "Education", contact: "Contact" },
  hero: {
    role: "Backend & Full Stack Developer",
    intro:
      "I'm a Data Systems technologist currently studying Telematics Engineering at Universidad Distrital in Bogotá. I mostly work with Python, FastAPI, Django, Next.js and PostgreSQL, and I enjoy building complete systems that solve real business problems, from the database to the screen the customer uses.",
    cv: "Download résumé (Spanish)",
    location: "Bogotá, Colombia",
  },
  featured: {
    label: "Featured project",
    title: "ERP and online store for bakeries",
    date: "Aug 2026 – Dec 2026",
    description: [
      "I redesigned a bakery platform that started as a Django monolith into 9 FastAPI microservices (auth, inventory, sales, customers, finance, payroll, web catalog and a WhatsApp bot) behind an API Gateway with JWT and rate limiting, orchestrated with Docker Compose.",
      "It has two Next.js, TypeScript and Tailwind frontends, an internal panel with point of sale, cash register, orders, kitchen, recipe-based inventory and reports, and a web store for customers. Sales issue electronic invoices to the Colombian tax authority (DIAN) through Factus, bank transfers are paid with a QR code and customers get WhatsApp notifications when their payment arrives, when the order is ready and when it is delivered.",
      "The store has a virtual assistant built with the Google Gemini API and function calling that tells customers how their order is going, prices, store locations and payment options using real data from the system, queried server-side with the customer's own session.",
      "Data lives in PostgreSQL and the public catalog is read from MongoDB (CQRS pattern). The store name, logo, colors and texts can be changed from the panel, so it works for any bakery.",
    ],
    tags: ["FastAPI", "Next.js", "TypeScript", "PostgreSQL", "MongoDB", "Docker", "Factus DIAN", "WhatsApp API", "Gemini AI"],
    links: [{ label: "Code", href: "https://github.com/JulianDCediel/proyecto-pasteleria" }],
    shots: [
      { src: "/img/tienda-inicio.webp", caption: "Customer web store" },
      { src: "/img/tienda-producto.webp", caption: "Product page with reviews" },
      { src: "/img/tienda-asistente.webp", caption: "Virtual assistant powered by Gemini" },
      { src: "/img/interno-pos.webp", caption: "Point of sale" },
      { src: "/img/interno-cocina.webp", caption: "Kitchen orders" },
      { src: "/img/interno-reportes.webp", caption: "Sales reports" },
      { src: "/img/interno-personalizar.webp", caption: "Store customization" },
    ],
  },
  projects: {
    title: "Other projects",
    dev: "Development",
    infra: "Networking & infrastructure",
    dev_items: [
      {
        title: "Pastelería Morita, first version",
        date: "Feb 2025 – Jun 2025",
        description:
          "Online store built with Django and PostgreSQL and deployed on Render, by a team of 3 using Scrum, where I was Scrum Master and backend developer. Includes Mercado Pago payments, automatic orders and invoices, a shopping cart and a finance dashboard.",
        tags: ["Django", "PostgreSQL", "Mercado Pago"],
        links: [{ label: "Code", href: "https://github.com/JulianDCediel/PasteleriaMorita" }],
      },
      {
        title: "Full stack task manager",
        date: "Feb 2026 – Jun 2026",
        description:
          "Technical assessment for ElvaAI with a FastAPI backend, React frontend and PostgreSQL, users with roles, tasks with states and database backup scripts.",
        tags: ["FastAPI", "React", "PostgreSQL"],
        links: [{ label: "Code", href: "https://github.com/JulianDCediel/PruebaTecnicaELVAAI" }],
      },
      {
        title: "Task REST API",
        date: "2026",
        description:
          "FastAPI service with JWT authentication, Argon2 password hashing, Alembic migrations and pagination, deployed on Render.",
        tags: ["FastAPI", "PostgreSQL", "Alembic", "JWT"],
        links: [
          { label: "Code", href: "https://github.com/JulianDCediel/PruebaTecnica" },
          { label: "Demo", href: "https://pruebatecnica-kjmp.onrender.com/docs" },
        ],
      },
      {
        title: "SimFinanciero",
        date: "2026",
        description:
          "Loan and investment simulator for an Engineering Economics course that converts effective and nominal rates and shows amortization and compounding tables.",
        tags: ["JavaScript", "HTML", "CSS"],
        links: [{ label: "Code", href: "https://github.com/JulianDCediel/IngenieriaEconomica2" }],
      },
      {
        title: "Technical school website",
        date: "2025",
        description:
          "Informational site for Colegio Técnico Aldemar Rojas Plazas, with its technical programs (run with SENA), news and admissions.",
        tags: ["HTML", "CSS"],
        links: [
          { label: "Code", href: "https://github.com/JulianDCediel/Colegio" },
          { label: "Live site", href: "https://juliandcediel.github.io/Colegio/" },
        ],
      },
    ],
    infra_items: [
      {
        title: "Corporate intranet with Active Directory",
        date: "Aug 2026 – Oct 2026",
        description:
          "Intranet for the company DistriMuebles built on an isolated network between two computers. One runs DC01, a Windows Server 2022 VM on KVM with Active Directory organized by department and role, DNS, DHCP and a file server. The other, on VirtualBox, runs APP01, a second Windows Server 2022 where I deployed the intranet, SuiteCRM, OrangeHRM, osTicket, Moodle, Dolibarr and email on Apache, each with its own internal hostname, plus a Windows client machine joined to the domain.",
        tags: ["Windows Server", "Active Directory", "DNS", "DHCP", "KVM", "VirtualBox"],
        links: [
          { label: "Code", href: "https://github.com/JulianDCediel/intranet-corporativa-distrimuebles" },
          { label: "Final report", href: "https://github.com/JulianDCediel/intranet-corporativa-distrimuebles/blob/main/docs/Documento-Final-Intranet-DistriMuebles.pdf" },
        ],
      },
      {
        title: "Cellular network design",
        date: "Feb 2025 – Jun 2025",
        description:
          "Planning of a mobile network covering about 700 km² in Radio Mobile, with an 8-group frequency reuse plan and around 50 configured antennas, analyzing coverage in high and low density areas.",
        tags: ["Radio Mobile", "Wireless networks"],
      },
      {
        title: "Switched and routed networks",
        date: "Feb 2025 – Jun 2025",
        description:
          "Hierarchical topologies in Packet Tracer with VLANs per department, 802.1Q trunks, EtherChannel, Rapid-PVST, inter-VLAN routing with RIPv2, HSRP redundancy and centralized DHCP.",
        tags: ["Cisco Packet Tracer", "VLAN", "HSRP", "RIPv2"],
      },
    ],
  },
  skills: {
    title: "Skills",
    groups: [
      { name: "Backend", items: "Python, Java, PHP, FastAPI, Django, Spring Boot, Node.js, microservices, API Gateway, JWT" },
      { name: "Frontend", items: "JavaScript, TypeScript, React, Next.js, Tailwind CSS, HTML, CSS" },
      { name: "Databases", items: "PostgreSQL, MySQL, MongoDB, SQL Server" },
      { name: "Cloud & deployment", items: "Docker, Docker Compose, AWS (SES), Azure DevOps, Render" },
      { name: "Infrastructure", items: "Windows Server 2022, Active Directory, DNS, DHCP, VirtualBox, KVM" },
      { name: "Networking", items: "Cisco Packet Tracer (VLAN, 802.1Q, EtherChannel, STP, HSRP, RIP), Radio Mobile" },
      { name: "Integrations", items: "Factus (DIAN e-invoicing), Factus Pay (QR Bre-B), WhatsApp Cloud API, Google Gemini, Mercado Pago" },
      { name: "Tools", items: "Git, GitHub, Scrum" },
    ],
  },
  education: {
    title: "Education",
    items: [
      {
        degree: "B.Eng. in Telematics Engineering",
        school: "Universidad Distrital Francisco José de Caldas",
        date: "Feb 2026 – present",
        note: "Expected graduation November 2027",
      },
      {
        degree: "Technologist in Data Systems",
        school: "Universidad Distrital Francisco José de Caldas",
        date: "Feb 2022 – Jun 2025",
      },
    ],
    certsTitle: "Certifications",
    certs: [
      { name: "Data Analytics Certificate, programa de analítica de datos SDDE ", issuer: "IBM SkillsBuild", date: "Dec 2026" },
      { name: "Cybersecurity Professional Certificate", issuer: "IBM SkillsBuild", date: "Sep 2026" },
      { name: "AI Fundamentals", issuer: "IBM SkillsBuild", date: "Aug 2026" },
      { name: "Data Fundamentals", issuer: "IBM SkillsBuild", date: "Aug 2026" },
      { name: "Networking Basics", issuer: "Cisco Networking Academy", date: "Jan 2026" },
      { name: "Python University, zero to expert (114 h)", issuer: "Udemy", date: "Dec 2025" },
    ],
    langsTitle: "Languages",
    langs: "Spanish (native), English (intermediate B1, technical reading)",
  },
  contact: {
    title: "Contact",
    text: "I'm looking for backend or full stack developer roles. If you have an opening or a project in mind, send me a message.",
    email: "Email me",
  },
  footer: "Built with Next.js and Tailwind CSS",
  close: "Close",
};

export const content: Record<Lang, Content> = { es, en };
