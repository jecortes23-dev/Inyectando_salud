import React, { useEffect, useRef, useState } from "react";
import hseqTeamPhoto from "./assets/images/audiences/hseq-team.jpg";
import rrhhTeamPhoto from "./assets/images/audiences/rrhh-team.jpg";
import planningVideo from "./assets/videos/planeacion.mp4";
import participationVideo from "./assets/videos/participacion.mp4";
import trackingVideo from "./assets/videos/trazabilidad.mp4";
import heroScene from "../public/images/hero/hologram.svg?raw";

const publicAsset = (path) => `${import.meta.env.BASE_URL}${path}`;

const hologramTopics = [
  {
    id: "hseq",
    title: "HSEQ",
    category: "Gestión integral",
    intro: "Apoya la coordinación de iniciativas de bienestar junto a los equipos de HSEQ.",
    points: ["Planeación de campañas y jornadas.", "Seguimiento de participación y cobertura.", "Complementa, no reemplaza, la gestión ni las obligaciones del sistema."],
    href: "#soluciones-hseq",
  },
  {
    id: "productividad",
    title: "Productividad",
    category: "Organización del trabajo",
    intro: "Organiza las actividades de bienestar para que sean más sencillas de coordinar y consultar.",
    points: ["Centraliza la información de jornadas y actividades.", "Facilita el seguimiento de participación.", "Ayuda a identificar oportunidades para mejorar la experiencia del equipo."],
    href: "#soluciones",
  },
  {
    id: "prevencion",
    title: "Prevención",
    category: "Cultura de cuidado",
    intro: "Promueve hábitos saludables y espacios de sensibilización dentro de la organización.",
    points: ["Campañas de autocuidado y hábitos saludables.", "Actividades de promoción y educación.", "Es un apoyo complementario a los programas de prevención de la empresa."],
    href: "#soluciones-hseq",
  },
  {
    id: "salud-visual",
    title: "Salud visual",
    category: "Cuidado visual",
    intro: "Acerca jornadas de salud visual y opciones de orientación para los colaboradores.",
    points: ["Coordinación de jornadas de optometría.", "Orientación sobre servicios y opciones disponibles.", "El alcance de cada jornada se confirma con la organización."],
    href: "#soluciones",
  },
  {
    id: "sst",
    title: "SST",
    category: "Seguridad y salud en el trabajo",
    intro: "Facilita la coordinación de actividades complementarias de promoción y cuidado en el trabajo.",
    points: ["Organización de jornadas y campañas.", "Apoyo al registro de actividades y participación.", "No sustituye evaluaciones médicas ni obligaciones del SG-SST."],
    href: "#soluciones-hseq",
  },
  {
    id: "rrhh",
    title: "RRHH",
    category: "Experiencia del colaborador",
    intro: "Conecta a Recursos Humanos con actividades y beneficios pensados para las personas.",
    points: ["Comunicación de actividades y beneficios.", "Apoyo a la coordinación de jornadas para los equipos.", "Una experiencia más clara para consultar opciones de bienestar."],
    href: "#soluciones-rrhh",
  },
  {
    id: "colaboradores",
    title: "Colaboradores",
    category: "Participación y acceso",
    intro: "Acerca a cada persona las actividades y servicios disponibles en su organización.",
    points: ["Consulta de jornadas y opciones de bienestar.", "Información clara para participar.", "Acceso sujeto a la programación de cada empresa."],
    href: "#portales",
  },
  {
    id: "bienestar",
    title: "Bienestar",
    category: "Cuidado cotidiano",
    intro: "Reúne experiencias que acompañan el bienestar y el autocuidado en el entorno laboral.",
    points: ["Pausas y experiencias de relajación.", "Actividades que pueden adaptarse a cada equipo.", "Servicios complementarios que no reemplazan la atención médica."],
    href: "#soluciones",
  },
];

const services = [
  {
    icon: "◉",
    title: "Salud visual",
    description: "Jornadas de optometría y orientación visual, con acceso a monturas y lentes.",
    image: publicAsset("images/services/salud-visual.jpg"),
    imageAlt: "Paciente durante un examen de la vista con equipo optométrico.",
    features: ["Examen según condiciones comerciales", "Fórmula asociada a la compra", "Alcance por validar"],
    style: "service-visual",
    art: "art-eye",
  },
  {
    icon: "❋",
    title: "Bienestar y relajación",
    description: "Experiencias de cuidado personal y pausas de bienestar para los equipos.",
    image: publicAsset("images/services/bienestar-relajacion.jpg"),
    imageAlt: "Terapeuta realizando un masaje de espalda.",
    features: ["Gafas con calor, masaje, aire y música", "Masaje sobre la ropa", "Opción de infrarrojo"],
    style: "service-relax",
    art: "art-flower",
  },
  {
    icon: "✦",
    title: "Cuidado facial y corporal",
    description: "Tecnologías de cuidado ofrecidas con protocolos y personal competente.",
    image: publicAsset("images/services/cuidado-facial.jpg"),
    imageAlt: "Persona recibiendo un tratamiento facial.",
    features: ["Cámara capilar y LED facial", "Parafina y bioimpedancia", "Consentimiento informado"],
    style: "service-care",
    art: "art-care",
  },
  {
    icon: "⌁",
    title: "Cuidado capilar",
    description: "Línea de cuidado para acompañar la rutina en casa.",
    image: publicAsset("images/products/growth-shampoo.jpeg"),
    imageAlt: "Producto de cuidado capilar: shampoo fortalecedor.",
    features: ["Shampoo Crecimiento & Fortalecimiento", "Mascarilla Nutrición & Reparación", "Tónico Capilar Extra Crecimiento"],
    style: "service-products",
    art: "art-bottle",
    href: "#productos",
  },
  {
    iconName: "calendar",
    title: "Jornadas de salud empresarial",
    description: "Jornadas de salud para equipos y organizaciones.",
    image: publicAsset("images/services/jornadas-salud.jpg"),
    imageAlt: "Profesional de salud orientando a un paciente.",
    style: "service-management",
    art: "art-calendar",
  },
  {
    iconName: "eye",
    title: "Exámenes de Optometría corporativos",
    description: "Exámenes de optometría coordinados para organizaciones.",
    image: publicAsset("images/services/optometria-corporativa.jpg"),
    imageAlt: "Equipo optométrico utilizado para examinar la visión.",
    style: "service-visual",
    art: "art-eye",
  },
  {
    iconName: "spa",
    title: "Exclusiva terapia y spa antiestrés",
    description: "Terapia y spa antiestrés para los equipos.",
    image: publicAsset("images/services/spa-antiestres.jpg"),
    imageAlt: "Terapeuta realizando un masaje en un servicio de spa.",
    style: "service-relax",
    art: "art-flower",
  },
  {
    iconName: "presentation",
    title: "Conferencias",
    description: "Conferencias para organizaciones y equipos de trabajo.",
    image: publicAsset("images/services/conferencias.jpg"),
    imageAlt: "Conferencista frente a una audiencia.",
    style: "service-management",
    art: "art-calendar",
  },
  {
    iconName: "people",
    title: "Reclutamiento de capital humano",
    description: "Procesos de reclutamiento de capital humano.",
    image: publicAsset("images/services/reclutamiento.jpg"),
    imageAlt: "Entrevista laboral entre dos personas.",
    style: "service-care",
    art: "art-care",
  },
  {
    iconName: "blood",
    title: "Donación de Sangre",
    description: "Servicio de donación de sangre para organizaciones.",
    image: publicAsset("images/services/donacion-sangre.jpg"),
    imageAlt: "Profesional de salud realizando una extracción de sangre.",
    style: "service-products",
  },
];

const PRODUCT_UNIT_PRICE = 77000;
const FACIAL_COMBO_PRICE = 277000;
const HAIR_COMBO_PRICE = 197000;
const WHATSAPP_NUMBER = "573228810342";
const CONTACT_EMAIL = "johncorts@hotmail.com";
const WHATSAPP_PROPOSAL_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero solicitar una propuesta de bienestar para mi organización.")}`;
const products = [
  {
    id: "shampoo-crecimiento",
    name: "Shampoo Crecimiento & Fortalecimiento",
    category: "Capilar",
    size: "500 ml",
    description: "Con té verde, cebolla morada, romero, jengibre, canela, café y clavo. Limpia suavemente y ayuda a fortalecer y revitalizar el cabello.",
    image: publicAsset("images/products/growth-shampoo.jpeg"),
    price: PRODUCT_UNIT_PRICE,
  },
  {
    id: "mascarilla-nutricion",
    name: "Mascarilla Nutrición & Reparación",
    category: "Capilar",
    size: "500 ml",
    description: "Con cebolla morada, romero, jengibre y aceite de burití. Nutre, fortalece la fibra capilar y ayuda a reparar y revitalizar. Libre de sal y parabenos.",
    image: publicAsset("images/products/hair-mask-repair.jpeg"),
    price: PRODUCT_UNIT_PRICE,
  },
  {
    id: "tonico-extra-crecimiento",
    name: "Tónico Capilar Extra Crecimiento",
    category: "Capilar",
    description: "Tónico capilar para incorporar a la rutina de cuidado. Presentación e ingredientes por confirmar.",
    image: publicAsset("images/products/hair-tonic-growth.jpeg"),
    price: PRODUCT_UNIT_PRICE,
  },
  {
    id: "protector-solar",
    name: "Protector solar SPF 50",
    category: "Facial",
    size: "120 g",
    description: "Enriquecido con aceite de zanahoria, pepita de uva y aloe vera. Su fórmula ligera ayuda a proteger e hidratar la piel.",
    image: publicAsset("images/products/sunscreen-spf50.jpeg"),
    price: PRODUCT_UNIT_PRICE,
  },
  {
    id: "mascarilla-arcilla",
    name: "Mascarilla de Arcilla Blanca",
    category: "Facial",
    size: "200 g",
    description: "Con aloe vera y vitamina E. Ayuda a limpiar y equilibrar la piel, aportando hidratación y una sensación suave.",
    image: publicAsset("images/products/white-clay-mask.jpeg"),
    price: PRODUCT_UNIT_PRICE,
  },
  {
    id: "contorno-ojos",
    name: "Contorno de Ojos",
    category: "Facial",
    size: "25 ml",
    description: "Con elastina, colágeno, aceites nutritivos, cafeína y vitamina E. Ayuda a hidratar y refrescar la delicada zona del contorno de ojos.",
    image: publicAsset("images/products/eye-contour.jpeg"),
    price: PRODUCT_UNIT_PRICE,
  },
  {
    id: "serum-aloe-vera",
    name: "Sérum Facial de Aloe Vera",
    category: "Facial",
    size: "35 ml",
    description: "Con aloe vera, ayuda a hidratar y mejorar la apariencia de la piel, aportando una sensación de suavidad y frescura.",
    image: publicAsset("images/products/aloe-serum.jpeg"),
    price: PRODUCT_UNIT_PRICE,
  },
  {
    id: "tonico-arroz",
    name: "Tónico Facial de Arroz",
    category: "Facial",
    size: "250 ml",
    description: "Con extracto de arroz y activos naturales. Ayuda a hidratar, refrescar y mejorar la apariencia de la piel.",
    image: publicAsset("images/products/rice-toner.jpeg"),
    price: PRODUCT_UNIT_PRICE,
  },
];

const journeys = [
  {
    icon: "▦",
    label: "01 — PLANEAR",
    title: "La empresa programa",
    description: "HSEQ y RRHH organizan jornadas y actividades para sus equipos.",
  },
  {
    icon: "♡",
    label: "02 — PARTICIPAR",
    title: "Las personas se conectan",
    description: "Cada colaborador descubre beneficios, reserva y vive la experiencia.",
  },
  {
    icon: "↗",
    label: "03 — CRECER",
    title: "El impacto se hace visible",
    description: "La organización consulta participación, satisfacción y próximos pasos.",
  },
];

const audienceCards = [
  {
    title: "Personas",
    description: "Cuidado, educación, acceso y una experiencia cercana.",
    image: publicAsset("images/services/salud-visual.jpg"),
    imageAlt: "Una persona recibe una valoración visual durante una jornada de salud.",
  },
  {
    title: "Empresas",
    description: "Programas organizados, cobertura y trazabilidad.",
    image: rrhhTeamPhoto,
    imageAlt: "Un equipo diverso de una empresa se reúne para planear iniciativas de bienestar.",
  },
  {
    title: "HSEQ y RRHH",
    description: "Información útil para decidir y mejorar.",
    image: hseqTeamPhoto,
    imageAlt: "Un equipo HSEQ con elementos de protección revisa información en una planta de trabajo.",
  },
];

const serviceJourney = [
  {
    title: "Recepción",
    description: "Registro, información y consentimiento.",
    image: publicAsset("images/services/jornadas-salud.jpg"),
    imageAlt: "Profesional de salud explica información a una persona durante la recepción.",
  },
  {
    title: "Salud visual",
    description: "Valoración por personal competente y orientación.",
    image: publicAsset("images/services/salud-visual.jpg"),
    imageAlt: "Persona recibe una valoración visual con equipo optométrico.",
  },
  {
    title: "Pausa de bienestar",
    description: "Experiencia de relajación y cuidado personal.",
    image: publicAsset("images/services/bienestar-relajacion.jpg"),
    imageAlt: "Profesional realiza un masaje de bienestar en la espalda.",
  },
  {
    title: "Educación",
    description: "Recomendaciones generales y hábitos saludables.",
    image: publicAsset("images/services/conferencias.jpg"),
    imageAlt: "Conferencista comparte información ante un auditorio.",
  },
  {
    title: "Cierre",
    description: "Encuesta, indicadores agregados y próximos pasos.",
    image: publicAsset("images/services/reclutamiento.jpg"),
    imageAlt: "Profesional y colaborador conversan para acordar los próximos pasos.",
  },
];

const hseqPillars = [
  {
    title: "Planeación",
    description: "Calendario anual de campañas, jornadas y actividades de promoción.",
    video: planningVideo,
  },
  {
    title: "Participación",
    description: "Convocatoria, inscripción, recordatorios y medición de asistencia.",
    video: participationVideo,
  },
  {
    title: "Trazabilidad",
    description: "Actas, evidencias, indicadores agregados y oportunidades de mejora.",
    video: trackingVideo,
  },
];

const hrPillars = [
  {
    title: "Experiencia del colaborador",
    description: "Beneficios visibles, trato cercano y acceso sencillo a servicios.",
  },
  {
    title: "Clima y cultura",
    description: "Actividades que refuerzan reconocimiento, pertenencia y autocuidado.",
  },
  {
    title: "Retención y marca empleadora",
    description: "Una propuesta de bienestar que ayuda a diferenciar la experiencia laboral.",
  },
];

const businessModels = [
  {
    title: "Programa empresarial",
    description: "Plan mensual, trimestral o anual con alcance, calendario, cobertura y entregables.",
  },
  {
    title: "Jornadas y experiencias",
    description: "Propuesta definida por sede, número de participantes o paquete de servicios.",
  },
  {
    title: "Productos y beneficios",
    description: "Venta voluntaria de productos de cuidado y beneficios sujetos a condiciones comerciales.",
  },
];

const operationPhases = [
  {
    label: "ANTES",
    title: "Preparar",
    description: "Necesidades, alcance, sede, aforo, riesgos, permisos y cronograma.",
  },
  {
    label: "DURANTE",
    title: "Atender",
    description: "Personal competente, identificación, consentimiento, protocolos y bioseguridad.",
  },
  {
    label: "DESPUÉS",
    title: "Mejorar",
    description: "Encuestas, cierre, soportes, indicadores, novedades y plan de mejora.",
  },
];

const portalCapabilities = [
  {
    title: "Portal HSEQ",
    description: "Solicitar jornadas, consultar cronogramas, descargar soportes y revisar indicadores.",
  },
  {
    title: "Portal RRHH",
    description: "Gestionar beneficios, campañas, convocatorias, participación y satisfacción.",
  },
  {
    title: "Portal colaborador",
    description: "Ver beneficios, reservar cupos, consultar servicios y recibir recordatorios.",
  },
];

const indicators = [
  { title: "Cobertura", description: "Personas invitadas, inscritas y atendidas; sedes y áreas alcanzadas." },
  { title: "Participación", description: "Asistencia, ausentismo a la jornada y uso de beneficios." },
  { title: "Experiencia", description: "Satisfacción, comentarios y tiempos de espera." },
  { title: "Ejecución", description: "Actividades realizadas frente a las planificadas y entregables cumplidos." },
  { title: "Continuidad", description: "Renovaciones, servicios recurrentes y uso del portal." },
  { title: "Comercial", description: "Cotizaciones, conversión, ticket promedio, margen y recompra." },
];

const growthPhases = [
  {
    label: "DÍAS 1–30",
    title: "Fundamentos",
    description: "Cerrar portafolio, fichas técnicas, habilitaciones, costos, precios, protocolos y propuesta comercial.",
  },
  {
    label: "DÍAS 31–60",
    title: "Piloto",
    description: "Ejecutar 2–3 pilotos empresariales, medir la experiencia y ajustar logística y entregables.",
  },
  {
    label: "DÍAS 61–90",
    title: "Plataforma",
    description: "Publicar la web inicial, habilitar agenda y CRM, crear un panel básico y lanzar planes recurrentes.",
  },
];

const knowledgeTopics = [
  {
    title: "Cuidado visual",
    description: "Orientación general para campañas de salud visual y acceso a servicios.",
  },
  {
    title: "Pausas de bienestar",
    description: "Ideas para organizar experiencias de bienestar y autocuidado en los equipos.",
  },
  {
    title: "Gestión de jornadas",
    description: "Guías y preguntas frecuentes para planear, comunicar y evaluar actividades.",
  },
];

const portals = [
  {
    id: "hseq",
    icon: "⌂",
    label: "PARA SEGURIDAD Y SALUD",
    title: "HSEQ",
    description: "Programa y da seguimiento a jornadas, evidencias e indicadores.",
    className: "portal-hseq",
  },
  {
    id: "rrhh",
    icon: "✳",
    label: "PARA TALENTO HUMANO",
    title: "Recursos Humanos",
    description: "Activa beneficios, campañas y experiencias para tu equipo.",
    className: "portal-rrhh",
  },
  {
    id: "colaboradores",
    icon: "♡",
    label: "PARA PERSONAS",
    title: "Colaboradores",
    description: "Encuentra beneficios, reserva servicios y consulta tus citas.",
    className: "portal-worker",
  },
  {
    id: "admin",
    icon: "◈",
    label: "PARA NUESTRO EQUIPO",
    title: "Inyectando Salud",
    description: "Gestiona empresas, profesionales, servicios y jornadas.",
    className: "portal-admin",
  },
];

const portalData = {
  hseq: {
    name: "Portal HSEQ",
    label: "SEGURIDAD, SALUD Y PREVENCIÓN",
    icon: "⌂",
    intro: "Organiza las actividades complementarias de bienestar de tu empresa y consulta su avance desde un solo lugar.",
    stats: [["04", "Jornadas programadas"], ["86%", "Participación del equipo"], ["4.8", "Satisfacción promedio"]],
    rows: [
      ["Jornada de salud visual", "18 de enero · 9:00 a. m.", "Programada"],
      ["Pausa activa y relajación", "24 de enero · 2:00 p. m.", "Inscripciones abiertas"],
      ["Cierre de bienestar anual", "Informe disponible", "Completada"],
    ],
    action: "Programar una jornada",
  },
  rrhh: {
    name: "Portal Recursos Humanos",
    label: "TALENTO HUMANO Y EXPERIENCIA",
    icon: "✳",
    intro: "Activa beneficios, impulsa campañas y acompaña la experiencia de bienestar de tus colaboradores.",
    stats: [["06", "Beneficios activos"], ["124", "Personas inscritas"], ["92%", "Satisfacción"]],
    rows: [
      ["Semana de bienestar", "Inscripciones hasta el 20 de enero", "Activa"],
      ["Pausa de cuidado visual", "Disponible para todo el equipo", "Nueva"],
      ["Encuesta de experiencia", "Cierre: 30 de enero", "En curso"],
    ],
    action: "Crear una campaña",
  },
  colaboradores: {
    name: "Portal Colaboradores",
    label: "TUS BENEFICIOS, A UN CLIC",
    icon: "♡",
    intro: "Descubre las actividades disponibles, reserva tu espacio y encuentra tus beneficios de bienestar.",
    stats: [["03", "Beneficios disponibles"], ["01", "Próxima cita"], ["2.400", "Puntos de bienestar"]],
    rows: [
      ["Orientación de salud visual", "18 de enero · 10:30 a. m.", "Tu próxima cita"],
      ["Masaje de relajación", "Reserva tu horario", "Cupos disponibles"],
      ["Productos de cuidado capilar", "Beneficio especial para ti", "Ver beneficio"],
    ],
    action: "Reservar un servicio",
  },
  admin: {
    name: "Portal INYECTANDO SALUD",
    label: "GESTIÓN DE OPERACIONES",
    icon: "◈",
    intro: "Una vista general para organizar clientes, profesionales, servicios y jornadas de bienestar.",
    stats: [["12", "Empresas activas"], ["08", "Profesionales"], ["27", "Servicios este mes"]],
    rows: [
      ["Grupo Horizonte", "Jornada visual · 18 de enero", "Confirmada"],
      ["Conecta Logística", "Programa bienestar · 24 de enero", "En preparación"],
      ["Profesionales", "Disponibilidad para enero", "Actualizada"],
    ],
    action: "Registrar una empresa",
  },
};

function Eyebrow({ children, light = false }) {
  return (
    <div className={`eyebrow${light ? " eyebrow-light" : ""}`}>
      <span className="eyebrow-dot" />
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, title, highlight, description }) {
  return (
    <div className="section-heading">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2>{title}<br /><span>{highlight}</span></h2>
      </div>
      <p>{description}</p>
    </div>
  );
}

function InformationCard({ item, index }) {
  return (
    <article className="information-card">
      {item.image && (
        <img
          className="information-card-image"
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          decoding="async"
        />
      )}
      <span className="information-card-index">{item.label ?? String(index + 1).padStart(2, "0")}</span>
      {item.video && (
        <video
          className="information-card-video"
          src={item.video}
          controls
          playsInline
          preload="metadata"
          aria-label={`Video: ${item.title}`}
        />
      )}

      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </article>
  );
}

function RoleIcon({ name }) {
  const icons = {
    people: (
      <>
        <circle cx="23" cy="21" r="7" />
        <circle cx="42" cy="23" r="6" />
        <path d="M9 49v-4c0-7 6-12 14-12s14 5 14 12v4M37 36c8-2 17 2 18 10v3H41" />
      </>
    ),
    helmet: (
      <>
        <path d="M9 40a23 23 0 0 1 46 0v3H9zM5 43h54v6H5zM32 17v17M19 23v12M45 23v12" />
        <path d="M27 50v4h10v-4" />
      </>
    ),
    shield: (
      <>
        <path d="m32 7 20 8v14c0 13-8 22-20 28-12-6-20-15-20-28V15z" />
        <path d="M32 21v19M23 30h18" />
      </>
    ),
    heart: (
      <>
        <path d="M32 52 12 33C1 20 17 8 28 20l4 4 4-4c11-12 27 0 16 13z" />
        <path d="M12 33h12l5-9 8 19 5-10h10" />
      </>
    ),
    calendar: (
      <>
        <rect x="10" y="13" width="44" height="42" rx="5" />
        <path d="M20 8v10M44 8v10M10 25h44M32 31v16M24 39h16" />
      </>
    ),
    eye: (
      <>
        <path d="M5 32s10-15 27-15 27 15 27 15-10 15-27 15S5 32 5 32z" />
        <circle cx="32" cy="32" r="7" />
      </>
    ),
    spa: (
      <>
        <path d="M32 43C21 32 24 19 32 9c8 10 11 23 0 34zM29 43C16 44 9 37 7 28c10-1 19 3 22 15zM35 43c13 1 20-6 22-15-10-1-19 3-22 15zM18 53h28" />
      </>
    ),
    presentation: (
      <>
        <rect x="8" y="10" width="48" height="34" rx="3" />
        <path d="M32 44v10M22 55h20M17 35l10-10 8 7 12-13" />
      </>
    ),
    blood: (
      <>
        <path d="M32 7C26 19 17 27 17 39a15 15 0 0 0 30 0C47 27 38 19 32 7z" />
        <path d="M32 32v14M25 39h14" />
      </>
    ),
  };

  return (
    <svg className="role-icon-svg" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      {icons[name]}
    </svg>
  );
}

function ServiceCard({ service, index }) {
  return (
    <article className={`service-card ${service.style}`}>
      <div className="service-top">
        <span className="service-icon" aria-hidden="true">
          {service.iconName ? <RoleIcon name={service.iconName} /> : service.icon}
        </span>
        <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
      </div>
      {service.image && (
        <img
          className="service-photo"
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          decoding="async"
        />
      )}
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      {service.features?.length > 0 && (
        <ul>{service.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
      )}
      {service.href && <a href={service.href} className="card-link">Ver productos <span aria-hidden="true">↗</span></a>}
      {service.art && (
        <div className={`card-art ${service.art}`} aria-hidden="true">
          {service.art === "art-flower" && <span>✳</span>}
          {service.art === "art-care" && <><span /><i /></>}
          {service.art === "art-bottle" && <><span /><i /></>}
          {service.art === "art-calendar" && <><span>+</span><i /><b /></>}
          {service.art === "art-eye" && <span />}
        </div>
      )}
    </article>
  );
}

function formatPrice(price) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(price);
}

function calculateCartPricing(items) {
  const quantityById = new Map(items.map(({ product, quantity }) => [product.id, quantity]));
  const unitSubtotal = items.reduce((total, { product, quantity }) => total + product.price * quantity, 0);
  const facialProducts = products.filter((product) => product.category === "Facial");
  const facialComboCount = Math.min(...facialProducts.map((product) => quantityById.get(product.id) ?? 0));
  const hairUnits = products
    .filter((product) => product.category === "Capilar")
    .reduce((total, product) => total + (quantityById.get(product.id) ?? 0), 0);
  const hairComboCount = Math.floor(hairUnits / 3);
  const comboSavings = facialComboCount * (facialProducts.length * PRODUCT_UNIT_PRICE - FACIAL_COMBO_PRICE)
    + hairComboCount * (3 * PRODUCT_UNIT_PRICE - HAIR_COMBO_PRICE);

  return {
    unitSubtotal,
    comboSavings,
    total: unitSubtotal - comboSavings,
    facialComboCount,
    hairComboCount,
  };
}

function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img className="product-image" src={product.image} alt={product.name} loading="lazy" />
      </div>
      <div className="product-copy">
        <div className="product-meta">
          <span>{product.category}</span>
          {product.size && <span>{product.size}</span>}
        </div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-buy-row">
          <div className="product-price">
            <span>Precio unitario</span>
            <strong>{formatPrice(product.price)}</strong>
          </div>
          <button className="product-add-button" type="button" onClick={() => onAdd(product)}>
            <span aria-hidden="true">+</span> Agregar
          </button>
        </div>
      </div>
    </article>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.5L21 8H6" />
      <circle cx="10" cy="20" r="1" />
      <circle cx="18" cy="20" r="1" />
    </svg>
  );
}

function SocialLinks({ className, onNavigate }) {
  return (
    <div className={`header-social-links ${className}`} role="group" aria-label="Redes sociales">
      <a
        href="https://www.instagram.com/inyectandosalud/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram de INYECTANDO SALUD"
        onClick={onNavigate}
      >
        <svg className="social-icon-instagram" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle className="social-icon-dot" cx="17.5" cy="6.5" r="1" />
        </svg>
      </a>
      <a
        href="https://www.facebook.com/share/1K1o6cQK6v/?mibextid=wwXIfr"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook de INYECTANDO SALUD"
        onClick={onNavigate}
      >
        <svg className="social-icon-facebook" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M13.4 21v-8.2h2.8l.4-3h-3.2V7.9c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.6v1.6h-3v3h3V21z" />
        </svg>
      </a>
    </div>
  );
}

function CartDialog({ items, dialogRef, onClose, onChangeQuantity, onRemove, onPlaceOrder, onOrderCompleted, active }) {
  const pricing = calculateCartPricing(items);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState(null);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (!active) {
      setCheckoutOpen(false);
      setOrderResult(null);
      setSubmitting(false);
      setSubmitError("");
    }
  }, [active]);

  return (
    <dialog
      className="cart-dialog"
      ref={dialogRef}
      aria-labelledby="cart-dialog-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onClose={onClose}
      onCancel={onClose}
    >
      <div className="cart-dialog-inner">
        <button className="dialog-close" type="button" aria-label="Cerrar carrito" onClick={onClose}>×</button>
        <div className="cart-heading">
          <span className="cart-heading-icon"><CartIcon /></span>
          <div>
            <Eyebrow>RESUMEN DE COMPRA</Eyebrow>
            <h2 id="cart-dialog-title">Tu carrito</h2>
          </div>
        </div>
        {items.length === 0 ? (
          <div className="cart-empty">
            <p>Aún no agregas productos.</p>
            <a className="button button-green" href="#productos" onClick={onClose}>Ver productos</a>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map(({ product, quantity }) => (
                <article className="cart-item" key={product.id}>
                  <img src={product.image} alt="" />
                  <div className="cart-item-copy">
                    <h3>{product.name}</h3>
                    <span>{product.size} · {formatPrice(product.price)} c/u</span>
                    <button className="cart-remove" type="button" onClick={() => onRemove(product.id)}>Quitar</button>
                  </div>
                  <div className="cart-quantity" aria-label={`Cantidad: ${quantity}`}>
                    <button type="button" aria-label={`Quitar una unidad de ${product.name}`} onClick={() => onChangeQuantity(product.id, -1)}>−</button>
                    <span>{quantity}</span>
                    <button type="button" aria-label={`Agregar una unidad de ${product.name}`} onClick={() => onChangeQuantity(product.id, 1)}>+</button>
                  </div>
                </article>
              ))}
            </div>
            <div className="cart-pricing">
              <div className="cart-pricing-line">
                <span>Subtotal</span>
                <strong>{formatPrice(pricing.unitSubtotal)}</strong>
              </div>
              {pricing.comboSavings > 0 && (
                <div className="cart-pricing-line cart-pricing-savings">
                  <span>Descuento por combos</span>
                  <strong>− {formatPrice(pricing.comboSavings)}</strong>
                </div>
              )}
              <div className="cart-summary">
                <span>Total</span>
                <strong>{formatPrice(pricing.total)}</strong>
              </div>
            </div>
            <p className="cart-note">El combo facial requiere una unidad de cada producto facial; el capilar se activa con 3 unidades combinadas de shampoo, mascarilla y tónico.</p>
            {checkoutOpen ? (
              orderResult ? (
                <div className="checkout-success" role="status">
                  <span className="checkout-success-icon" aria-hidden="true">✓</span>
                  <div>
                    <h3>Pedido recibido</h3>
                    <p>
                      Hola {orderResult.customer.name}, registramos el pedido <strong>{orderResult.orderId}</strong>.
                      Entrega: {orderResult.customer.address}, {orderResult.customer.city}.
                      Total contraentrega: <strong>{formatPrice(orderResult.total)}</strong>.
                    </p>
                    <button
                      className="button button-green checkout-success-action"
                      type="button"
                      onClick={() => {
                        onOrderCompleted();
                        onClose();
                      }}
                    >
                      Finalizar
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  className="checkout-form"
                  onSubmit={async (event) => {
                    event.preventDefault();
                    const formData = new FormData(event.currentTarget);
                    const getValue = (name) => String(formData.get(name) ?? "").trim();
                    setSubmitting(true);
                    setSubmitError("");
                    try {
                      const result = await onPlaceOrder({
                        customer: {
                          name: getValue("name"),
                          phone: getValue("phone"),
                          email: getValue("email"),
                          address: getValue("address"),
                          city: getValue("city"),
                          neighborhood: getValue("neighborhood"),
                          notes: getValue("notes"),
                        },
                      });
                      setOrderResult(result);
                    } catch (error) {
                      setSubmitError(error.message);
                    } finally {
                      setSubmitting(false);
                    }
                  }}
                >
                  <div className="checkout-heading">
                    <div>
                      <Eyebrow>DATOS DE ENTREGA</Eyebrow>
                      <h3>Finalizar pedido</h3>
                    </div>
                    <span className="checkout-cod">Paga al recibir</span>
                  </div>
                  <div className="checkout-fields">
                    <label className="checkout-field checkout-field-wide">
                      <span>Nombre completo</span>
                      <input name="name" autoComplete="name" placeholder="Ej. Ana Gómez" required />
                    </label>
                    <label className="checkout-field">
                      <span>Teléfono / WhatsApp</span>
                      <input name="phone" autoComplete="tel" inputMode="tel" placeholder="Ej. 300 123 4567" required />
                    </label>
                    <label className="checkout-field">
                      <span>Correo electrónico</span>
                      <input name="email" type="email" autoComplete="email" placeholder="ana@correo.com" required />
                    </label>
                    <label className="checkout-field checkout-field-wide">
                      <span>Dirección de entrega</span>
                      <input name="address" autoComplete="street-address" placeholder="Dirección, torre y apartamento" required />
                    </label>
                    <label className="checkout-field">
                      <span>Ciudad</span>
                      <input name="city" autoComplete="address-level2" placeholder="Ciudad" required />
                    </label>
                    <label className="checkout-field">
                      <span>Barrio</span>
                      <input name="neighborhood" autoComplete="address-level3" placeholder="Barrio" />
                    </label>
                    <label className="checkout-field checkout-field-wide">
                      <span>Notas de entrega <small>(opcional)</small></span>
                      <textarea name="notes" rows="3" placeholder="Referencias, horario u indicaciones" />
                    </label>
                  </div>
                  {submitError && <p className="checkout-error" role="alert">{submitError}</p>}
                  <div className="checkout-actions">
                    <button className="button button-outline" type="button" onClick={() => setCheckoutOpen(false)}>Volver</button>
                    <button className="button button-green" type="submit" disabled={submitting}>
                      {submitting ? "Registrando pedido…" : "Confirmar pedido"}
                    </button>
                  </div>
                </form>
              )
            ) : (
              <div className="cart-actions">
                <button className="button button-outline cart-continue" type="button" onClick={onClose}>Seguir viendo productos</button>
                <button className="button button-green cart-checkout" type="button" onClick={() => setCheckoutOpen(true)}>Finalizar pago</button>
              </div>
            )}
          </>
        )}
      </div>
    </dialog>
  );
}

async function adminRequest(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "No se pudo completar la solicitud.");
  return result;
}

function AdminDashboard() {
  const [authenticated, setAuthenticated] = useState(null);
  const [orders, setOrders] = useState([]);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [dashboardError, setDashboardError] = useState("");
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("Todos");
  const [search, setSearch] = useState("");
  const [updatingOrder, setUpdatingOrder] = useState("");

  async function loadOrders() {
    setLoading(true);
    setDashboardError("");
    try {
      const result = await adminRequest("/api/admin/orders");
      setOrders(result.orders);
    } catch (error) {
      setDashboardError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    adminRequest("/api/admin/session")
      .then(({ authenticated: isAuthenticated }) => {
        setAuthenticated(isAuthenticated);
        if (isAuthenticated) loadOrders();
      })
      .catch((error) => {
        setAuthenticated(false);
        setLoginError(error.message);
      });
  }, []);

  async function signIn(event) {
    event.preventDefault();
    setLoginError("");
    setLoading(true);
    try {
      await adminRequest("/api/admin/login", {
        method: "POST",
        body: JSON.stringify({ password }),
      });
      setPassword("");
      setAuthenticated(true);
      await loadOrders();
    } catch (error) {
      setLoginError(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function changeStatus(orderId, status) {
    setUpdatingOrder(orderId);
    setDashboardError("");
    try {
      const result = await adminRequest(`/api/admin/orders/${encodeURIComponent(orderId)}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setOrders((current) => current.map((order) => order.id === orderId ? result.order : order));
    } catch (error) {
      setDashboardError(error.message);
    } finally {
      setUpdatingOrder("");
    }
  }

  async function signOut() {
    try {
      await adminRequest("/api/admin/logout", { method: "POST", body: "{}" });
      setAuthenticated(false);
      setOrders([]);
    } catch (error) {
      setDashboardError(error.message);
    }
  }

  if (authenticated === null) {
    return <main className="admin-shell"><p className="admin-loading">Cargando acceso de administración…</p></main>;
  }

  if (!authenticated) {
    return (
      <main className="admin-shell">
        <section className="admin-login">
          <a className="admin-back-link" href="/">← Volver a la tienda</a>
          <Eyebrow>PANEL DE OPERACIONES</Eyebrow>
          <h1>Administración de pedidos</h1>
          <p>Ingresa con la clave administrativa para gestionar pedidos y datos de despacho.</p>
          <form onSubmit={signIn}>
            <label className="checkout-field">
              <span>Contraseña de administrador</span>
              <input
                autoComplete="current-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>
            {loginError && <p className="admin-error" role="alert">{loginError}</p>}
            <button className="button button-green" type="submit" disabled={loading}>
              {loading ? "Validando…" : "Ingresar al panel"}
            </button>
          </form>
        </section>
      </main>
    );
  }

  const counts = {
    total: orders.length,
    pending: orders.filter((order) => order.status === "Pendiente").length,
    processing: orders.filter((order) => order.status === "En proceso").length,
    completed: orders.filter((order) => order.status === "Realizado").length,
  };
  const filteredOrders = orders.filter((order) => {
    const matchesStatus = filter === "Todos" || order.status === filter;
    const searchable = [
      order.id,
      order.customer.name,
      order.customer.phone,
      order.customer.email,
      order.customer.address,
      order.customer.city,
    ].join(" ").toLocaleLowerCase("es");
    return matchesStatus && searchable.includes(search.trim().toLocaleLowerCase("es"));
  });

  return (
    <main className="admin-shell">
      <header className="admin-topbar">
        <a className="admin-back-link" href="/">← INYECTANDO SALUD</a>
        <button className="button button-outline" type="button" onClick={signOut}>Cerrar sesión</button>
      </header>
      <section className="admin-content">
        <div className="admin-title-row">
          <div>
            <Eyebrow>DESPACHOS Y VENTAS</Eyebrow>
            <h1>Pedidos</h1>
            <p>Revisa los datos de entrega y avanza cada solicitud hasta completar el despacho.</p>
          </div>
          <button className="button button-outline admin-refresh" type="button" onClick={loadOrders} disabled={loading}>
            {loading ? "Actualizando…" : "Actualizar"}
          </button>
        </div>
        <div className="admin-stats" aria-label="Resumen de pedidos">
          {[
            ["Todos", counts.total, "Pedidos recibidos"],
            ["Pendiente", counts.pending, "Pendientes"],
            ["En proceso", counts.processing, "En proceso"],
            ["Realizado", counts.completed, "Realizados"],
          ].map(([key, value, label]) => (
            <button className={`admin-stat${filter === key ? " is-selected" : ""}`} type="button" key={key} onClick={() => setFilter(key)}>
              <strong>{value}</strong><span>{label}</span>
            </button>
          ))}
        </div>
        <div className="admin-toolbar">
          <label className="admin-search">
            <span className="sr-only">Buscar pedido, cliente, teléfono o ciudad</span>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar por cliente, pedido, teléfono o ciudad" />
          </label>
          <label className="admin-filter">
            <span>Estado</span>
            <select value={filter} onChange={(event) => setFilter(event.target.value)}>
              {["Todos", "Pendiente", "En proceso", "Realizado"].map((status) => <option key={status}>{status}</option>)}
            </select>
          </label>
        </div>
        {dashboardError && <p className="admin-error" role="alert">{dashboardError}</p>}
        {!loading && filteredOrders.length === 0 ? (
          <div className="admin-empty">
            <h2>{orders.length ? "No hay resultados" : "Aún no hay pedidos"}</h2>
            <p>{orders.length ? "Prueba otra búsqueda o estado." : "Los pedidos confirmados desde la tienda aparecerán aquí."}</p>
          </div>
        ) : (
          <div className="admin-order-list">
            {filteredOrders.map((order) => (
              <article className="admin-order" key={order.id}>
                <div className="admin-order-head">
                  <div>
                    <span className="admin-order-id">{order.id}</span>
                    <span className="admin-order-date">{new Date(order.createdAt).toLocaleString("es-CO", { dateStyle: "medium", timeStyle: "short" })}</span>
                  </div>
                  <label className="admin-status-field">
                    <span className="sr-only">Estado de pedido {order.id}</span>
                    <select
                      value={order.status}
                      disabled={updatingOrder === order.id}
                      onChange={(event) => changeStatus(order.id, event.target.value)}
                    >
                      {["Pendiente", "En proceso", "Realizado"].map((status) => <option key={status}>{status}</option>)}
                    </select>
                  </label>
                </div>
                <div className="admin-order-grid">
                  <section className="admin-order-section">
                    <h2>Cliente y entrega</h2>
                    <p><strong>{order.customer.name}</strong></p>
                    <p><a href={`tel:${order.customer.phone}`}>{order.customer.phone}</a></p>
                    <p><a href={`mailto:${order.customer.email}`}>{order.customer.email}</a></p>
                    <p>{order.customer.address}{order.customer.neighborhood ? `, ${order.customer.neighborhood}` : ""}<br />{order.customer.city}</p>
                    {order.customer.notes && <p className="admin-order-note"><strong>Indicaciones:</strong> {order.customer.notes}</p>}
                  </section>
                  <section className="admin-order-section">
                    <h2>Artículos</h2>
                    <ul className="admin-items">
                      {order.items.map((item) => (
                        <li key={item.id}>{item.quantity} × {item.name} <span>{formatPrice(item.unitPrice * item.quantity)}</span></li>
                      ))}
                    </ul>
                    <p className="admin-payment">Pago: {order.paymentMethod}</p>
                    {order.pricing.comboSavings > 0 && <p className="admin-discount">Descuento: − {formatPrice(order.pricing.comboSavings)}</p>}
                    <p className="admin-order-total"><span>Total a recaudar</span><strong>{formatPrice(order.pricing.total)}</strong></p>
                  </section>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

function PortalDialog({ portal, dialogRef, onClose, onAction }) {
  if (!portal) return <dialog className="portal-dialog" ref={dialogRef} />;

  return (
    <dialog
      className="portal-dialog"
      ref={dialogRef}
      aria-labelledby="dialog-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onClose={onClose}
      onCancel={onClose}
    >
      <div className="dialog-shell">
        <button className="dialog-close" type="button" aria-label="Cerrar" onClick={onClose}>×</button>
        <div className="dialog-heading">
          <span className="portal-icon" aria-hidden="true">{portal.icon}</span>
          <div><small>{portal.label}</small><h2 id="dialog-title">{portal.name}</h2></div>
        </div>
        <p className="dialog-intro">{portal.intro}</p>
        <div className="dashboard-stats">
          {portal.stats.map(([value, label]) => (
            <div className="stat-card" key={label}><b>{value}</b><span>{label}</span></div>
          ))}
        </div>
        <h3 className="dashboard-title">Actividad reciente</h3>
        <div className="dashboard-list">
          {portal.rows.map(([title, detail, status]) => (
            <div className="dashboard-row" key={title}>
              <div><b>{title}</b><br /><span>{detail}</span></div>
              <i className="row-tag">{status}</i>
            </div>
          ))}
        </div>
        <div className="dialog-actions">
          <button className="button button-green" type="button" onClick={onAction}>
            {portal.action} <span aria-hidden="true">↗</span>
          </button>
          <button className="button button-outline" type="button" onClick={onAction}>Ver calendario</button>
        </div>
        <p className="dialog-disclaimer">
          Vista demostrativa con información ficticia. Este prototipo no gestiona datos personales, citas ni información médica.
        </p>
      </div>
    </dialog>
  );
}

function TopicDialog({ topic, dialogRef, onClose }) {
  if (!topic) return <dialog className="topic-dialog" ref={dialogRef} />;

  return (
    <dialog
      className="topic-dialog"
      ref={dialogRef}
      aria-labelledby="topic-dialog-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onClose={onClose}
      onCancel={onClose}
    >
      <div className="topic-dialog-content">
        <button className="topic-dialog-close" type="button" aria-label="Cerrar información" onClick={onClose}>×</button>
        <div className="topic-dialog-heading">
          <span className="topic-dialog-symbol" aria-hidden="true">✦</span>
          <div>
            <p className="topic-dialog-category">{topic.category}</p>
            <h2 id="topic-dialog-title">{topic.title}</h2>
          </div>
        </div>
        <p className="topic-dialog-intro">{topic.intro}</p>
        <ul className="topic-dialog-points">
          {topic.points.map((point) => <li key={point}>{point}</li>)}
        </ul>
        <div className="topic-dialog-actions">
          <a className="button button-green" href={topic.href} onClick={onClose}>Explorar soluciones <span aria-hidden="true">↗</span></a>
          <span>Desliza la escena y selecciona otro tema</span>
        </div>
      </div>
    </dialog>
  );
}

export default function App() {
  const [selectedPortal, setSelectedPortal] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState({});
  const [contactVisible, setContactVisible] = useState(false);
  const dialogRef = useRef(null);
  const topicDialogRef = useRef(null);
  const cartDialogRef = useRef(null);
  const toastTimer = useRef(null);
  const cartCount = Object.values(cartItems).reduce((total, quantity) => total + quantity, 0);
  const cartLines = products
    .filter((product) => cartItems[product.id] > 0)
    .map((product) => ({ product, quantity: cartItems[product.id] }));

  useEffect(() => {
    if (selectedPortal && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [selectedPortal]);

  useEffect(() => {
    if (selectedTopic && topicDialogRef.current && !topicDialogRef.current.open) {
      topicDialogRef.current.showModal();
    }
  }, [selectedTopic]);

  useEffect(() => {
    if (cartOpen && cartDialogRef.current && !cartDialogRef.current.open) {
      cartDialogRef.current.showModal();
    }
  }, [cartOpen]);

  useEffect(() => {
    const contactSection = document.querySelector("#contacto");
    if (!contactSection) return;

    const observer = new IntersectionObserver(([entry]) => {
      setContactVisible(entry.isIntersecting);
    });
    observer.observe(contactSection);

    return () => observer.disconnect();
  }, []);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  function closePortal() {
    if (dialogRef.current?.open) dialogRef.current.close();
    setSelectedPortal(null);
  }

  function closeTopic() {
    if (topicDialogRef.current?.open) topicDialogRef.current.close();
    setSelectedTopic(null);
  }

  function openHologramTopic(target) {
    const topicId = target.closest?.("[data-topic-id]")?.getAttribute("data-topic-id");
    const topic = hologramTopics.find((item) => item.id === topicId);
    if (topic) setSelectedTopic(topic);
  }

  function closeCart() {
    if (cartDialogRef.current?.open) cartDialogRef.current.close();
    setCartOpen(false);
  }

  function addToCart(product) {
    setCartItems((current) => ({ ...current, [product.id]: (current[product.id] ?? 0) + 1 }));
    showToast(`${product.name} agregado al carrito.`);
  }

  function addComboToCart(category) {
    const comboProducts = products.filter((product) => product.category === category);
    setCartItems((current) => comboProducts.reduce(
      (next, product) => {
        next[product.id] = (next[product.id] ?? 0) + 1;
        return next;
      },
      { ...current },
    ));
    showToast(`Combo ${category.toLowerCase()} agregado al carrito. Puedes ajustar las unidades allí.`);
  }

  function changeCartQuantity(productId, change) {
    setCartItems((current) => {
      const quantity = (current[productId] ?? 0) + change;
      if (quantity < 1) {
        return Object.fromEntries(Object.entries(current).filter(([id]) => id !== productId));
      }
      return { ...current, [productId]: quantity };
    });
  }

  function removeFromCart(productId) {
    setCartItems((current) => Object.fromEntries(Object.entries(current).filter(([id]) => id !== productId)));
  }

  async function placeCartOrder({ customer }) {
    const orderPayload = {
      customer,
      items: cartLines.map(({ product, quantity }) => ({
        id: product.id,
        quantity,
      })),
    };
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderPayload),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(result.error || "No se pudo registrar el pedido. Intenta de nuevo más tarde.");
    }
    showToast("Pedido confirmado para pago contraentrega.");
    return { orderId: result.orderId, customer, total: calculateCartPricing(cartLines).total };
  }

  function showToast(message) {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 3200);
  }

  if (window.location.pathname === "/admin" || window.location.pathname === "/admin/") {
    return <AdminDashboard />;
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Inyectando Salud, inicio">
          <img className="brand-emblem" src={publicAsset("images/brand/hologram.png")} alt="" aria-hidden="true" />
          <img className="brand-wordmark" src={publicAsset("images/brand/wordmark.png")} alt="INYECTANDO SALUD" width="852" height="67" />
          <span className="brand-registered" aria-hidden="true">®</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
        <nav className={`main-nav${menuOpen ? " is-open" : ""}`} id="main-nav" aria-label="Navegación principal">
          {[
            ["Inicio", "#inicio"],
            ["Soluciones HSEQ", "#soluciones-hseq"],
            ["Soluciones RRHH", "#soluciones-rrhh"],
            ["Servicios", "#soluciones"],
            ["Empresas", "#empresas"],
            ["Portal privado", "#portales"],
            ["Conocimiento", "#conocimiento"],
            ["Contacto", "#contacto"],
          ].map(([label, href]) => (
            <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <SocialLinks className="header-social-links-menu" onNavigate={() => setMenuOpen(false)} />
        </nav>
        <div className="header-actions">
          <a className="header-people-link" href="#acceso-colaboradores">Colaboradores</a>
          <SocialLinks className="header-social-links-desktop" />
          <button
            className="cart-trigger"
            type="button"
            aria-label={`Abrir carrito, ${cartCount} ${cartCount === 1 ? "producto" : "productos"}`}
            onClick={() => setCartOpen(true)}
          >
            <CartIcon />
            {cartCount > 0 && <span className="cart-count" aria-hidden="true">{cartCount}</span>}
          </button>
        </div>
      </header>

      <main id="app">
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <Eyebrow>SERVICIOS DE SALUD Y SEGURIDAD OCUPACIONAL</Eyebrow>
            <h1 className="hero-title">
              <span className="hero-title-line">BIENESTAR</span>
              <span
                className="hero-title-line hero-title-photo"
                style={{ "--hero-title-photo": `url("${rrhhTeamPhoto}")` }}
              >
                CORPORATIVO
              </span>
            </h1>
            <p className="hero-lead">Inyectando salud, un aplicativo perfecto para automatizar las tareas.</p>
            <p className="hero-description">Más agilidad en la vinculación, mayor productividad y menos pérdidas para tu operación.</p>
            <div className="hero-actions">
              <a className="button button-green" href="#contacto"><span aria-hidden="true">✧</span> Solicitar propuesta <span aria-hidden="true">→</span></a>
              <a className="button button-outline hero-secondary-action" href="#soluciones"><span aria-hidden="true">◈</span> Ver soluciones</a>
            </div>
            <ul className="hero-icon-legend" aria-label="Significado de los iconos de la portada">
              <li><span aria-hidden="true">◎</span>Salud visual</li>
              <li><span aria-hidden="true">♙</span>Colaboradores</li>
              <li><span aria-hidden="true">♡</span>Bienestar</li>
            </ul>
          </div>
          <div className="hero-visual">
            <div
              className="hero-scene-container"
              onClick={(event) => openHologramTopic(event.target)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  openHologramTopic(event.target);
                }
              }}
              dangerouslySetInnerHTML={{ __html: heroScene }}
            />
            <div className="hero-logo-orb" aria-hidden="true">
              <img className="hero-logo-image" src={publicAsset("images/brand/hologram.png")} alt="" />
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Beneficios de INYECTANDO SALUD">
          <div><span className="strip-symbol" aria-hidden="true">◇</span><span>Experiencia y respaldo<br />profesional</span></div>
          <div><span className="strip-symbol" aria-hidden="true">◎</span><span>Programas a la medida<br />de tu organización</span></div>
          <div><span className="strip-symbol" aria-hidden="true">▥</span><span>Resultados medibles<br />en bienestar y prevención</span></div>
          <div><span className="strip-symbol" aria-hidden="true">⌁</span><span>Aliado estratégico para<br />RRHH · SG-SST · HSEQ</span></div>
        </section>

        <section className="audience-overview section-wrap" aria-label="Propuesta de valor">
          <div className="audience-overview-copy">
            <Eyebrow>SISTEMA DE PREVENCIÓN Y CUIDADO DE LA SALUD</Eyebrow>
            <p>La propuesta evoluciona de jornadas puntuales hacia un aliado de bienestar continuo: diagnóstico de necesidades, experiencias para los colaboradores, acceso a servicios y seguimiento con indicadores útiles para la empresa.</p>
          </div>
          <div className="audience-grid">
            {audienceCards.map((item, index) => <InformationCard item={item} index={index} key={item.title} />)}
          </div>
        </section>

        <section className="content-section section-wrap" id="soluciones-hseq">
          <SectionHeading
            eyebrow="SOLUCIONES HSEQ"
            title="Bienestar que acompaña"
            highlight="la gestión preventiva."
            description="Un complemento operativo para facilitar la planeación y participación; no reemplaza el SG-SST ni las obligaciones legales."
          />
          <div className="information-grid">
            {hseqPillars.map((item, index) => <InformationCard item={item} index={index} key={item.title} />)}
          </div>
          <ul className="detail-list">
            <li>Campañas de hábitos saludables, cuidado visual y pausas de bienestar.</li>
            <li>Reportes de cobertura, satisfacción, participación y oportunidades de mejora.</li>
            <li>Coordinación documental: alcance, responsables, cronograma, soportes y evaluación.</li>
          </ul>
        </section>

        <section className="content-section section-wrap" id="soluciones-rrhh">
          <SectionHeading
            eyebrow="SOLUCIONES RRHH"
            title="Bienestar como parte"
            highlight="de la experiencia laboral."
            description="Convierte beneficios y campañas internas en experiencias cercanas que refuerzan la cultura organizacional."
          />
          <div className="information-grid">
            {hrPillars.map((item, index) => <InformationCard item={item} index={index} key={item.title} />)}
          </div>
          <ul className="detail-list">
            <li>Campañas organizadas según fechas y necesidades de los equipos.</li>
            <li>Beneficios voluntarios para colaboradores y, cuando aplique, sus familias.</li>
            <li>Encuestas de satisfacción y recomendaciones sin exponer datos personales.</li>
          </ul>
        </section>

        <section className="solutions-section section-wrap" id="soluciones">
          <SectionHeading
            eyebrow="SERVICIOS"
            title="Un portafolio para"
            highlight="cuidar cada dimensión."
            description="La disponibilidad, habilitación y alcance de cada servicio deben validarse antes de ofrecerlo."
          />
          <div className="service-grid">
            {services.map((service, index) => <ServiceCard service={service} index={index} key={service.title} />)}
          </div>
          <div className="experience-panel">
            <div className="experience-heading">
              <Eyebrow>EXPERIENCIA DESTACADA</Eyebrow>
              <h3>Una jornada que sí se siente</h3>
              <p>Integra salud visual, bienestar y educación en una experiencia organizada para el colaborador.</p>
            </div>
            <div className="experience-grid">
              {serviceJourney.map((item, index) => <InformationCard item={{ ...item, label: `0${index + 1}` }} index={index} key={item.title} />)}
            </div>
          </div>
        </section>

        <section className="products-section" id="productos">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="CUIDADO PERSONAL"
              title="Descubre tu rutina"
              highlight="de bienestar."
              description="Productos para el cuidado capilar y facial, con ingredientes y presentaciones para acompañarte cada día."
            />
            <div className="combo-offers" aria-label="Combos con precio especial">
              <article className="combo-offer combo-offer-with-image">
                <img
                  className="combo-offer-image"
                  src={publicAsset("images/products/facial-combo.jpeg")}
                  alt="Los cinco productos faciales: sérum de aloe vera, contorno de ojos, tónico de arroz, protector solar y mascarilla de arcilla blanca."
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <span className="combo-offer-label">FACIAL · 5 PRODUCTOS</span>
                  <h3>Combo facial</h3>
                  <p>Una unidad de cada producto facial.</p>
                  <small>Ahorras {formatPrice(5 * PRODUCT_UNIT_PRICE - FACIAL_COMBO_PRICE)} frente al precio individual.</small>
                  <button className="product-add-button combo-add-button" type="button" onClick={() => addComboToCart("Facial")}>
                    <span aria-hidden="true">+</span> Agregar combo
                  </button>
                </div>
                <strong>{formatPrice(FACIAL_COMBO_PRICE)}</strong>
              </article>
              <article className="combo-offer combo-offer-with-image">
                <img
                  className="combo-offer-image"
                  src={publicAsset("images/products/hair-care-combo.jpeg")}
                  alt="Shampoo de crecimiento y mascarilla capilar representativos del combo."
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <span className="combo-offer-label">CAPILAR · 3 UNIDADES</span>
                  <h3>Combo capilar</h3>
                  <p>Combina shampoo, mascarilla y tónico como prefieras.</p>
                  <small>Ahorras {formatPrice(3 * PRODUCT_UNIT_PRICE - HAIR_COMBO_PRICE)} frente al precio individual.</small>
                  <button className="product-add-button combo-add-button" type="button" onClick={() => addComboToCart("Capilar")}>
                    <span aria-hidden="true">+</span> Agregar combo
                  </button>
                </div>
                <strong>{formatPrice(HAIR_COMBO_PRICE)}</strong>
              </article>
            </div>
            <div className="products-grid">
              {products.map((product) => <ProductCard key={product.id} product={product} onAdd={addToCart} />)}
            </div>
          </div>
        </section>

        <section className="content-section section-wrap" id="empresas">
          <SectionHeading
            eyebrow="EMPRESAS"
            title="Un modelo de bienestar"
            highlight="hecho para sostenerse."
            description="Combina programas empresariales, jornadas, beneficios voluntarios y venta de productos, de acuerdo con el alcance acordado."
          />
          <div className="information-grid">
            {businessModels.map((item, index) => <InformationCard item={item} index={index} key={item.title} />)}
          </div>
          <div className="operation-block">
            <div>
              <Eyebrow>OPERACIÓN</Eyebrow>
              <h3>Un proceso repetible y profesional</h3>
            </div>
            <div className="information-grid operation-grid">
              {operationPhases.map((item, index) => <InformationCard item={item} index={index} key={item.title} />)}
            </div>
            <p className="operation-note">Cada servicio requiere una ficha técnica con objetivo, población, exclusiones, duración, recursos, responsable, contraindicaciones, manejo de incidentes y evidencia.</p>
          </div>
          <div className="roadmap-block">
            <div>
              <Eyebrow>RUTA DE IMPLEMENTACIÓN · 90 DÍAS</Eyebrow>
              <h3>Primero validar, después digitalizar y escalar.</h3>
            </div>
            <div className="information-grid roadmap-grid">
              {growthPhases.map((item, index) => <InformationCard item={item} index={index} key={item.title} />)}
            </div>
            <p className="operation-note">Meta de salida: una oferta clara, una operación documentada, casos piloto medibles y un proceso comercial repetible.</p>
          </div>
        </section>

        <section className="platform-section" id="plataforma">
          <div className="platform-inner section-wrap">
            <div className="platform-copy">
              <Eyebrow light>PLATAFORMA DIGITAL</Eyebrow>
              <h2>Un centro de gestión,<br />no solo un <span>catálogo.</span></h2>
              <p>Una herramienta para resolver tareas de HSEQ, RRHH y colaboradores, y convertirlas en relaciones recurrentes.</p>
              <a className="button button-lime" href="#portales">Explorar los portales <span aria-hidden="true">↗</span></a>
            </div>
            <div className="journey">
              <div className="journey-line" />
              {journeys.map((step) => (
                <article className="journey-step" key={step.label}>
                  <span className="journey-icon" aria-hidden="true">{step.icon}</span>
                  <div><small>{step.label}</small><h3>{step.title}</h3><p>{step.description}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="portals-section section-wrap" id="portales">
          <SectionHeading
            eyebrow="UN ESPACIO PARA CADA EQUIPO"
            title="El bienestar,"
            highlight="desde tu lugar."
            description="Elige tu portal para descubrir una experiencia hecha a tu medida."
          />
          <div className="portal-grid">
            {portals.map((portal) => (
              <button
                className={`portal-card ${portal.className}`}
                type="button"
                id={portal.id === "colaboradores" ? "acceso-colaboradores" : undefined}
                key={portal.id}
                onClick={() => setSelectedPortal(portalData[portal.id])}
              >
                <span className="portal-icon" aria-hidden="true">{portal.icon}</span>
                <span className="portal-arrow" aria-hidden="true">↗</span>
                <small>{portal.label}</small>
                <strong>{portal.title}</strong>
                <span>{portal.description}</span>
                <b className="portal-open">Entrar al portal <i aria-hidden="true">→</i></b>
              </button>
            ))}
          </div>
          <p className="prototype-note"><span aria-hidden="true">ⓘ</span> Los portales están en modo demostración. La información presentada es ilustrativa.</p>
          <div className="portal-capabilities">
            <h3>Qué podrá resolver cada portal</h3>
            <div className="information-grid">
              {portalCapabilities.map((item, index) => <InformationCard item={item} index={index} key={item.title} />)}
            </div>
            <ul className="detail-list">
              <li>Agenda y reservas por sede, jornada, horario y cupos disponibles.</li>
              <li>Biblioteca de fichas, protocolos, informes, certificados y evidencias autorizadas.</li>
              <li>Catálogo y tienda, cotizaciones, pedidos y seguimiento.</li>
            </ul>
          </div>
          <div className="metrics-block">
            <div>
              <Eyebrow>INDICADORES</Eyebrow>
              <h3>Medir actividad y experiencia con responsabilidad.</h3>
              <p>No se prometen resultados clínicos o productivos que no hayan sido demostrados.</p>
            </div>
            <div className="information-grid metrics-grid">
              {indicators.map((item, index) => <InformationCard item={item} index={index} key={item.title} />)}
            </div>
          </div>
          <aside className="compliance-panel">
            <Eyebrow>CONFIANZA Y CUMPLIMIENTO</Eyebrow>
            <h3>La credibilidad también es parte del servicio.</h3>
            <ul className="detail-list">
              <li>Separar bienestar y promoción de la salud de evaluaciones médicas ocupacionales y otras actividades reservadas a prestadores habilitados.</li>
              <li>Verificar habilitaciones, títulos, competencias, permisos y alcance antes de ofrecer cada servicio.</li>
              <li>Definir consentimiento informado, privacidad, tratamiento de datos sensibles y canales para solicitudes.</li>
              <li>Entregar reportes agregados; no compartir diagnósticos ni datos clínicos individuales sin base legal y autorización aplicable.</li>
              <li>Revisar contratos, pólizas, afiliaciones y soportes del personal, además de protocolos de bioseguridad, incidentes, quejas y residuos cuando corresponda.</li>
            </ul>
            <p>La plataforma deberá aplicar permisos por rol, autenticación segura, registro de accesos y minimización de datos.</p>
          </aside>
        </section>

        <section className="content-section section-wrap" id="conocimiento">
          <SectionHeading
            eyebrow="CONOCIMIENTO"
            title="Información para"
            highlight="cuidarnos mejor."
            description="Artículos, guías, preguntas frecuentes y contenidos de autocuidado para acompañar las campañas y experiencias."
          />
          <div className="information-grid knowledge-grid">
            {knowledgeTopics.map((item, index) => <InformationCard item={item} index={index} key={item.title} />)}
          </div>
          <p className="prototype-note">El contenido es informativo y no sustituye la valoración ni las recomendaciones de profesionales competentes.</p>
        </section>

        <section className="about-section section-wrap" id="nosotros">
          <div className="about-mark">
            <img className="about-logo" src={publicAsset("images/brand/logo.png")} alt="Emblema de INYECTANDO SALUD" width="820" height="647" />
            <b>BIENESTAR<br />CON PROPÓSITO</b>
          </div>
          <div className="about-copy">
            <Eyebrow>PREVENCIÓN · BIENESTAR · EXPERIENCIA · CONFIANZA</Eyebrow>
            <h2>Que cuidar a las personas<br /><span>sea parte de cada empresa.</span></h2>
            <p>Un aliado estratégico para HSEQ y RRHH: cercano para el colaborador, organizado para la empresa y medible para la dirección.</p>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contacto" aria-labelledby="contact-title">
          <div className="contact-intro">
            <Eyebrow>CONTACTO</Eyebrow>
            <h2 id="contact-title">Hablemos de bienestar<br /><span>para tu organización.</span></h2>
            <p>Cuéntanos qué necesita tu equipo. Revisaremos tu mensaje y conversaremos sobre las opciones adecuadas para tu organización.</p>
            <div className="contact-channel">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>
              <div>
                <span>CANAL DIRECTO</span>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </div>
            </div>
            <SocialLinks className="contact-social-links" />
          </div>
          <div className="contact-form-panel">
            <div className="contact-form-heading">
              <span className="contact-form-indicator" aria-hidden="true" />
              <span>FORMULARIO DE CONTACTO</span>
            </div>
            <form
              className="contact-form"
              onSubmit={(event) => {
                event.preventDefault();
                const formData = new FormData(event.currentTarget);
                const getValue = (name) => String(formData.get(name) ?? "").trim();
                const fullName = getValue("name");
                const email = getValue("email");
                const organization = getValue("organization");
                const interest = getValue("interest");
                const message = getValue("message");
                const subject = `Consulta web de ${fullName}`;
                const body = [
                  `Nombre: ${fullName}`,
                  `Correo: ${email}`,
                  `Organización: ${organization || "No indicada"}`,
                  `Tema: ${interest}`,
                  "",
                  "Mensaje:",
                  message,
                ].join("\n");

                window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
              }}
            >
              <label className="contact-field">
                <span>Nombre</span>
                <input autoComplete="name" name="name" placeholder="Tu nombre" required />
              </label>
              <label className="contact-field">
                <span>Correo electrónico</span>
                <input autoComplete="email" name="email" type="email" placeholder="nombre@empresa.com" required />
              </label>
              <label className="contact-field">
                <span>Organización <span className="contact-optional">(opcional)</span></span>
                <input autoComplete="organization" name="organization" placeholder="Nombre de tu empresa" />
              </label>
              <label className="contact-field">
                <span>¿Qué te interesa?</span>
                <select name="interest" defaultValue="" required>
                  <option value="" disabled>Selecciona un tema</option>
                  <option>Soluciones HSEQ</option>
                  <option>Soluciones para RRHH</option>
                  <option>Bienestar para equipos</option>
                  <option>Productos</option>
                  <option>Otro tema</option>
                </select>
              </label>
              <label className="contact-field contact-field-message">
                <span>Cuéntanos un poco más</span>
                <textarea name="message" placeholder="¿Qué necesita tu equipo?" rows="4" required />
              </label>
              <div className="contact-form-footer">
                <p>Se abrirá tu aplicación de correo para que revises y envíes el mensaje.</p>
                <button className="contact-submit" type="submit">
                  <span>Preparar correo</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 12h15m-6-6 6 6-6 6" />
                  </svg>
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main section-wrap">
          <a className="brand brand-footer" href="#inicio">
            <img className="brand-wordmark" src={publicAsset("images/brand/wordmark.png")} alt="INYECTANDO SALUD" width="852" height="67" />
          </a>
        </div>
        <div className="footer-bottom section-wrap">
          <span>© 2026 INYECTANDO SALUD · Todos los derechos reservados</span>
          <a className="footer-admin-link" href="./cookies.html">Política de cookies</a>
          <a className="footer-admin-link" href="/admin">Administración</a>
        </div>
        <p className="legal-note section-wrap">
          Los servicios de bienestar aquí descritos son complementarios y no sustituyen evaluaciones médicas ocupacionales ni otras actividades reguladas del SG-SST. La prestación de cada servicio está sujeta a la verificación de habilitaciones, competencias profesionales y requisitos aplicables.
        </p>
      </footer>

      <a
        className={`button floating-whatsapp${contactVisible ? " is-hidden" : ""}`}
        href={WHATSAPP_PROPOSAL_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Solicitar propuesta por WhatsApp"
        title="Solicitar propuesta por WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3.5 20l1.2-4.4a8.2 8.2 0 1 1 15.5-3.9Z" />
          <path d="M9 8.4c.2-.4.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.5c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4-.1.6.5.9 1.3 1.7 2.2 2.2.2.1.4.1.6-.1l.7-.7c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5 0 .3-.2.8-.5 1.1-.4.4-1 .6-1.6.5-1.1-.2-2.2-.7-3.2-1.5-.9-.7-1.6-1.7-2.1-2.7-.5-1-.5-2-.1-2.6Z" />
        </svg>
      </a>

      <PortalDialog
        portal={selectedPortal}
        dialogRef={dialogRef}
        onClose={closePortal}
        onAction={() => showToast("Esta función estará disponible próximamente en la plataforma.")}
      />
      <TopicDialog topic={selectedTopic} dialogRef={topicDialogRef} onClose={closeTopic} />
      <CartDialog
        active={cartOpen}
        items={cartLines}
        dialogRef={cartDialogRef}
        onClose={closeCart}
        onChangeQuantity={changeCartQuantity}
        onRemove={removeFromCart}
        onPlaceOrder={placeCartOrder}
        onOrderCompleted={() => setCartItems({})}
      />
      <div className={`toast${toast ? " is-visible" : ""}`} role="status" aria-live="polite">{toast}</div>
    </>
  );
}
