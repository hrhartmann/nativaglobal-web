/* ============================================================
   Nativa Global — interactive behaviors
   Plain vanilla JS. No framework, no build step.
   Each behavior is isolated in its own init function so the
   structure (HTML) and styling (CSS) stay fully decoupled.
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  initHeaderScroll();
  initHeroSlideshow();
  initSideRail();
  initLangToggle();
  initSectorTabs();   // Experiencia
  initServiceCycle(); // Servicios
  initContactForm();  // Contacto
});

/* ------------------------------------------------------------
   Header — shrink + solidify once the page is scrolled.
   ------------------------------------------------------------ */
function initHeaderScroll() {
  const header = document.querySelector(".ng-header");
  if (!header) return;
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 30);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ------------------------------------------------------------
   Hero — auto-rotating slideshow of Chilean landscapes.
   The slide copy (region + coordinates) lives here as data;
   the markup only provides the slots that get updated.
   ------------------------------------------------------------ */
const HERO_SLIDES = [
  { region: "Torres del Paine · Magallanes",    coord: "S 50° 56′ · W 73° 24′" },
  { region: "Desierto de Atacama · Antofagasta", coord: "S 23° 38′ · W 68° 14′" },
  { region: "Bosque valdiviano · Los Ríos",      coord: "S 39° 50′ · W 73° 12′" },
];
const HERO_INTERVAL_MS = 6000;

function initHeroSlideshow() {
  const hero = document.querySelector(".ng-hero");
  if (!hero) return;

  const bgImgs   = hero.querySelectorAll(".ng-hero-bg-img");
  const dots     = hero.querySelectorAll(".slide-dot");
  const sideEl   = hero.querySelector(".ng-hero-side");
  const regionEl = hero.querySelector("[data-hero-region]");
  const countEl  = hero.querySelector("[data-hero-counter]");
  const total    = HERO_SLIDES.length;

  let current = 0;
  let timer = null;

  const pad = (n) => String(n).padStart(2, "0");

  function show(index) {
    current = (index + total) % total;
    const slide = HERO_SLIDES[current];
    bgImgs.forEach((el, i) => el.classList.toggle("active", i === current));
    dots.forEach((el, i)   => el.classList.toggle("active", i === current));
    if (sideEl)   sideEl.textContent   = `${slide.coord}  ·  ${slide.region}`;
    if (regionEl) regionEl.textContent = slide.region;
    if (countEl)  countEl.textContent  = `${pad(current + 1)} / ${pad(total)}`;
  }

  function autoplay() {
    clearInterval(timer);
    timer = setInterval(() => show(current + 1), HERO_INTERVAL_MS);
  }

  dots.forEach((dot, i) => dot.addEventListener("click", () => { show(i); autoplay(); }));

  show(0);
  autoplay();
}

/* ------------------------------------------------------------
   Side rail — floating contact / back-to-top, revealed once
   the user has scrolled past the hero.
   ------------------------------------------------------------ */
function initSideRail() {
  const rail = document.querySelector(".ng-side-rail");
  if (!rail) return;

  const onScroll = () => rail.classList.toggle("visible", window.scrollY > 600);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const toTop = rail.querySelector(".scrolltop");
  if (toTop) {
    toTop.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* ------------------------------------------------------------
   Language pill — ES / EN visual toggle.
   ------------------------------------------------------------ */
function initLangToggle() {
  const el = document.querySelector(".ng-lang");
  if (!el) return;
  el.addEventListener("click", () => {
    const isEn = el.classList.toggle("is-en");
    el.innerHTML = isEn ? "ES · <b>EN</b>" : "<b>ES</b> · EN";
  });
}

/* ------------------------------------------------------------
   Experiencia — sector tabs. Every sector panel is rendered;
   only the active one is shown (toggled via the `.active` class).
   The active tab paints itself in its sector colour.
   ------------------------------------------------------------ */
function initSectorTabs() {
  const tabs = document.querySelectorAll(".ng-sector-tab");
  const panels = document.querySelectorAll(".ng-sector-panel");
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = tab.dataset.sector;
      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle("active", on);
        t.style.color = on ? t.dataset.color : "";
        t.style.borderColor = on ? t.dataset.color : "";
      });
      panels.forEach((p) => p.classList.toggle("active", p.dataset.sector === id));
    });
  });
}

/* ------------------------------------------------------------
   Contacto — form submit shows the success banner (no backend).
   Native HTML validation handles required fields.
   ------------------------------------------------------------ */
function initContactForm() {
  const form = document.querySelector(".ng-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const success = form.querySelector(".ng-form-success");
    if (success) success.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
    form.reset();
  });
}

/* ------------------------------------------------------------
   Servicios — ciclo de 6 áreas (reloj interactivo).
   El diagrama (SVG con segmentos anulares) se construye aquí; el
   panel de detalle y las tarjetas del listado se sincronizan al
   pasar el cursor / tocar una de las seis áreas.
   ------------------------------------------------------------ */
const SVC_ICONS = {
  search:    '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  alert:     '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  leaf:      '<path d="M11 20A7 7 0 0 1 4 13c0-7 8-9 16-9 0 9-2 16-9 16"/><path d="M2 22c5-3 6-7 9-13"/>',
  file:      '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v6h6"/><path d="M9 13h6"/><path d="M9 17h6"/>',
  clipboard: '<rect x="8" y="3" width="8" height="4" rx="1"/><path d="M16 5h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2"/><path d="m9 13 2 2 4-4"/>',
  activity:  '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  check:     '<path d="M20 6 9 17l-5-5"/>',
};

const SVC_AREAS = [
  { n: "01", key: "prefactibilidad", title: "Análisis de prefactibilidad", stage: "Antes del proyecto", icon: "search", color: "#45792B",
    desc: "Lo que viene previo al proyecto: evaluamos si el emplazamiento es viable ambiental y socialmente antes de comprometer la inversión.",
    services: ["Factibilidad ambiental", "Factibilidad social", "Análisis de prefactibilidad"] },
  { n: "02", key: "riesgos", title: "Evaluación de riesgos", stage: "Antes del proyecto", icon: "alert", color: "#5E7E2C",
    desc: "Identificación temprana de contingencias y pasivos. Revisión legal, ambiental y social del activo o terreno antes de adquirir o construir.",
    services: ["Due diligence ambiental", "Due diligence social", "Evaluación de riesgos"] },
  { n: "03", key: "caracterizacion", title: "Caracterización ambiental", stage: "Antes del proyecto", icon: "leaf", color: "#336600",
    desc: "Diagnóstico del estado base del territorio y sus componentes. La fotografía técnica sobre la que se construye toda la evaluación posterior.",
    services: ["Diagnóstico ambiental", "Daño ambiental", "Líneas base"] },
  { n: "04", key: "tramitacion", title: "Tramitación ambiental", stage: "Ingreso al SEIA", icon: "file", color: "#BE6B3A",
    desc: "Ingreso y defensa del proyecto ante el Sistema de Evaluación de Impacto Ambiental, desde la consulta de pertinencia hasta la RCA.",
    services: ["Consulta de pertinencia", "Declaración de Impacto Ambiental (DIA)", "Estudio de Impacto Ambiental (EIA)"] },
  { n: "05", key: "permisos", title: "Permisos ambientales y sectoriales", stage: "Habilitación", icon: "clipboard", color: "#A0641E",
    desc: "Obtención y coordinación de todos los permisos necesarios para construir y operar, con un plan maestro que ordena plazos y dependencias.",
    services: ["Plan maestro de permisos", "Autorizaciones sanitarias", "Informes Favorables para la Construcción (IFC)", "Calificación técnica"] },
  { n: "06", key: "seguimiento", title: "Seguimiento ambiental", stage: "Operación", icon: "activity", color: "#4F6228",
    desc: "La RCA viva: aseguramos el cumplimiento durante toda la operación, con reportería regulatoria y gestión integral del compromiso ambiental.",
    services: ["Cumplimiento de la RCA", "Implementación SIGA", "Gestión y declaración de residuos"] },
];

function svcIcon(name, size) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${SVC_ICONS[name]}</svg>`;
}

function initServiceCycle() {
  const wrap = document.querySelector(".ng-clock-wrap");
  if (!wrap) return;

  const clock = wrap.querySelector(".ng-clock");
  const panel = wrap.querySelector(".ng-clock-panel");
  const cards = Array.from(document.querySelectorAll(".ng-area-card"));

  // ---- geometry (clockwise from 12 o'clock) ----
  const cx = 300, cy = 300, ri = 150, ro = 288, gap = 3.5;
  const rad = (deg) => (deg * Math.PI) / 180;
  const polar = (r, deg) => [cx + r * Math.sin(rad(deg)), cy - r * Math.cos(rad(deg))];
  const annular = (r0, r1, a0, a1) => {
    const [x1, y1] = polar(r1, a0);
    const [x2, y2] = polar(r1, a1);
    const [x3, y3] = polar(r0, a1);
    const [x4, y4] = polar(r0, a0);
    const large = a1 - a0 > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${r1} ${r1} 0 ${large} 1 ${x2} ${y2} L ${x3} ${y3} A ${r0} ${r0} 0 ${large} 0 ${x4} ${y4} Z`;
  };
  const flowArrow = (seamDeg) => {
    const [px, py] = polar((ri + ro) / 2, seamDeg);
    const a = rad(seamDeg);
    const tx = Math.cos(a), ty = Math.sin(a);
    const nx = -Math.sin(a), ny = Math.cos(a);
    const tip = [px + tx * 12, py + ty * 12];
    const b1 = [px - tx * 4 + nx * 8, py - ty * 4 + ny * 8];
    const b2 = [px - tx * 4 - nx * 8, py - ty * 4 - ny * 8];
    return `${tip[0]},${tip[1]} ${b1[0]},${b1[1]} ${b2[0]},${b2[1]}`;
  };

  // ---- build the clock once ----
  let segs = "";
  SVC_AREAS.forEach((a, i) => {
    const center = 30 + i * 60;
    const a0 = i * 60 + gap;
    const a1 = (i + 1) * 60 - gap;
    const [ix, iy] = polar((ri + ro) / 2, center);
    segs += `<g class="ng-clock-seg" data-key="${a.key}" style="cursor:pointer">
        <path class="seg-main" d="${annular(ri, ro, a0, a1)}" fill="${a.color}" style="fill-opacity:0.8;transition:fill-opacity .25s ease"/>
        <path class="seg-accent" d="${annular(ro + 4, ro + 10, a0, a1)}" fill="${a.color}" style="display:none"/>
        <g transform="translate(${ix - 23}, ${iy - 23})" style="color:#fff">${svcIcon(a.icon, 46)}</g>
      </g>`;
  });
  let arrows = "";
  for (let i = 0; i < 6; i++) arrows += `<polygon points="${flowArrow(i * 60)}" fill="var(--ng-green-dk)" opacity="0.5"/>`;
  clock.innerHTML = `<svg class="ng-clock-svg" viewBox="0 0 600 600" role="img" aria-label="Ciclo de seis áreas de servicio ambiental">
      <circle cx="${cx}" cy="${cy}" r="${ro + 10}" fill="none" stroke="var(--line-warm)" stroke-width="1"/>
      <circle cx="${cx}" cy="${cy}" r="${ri - 10}" fill="none" stroke="var(--line-warm)" stroke-width="1" stroke-dasharray="3 6"/>
      ${segs}${arrows}
    </svg>`;

  // ---- panel rendering ----
  function renderPanel(area) {
    const items = area.services
      .map((s) => `<li><span class="tick" style="color:${area.color}">${svcIcon("check", 16)}</span>${s}</li>`)
      .join("");
    const dots = SVC_AREAS
      .map((a) => `<button class="dot${a.key === area.key ? " on" : ""}" data-key="${a.key}" style="background:${a.key === area.key ? a.color : "var(--line-warm)"}" aria-label="${a.title}"></button>`)
      .join("");
    panel.style.borderColor = area.color;
    panel.innerHTML = `<div class="head">
        <div class="badge" style="background:${area.color}">${svcIcon(area.icon, 26)}</div>
        <div>
          <div class="kicker" style="color:${area.color}">Área ${area.n} · ${area.stage}</div>
          <h3>${area.title}</h3>
        </div>
      </div>
      <p>${area.desc}</p>
      <div class="svc-label">Servicios incluidos</div>
      <ul class="svc-list">${items}</ul>
      <div class="dots">${dots}</div>`;
    panel.querySelectorAll(".dot").forEach((d) => d.addEventListener("click", () => setActive(d.dataset.key)));
  }

  // ---- active-state sync ----
  let active = null;
  function setActive(key) {
    if (!key || key === active) return;
    active = key;
    const area = SVC_AREAS.find((a) => a.key === key);
    clock.querySelectorAll(".ng-clock-seg").forEach((seg) => {
      const on = seg.dataset.key === key;
      seg.querySelector(".seg-main").style.fillOpacity = on ? "1" : "0.8";
      seg.querySelector(".seg-accent").style.display = on ? "block" : "none";
    });
    cards.forEach((c) => {
      const on = c.dataset.key === key;
      c.classList.toggle("active", on);
      c.style.borderColor = on ? c.dataset.color : "";
    });
    renderPanel(area);
  }

  clock.querySelectorAll(".ng-clock-seg").forEach((seg) => {
    seg.addEventListener("mouseenter", () => setActive(seg.dataset.key));
    seg.addEventListener("click", () => setActive(seg.dataset.key));
  });
  cards.forEach((c) => c.addEventListener("mouseenter", () => setActive(c.dataset.key)));

  setActive(SVC_AREAS[0].key);
}
