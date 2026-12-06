/* ==========================================================================
   Pushti Energy — Interactive UI, Spec Configurator & RFQ Handlers
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- Sticky Header Scroll Shadow ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 12) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }, { passive: true });
  }

  /* ---------- Mobile Navigation Drawer ---------- */
  var mobileToggle = document.getElementById('mobileMenuToggle');
  var mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', function () {
      var isOpen = mobileDrawer.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  /* ---------- Interactive PV Ribbon Spec Explorer ---------- */
  var RIBBON_SPECS = {
    flat: {
      title: 'Flat PV Interconnect Ribbon',
      subtitle: 'Thin, flexible tin/silver-coated Cu-OF ribbon soldered front & back to form reliable series cell strings.',
      url: 'flat-ribbon.html',
      dimensionsLabel: 'Width × Thickness',
      dimensionsValue: '0.30–2.00 mm × 0.10–0.35 mm',
      coatingValue: '16 µm – 25 µm (single side)',
      elongation: '≤ 25%',
      yieldStrength: '55 – 70 N/mm²',
      tensileStrength: '≥ 150 N/mm²',
      camberRate: '≤ 5 mm / 1000 mm',
      resistivity: '≤ 2.2 × 10⁻⁸ Ω·m @ 20°C',
      svg:
        '<svg viewBox="0 0 360 170" width="100%" height="170" aria-label="Flat Ribbon Cross-Section Diagram">' +
          '<defs>' +
            '<linearGradient id="cuCoreFlat" x1="0%" y1="0%" x2="100%" y2="0%">' +
              '<stop offset="0%" stop-color="#b45309"/>' +
              '<stop offset="50%" stop-color="#f59e0b"/>' +
              '<stop offset="100%" stop-color="#b45309"/>' +
            '</linearGradient>' +
            '<linearGradient id="tinCoatFlat" x1="0%" y1="0%" x2="100%" y2="0%">' +
              '<stop offset="0%" stop-color="#94a3b8"/>' +
              '<stop offset="50%" stop-color="#f8fafc"/>' +
              '<stop offset="100%" stop-color="#cbd5e1"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<rect x="55" y="46" width="250" height="68" rx="6" fill="url(#tinCoatFlat)"/>' +
          '<rect x="65" y="56" width="230" height="48" rx="3" fill="url(#cuCoreFlat)"/>' +
          '<text x="180" y="84" text-anchor="middle" fill="#090b1a" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">Cu-OF Core (1.707×10⁻⁸ Ω·mm²)</text>' +
          '<line x1="55" y1="30" x2="305" y2="30" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<text x="180" y="22" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="11">Width: 0.30 – 2.00 mm</text>' +
          '<text x="180" y="138" text-anchor="middle" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="11">Standard Coating: 16–25 µm (Single Side)</text>' +
          '<text x="180" y="156" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">Thickness: 0.10 – 0.35 mm</text>' +
        '</svg>'
    },
    round: {
      title: 'Round MBB Interconnect Ribbon',
      subtitle: 'Circular wire profile engineered for Multi-Busbar (MBB) modules to cut shading losses and boost internal reflection.',
      url: 'round-ribbon.html',
      dimensionsLabel: 'Outer Diameter',
      dimensionsValue: '0.11 mm – 0.40 mm',
      coatingValue: '30 µm (overall concentric)',
      elongation: '≤ 20%',
      yieldStrength: '55 – 75 N/mm²',
      tensileStrength: '≥ 150 N/mm²',
      camberRate: 'N/A (Circular Profile)',
      resistivity: '≤ 2.2 × 10⁻⁸ Ω·m @ 20°C',
      svg:
        '<svg viewBox="0 0 360 170" width="100%" height="170" aria-label="Round Ribbon Optical Reflection Diagram">' +
          '<defs>' +
            '<radialGradient id="cuCoreRound" cx="38%" cy="35%" r="65%">' +
              '<stop offset="0%" stop-color="#fbbf24"/>' +
              '<stop offset="100%" stop-color="#b45309"/>' +
            '</radialGradient>' +
            '<radialGradient id="tinRingRound" cx="38%" cy="35%" r="65%">' +
              '<stop offset="0%" stop-color="#ffffff"/>' +
              '<stop offset="70%" stop-color="#cbd5e1"/>' +
              '<stop offset="100%" stop-color="#64748b"/>' +
            '</radialGradient>' +
          '</defs>' +
          '<circle cx="180" cy="76" r="44" fill="url(#tinRingRound)"/>' +
          '<circle cx="180" cy="76" r="32" fill="url(#cuCoreRound)"/>' +
          '<line x1="110" y1="22" x2="148" y2="52" stroke="#fbbf24" stroke-width="2"/>' +
          '<line x1="148" y1="52" x2="122" y2="96" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>' +
          '<line x1="250" y1="22" x2="212" y2="52" stroke="#fbbf24" stroke-width="2"/>' +
          '<line x1="212" y1="52" x2="238" y2="96" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>' +
          '<text x="180" y="80" text-anchor="middle" fill="#090b1a" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">Cu-OF</text>' +
          '<text x="180" y="138" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="11">Diameter: 0.11 – 0.40 mm (MBB)</text>' +
          '<text x="180" y="156" text-anchor="middle" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="11">30 µm Concentric Coating · Low Shading</text>' +
        '</svg>'
    },
    busbar: {
      title: 'Solar Module Busbar Ribbon',
      subtitle: 'Wide high-ampacity interconnect strip collecting string current along the module perimeter to the junction box.',
      url: 'busbar.html',
      dimensionsLabel: 'Width × Thickness',
      dimensionsValue: '3.00–8.00 mm × 0.10–0.40 mm',
      coatingValue: '16 µm – 25 µm (single side)',
      elongation: '≤ 25%',
      yieldStrength: '< 145 N/mm²',
      tensileStrength: '≥ 150 N/mm²',
      camberRate: '≤ 5 mm / 1000 mm',
      resistivity: '≤ 2.2 × 10⁻⁸ Ω·m @ 20°C',
      svg:
        '<svg viewBox="0 0 360 170" width="100%" height="170" aria-label="Busbar Cross-Section Diagram">' +
          '<defs>' +
            '<linearGradient id="cuCoreBus" x1="0%" y1="0%" x2="100%" y2="0%">' +
              '<stop offset="0%" stop-color="#b45309"/>' +
              '<stop offset="50%" stop-color="#f59e0b"/>' +
              '<stop offset="100%" stop-color="#b45309"/>' +
            '</linearGradient>' +
            '<linearGradient id="tinCoatBus" x1="0%" y1="0%" x2="100%" y2="0%">' +
              '<stop offset="0%" stop-color="#94a3b8"/>' +
              '<stop offset="50%" stop-color="#f8fafc"/>' +
              '<stop offset="100%" stop-color="#cbd5e1"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<rect x="28" y="54" width="304" height="52" rx="6" fill="url(#tinCoatBus)"/>' +
          '<rect x="36" y="62" width="288" height="36" rx="3" fill="url(#cuCoreBus)"/>' +
          '<text x="180" y="84" text-anchor="middle" fill="#090b1a" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">High-Conductivity Cu-OF Busbar Strip</text>' +
          '<line x1="28" y1="34" x2="332" y2="34" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<text x="180" y="24" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="11">Width: 3.00 – 8.00 mm</text>' +
          '<text x="180" y="136" text-anchor="middle" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="11">Thickness: 0.10 – 0.40 mm · Coating: 16–25 µm</text>' +
          '<text x="180" y="154" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">Perimeter String-to-Junction-Box Transfer</text>' +
        '</svg>'
    }
  };

  var ALLOYS = {
    leaded: ['Sn60Pb40', 'Sn62Pb36Ag2'],
    rohs: ['Sn100', 'SnBiAg', 'Sn96.5Ag3.5', 'Sn60Bi38Ag2']
  };

  var explorerRoot = document.getElementById('specExplorer');
  if (explorerRoot) {
    var activeProduct = 'flat';
    var activeCoating = 'leaded';

    var renderExplorer = function () {
      var spec = RIBBON_SPECS[activeProduct];
      document.getElementById('expTitle').textContent = spec.title;
      document.getElementById('expSubtitle').textContent = spec.subtitle;
      document.getElementById('expSvgWrap').innerHTML = spec.svg;
      document.getElementById('expDimLabel').textContent = spec.dimensionsLabel;
      document.getElementById('expDimVal').textContent = spec.dimensionsValue;
      document.getElementById('expCoatVal').textContent = spec.coatingValue;
      document.getElementById('expElongVal').textContent = spec.elongation;
      document.getElementById('expYieldVal').textContent = spec.yieldStrength;
      document.getElementById('expTensileVal').textContent = spec.tensileStrength;
      document.getElementById('expCamberVal').textContent = spec.camberRate;
      document.getElementById('expResistVal').textContent = spec.resistivity;
      document.getElementById('expDetailLink').setAttribute('href', spec.url);

      var alloyContainer = document.getElementById('expAlloyChips');
      alloyContainer.innerHTML = ALLOYS[activeCoating]
        .map(function (alloy) {
          return '<span class="alloy-chip">' + alloy + '</span>';
        })
        .join('');
    };

    explorerRoot.querySelectorAll('[data-product-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        explorerRoot.querySelectorAll('[data-product-tab]').forEach(function (b) {
          b.classList.remove('is-active');
        });
        btn.classList.add('is-active');
        activeProduct = btn.getAttribute('data-product-tab');
        renderExplorer();
      });
    });

    explorerRoot.querySelectorAll('[data-coating-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        explorerRoot.querySelectorAll('[data-coating-tab]').forEach(function (b) {
          b.classList.remove('is-active');
        });
        btn.classList.add('is-active');
        activeCoating = btn.getAttribute('data-coating-tab');
        renderExplorer();
      });
    });

    renderExplorer();
  }

  /* ---------- Sample / RFQ Modal ---------- */
  var modal = document.getElementById('rfqModal');
  var openModalButtons = document.querySelectorAll('[data-open-rfq]');
  var closeModalButtons = document.querySelectorAll('[data-close-rfq]');

  if (modal) {
    openModalButtons.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var presetProduct = btn.getAttribute('data-product-preset');
        var selectEl = modal.querySelector('#rfqProduct');
        if (presetProduct && selectEl) {
          selectEl.value = presetProduct;
        }
        modal.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      });
    });

    var closeModal = function () {
      modal.classList.remove('is-open');
      document.body.style.overflow = '';
    };

    closeModalButtons.forEach(function (btn) {
      btn.addEventListener('click', closeModal);
    });

    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  /* ---------- Contact & RFQ Form Handler ---------- */
  document.querySelectorAll('form[data-pushti-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var feedback = form.querySelector('.form-feedback');
      var nameInput = form.querySelector('[name="name"]');
      var emailInput = form.querySelector('[name="email"]');
      var phoneInput = form.querySelector('[name="phone"]');

      var name = nameInput ? nameInput.value.trim() : '';
      var email = emailInput ? emailInput.value.trim() : '';
      var phone = phoneInput ? phoneInput.value.trim() : '';

      if (!name || !email || !phone) {
        if (feedback) {
          feedback.className = 'form-feedback is-error';
          feedback.textContent = 'Please complete your Name, Email, and Mobile Number so our engineering sales team can respond.';
        }
        return;
      }

      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailOk) {
        if (feedback) {
          feedback.className = 'form-feedback is-error';
          feedback.textContent = 'Please enter a valid business email address.';
        }
        return;
      }

      var productField = form.querySelector('[name="product"]');
      var coatingField = form.querySelector('[name="coating"]');
      var selectedInfo = [];
      if (productField && productField.value) selectedInfo.push(productField.value);
      if (coatingField && coatingField.value) selectedInfo.push(coatingField.value);

      if (feedback) {
        feedback.className = 'form-feedback is-success';
        feedback.innerHTML =
          'Thank you, <strong>' + escapeHtml(name) + '</strong>. Your inquiry' +
          (selectedInfo.length ? ' for <strong>' + escapeHtml(selectedInfo.join(' · ')) + '</strong>' : '') +
          ' has been recorded for our Bakrol, Ahmedabad sales engineering team (<a href="mailto:sales@pushtienergy.com" style="text-decoration:underline;color:inherit;">sales@pushtienergy.com</a> · +91 8849650620).';
      }
      form.reset();
    });
  });

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
})();