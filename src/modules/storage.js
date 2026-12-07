/**
 * Módulo de almacenamiento y persistencia en LocalStorage y SessionStorage.
 * Protegido con try / catch y normalización de registros para garantizar
 * la integridad de los datos tras recargar el navegador.
 */
import { initialProjects, REPO_URL } from './mockData.js';

const STORAGE_KEY = 'cesun_portfolio_projects_v2';
const LEGACY_STORAGE_KEY = 'cesun_portfolio_projects_v1';
const FILTER_SESSION_KEY = 'cesun_portfolio_filters_v2';

const DEFAULT_FILTERS = {
  search: '',
  category: 'all',
  status: 'all',
  sort: 'newest'
};

/**
 * Normaliza un registro de proyecto para asegurar campos requeridos en Avance 2.
 * @param {Object} item
 * @returns {Object|null}
 */
function normalizeProject(item) {
  if (!item || typeof item !== 'object' || !item.id || !item.title) {
    return null;
  }

  return {
    id: String(item.id),
    title: String(item.title),
    category: item.category ? String(item.category) : 'Frontend',
    status: ['Completado', 'En Progreso', 'Planeado'].includes(item.status)
      ? item.status
      : 'En Progreso',
    description: item.description ? String(item.description) : '',
    technologies: Array.isArray(item.technologies)
      ? item.technologies.map(t => String(t).trim()).filter(Boolean)
      : [],
    demoUrl: item.demoUrl ? String(item.demoUrl) : REPO_URL,
    source: item.source === 'api' ? 'api' : 'local',
    createdAt: item.createdAt || new Date().toISOString().split('T')[0],
    updatedAt: item.updatedAt || item.createdAt || new Date().toISOString().split('T')[0]
  };
}

/**
 * Carga la lista de proyectos desde LocalStorage (migrando v1 si existe).
 * @returns {{ projects: Array, error: string|null }}
 */
export function loadProjects() {
  try {
    const rawV2 = localStorage.getItem(STORAGE_KEY);
    if (rawV2 !== null) {
      const parsed = JSON.parse(rawV2);
      if (Array.isArray(parsed)) {
        return {
          projects: parsed.map(normalizeProject).filter(Boolean),
          error: null
        };
      }
      throw new Error('Formato JSON inválido en LocalStorage.');
    }

    // Migración transparente desde Avance 1 si existía en el navegador
    const rawLegacy = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawLegacy !== null) {
      const parsedLegacy = JSON.parse(rawLegacy);
      if (Array.isArray(parsedLegacy) && parsedLegacy.length > 0) {
        const migrated = parsedLegacy.map(normalizeProject).filter(Boolean);
        saveProjects(migrated);
        return { projects: migrated, error: null };
      }
    }

    const seeded = initialProjects.map(p => ({ ...p }));
    saveProjects(seeded);
    return { projects: seeded, error: null };
  } catch (error) {
    console.warn('[Storage Recovery] Fallo al leer LocalStorage, restaurando semilla:', error.message);
    const fallback = initialProjects.map(p => ({ ...p }));
    saveProjects(fallback);
    return {
      projects: fallback,
      error: 'Se detectaron datos dañados en LocalStorage y se restauró la copia segura.'
    };
  }
}

/**
 * Guarda la lista completa de proyectos en LocalStorage.
 * @param {Array} projects
 * @returns {{ ok: boolean, error: string|null }}
 */
export function saveProjects(projects) {
  try {
    if (!Array.isArray(projects)) {
      throw new Error('La colección de proyectos debe ser un arreglo.');
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    return { ok: true, error: null };
  } catch (error) {
    console.error('[Storage Error] No se pudo guardar en LocalStorage:', error);
    return {
      ok: false,
      error: 'No fue posible persistir los cambios en LocalStorage (cuota excedida o bloqueado).'
    };
  }
}

/**
 * Inserta un nuevo proyecto al inicio de la lista y persiste en LocalStorage.
 * @param {Array} currentProjects
 * @param {Object} newProject
 * @returns {{ projects: Array, ok: boolean, error: string|null }}
 */
export function createProjectRecord(currentProjects, newProject) {
  const normalized = normalizeProject(newProject);
  const updated = [normalized, ...currentProjects];
  const result = saveProjects(updated);
  return { projects: updated, ...result };
}

/**
 * Actualiza un proyecto existente por su ID y persiste en LocalStorage.
 * @param {Array} currentProjects
 * @param {string} id
 * @param {Object} updates
 * @returns {{ projects: Array, updatedItem: Object|null, ok: boolean, error: string|null }}
 */
export function updateProjectRecord(currentProjects, id, updates) {
  let updatedItem = null;
  const today = new Date().toISOString().split('T')[0];

  const updated = currentProjects.map(project => {
    if (project.id !== id) return project;
    updatedItem = normalizeProject({
      ...project,
      ...updates,
      id: project.id,
      createdAt: project.createdAt,
      updatedAt: today
    });
    return updatedItem;
  });

  const result = saveProjects(updated);
  return { projects: updated, updatedItem, ...result };
}

/**
 * Elimina un proyecto por su ID y persiste en LocalStorage.
 * @param {Array} currentProjects
 * @param {string} id
 * @returns {{ projects: Array, ok: boolean, error: string|null }}
 */
export function deleteProjectRecord(currentProjects, id) {
  const updated = currentProjects.filter(project => project.id !== id);
  const result = saveProjects(updated);
  return { projects: updated, ...result };
}

/**
 * Fusiona proyectos obtenidos de la Mock API evitando duplicados por ID.
 * @param {Array} currentProjects
 * @param {Array} externalProjects
 * @returns {{ projects: Array, addedCount: number, ok: boolean, error: string|null }}
 */
export function mergeExternalProjects(currentProjects, externalProjects) {
  const existingIds = new Set(currentProjects.map(p => p.id));
  const freshItems = externalProjects
    .map(normalizeProject)
    .filter(item => item && !existingIds.has(item.id));

  const updated = [...freshItems, ...currentProjects];
  const result = saveProjects(updated);
  return {
    projects: updated,
    addedCount: freshItems.length,
    ...result
  };
}

/**
 * Restablece el almacenamiento a los proyectos semilla iniciales.
 * @returns {{ projects: Array, ok: boolean, error: string|null }}
 */
export function resetToSeedProjects() {
  const seeded = initialProjects.map(p => ({ ...p }));
  const result = saveProjects(seeded);
  return { projects: seeded, ...result };
}

/**
 * Guarda el estado de filtros de búsqueda en SessionStorage.
 * @param {Object} filters
 */
export function saveFilterState(filters) {
  try {
    sessionStorage.setItem(FILTER_SESSION_KEY, JSON.stringify({ ...DEFAULT_FILTERS, ...filters }));
  } catch (error) {
    console.warn('[SessionStorage] No se pudo guardar el estado de filtros:', error);
  }
}

/**
 * Recupera el estado de filtros desde SessionStorage.
 * @returns {Object}
 */
export function loadFilterState() {
  try {
    const raw = sessionStorage.getItem(FILTER_SESSION_KEY);
    if (!raw) return { ...DEFAULT_FILTERS };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_FILTERS, ...parsed };
  } catch (error) {
    console.warn('[SessionStorage] Error al leer filtros guardados:', error);
    return { ...DEFAULT_FILTERS };
  }
}
