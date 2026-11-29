/**
 * Módulo de validación de entradas de usuario
 * Muestra y limpia mensajes de error visuales en el DOM (sin alert())
 */

/**
 * Valida los datos del formulario de nuevo proyecto
 * @param {HTMLFormElement} formElement 
 * @returns {{isValid: boolean, errors: Object, data: Object}}
 */
export function validateProjectForm(formElement) {
  const errors = {};

  const titleInput = formElement.querySelector('#project-title');
  const categorySelect = formElement.querySelector('#project-category');
  const techInput = formElement.querySelector('#project-tech');
  const descTextarea = formElement.querySelector('#project-desc');
  const urlInput = formElement.querySelector('#project-url');

  const title = titleInput ? titleInput.value.trim() : '';
  const category = categorySelect ? categorySelect.value.trim() : '';
  const techRaw = techInput ? techInput.value.trim() : '';
  const description = descTextarea ? descTextarea.value.trim() : '';
  const demoUrl = urlInput ? urlInput.value.trim() : '';

  // 1. Validación de Título
  if (!title) {
    errors.title = 'El título del proyecto es obligatorio.';
  } else if (title.length < 4) {
    errors.title = 'El título debe tener al menos 4 caracteres.';
  }

  // 2. Validación de Categoría
  if (!category) {
    errors.category = 'Selecciona una categoría válida para el proyecto.';
  }

  // 3. Validación de Tecnologías
  if (!techRaw) {
    errors.technologies = 'Ingresa al menos una tecnología separada por comas.';
  }

  // 4. Validación de Descripción
  if (!description) {
    errors.description = 'La descripción del proyecto es obligatoria.';
  } else if (description.length < 15) {
    errors.description = 'La descripción debe tener al menos 15 caracteres explicativos.';
  }

  // 5. Validación opcional de URL
  if (demoUrl) {
    const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/i;
    if (!urlPattern.test(demoUrl)) {
      errors.demoUrl = 'Ingresa una URL válida (ej. https://github.com/usuario/repo).';
    }
  }

  const isValid = Object.keys(errors).length === 0;

  // Procesar arreglo de tecnologías limpias
  const technologies = techRaw
    ? techRaw.split(',').map(t => t.trim()).filter(Boolean)
    : [];

  return {
    isValid,
    errors,
    data: {
      id: `proj-${Date.now()}`,
      title,
      category,
      technologies,
      description,
      demoUrl: demoUrl || 'https://github.com/CesarPrado',
      featured: false,
      createdAt: new Date().toISOString().split('T')[0]
    }
  };
}

/**
 * Renderiza los errores visuales en los contenedores del DOM
 * @param {HTMLFormElement} formElement 
 * @param {Object} errors 
 */
export function renderFormErrors(formElement, errors) {
  // Limpiar errores previos
  clearFormErrors(formElement);

  // Mapeo campo -> selector de mensaje de error
  const fieldErrorMap = {
    title: '#error-project-title',
    category: '#error-project-category',
    technologies: '#error-project-tech',
    description: '#error-project-desc',
    demoUrl: '#error-project-url'
  };

  const inputMap = {
    title: '#project-title',
    category: '#project-category',
    technologies: '#project-tech',
    description: '#project-desc',
    demoUrl: '#project-url'
  };

  // Asignar mensajes de error e indicar borde de error
  Object.entries(errors).forEach(([field, message]) => {
    const errorContainer = formElement.querySelector(fieldErrorMap[field]);
    const inputElement = formElement.querySelector(inputMap[field]);

    if (errorContainer) {
      errorContainer.textContent = message;
      errorContainer.classList.add('visible');
    }

    if (inputElement) {
      inputElement.classList.add('input-invalid');
      inputElement.setAttribute('aria-invalid', 'true');
    }
  });

  // Mensaje de alerta general en el formulario
  const globalAlert = formElement.querySelector('#form-global-feedback');
  if (globalAlert) {
    globalAlert.textContent = 'Por favor corrige los campos marcados en rojo antes de continuar.';
    globalAlert.className = 'form-feedback feedback-error visible';
  }
}

/**
 * Limpia los errores visuales del formulario
 * @param {HTMLFormElement} formElement 
 */
export function clearFormErrors(formElement) {
  formElement.querySelectorAll('.error-message').forEach(el => {
    el.textContent = '';
    el.classList.remove('visible');
  });

  formElement.querySelectorAll('.input-invalid').forEach(el => {
    el.classList.remove('input-invalid');
    el.removeAttribute('aria-invalid');
  });

  const globalAlert = formElement.querySelector('#form-global-feedback');
  if (globalAlert) {
    globalAlert.textContent = '';
    globalAlert.className = 'form-feedback';
  }
}

/**
 * Muestra mensaje de éxito en el formulario
 * @param {HTMLFormElement} formElement 
 * @param {string} message 
 */
export function showFormSuccess(formElement, message) {
  clearFormErrors(formElement);
  const globalAlert = formElement.querySelector('#form-global-feedback');
  if (globalAlert) {
    globalAlert.textContent = message;
    globalAlert.className = 'form-feedback feedback-success visible';

    // Ocultar mensaje después de 4 segundos
    setTimeout(() => {
      globalAlert.classList.remove('visible');
    }, 4000);
  }
}
