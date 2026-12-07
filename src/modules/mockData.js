/**
 * Datos semilla iniciales para el Portafolio Personal Interactivo
 * Incluye estado, categoría, tecnologías y enlaces reales al repositorio.
 */
export const REPO_URL = 'https://github.com/CesarP-Prado/Portafolio_Personal_Interactivo';

export const initialProjects = [
  {
    id: 'proj-1',
    title: 'Sistema de Autenticación y Control de Acceso',
    category: 'FullStack',
    status: 'Completado',
    description:
      'Aplicación modular con validación de credenciales en cliente, consumo de API REST protegida y manejo seguro de tokens JWT en sesión.',
    technologies: ['JavaScript ES6', 'REST API', 'CSS Moderno', 'JWT'],
    demoUrl: REPO_URL,
    source: 'local',
    createdAt: '2026-11-15',
    updatedAt: '2026-11-28'
  },
  {
    id: 'proj-2',
    title: 'Catálogo Dinámico con CSS Grid y Consumo Asíncrono',
    category: 'Frontend',
    status: 'En Progreso',
    description:
      'Portal interactivo con tarjetas responsivas, consumo asíncrono de Mock API (JSONPlaceholder), filtros dinámicos y estados visuales de carga y error.',
    technologies: ['Vite', 'CSS Grid', 'Fetch API', 'Flexbox'],
    demoUrl: REPO_URL,
    source: 'local',
    createdAt: '2026-11-22',
    updatedAt: '2026-12-04'
  },
  {
    id: 'proj-3',
    title: 'Métricas y Calidad en Proyectos de Software',
    category: 'Ingeniería de Software',
    status: 'Completado',
    description:
      'Dashboard de seguimiento analítico para evaluación de métricas de software, deuda técnica y estimación de esfuerzo en proyectos de inversión.',
    technologies: ['JavaScript', 'Chart.js', 'Arquitectura Limpia', 'HTML5'],
    demoUrl: REPO_URL,
    source: 'local',
    createdAt: '2026-11-25',
    updatedAt: '2026-12-01'
  },
  {
    id: 'proj-4',
    title: 'Microservicio REST de Inventario y Pedidos',
    category: 'Backend',
    status: 'Planeado',
    description:
      'Servicio RESTful con endpoints documentados en OpenAPI, validación de esquemas JSON y manejo estructurado de errores de base de datos.',
    technologies: ['Node.js', 'Express', 'SQL Server', 'OpenAPI'],
    demoUrl: REPO_URL,
    source: 'local',
    createdAt: '2026-12-02',
    updatedAt: '2026-12-02'
  }
];
