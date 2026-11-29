/**
 * Entrada principal de la aplicación (JavaScript ES6+ modular)
 * Orquesta la lógica de almacenamiento, validación y renderizado en el DOM
 */
import { loadProjects, addProject, saveProjects, resetToSeedProjects } from './modules/storage.js';
import { validateProjectForm, renderFormErrors, clearFormErrors, showFormSuccess } from './modules/validation.js';
import { renderProjectsGrid, updateProjectCounter } from './modules/ui.js';

// Estado reactivo en memoria
let currentProjects = [];

// Elementos del DOM
const formElement = document.querySelector('#project-form');
const projectsGrid = document.querySelector('#projects-grid');
const counterElement = document.querySelector('#projects-counter');
const btnRestoreSeeds = document.querySelector('#btn-restore-seeds');
const btnResetForm = document.querySelector('#btn-reset-form');

/**
 * Inicialización de la aplicación
 */
function init() {
  console.log('[Portafolio Interactivo] Inicializando aplicación en Vite con ES6+...');

  // 1. Cargar proyectos desde LocalStorage
  currentProjects = loadProjects();

  // 2. Renderizar estado inicial en el DOM
  refreshUI();

  // 3. Vincular Event Listeners
  setupEventListeners();

  console.log(`[Portafolio Interactivo] ${currentProjects.length} proyectos cargados exitosamente.`);
}

/**
 * Refresca todos los componentes dependientes del estado visual
 */
function refreshUI() {
  renderProjectsGrid(currentProjects, projectsGrid);
  updateProjectCounter(currentProjects.length, counterElement);
}

/**
 * Configuración de eventos de usuario
 */
function setupEventListeners() {
  // Manejo de envío de formulario (Submit)
  if (formElement) {
    formElement.addEventListener('submit', handleFormSubmit);

    // Limpieza dinámica de errores al escribir
    formElement.querySelectorAll('.form-control').forEach(input => {
      input.addEventListener('input', () => {
        if (input.classList.contains('input-invalid')) {
          input.classList.remove('input-invalid');
          const errorSpan = formElement.querySelector(`#error-${input.id}`);
          if (errorSpan) {
            errorSpan.textContent = '';
            errorSpan.classList.remove('visible');
          }
        }
      });
    });
  }

  // Botón Limpiar Formulario
  if (btnResetForm) {
    btnResetForm.addEventListener('click', () => {
      clearFormErrors(formElement);
    });
  }

  // Botón de Restaurar Semilla demostrativa
  if (btnRestoreSeeds) {
    btnRestoreSeeds.addEventListener('click', () => {
      currentProjects = resetToSeedProjects();
      refreshUI();
      console.log('[Portafolio] Datos demostrativos restaurados.');
    });
  }

  // Delegación de eventos para eliminar tarjetas dentro de la galería
  if (projectsGrid) {
    projectsGrid.addEventListener('click', handleGridActions);
  }
}

/**
 * Procesa el envío del formulario con validación visual en el DOM
 * @param {Event} e 
 */
function handleFormSubmit(e) {
  // PREVENIR RECARGA POR DEFECTO DEL NAVEGADOR (Mandatorio Rúbrica)
  e.preventDefault();

  // Validar entradas
  const validation = validateProjectForm(formElement);

  if (!validation.isValid) {
    // Mostrar errores en pantalla (sin alert)
    renderFormErrors(formElement, validation.errors);
    return;
  }

  // Guardar proyecto en almacenamiento
  currentProjects = addProject(validation.data);

  // Actualizar la interfaz de usuario
  refreshUI();

  // Notificar éxito visualmente en el DOM
  showFormSuccess(
    formElement, 
    `¡Proyecto "${validation.data.title}" registrado y persistido en LocalStorage con éxito!`
  );

  // Limpiar campos del formulario
  formElement.reset();

  // Desplazamiento suave hacia la galería para observar el nuevo elemento
  const newCard = projectsGrid.querySelector(`[data-id="${validation.data.id}"]`);
  if (newCard) {
    newCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

/**
 * Maneja acciones dentro de las tarjetas (ej. eliminar)
 * @param {Event} e 
 */
function handleGridActions(e) {
  const deleteBtn = e.target.closest('[data-action="delete"]');
  if (deleteBtn) {
    const projectId = deleteBtn.getAttribute('data-id');
    if (projectId) {
      currentProjects = currentProjects.filter(p => p.id !== projectId);
      saveProjects(currentProjects);
      refreshUI();
      console.log(`[Portafolio] Proyecto ${projectId} eliminado.`);
    }
  }
}

// Iniciar aplicación al cargar el DOM
document.addEventListener('DOMContentLoaded', init);
