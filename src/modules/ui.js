/**
 * Módulo de interfaz de usuario (UI)
 * Renderizado dinámico con .map(), estados visuales (loading, empty, error),
 * KPIs en tiempo real y notificaciones toast no intrusivas.
 */

const STATUS_CLASS_MAP = {
  'Completado': 'badge-status-completed',
  'En Progreso': 'badge-status-progress',
  'Planeado': 'badge-status-planned'
};

const NEXT_STATUS_MAP = {
  'Planeado': 'En Progreso',
  'En Progreso': 'Completado',
  'Completado': 'Planeado'
};

/**
 * Escapa caracteres especiales para evitar inyección HTML.
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Devuelve el siguiente estado cíclico para el botón de cambio rápido.
 * @param {string} currentStatus
 * @returns {string}
 */
export function getNextStatus(currentStatus) {
  return NEXT_STATUS_MAP[currentStatus] || 'En Progreso';
}

/**
 * Renderiza tarjetas esqueleto animadas mientras se ejecuta fetch().
 * @param {HTMLElement} containerElement
 * @param {number} count
 */
export function renderLoadingSkeletons(containerElement, count = 3) {
  if (!containerElement) return;
  const skeletons = Array.from({ length: count }, () => `
    <div class="project-card skeleton-card" aria-hidden="true">
      <div class="skeleton-line skeleton-badge"></div>
      <div class="skeleton-line skeleton-title"></div>
      <div class="skeleton-line skeleton-text"></div>
      <div class="skeleton-line skeleton-text short"></div>
      <div class="skeleton-pills">
        <span class="skeleton-pill"></span>
        <span class="skeleton-pill"></span>
        <span class="skeleton-pill"></span>
      </div>
    </div>
  `).join('');

  containerElement.innerHTML = skeletons;
}

/**
 * Renderiza la galería de proyectos usando .map() y template literals.
 * @param {Array} projects
 * @param {HTMLElement} containerElement
 * @param {{ hasActiveFilters?: boolean, totalCount?: number }} options
 */
export function renderProjectsGrid(projects, containerElement, options = {}) {
  if (!containerElement) return;
  const { hasActiveFilters = false, totalCount = 0 } = options;

  if (!projects || projects.length === 0) {
    if (totalCount > 0 && hasActiveFilters) {
      containerElement.innerHTML = `
        <div class="empty-state empty-filter-state">
          <div class="empty-icon" aria-hidden="true">🔍</div>
          <h3>Sin coincidencias para tu búsqueda</h3>
          <p>Ningún proyecto coincide con los filtros o términos actuales. Prueba limpiando los criterios de búsqueda.</p>
          <button type="button" class="btn btn-primary btn-sm" data-action="clear-filters">
            Restablecer Filtros
          </button>
        </div>
      `;
      return;
    }

    containerElement.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon" aria-hidden="true">📁</div>
        <h3>No hay proyectos registrados</h3>
        <p>Registra un proyecto desde el formulario superior o sincroniza ejemplos desde la Mock API.</p>
      </div>
    `;
    return;
  }

  const cardsHtml = projects.map(project => {
    const safeId = escapeHtml(project.id);
    const safeTitle = escapeHtml(project.title);
    const safeDesc = escapeHtml(project.description);
    const safeCategory = escapeHtml(project.category);
    const safeStatus = escapeHtml(project.status || 'En Progreso');
    const statusClass = STATUS_CLASS_MAP[project.status] || 'badge-status-progress';
    const safeDate = escapeHtml(project.updatedAt || project.createdAt || '2026-12');
    const safeUrl = project.demoUrl ? escapeHtml(project.demoUrl) : '#';
    const nextStatus = getNextStatus(project.status);

    const sourceBadge = project.source === 'api'
      ? '<span class="badge badge-api" title="Sincronizado desde Mock API">Mock API</span>'
      : '';

    const techBadges = Array.isArray(project.technologies)
      ? project.technologies.map(t => `<span class="badge badge-tech">${escapeHtml(t)}</span>`).join('')
      : '';

    return `
      <article class="project-card" data-id="${safeId}" data-status="${safeStatus}">
        <div class="card-header">
          <div class="card-badges">
            <span class="badge badge-category">${safeCategory}</span>
            <span class="badge ${statusClass}">${safeStatus}</span>
            ${sourceBadge}
          </div>
          <span class="card-date" title="Última actualización">${safeDate}</span>
        </div>

        <h3 class="card-title">${safeTitle}</h3>
        <p class="card-description">${safeDesc}</p>

        <div class="card-tech-list">
          ${techBadges}
        </div>

        <div class="card-footer">
          <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
            <span>Repositorio</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
          </a>

          <div class="card-actions">
            <button
              type="button"
              class="btn-icon-action btn-status-toggle"
              data-action="toggle-status"
              data-id="${safeId}"
              title="Cambiar estado a ${escapeHtml(nextStatus)}"
              aria-label="Cambiar estado de ${safeTitle} a ${escapeHtml(nextStatus)}"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </button>

            <button
              type="button"
              class="btn-icon-action btn-action-edit"
              data-action="edit"
              data-id="${safeId}"
              title="Editar proyecto"
              aria-label="Editar ${safeTitle}"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
            </button>

            <button
              type="button"
              class="btn-icon-action btn-action-delete"
              data-action="delete"
              data-id="${safeId}"
              title="Eliminar proyecto"
              aria-label="Eliminar ${safeTitle}"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  containerElement.innerHTML = cardsHtml;
}

/**
 * Actualiza los contadores KPI del tablero en tiempo real.
 * @param {Array} allProjects
 * @param {Array} filteredProjects
 * @param {Object} elements
 */
export function updateStatsKPIs(allProjects, filteredProjects, elements) {
  const total = allProjects.length;
  const completed = allProjects.filter(p => p.status === 'Completado').length;
  const inProgress = allProjects.filter(p => p.status === 'En Progreso').length;
  const visible = filteredProjects.length;

  if (elements.totalEl) elements.totalEl.textContent = total;
  if (elements.completedEl) elements.completedEl.textContent = completed;
  if (elements.progressEl) elements.progressEl.textContent = inProgress;

  if (elements.counterEl) {
    elements.counterEl.textContent = visible;
    elements.counterEl.classList.add('pulse');
    setTimeout(() => elements.counterEl.classList.remove('pulse'), 350);
  }
}

/**
 * Controla el banner visual de estados asíncronos (loading, error, success).
 * @param {HTMLElement} bannerEl
 * @param {{ state: 'loading'|'error'|'success'|'hidden', message?: string, onRetry?: Function }} config
 */
export function setApiBanner(bannerEl, { state, message = '', onRetry = null }) {
  if (!bannerEl) return;

  if (state === 'hidden') {
    bannerEl.hidden = true;
    bannerEl.className = 'api-banner';
    bannerEl.innerHTML = '';
    return;
  }

  bannerEl.hidden = false;
  bannerEl.className = `api-banner api-banner-${state}`;

  if (state === 'loading') {
    bannerEl.innerHTML = `
      <span class="spinner" aria-hidden="true"></span>
      <span>${escapeHtml(message)}</span>
    `;
    return;
  }

  if (state === 'error') {
    bannerEl.innerHTML = `
      <div class="api-banner-content">
        <span>⚠️ ${escapeHtml(message)}</span>
        <div class="api-banner-actions">
          ${onRetry ? '<button type="button" class="btn btn-sm btn-outline-danger" id="btn-api-retry">Reintentar</button>' : ''}
          <button type="button" class="btn-icon-close-inline" id="btn-api-dismiss" aria-label="Ocultar aviso">&times;</button>
        </div>
      </div>
    `;
    const retryBtn = bannerEl.querySelector('#btn-api-retry');
    if (retryBtn && onRetry) retryBtn.addEventListener('click', onRetry);
    const dismissBtn = bannerEl.querySelector('#btn-api-dismiss');
    if (dismissBtn) dismissBtn.addEventListener('click', () => setApiBanner(bannerEl, { state: 'hidden' }));
    return;
  }

  bannerEl.innerHTML = `
    <div class="api-banner-content">
      <span>✅ ${escapeHtml(message)}</span>
      <button type="button" class="btn-icon-close-inline" id="btn-api-dismiss" aria-label="Ocultar aviso">&times;</button>
    </div>
  `;
  const dismissBtn = bannerEl.querySelector('#btn-api-dismiss');
  if (dismissBtn) dismissBtn.addEventListener('click', () => setApiBanner(bannerEl, { state: 'hidden' }));
}

/**
 * Muestra una notificación Toast flotante no bloqueante.
 * @param {string} message
 * @param {'success'|'error'|'info'} type
 */
export function showToast(message, type = 'success') {
  const container = document.querySelector('#toast-container');
  if (!container) return;

  // Mantener un máximo de 2 toasts visibles para no saturar la pantalla
  while (container.children.length >= 2) {
    container.firstElementChild.remove();
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  const icon = type === 'error' ? '⚠️' : type === 'info' ? 'ℹ️' : '✅';
  toast.innerHTML = `<span class="toast-icon" aria-hidden="true">${icon}</span><span>${escapeHtml(message)}</span>`;

  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('visible'));

  setTimeout(() => {
    toast.classList.remove('visible');
    setTimeout(() => toast.remove(), 250);
  }, 3600);
}
