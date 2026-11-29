/**
 * Módulo de almacenamiento y persistencia en LocalStorage
 * Implementa try/catch y validación de integridad para evitar caídas
 */
import { initialProjects } from './mockData.js';

const STORAGE_KEY = 'cesun_portfolio_projects_v1';

/**
 * Obtiene la lista de proyectos almacenada en LocalStorage.
 * Si no existe, inicializa el almacenamiento con los datos semilla (mockData).
 * @returns {Array} Lista de proyectos
 */
export function loadProjects() {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);
    if (!rawData) {
      // Inicializar con proyectos por defecto
      saveProjects(initialProjects);
      return [...initialProjects];
    }
    const parsed = JSON.parse(rawData);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    console.warn('[Storage] Datos corruptos en LocalStorage. Reinicializando.');
    saveProjects(initialProjects);
    return [...initialProjects];
  } catch (error) {
    console.error('[Storage Error] Fallo al recuperar datos de LocalStorage:', error);
    return [...initialProjects];
  }
}

/**
 * Guarda la lista de proyectos en LocalStorage de forma segura.
 * @param {Array} projects 
 * @returns {boolean} true si se guardó con éxito
 */
export function saveProjects(projects) {
  try {
    if (!Array.isArray(projects)) {
      throw new Error('El argumento debe ser un arreglo de proyectos.');
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    return true;
  } catch (error) {
    console.error('[Storage Error] No se pudo guardar en LocalStorage:', error);
    return false;
  }
}

/**
 * Agrega un nuevo proyecto al almacenamiento
 * @param {Object} newProject 
 * @returns {Array} Nueva lista completa de proyectos
 */
export function addProject(newProject) {
  const current = loadProjects();
  const updated = [newProject, ...current];
  saveProjects(updated);
  return updated;
}

/**
 * Restablece los datos a los valores semilla
 * @returns {Array}
 */
export function resetToSeedProjects() {
  saveProjects(initialProjects);
  return [...initialProjects];
}
