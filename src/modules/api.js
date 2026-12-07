/**
 * Módulo de consumo asíncrono de datos (Mock API - JSONPlaceholder).
 * Emplea fetch(), async / await, AbortController para timeout y manejo de errores.
 */
import { REPO_URL } from './mockData.js';

const MOCK_API_ENDPOINT = 'https://jsonplaceholder.typicode.com/posts';

const API_CATEGORY_MAP = ['Frontend', 'Backend', 'FullStack', 'Ingeniería de Software'];
const API_STATUS_MAP = ['En Progreso', 'Completado', 'Planeado'];
const API_TECH_PRESETS = [
  ['Fetch API', 'Async/Await', 'JSON', 'ES6+'],
  ['Vite', 'REST API', 'LocalStorage', 'CSS Grid'],
  ['JavaScript', 'Modular JS', 'Flexbox', 'HTML5']
];

/**
 * Transforma un registro crudo de JSONPlaceholder al esquema del portafolio.
 * @param {Object} post
 * @param {number} index
 * @returns {Object}
 */
function mapPostToProject(post, index) {
  const cleanTitle = post.title
    ? post.title.charAt(0).toUpperCase() + post.title.slice(1, 56)
    : `Módulo Externo #${post.id}`;

  const cleanBody = post.body
    ? post.body.replace(/\s+/g, ' ').trim()
    : 'Recurso sincronizado asíncronamente desde JSONPlaceholder.';

  return {
    id: `api-${post.id}`,
    title: `[API #${post.id}] ${cleanTitle}`,
    category: API_CATEGORY_MAP[index % API_CATEGORY_MAP.length],
    status: API_STATUS_MAP[index % API_STATUS_MAP.length],
    description: `${cleanBody.charAt(0).toUpperCase() + cleanBody.slice(1)}. (Sincronizado desde JSONPlaceholder userId #${post.userId}).`,
    technologies: API_TECH_PRESETS[index % API_TECH_PRESETS.length],
    demoUrl: REPO_URL,
    source: 'api',
    createdAt: new Date().toISOString().split('T')[0],
    updatedAt: new Date().toISOString().split('T')[0]
  };
}

/**
 * Obtiene proyectos demostrativos de forma asíncrona desde JSONPlaceholder.
 * @param {number} limit
 * @returns {Promise<Array>}
 */
export async function fetchExternalProjects(limit = 3) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(`${MOCK_API_ENDPOINT}?_limit=${limit}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status} al consultar la Mock API.`);
    }

    const payload = await response.json();
    if (!Array.isArray(payload)) {
      throw new Error('La respuesta de la API externa no tiene el formato esperado.');
    }

    return payload.map((item, idx) => mapPostToProject(item, idx));
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('Tiempo de espera agotado al conectar con JSONPlaceholder.');
    }
    throw new Error(error.message || 'No fue posible conectar con la Mock API.');
  } finally {
    clearTimeout(timeoutId);
  }
}
