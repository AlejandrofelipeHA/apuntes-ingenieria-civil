/* =========================================================================
   UX COMPARTIDA PARA LOS 8 CURSOS:
   1) Cero # en la URL (scroll suave + abre desplegable cerrado al instante)
   2) Enlace limpio a Malla Curricular sin #malla (via sessionStorage)
   3) CTA de WhatsApp inline profesional en el sílabo + botón nav unificado
   ========================================================================= */
(function () {
  const WA_BASE = 'https://wa.me/Huarang_Acad';
  const courseName = (document.querySelector('.nasa-hero h1')?.textContent || document.title).trim();
  const waMsg = 'Hola Alejandro, vi tu curso de ' + courseName + ' y quisiera consultar por una asesoría o plano.';
  const waHref = WA_BASE + '?text=' + encodeURIComponent(waMsg);

  // 1. Interceptar TODOS los enlaces internos #... (URL 100% limpia + abre <details> si está cerrado)
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (href === 'index.html#malla') {
      e.preventDefault();
      try { sessionStorage.setItem('goSec', 'malla'); } catch (_) {}
      window.location.href = 'index.html';
      return;
    }
    if (href.startsWith('#') && href.length > 1) {
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      if (target.tagName === 'DETAILS') target.open = true;
      const parentDetails = target.closest('details.acc');
      if (parentDetails) parentDetails.open = true;
      setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
    }
  });

  // 2. Unificar botón .nav-wa al estilo pill profesional
  const navWa = document.querySelector('.nav-wa');
  if (navWa) {
    navWa.href = waHref;
    navWa.innerHTML = '<span class="live-dot"></span> Cotizar / Asesoría';
  }

  // 3. Agregar CTA inline de WhatsApp al pie de .silabo-aside (visible en lectura PC y móvil)
  const silabo = document.querySelector('.silabo-aside');
  if (silabo && !silabo.querySelector('.silabo-wa-box')) {
    const box = document.createElement('div');
    box.className = 'silabo-wa-box';
    box.innerHTML =
      '<div class="swb-t">¿Necesitas ayuda en ' + courseName + '?</div>' +
      '<div class="swb-s">Asesoría directa para labs, planos, Excel o exámenes.</div>' +
      '<a class="swb-btn" href="' + waHref + '" target="_blank" rel="noopener">💬 Consultar por WhatsApp →</a>';
    silabo.appendChild(box);
  }

  // 4. Mejorar copy de botones "Asesoría WSP" en modales
  document.querySelectorAll('a[href*="wa.me"]').forEach(a => {
    if (a.textContent.includes('Asesoría WSP')) a.textContent = '💬 Consultar por WhatsApp';
  });
  // Protección básica contra clic derecho y atajos de inspección de código
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  document.addEventListener('keydown', function (e) {
    var k = (e.key || '').toUpperCase();
    if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(k)) || (e.ctrlKey && k === 'U')) {
      e.preventDefault();
    }
  });
})();
