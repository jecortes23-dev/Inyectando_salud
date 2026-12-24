const portalData = {
  hseq: {
    name: "Portal HSEQ",
    label: "SEGURIDAD, SALUD Y PREVENCIÓN",
    icon: "⌂",
    intro: "Organiza las actividades complementarias de bienestar de tu empresa y consulta su avance desde un solo lugar.",
    stats: [["04", "Jornadas programadas"], ["86%", "Participación del equipo"], ["4.8", "Satisfacción promedio"]],
    rows: [["Jornada de salud visual", "18 de enero · 9:00 a. m.", "Programada"], ["Pausa activa y relajación", "24 de enero · 2:00 p. m.", "Inscripciones abiertas"], ["Cierre de bienestar anual", "Informe disponible", "Completada"]],
    action: "Programar una jornada",
  },
  rrhh: {
    name: "Portal Recursos Humanos",
    label: "TALENTO HUMANO Y EXPERIENCIA",
    icon: "✳",
    intro: "Activa beneficios, impulsa campañas y acompaña la experiencia de bienestar de tus colaboradores.",
    stats: [["06", "Beneficios activos"], ["124", "Personas inscritas"], ["92%", "Satisfacción"]],
    rows: [["Semana de bienestar", "Inscripciones hasta el 20 de enero", "Activa"], ["Pausa de cuidado visual", "Disponible para todo el equipo", "Nueva"], ["Encuesta de experiencia", "Cierre: 30 de enero", "En curso"]],
    action: "Crear una campaña",
  },
  colaboradores: {
    name: "Portal Colaboradores",
    label: "TUS BENEFICIOS, A UN CLIC",
    icon: "♡",
    intro: "Descubre las actividades disponibles, reserva tu espacio y encuentra tus beneficios de bienestar.",
    stats: [["03", "Beneficios disponibles"], ["01", "Próxima cita"], ["2.400", "Puntos de bienestar"]],
    rows: [["Orientación de salud visual", "18 de enero · 10:30 a. m.", "Tu próxima cita"], ["Masaje de relajación", "Reserva tu horario", "Cupos disponibles"], ["Productos de cuidado capilar", "Beneficio especial para ti", "Ver beneficio"]],
    action: "Reservar un servicio",
  },
  admin: {
    name: "Portal INYECTANDO SALUD",
    label: "GESTIÓN DE OPERACIONES",
    icon: "◈",
    intro: "Una vista general para organizar clientes, profesionales, servicios y jornadas de bienestar.",
    stats: [["12", "Empresas activas"], ["08", "Profesionales"], ["27", "Servicios este mes"]],
    rows: [["Grupo Horizonte", "Jornada visual · 18 de enero", "Confirmada"], ["Conecta Logística", "Programa bienestar · 24 de enero", "En preparación"], ["Profesionales", "Disponibilidad para enero", "Actualizada"]],
    action: "Registrar una empresa",
  },
};

const dialog = document.querySelector("#portal-dialog");
const portalContent = document.querySelector("#portal-content");
const toast = document.querySelector("#toast");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

function renderPortal(portalId) {
  const portal = portalData[portalId];
  if (!portal) return;

  portalContent.innerHTML = `
    <div class="dialog-heading">
      <span class="portal-icon">${portal.icon}</span>
      <div><small>${portal.label}</small><h2 id="dialog-title">${portal.name}</h2></div>
    </div>
    <p class="dialog-intro">${portal.intro}</p>
    <div class="dashboard-stats">${portal.stats.map(([value, label]) => `<div class="stat-card"><b>${value}</b><span>${label}</span></div>`).join("")}</div>
    <h3 class="dashboard-title">Actividad reciente</h3>
    <div class="dashboard-list">${portal.rows.map(([title, detail, status]) => `<div class="dashboard-row"><div><b>${title}</b><br><span>${detail}</span></div><i class="row-tag">${status}</i></div>`).join("")}</div>
    <div class="dialog-actions"><button class="button button-green" type="button" data-demo-action>${portal.action} <span aria-hidden="true">↗</span></button><button class="button button-outline" type="button" data-demo-action>Ver calendario</button></div>
    <p class="dialog-disclaimer">Vista demostrativa con información ficticia. Este prototipo no gestiona datos personales, citas ni información médica.</p>
  `;
  dialog.showModal();
}

document.querySelectorAll("[data-portal]").forEach((button) => {
  button.addEventListener("click", () => renderPortal(button.dataset.portal));
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
  if (event.target.closest(".dialog-close")) dialog.close();
  if (event.target.closest("[data-demo-action]")) {
    showToast("Esta función estará disponible próximamente en la plataforma.");
  }
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  mainNav.classList.toggle("is-open", !isOpen);
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    mainNav.classList.remove("is-open");
  });
});
