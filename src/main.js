/**
 * Entrada principal de la aplicación (JavaScript ES6+ modular — Proyecto Final)
 * Orquesta CRUD completo, filtros dinámicos (.filter), consumo asíncrono (fetch)
 * y persistencia consolidada en LocalStorage + SessionStorage.
 */
import {
  loadProjects,
  createProjectRecord,
  updateProjectRecord,
  deleteProjectRecord,
  mergeExternalProjects,
  resetToSeedProjects,
  loadFilterState,
  saveFilterState
} from './modules/storage.js';
import { fetchExternalProjects } from './modules/api.js';
import {
  validateProjectForm,
  renderFormErrors,
  clearFormErrors,
  showFormSuccess
} from './modules/validation.js';
import {
  renderProjectsGrid,
  renderLoadingSkeletons,
  updateStatsKPIs,
  setApiBanner,
  showToast,
  getNextStatus
} from './modules/ui.js';

// Estado reactivo en memoria
let currentProjects = [];
let filterState = { search: '', category: 'all', status: 'all', sort: 'newest' };
let pendingDeleteId = null;
let isFetchingApi = false;
let lastFocusedElement = null;

// Referencias al DOM
const formElement = document.querySelector('#project-form');
const projectsGrid = document.querySelector('#projects-grid');
const apiBanner = document.querySelector('#api-status-banner');
const btnRestoreSeeds = document.querySelector('#btn-restore-seeds');
const btnFetchApi = document.querySelector('#btn-fetch-api');
const btnResetForm = document.querySelector('#btn-reset-form');

// Controles de búsqueda y filtrado
const searchInput = document.querySelector('#search-input');
const filterCategory = document.querySelector('#filter-category');
const filterStatus = document.querySelector('#filter-status');
const sortSelect = document.querySelector('#sort-projects');
const btnClearFilters = document.querySelector('#btn-clear-filters');

// Contadores KPI
const kpiElements = {
  totalEl: document.querySelector('#kpi-total'),
  completedEl: document.querySelector('#kpi-completed'),
  progressEl: document.querySelector('#kpi-progress'),
  counterEl: document.querySelector('#projects-counter')
};

// Modales CRUD (Editar y Eliminar)
const editModal = document.querySelector('#edit-modal');
const editForm = document.querySelector('#edit-project-form');
const btnCloseEditModal = document.querySelector('#btn-close-edit-modal');
const btnCancelEdit = document.querySelector('#btn-cancel-edit');

const deleteModal = document.querySelector('#delete-modal');
const deleteProjectName = document.querySelector('#delete-project-name');
const btnCloseDeleteModal = document.querySelector('#btn-close-delete-modal');
const btnCancelDelete = document.querySelector('#btn-cancel-delete');
const btnConfirmDelete = document.querySelector('#btn-confirm-delete');

/**
 * Inicializa el estado desde LocalStorage/SessionStorage y vincula eventos.
 */
function init() {
  const { projects, error } = loadProjects();
  currentProjects = projects;
  filterState = loadFilterState();

  syncFilterControls();
  setupEventListeners();
  refreshUI();

  if (error) {
    setApiBanner(apiBanner, { state: 'error', message: error });
  }
}

/**
 * Sincroniza los inputs de filtro con el estado restaurado de SessionStorage.
 */
function syncFilterControls() {
  if (searchInput) searchInput.value = filterState.search;
  if (filterCategory) filterCategory.value = filterState.category;
  if (filterStatus) filterStatus.value = filterState.status;
  if (sortSelect) sortSelect.value = filterState.sort;
}

/**
 * Aplica búsqueda por texto, filtros de categoría/estado y ordenamiento con .filter().
 * @returns {Array}
 */
function getFilteredProjects() {
  const query = filterState.search.trim().toLowerCase();

  const filtered = currentProjects.filter(project => {
    const matchesCategory =
      filterState.category === 'all' || project.category === filterState.category;
    const matchesStatus =
      filterState.status === 'all' || project.status === filterState.status;

    if (!matchesCategory || !matchesStatus) return false;
    if (!query) return true;

    const techText = Array.isArray(project.technologies)
      ? project.technologies.join(' ').toLowerCase()
      : '';

    return (
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.category.toLowerCase().includes(query) ||
      techText.includes(query)
    );
  });

  const sorted = [...filtered];
  if (filterState.sort === 'title-asc') {
    sorted.sort((a, b) => a.title.localeCompare(b.title, 'es'));
  } else if (filterState.sort === 'oldest') {
    sorted.sort((a, b) => (a.createdAt || '').localeCompare(b.createdAt || ''));
  } else {
    sorted.sort((a, b) => (b.updatedAt || b.createdAt || '').localeCompare(a.updatedAt || a.createdAt || ''));
  }

  return sorted;
}

/**
 * Indica si existen filtros activos aplicados actualmente.
 * @returns {boolean}
 */
function hasActiveFilters() {
  return Boolean(
    filterState.search.trim() ||
    filterState.category !== 'all' ||
    filterState.status !== 'all'
  );
}

/**
 * Re-renderiza la galería y los KPIs según el estado actual.
 */
function refreshUI() {
  const filtered = getFilteredProjects();
  renderProjectsGrid(filtered, projectsGrid, {
    hasActiveFilters: hasActiveFilters(),
    totalCount: currentProjects.length
  });
  updateStatsKPIs(currentProjects, filtered, kpiElements);
}

/**
 * Vincula limpieza en vivo de errores al editar campos de un formulario.
 * @param {HTMLFormElement} form
 */
function bindLiveInputClear(form) {
  if (!form) return;
  form.querySelectorAll('.form-control').forEach(input => {
    input.addEventListener('input', () => {
      if (input.classList.contains('input-invalid')) {
        input.classList.remove('input-invalid');
        input.removeAttribute('aria-invalid');
        const errorSpan = form.querySelector(`#error-${input.id}`);
        if (errorSpan) {
          errorSpan.textContent = '';
          errorSpan.classList.remove('visible');
        }
      }
    });
  });
}

/**
 * Registra todos los listeners de formularios, filtros, API y modales.
 */
function setupEventListeners() {
  if (formElement) {
    formElement.addEventListener('submit', handleCreateSubmit);
    bindLiveInputClear(formElement);
  }

  if (btnResetForm) {
    btnResetForm.addEventListener('click', () => clearFormErrors(formElement));
  }

  // Filtros dinámicos
  const updateFilters = () => {
    filterState = {
      search: searchInput ? searchInput.value : '',
      category: filterCategory ? filterCategory.value : 'all',
      status: filterStatus ? filterStatus.value : 'all',
      sort: sortSelect ? sortSelect.value : 'newest'
    };
    saveFilterState(filterState);
    refreshUI();
  };

  if (searchInput) searchInput.addEventListener('input', updateFilters);
  if (filterCategory) filterCategory.addEventListener('change', updateFilters);
  if (filterStatus) filterStatus.addEventListener('change', updateFilters);
  if (sortSelect) sortSelect.addEventListener('change', updateFilters);
  if (btnClearFilters) btnClearFilters.addEventListener('click', clearAllFilters);

  // Botones de datos externos y semilla
  if (btnFetchApi) btnFetchApi.addEventListener('click', handleFetchMockApi);
  if (btnRestoreSeeds) btnRestoreSeeds.addEventListener('click', handleRestoreSeeds);

  // Delegación de eventos en el Grid
  if (projectsGrid) projectsGrid.addEventListener('click', handleGridActions);

  // Eventos del modal de edición
  if (editForm) {
    editForm.addEventListener('submit', handleEditSubmit);
    bindLiveInputClear(editForm);
  }
  if (btnCloseEditModal) btnCloseEditModal.addEventListener('click', closeEditModal);
  if (btnCancelEdit) btnCancelEdit.addEventListener('click', closeEditModal);
  if (editModal) {
    editModal.addEventListener('click', e => {
      if (e.target === editModal) closeEditModal();
    });
  }

  // Eventos del modal de eliminación
  if (btnCloseDeleteModal) btnCloseDeleteModal.addEventListener('click', closeDeleteModal);
  if (btnCancelDelete) btnCancelDelete.addEventListener('click', closeDeleteModal);
  if (btnConfirmDelete) btnConfirmDelete.addEventListener('click', confirmDeleteProject);
  if (deleteModal) {
    deleteModal.addEventListener('click', e => {
      if (e.target === deleteModal) closeDeleteModal();
    });
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (editModal && !editModal.hidden) closeEditModal();
      if (deleteModal && !deleteModal.hidden) closeDeleteModal();
    }
  });
}

function clearAllFilters() {
  filterState = { search: '', category: 'all', status: 'all', sort: 'newest' };
  syncFilterControls();
  saveFilterState(filterState);
  refreshUI();
  showToast('Filtros restablecidos.', 'info');
}

/**
 * Operación CRUD — CREATE
 * @param {Event} e
 */
function handleCreateSubmit(e) {
  e.preventDefault();
  const validation = validateProjectForm(formElement, 'project');

  if (!validation.isValid) {
    renderFormErrors(formElement, validation.errors, 'project');
    return;
  }

  const result = createProjectRecord(currentProjects, validation.data);
  currentProjects = result.projects;

  if (!result.ok) {
    showToast(result.error, 'error');
    return;
  }

  refreshUI();
  showFormSuccess(
    formElement,
    `Proyecto "${validation.data.title}" guardado y persistido en LocalStorage.`
  );
  showToast(`Proyecto "${validation.data.title}" creado con éxito.`);
  formElement.reset();

  const createdCard = projectsGrid.querySelector(`[data-id="${validation.data.id}"]`);
  if (createdCard) {
    createdCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

/**
 * Delegación de acciones sobre tarjetas (Editar, Eliminar, Cambio Rápido de Estado, Limpiar Filtros).
 * @param {Event} e
 */
function handleGridActions(e) {
  const actionTarget = e.target.closest('[data-action]');
  if (!actionTarget) return;

  const action = actionTarget.getAttribute('data-action');
  const projectId = actionTarget.getAttribute('data-id');

  if (action === 'clear-filters') {
    clearAllFilters();
    return;
  }

  if (!projectId) return;

  if (action === 'toggle-status') {
    const targetProject = currentProjects.find(p => p.id === projectId);
    if (!targetProject) return;

    const nextStatus = getNextStatus(targetProject.status);
    const result = updateProjectRecord(currentProjects, projectId, { status: nextStatus });
    currentProjects = result.projects;
    refreshUI();

    if (result.ok) {
      showToast(`Estado actualizado a "${nextStatus}".`, 'info');
    } else {
      showToast(result.error, 'error');
    }
    return;
  }

  if (action === 'edit') {
    openEditModal(projectId);
    return;
  }

  if (action === 'delete') {
    openDeleteModal(projectId);
  }
}

/**
 * Abre el modal precargando los valores actuales del proyecto (CRUD — UPDATE).
 * @param {string} projectId
 */
function openEditModal(projectId) {
  const project = currentProjects.find(p => p.id === projectId);
  if (!project || !editModal || !editForm) return;

  lastFocusedElement = document.activeElement;
  clearFormErrors(editForm);
  editForm.querySelector('#edit-project-id').value = project.id;
  editForm.querySelector('#edit-title').value = project.title;
  editForm.querySelector('#edit-category').value = project.category;
  editForm.querySelector('#edit-status').value = project.status;
  editForm.querySelector('#edit-tech').value = (project.technologies || []).join(', ');
  editForm.querySelector('#edit-url').value = project.demoUrl || '';
  editForm.querySelector('#edit-desc').value = project.description || '';

  editModal.hidden = false;
  editForm.querySelector('#edit-title').focus();
}

function closeEditModal() {
  if (!editModal) return;
  editModal.hidden = true;
  clearFormErrors(editForm);
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

/**
 * Procesa la actualización de un proyecto desde el modal (CRUD — UPDATE).
 * @param {Event} e
 */
function handleEditSubmit(e) {
  e.preventDefault();
  const validation = validateProjectForm(editForm, 'edit');

  if (!validation.isValid) {
    renderFormErrors(editForm, validation.errors, 'edit');
    return;
  }

  const projectId = validation.data.id;
  const result = updateProjectRecord(currentProjects, projectId, {
    title: validation.data.title,
    category: validation.data.category,
    status: validation.data.status,
    technologies: validation.data.technologies,
    demoUrl: validation.data.demoUrl,
    description: validation.data.description
  });

  currentProjects = result.projects;
  closeEditModal();
  refreshUI();

  if (result.ok) {
    showToast(`Proyecto "${validation.data.title}" actualizado.`);
  } else {
    showToast(result.error, 'error');
  }
}

/**
 * Abre el modal de confirmación de borrado sin usar window.confirm().
 * @param {string} projectId
 */
function openDeleteModal(projectId) {
  const project = currentProjects.find(p => p.id === projectId);
  if (!project || !deleteModal) return;

  lastFocusedElement = document.activeElement;
  pendingDeleteId = projectId;
  if (deleteProjectName) {
    deleteProjectName.textContent = `"${project.title}"`;
  }
  deleteModal.hidden = false;
  if (btnConfirmDelete) btnConfirmDelete.focus();
}

function closeDeleteModal() {
  pendingDeleteId = null;
  if (deleteModal) deleteModal.hidden = true;
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

/**
 * Ejecuta el borrado definitivo en memoria y LocalStorage (CRUD — DELETE).
 */
function confirmDeleteProject() {
  if (!pendingDeleteId) return;
  const target = currentProjects.find(p => p.id === pendingDeleteId);
  const result = deleteProjectRecord(currentProjects, pendingDeleteId);

  currentProjects = result.projects;
  closeDeleteModal();
  refreshUI();

  if (result.ok) {
    showToast(`Proyecto "${target ? target.title : ''}" eliminado.`, 'info');
  } else {
    showToast(result.error, 'error');
  }
}

/**
 * Consume proyectos asíncronamente desde JSONPlaceholder con estados de carga y error.
 */
async function handleFetchMockApi() {
  if (isFetchingApi) return;
  isFetchingApi = true;
  if (btnFetchApi) btnFetchApi.disabled = true;

  setApiBanner(apiBanner, {
    state: 'loading',
    message: 'Consultando JSONPlaceholder de forma asíncrona (fetch)...'
  });
  renderLoadingSkeletons(projectsGrid, 3);

  try {
    const externalProjects = await fetchExternalProjects(3);
    const merged = mergeExternalProjects(currentProjects, externalProjects);
    currentProjects = merged.projects;
    refreshUI();

    if (!merged.ok) {
      setApiBanner(apiBanner, { state: 'error', message: merged.error });
      return;
    }

    const msg = merged.addedCount > 0
      ? `Se sincronizaron ${merged.addedCount} proyecto(s) desde JSONPlaceholder y se guardaron en LocalStorage.`
      : 'Los registros de demostración de JSONPlaceholder ya estaban sincronizados.';

    setApiBanner(apiBanner, { state: 'success', message: msg });
    showToast(msg, 'info');
  } catch (error) {
    refreshUI();
    setApiBanner(apiBanner, {
      state: 'error',
      message: error.message,
      onRetry: handleFetchMockApi
    });
    showToast('Error al sincronizar con la Mock API.', 'error');
  } finally {
    isFetchingApi = false;
    if (btnFetchApi) btnFetchApi.disabled = false;
  }
}

/**
 * Restaura los proyectos semilla originales en LocalStorage.
 */
function handleRestoreSeeds() {
  const result = resetToSeedProjects();
  currentProjects = result.projects;
  clearAllFilters();
  setApiBanner(apiBanner, { state: 'hidden' });
  showToast('Proyectos semilla restaurados correctamente.', 'info');
}

document.addEventListener('DOMContentLoaded', init);
