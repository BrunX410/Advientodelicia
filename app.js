(() => {
  // Clave secreta de 4 dígitos para activar el Modo Editor
  const ADMIN_PIN = '2026';

  const TARGET_YEAR = 2026;
  const TARGET_MONTH = 11; // Diciembre (0 = enero, 11 = diciembre)
  const VENEZUELA_UTC_OFFSET_HOURS = -4;

  // Patrón armónico de colores para las tarjetas
  const CARD_THEMES = [
    'beige',
    'wine',
    'sage',
    'cream',
    'sage',
    'cream',
    'beige',
    'wine'
  ];

  // Temas de carta y stickers para rotación progresiva
  const LETTER_THEMES = ['clasico', 'vino', 'bosque', 'rosa', 'dorado'];
  const STICKER_KEYS = ['sobre', 'corazon', 'estrella', 'muerdago', 'regalo', 'copo'];

  // Stickers SVG para la cabecera de la carta
  const STICKERS = {
    sobre: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="M22 6l-10 7L2 6"/></svg>`,
    corazon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
    estrella: `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>`,
    muerdago: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V7"/><path d="M12 11c-3-4-7-3-8 0 3 1 5 1 8 0z"/><path d="M12 11c3-4 7-3 8 0-3 1-5 1-8 0z"/><circle cx="10.5" cy="14.5" r="1.5" fill="currentColor"/><circle cx="13.5" cy="14.5" r="1.5" fill="currentColor"/></svg>`,
    regalo: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>`,
    copo: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"/></svg>`
  };

  const gridEl = document.getElementById('calendar-grid');
  const adminBannerEl = document.getElementById('admin-banner');
  const exitAdminBtn = document.getElementById('exit-admin-btn');
  const mainTitleEl = document.getElementById('main-title');
  const toastEl = document.getElementById('toast');
  const giftOverlayEl = document.getElementById('gift-overlay');

  // Modal PIN
  const pinModalEl = document.getElementById('pin-modal');
  const pinBackdropEl = document.getElementById('pin-backdrop');
  const pinFormEl = document.getElementById('pin-form');
  const pinInputEl = document.getElementById('pin-input');
  const pinErrorEl = document.getElementById('pin-error');
  const pinCancelBtn = document.getElementById('pin-cancel');

  // Modal Carta
  const modalEl = document.getElementById('letter-modal');
  const modalBackdropEl = document.getElementById('modal-backdrop');
  const modalSheetEl = document.getElementById('modal-sheet');
  const modalCloseBtn = document.getElementById('modal-close');
  const toggleEditorBtn = document.getElementById('toggle-editor-btn');
  const modalDateEl = document.getElementById('modal-date');
  const modalIconEl = document.getElementById('modal-icon');
  const modalTitleEl = document.getElementById('modal-title');
  const modalMessageEl = document.getElementById('modal-message');
  const modalFigureEl = document.getElementById('modal-figure');
  const modalImageEl = document.getElementById('modal-image');

  // Panel Editor
  const editorPanelEl = document.getElementById('editor-panel');
  const editThemeEl = document.getElementById('edit-theme');
  const editStickerEl = document.getElementById('edit-sticker');
  const editTitleEl = document.getElementById('edit-title');
  const editMessageEl = document.getElementById('edit-message');
  const editImageEl = document.getElementById('edit-image');
  const editImageFileEl = document.getElementById('edit-image-file');
  const copyDayCodeBtn = document.getElementById('copy-day-code-btn');

  let isAdminMode = false;
  let activeDayData = null;
  let lastRenderedDayKey = '';
  let toastTimer = null;
  let tapCount = 0;
  let tapResetTimer = null;

  /**
   * Obtiene la fecha actual ajustada a hora de Venezuela (UTC-4).
   */
  function getVenezuelaDateParts() {
    const nowUtcMs = Date.now();
    const veTime = new Date(nowUtcMs + VENEZUELA_UTC_OFFSET_HOURS * 60 * 60 * 1000);
    return {
      year: veTime.getUTCFullYear(),
      month: veTime.getUTCMonth(),
      day: veTime.getUTCDate()
    };
  }

  /**
   * Determina si un día está desbloqueado según la fecha en Venezuela o el modo editor.
   */
  function isDayUnlocked(dayNumber) {
    if (isAdminMode) return true;

    const { year, month, day } = getVenezuelaDateParts();

    if (year > TARGET_YEAR) return true;
    if (year < TARGET_YEAR) return false;
    if (month > TARGET_MONTH) return true;
    if (month < TARGET_MONTH) return false;

    return dayNumber <= day;
  }

  function formatDayNumber(num) {
    return String(num).padStart(2, '0');
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    void toastEl.offsetWidth;
    toastEl.classList.add('is-visible');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
      setTimeout(() => {
        if (!toastEl.classList.contains('is-visible')) {
          toastEl.hidden = true;
        }
      }, 260);
    }, 2800);
  }

  function getDefaultTheme(dayNumber) {
    return LETTER_THEMES[(dayNumber - 1) % LETTER_THEMES.length];
  }

  function getDefaultSticker(dayNumber) {
    return STICKER_KEYS[(dayNumber - 1) % STICKER_KEYS.length];
  }

  function applyModalThemeAndContent(dayData) {
    const theme = dayData.tema || getDefaultTheme(dayData.dia);
    const sticker = dayData.sticker || getDefaultSticker(dayData.dia);

    modalSheetEl.className = `modal-sheet theme-${theme}`;
    modalDateEl.textContent = `${dayData.dia} DE DICIEMBRE`;
    modalIconEl.innerHTML = STICKERS[sticker] || STICKERS.sobre;
    modalTitleEl.textContent = dayData.titulo;
    modalMessageEl.textContent = dayData.mensaje;

    const previewSrc = dayData._previewImageUrl || dayData.imagen;
    if (previewSrc && previewSrc.trim() !== '') {
      modalImageEl.src = previewSrc;
      modalImageEl.alt = dayData.titulo;
      modalFigureEl.hidden = false;
    } else {
      modalImageEl.removeAttribute('src');
      modalImageEl.alt = '';
      modalFigureEl.hidden = true;
    }
  }

  function openDayModal(dayData) {
    activeDayData = dayData;
    applyModalThemeAndContent(dayData);

    toggleEditorBtn.hidden = !isAdminMode;
    editorPanelEl.hidden = true;

    if (isAdminMode) {
      editThemeEl.value = dayData.tema || getDefaultTheme(dayData.dia);
      editStickerEl.value = dayData.sticker || getDefaultSticker(dayData.dia);
      editTitleEl.value = dayData.titulo || '';
      editMessageEl.value = dayData.mensaje || '';
      editImageEl.value = dayData.imagen || '';
      editImageFileEl.value = '';
    }

    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeDayModal() {
    modalEl.hidden = true;
    editorPanelEl.hidden = true;
    activeDayData = null;
    document.body.style.overflow = '';
  }

  function openPinModal() {
    pinInputEl.value = '';
    pinErrorEl.hidden = true;
    pinModalEl.hidden = false;
    setTimeout(() => pinInputEl.focus(), 60);
  }

  function closePinModal() {
    pinModalEl.hidden = true;
  }

  function createLockIcon() {
    return `
      <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="4" y="11" width="16" height="10" rx="2"></rect>
        <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
      </svg>
    `;
  }

  function renderCalendar(force = false) {
    const { year, month, day } = getVenezuelaDateParts();
    const currentKey = `${year}-${month}-${day}-${isAdminMode}`;

    if (!force && currentKey === lastRenderedDayKey) {
      return;
    }
    lastRenderedDayKey = currentKey;

    adminBannerEl.hidden = !isAdminMode;

    const total = typeof TOTAL_DIAS === 'number' ? TOTAL_DIAS : 25;
    const daysToRender = DIAS_ADVIENTO.slice(0, total);

    gridEl.innerHTML = '';

    daysToRender.forEach((dayData, index) => {
      const unlocked = isDayUnlocked(dayData.dia);
      const theme = CARD_THEMES[index % CARD_THEMES.length];

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `day-card day-card--${theme} ${unlocked ? 'is-unlocked' : 'is-locked'}`;
      card.setAttribute(
        'aria-label',
        unlocked
          ? `Día ${dayData.dia} de diciembre, desbloqueado`
          : `Día ${dayData.dia} de diciembre, bloqueado`
      );

      card.innerHTML = `
        <span class="day-number">${formatDayNumber(dayData.dia)}</span>
        <span class="day-status">
          ${unlocked ? '<span class="status-dot" aria-hidden="true"></span>' : createLockIcon()}
        </span>
      `;

      card.addEventListener('click', () => {
        if (isDayUnlocked(dayData.dia)) {
          card.classList.remove('is-opening');
          void card.offsetWidth;
          card.classList.add('is-opening');

          setTimeout(() => {
            card.classList.remove('is-opening');
            giftOverlayEl.hidden = false;

            setTimeout(() => {
              giftOverlayEl.hidden = true;
              openDayModal(dayData);
            }, 720);
          }, 320);
        } else {
          card.classList.remove('is-shaking');
          void card.offsetWidth;
          card.classList.add('is-shaking');
          showToast(`Aún no es momento... Vuelve el ${dayData.dia} de diciembre a las 12:00 a.m. ✨`);
        }
      });

      gridEl.appendChild(card);
    });
  }

  // Acceso secreto: 5 clics/toques rápidos en el título
  mainTitleEl.addEventListener('click', () => {
    if (isAdminMode) return;
    tapCount += 1;
    clearTimeout(tapResetTimer);

    if (tapCount >= 5) {
      tapCount = 0;
      openPinModal();
      return;
    }

    tapResetTimer = setTimeout(() => {
      tapCount = 0;
    }, 1500);
  });

  // Si entra con ?admin=true en la URL, pedir clave secreta
  if (new URLSearchParams(window.location.search).get('admin') === 'true') {
    openPinModal();
  }

  // Validar PIN
  pinFormEl.addEventListener('submit', (event) => {
    event.preventDefault();
    if (pinInputEl.value.trim() === ADMIN_PIN) {
      isAdminMode = true;
      closePinModal();
      renderCalendar(true);
      showToast('Modo Editor activado');
    } else {
      pinErrorEl.hidden = false;
      pinInputEl.select();
    }
  });

  pinCancelBtn.addEventListener('click', closePinModal);
  pinBackdropEl.addEventListener('click', closePinModal);

  // Salir del Modo Editor
  exitAdminBtn.addEventListener('click', () => {
    isAdminMode = false;
    closeDayModal();
    renderCalendar(true);
    showToast('Saliste del modo editor');
  });

  // Mostrar/ocultar panel de edición dentro de la carta
  toggleEditorBtn.addEventListener('click', () => {
    editorPanelEl.hidden = !editorPanelEl.hidden;
  });

  // Edición en vivo
  function syncEditorToDay() {
    if (!activeDayData) return;
    activeDayData.tema = editThemeEl.value;
    activeDayData.sticker = editStickerEl.value;
    activeDayData.titulo = editTitleEl.value;
    activeDayData.mensaje = editMessageEl.value;
    activeDayData.imagen = editImageEl.value;
    applyModalThemeAndContent(activeDayData);
  }

  editThemeEl.addEventListener('change', syncEditorToDay);
  editStickerEl.addEventListener('change', syncEditorToDay);
  editTitleEl.addEventListener('input', syncEditorToDay);
  editMessageEl.addEventListener('input', syncEditorToDay);
  editImageEl.addEventListener('input', () => {
    if (activeDayData) {
      activeDayData._previewImageUrl = '';
    }
    syncEditorToDay();
  });

  editImageFileEl.addEventListener('change', (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file || !activeDayData) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      activeDayData._previewImageUrl = e.target.result;
      if (!editImageEl.value.trim()) {
        editImageEl.value = `imagenes/${file.name}`;
        activeDayData.imagen = editImageEl.value;
      }
      applyModalThemeAndContent(activeDayData);
    };
    reader.readAsDataURL(file);
  });

  // Exportar / Copiar código para dias.js
  copyDayCodeBtn.addEventListener('click', async () => {
    if (!activeDayData) return;
    const escapedMessage = (activeDayData.mensaje || '').replace(/`/g, '\\`');
    const escapedTitle = (activeDayData.titulo || '').replace(/"/g, '\\"');
    const escapedImg = (activeDayData.imagen || '').replace(/"/g, '\\"');

    const snippet = `  {
    dia: ${activeDayData.dia},
    tema: "${activeDayData.tema || 'clasico'}",
    sticker: "${activeDayData.sticker || 'sobre'}",
    titulo: "${escapedTitle}",
    mensaje: \`${escapedMessage}\`,
    imagen: "${escapedImg}"
  }`;

    try {
      await navigator.clipboard.writeText(snippet);
      showToast('Código copiado para dias.js ✨');
    } catch {
      showToast('No se pudo copiar automáticamente');
    }
  });

  // Eventos del modal de carta
  modalCloseBtn.addEventListener('click', closeDayModal);
  modalBackdropEl.addEventListener('click', closeDayModal);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (!pinModalEl.hidden) closePinModal();
      if (!modalEl.hidden) closeDayModal();
    }
  });

  // Verificación en tiempo real cada 15 segundos (desbloqueo automático a las 00:00)
  setInterval(() => renderCalendar(false), 15000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      renderCalendar(false);
    }
  });

  renderCalendar(true);
})();
