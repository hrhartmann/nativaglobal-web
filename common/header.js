/* ============================================================
   Nativa Global — HEADER común (custom element)
   Plain vanilla JS, sin framework ni build step — coherente
   con scripts/main.js.

   Cada página reemplaza su <header> duplicado por:
       <ng-header active="servicios"></ng-header>

   El atributo `active` marca el enlace de navegación de la
   página actual. Si se omite, se deduce del nombre del archivo
   (index.html -> "inicio", servicios.html -> "servicios", …).
   ============================================================ */

(() => {
  const NAV = [
    { key: "inicio",      href: "index.html",       label: "Inicio" },
    { key: "nosotros",    href: "nosotros.html",    label: "Nosotros" },
    { key: "servicios",   href: "servicios.html",   label: "Servicios" },
    { key: "experiencia", href: "experiencia.html", label: "Experiencia" },
    { key: "contacto",    href: "contacto.html",    label: "Contacto" },
  ];

  // Clave activa: atributo `active`, o bien el nombre del archivo actual.
  function resolveActive(el) {
    const attr = el.getAttribute("active");
    if (attr) return attr.toLowerCase();
    const file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (file === "" || file === "index.html") return "inicio";
    return file.replace(".html", "");
  }

  class NGHeader extends HTMLElement {
    connectedCallback() {
      const active = resolveActive(this);
      const links = NAV.map(
        (n) => `<a href="${n.href}"${n.key === active ? ' class="active"' : ""}>${n.label}</a>`
      ).join("\n        ");

      // display:contents deja el wrapper <ng-header> transparente al
      // layout: el <header class="ng-header"> sticky se comporta igual
      // que cuando estaba escrito directamente en la página.
      this.style.display = "contents";
      this.innerHTML = `
  <header class="ng-header">
    <div class="ng-header-inner">

      <a class="ng-logo" href="index.html">
        <div class="ng-logo-mark">
          <svg viewBox="0 0 48 48">
            <defs>
              <linearGradient id="lgrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#569838"/>
                <stop offset="100%" stop-color="#2f5b1c"/>
              </linearGradient>
            </defs>
            <path d="M8 32 Q24 4 40 32" stroke="url(#lgrad)" stroke-width="3" fill="none" stroke-linecap="round"/>
            <path d="M14 30 Q24 14 34 30" stroke="#BE6B3A" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.9"/>
            <circle cx="24" cy="34" r="2.6" fill="#45792B"/>
          </svg>
        </div>
        <div class="ng-logo-text">
          <div class="name"><span class="nativa">Nativa</span><span class="global">Global</span></div>
          <div class="sub">Asesoría Ambiental Estratégica</div>
        </div>
      </a>

      <nav class="ng-nav">
        ${links}
      </nav>

      <div class="ng-header-right">
        // <div class="ng-lang"><b>ES</b> · EN</div>
        <a class="ng-cta-btn" href="contacto.html">
          Solicitar propuesta
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </div>

    </div>
  </header>`;
    }
  }

  customElements.define("ng-header", NGHeader);
})();
