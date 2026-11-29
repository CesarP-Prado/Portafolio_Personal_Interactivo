/**
 * Módulo de interfaz de usuario (UI)
 * Renderizado dinámico de tarjetas con .map(), template literals y contador de proyectos
 */

/**
 * Función auxiliar para escapar texto HTML e impedir inyecciones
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
 * Renderiza la galería de proyectos usando Array.prototype.map() y template literals
 * @param {Array} projects 
 * @param {HTMLElement} containerElement 
 */
export function renderProjectsGrid(projects, containerElement) {
  if (!containerElement) return;

  if (!projects || projects.length === 0) {
    containerElement.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📁</div>
        <h3>No hay proyectos registrados</h3>
        <p>Utiliza el formulario de la sección superior para registrar tu primer proyecto en el portafolio.</p>
      </div>
    `;
    return;
  }

  // Renderizado dinámico mediante .map() y template literals
  const cardsHtml = projects.map(project => {
    const safeTitle = escapeHtml(project.title);
    const safeDesc = escapeHtml(project.description);
    const safeCategory = escapeHtml(project.category);
    const safeDate = escapeHtml(project.createdAt || '2026-11');
    const safeUrl = project.demoUrl ? escapeHtml(project.demoUrl) : '#';

    // Generación de etiquetas (tags) con .map()
    const techBadges = Array.isArray(project.technologies)
      ? project.technologies.map(t => `<span class="badge badge-tech">${escapeHtml(t)}</span>`).join('')
      : '';

    return `
      <article class="project-card" data-id="${project.id}">
        <div class="card-header">
          <span class="badge badge-category">${safeCategory}</span>
          <span class="card-date">${safeDate}</span>
        </div>
        <h3 class="card-title">${safeTitle}</h3>
        <p class="card-description">${safeDesc}</p>
        <div class="card-tech-list">
          ${techBadges}
        </div>
        <div class="card-footer">
          <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
            <span>Ver Proyecto / Código</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
          </a>
          <button type="button" class="btn-action-delete" data-action="delete" data-id="${project.id}" title="Eliminar este proyecto">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
      </article>
    `;
  }).join('');

  containerElement.innerHTML = cardsHtml;
}

/**
 * Actualiza el contador dinámico de proyectos visibles
 * @param {number} count 
 * @param {HTMLElement} counterElement 
 */
export function updateProjectCounter(count, counterElement) {
  if (!counterElement) return;
  counterElement.textContent = count;
  
  // Efecto visual de pulso al actualizar
  counterElement.classList.add('pulse');
  setTimeout(() => {
    counterElement.classList.remove('pulse');
  }, 400);
}
