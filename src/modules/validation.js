/**
 * Módulo de validación reutilizable para formularios de creación y edición.
 * Muestra errores visuales directamente en el DOM sin usar alert().
 */
import { REPO_URL } from './mockData.js';

const VALID_STATUSES = ['En Progreso', 'Completado', 'Planeado'];

/**
 * Valida un diccionario plano de valores de proyecto.
 * @param {Object} rawValues
 * @returns {{ isValid: boolean, errors: Object, data: Object }}
 */
export function validateProjectValues(rawValues) {
  const errors = {};

  const title = (rawValues.title || '').trim();
  const category = (rawValues.category || '').trim();
  const status = (rawValues.status || 'En Progreso').trim();
  const techRaw = (rawValues.technologies || '').trim();
  const description = (rawValues.description || '').trim();
  const demoUrl = (rawValues.demoUrl || '').trim();

  if (!title) {
    errors.title = 'El título del proyecto es obligatorio.';
  } else if (title.length < 4) {
    errors.title = 'El título debe tener al menos 4 caracteres.';
  }

  if (!category) {
    errors.category = 'Selecciona una categoría válida para el proyecto.';
  }

  if (!VALID_STATUSES.includes(status)) {
    errors.status = 'Selecciona un estado válido.';
  }

  const technologies = techRaw
    ? techRaw.split(',').map(t => t.trim()).filter(Boolean)
    : [];

  if (technologies.length === 0) {
    errors.technologies = 'Ingresa al menos una tecnología separada por comas.';
  }

  if (!description) {
    errors.description = 'La descripción técnica es obligatoria.';
  } else if (description.length < 15) {
    errors.description = 'La descripción debe tener al menos 15 caracteres.';
  }

  if (demoUrl) {
    const urlPattern = /^https?:\/\/[^\s/$.?#].[^\s]*$/i;
    if (!urlPattern.test(demoUrl)) {
      errors.demoUrl = 'Ingresa una URL completa que inicie con http:// o https://.';
    }
  }

  const today = new Date().toISOString().split('T')[0];

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data: {
      id: rawValues.id || `proj-${Date.now()}`,
      title,
      category,
      status,
      technologies,
      description,
      demoUrl: demoUrl || REPO_URL,
      source: rawValues.source || 'local',
      createdAt: rawValues.createdAt || today,
      updatedAt: today
    }
  };
}

/**
 * Extrae valores de un formulario usando un prefijo de ID ('project' o 'edit').
 * @param {HTMLFormElement} formElement
 * @param {string} prefix
 * @returns {{ isValid: boolean, errors: Object, data: Object }}
 */
export function validateProjectForm(formElement, prefix = 'project') {
  const getVal = suffix => {
    const el = formElement.querySelector(`#${prefix}-${suffix}`);
    return el ? el.value : '';
  };

  return validateProjectValues({
    id: prefix === 'edit' ? getVal('project-id') : undefined,
    title: getVal('title'),
    category: getVal('category'),
    status: getVal('status'),
    technologies: getVal('tech'),
    demoUrl: getVal('url'),
    description: getVal('desc')
  });
}

function getFieldSelectors(prefix) {
  return {
    title: { input: `#${prefix}-title`, error: `#error-${prefix}-title` },
    category: { input: `#${prefix}-category`, error: `#error-${prefix}-category` },
    status: { input: `#${prefix}-status`, error: `#error-${prefix}-status` },
    technologies: { input: `#${prefix}-tech`, error: `#error-${prefix}-tech` },
    description: { input: `#${prefix}-desc`, error: `#error-${prefix}-desc` },
    demoUrl: { input: `#${prefix}-url`, error: `#error-${prefix}-url` }
  };
}

/**
 * Renderiza los errores visuales debajo de cada campo y en el banner del formulario.
 * @param {HTMLFormElement} formElement
 * @param {Object} errors
 * @param {string} prefix
 */
export function renderFormErrors(formElement, errors, prefix = 'project') {
  clearFormErrors(formElement);
  const map = getFieldSelectors(prefix);

  Object.entries(errors).forEach(([field, message]) => {
    const selectors = map[field];
    if (!selectors) return;

    const errorEl = formElement.querySelector(selectors.error);
    const inputEl = formElement.querySelector(selectors.input);

    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('visible');
    }
    if (inputEl) {
      inputEl.classList.add('input-invalid');
      inputEl.setAttribute('aria-invalid', 'true');
    }
  });

  const feedbackId = prefix === 'edit' ? '#edit-global-feedback' : '#form-global-feedback';
  const globalAlert = formElement.querySelector(feedbackId);
  if (globalAlert) {
    globalAlert.textContent = 'Por favor corrige los campos marcados en rojo antes de guardar.';
    globalAlert.className = 'form-feedback feedback-error visible';
  }
}

/**
 * Limpia los errores visuales de un formulario.
 * @param {HTMLFormElement} formElement
 */
export function clearFormErrors(formElement) {
  if (!formElement) return;
  formElement.querySelectorAll('.error-message').forEach(el => {
    el.textContent = '';
    el.classList.remove('visible');
  });

  formElement.querySelectorAll('.input-invalid').forEach(el => {
    el.classList.remove('input-invalid');
    el.removeAttribute('aria-invalid');
  });

  formElement.querySelectorAll('.form-feedback').forEach(el => {
    el.textContent = '';
    el.className = 'form-feedback';
  });
}

/**
 * Muestra retroalimentación de éxito dentro del formulario.
 * @param {HTMLFormElement} formElement
 * @param {string} message
 */
export function showFormSuccess(formElement, message) {
  clearFormErrors(formElement);
  const globalAlert = formElement.querySelector('#form-global-feedback');
  if (globalAlert) {
    globalAlert.textContent = message;
    globalAlert.className = 'form-feedback feedback-success visible';
    setTimeout(() => {
      globalAlert.classList.remove('visible');
    }, 4500);
  }
}
