/* ============================================================
   Nativa Global — FOOTER común (custom element)
   Plain vanilla JS, sin framework ni build step — coherente
   con scripts/main.js.

   Cada página reemplaza su <footer> duplicado por:
       <ng-footer></ng-footer>
   ============================================================ */

(() => {
  class NGFooter extends HTMLElement {
    connectedCallback() {
      // display:contents deja el wrapper transparente al layout, igual
      // que si el <footer> estuviera escrito directamente en la página.
      this.style.display = "contents";
      this.innerHTML = `
  <footer class="ng-footer">
    <div class="ng-footer-inner">
      <div class="ng-footer-grid">
        <div>
          <a class="ng-logo" href="index.html">
            <div class="ng-logo-mark">
              <svg viewBox="0 0 48 48">
                <defs>
                  <linearGradient id="lgrad-footer" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#569838"/>
                    <stop offset="100%" stop-color="#2f5b1c"/>
                  </linearGradient>
                </defs>
                <path d="M8 32 Q24 4 40 32" stroke="url(#lgrad-footer)" stroke-width="3" fill="none" stroke-linecap="round"/>
                <path d="M14 30 Q24 14 34 30" stroke="#BE6B3A" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.9"/>
                <circle cx="24" cy="34" r="2.6" fill="#45792B"/>
              </svg>
            </div>
            <div class="ng-logo-text">
              <div class="name"><span class="nativa">Nativa</span><span class="global">Global</span></div>
              <div class="sub">Asesoría Ambiental Estratégica</div>
            </div>
          </a>
          <p>Asesoría ambiental estratégica para proyectos de minería, energía, portuario, logístico e inmobiliario a lo largo de Chile. Equipo basado en Santiago, Antofagasta, Puerto Montt y Coyhaique.</p>
        </div>
        <div>
          <h4>Sitio</h4>
          <ul>
            <li><a href="index.html">Inicio</a></li>
            <li><a href="nosotros.html">Nosotros</a></li>
            <li><a href="servicios.html">Servicios</a></li>
            <li><a href="experiencia.html">Experiencia</a></li>
            <li><a href="contacto.html">Contacto</a></li>
          </ul>
        </div>
        <div>
          <h4>Nativa Global</h4>
          <ul>
            <li><a href="nosotros.html">Equipo</a></li>
            <li><a href="experiencia.html">Casos</a></li>
            <li><a href="#">Diario técnico</a></li>
            <li><a href="#">Trabajar con nosotros</a></li>
            <li><a href="#">ISO 9001 / 14001</a></li>
          </ul>
        </div>
        <div>
          <h4>Contacto</h4>
          <ul>
            <li><a href="mailto:contacto@nativaglobal.cl">contacto@nativaglobal.cl</a></li>
            <li><a href="tel:+560223456700">+56 2 2345 6700</a></li>
            <li><a href="#">Av. Apoquindo 4900, Las Condes</a></li>
            <li><a href="#">Santiago, Chile</a></li>
          </ul>
        </div>
      </div>
      <div class="ng-footer-bottom">
        <span>© 2026 Nativa Global Consultores SpA · RUT 76.123.456-K</span>
        <span>Política de privacidad · Términos · ISO 9001 / 14001</span>
      </div>
    </div>
  </footer>`;
    }
  }

  customElements.define("ng-footer", NGFooter);
})();
