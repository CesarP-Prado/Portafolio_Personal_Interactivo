# 🚀 Portafolio Personal Interactivo — Avance 2 (Gestión Dinámica, CRUD y Asincronía)

> **Institución:** Centro de Estudios Superiores del Noroeste (CESUN Universidad)  
> **Carrera:** Licenciatura en Ingeniería en Desarrollo de Software  
> **Asignatura:** Desarrollo de Software Frontend I  
> **Profesor:** Mtro. José Alfredo Martínez Cosío  
> **Alumno:** Cesar Enrique Prado Prado (Matrícula: 2402230132)  
> **Grupo:** 08IDESVA | **Cuatrimestre:** Octavo | **Semana:** Semana 6 (Avance 2)

---

## 📌 1. Panorama General del Proyecto

Este proyecto corresponde a la evolución hacia el **Avance 2 (Persistencia Consolidada, Asincronía y Operaciones CRUD)** del proyecto integrador de la materia **Desarrollo de Software Frontend I**. Se trata de una aplicación web interactiva tipo *DevHub / Portafolio Dinámico* construida con estándares modernos nativos (**HTML5 Semántico**, **CSS3 con variables en `:root`, Flexbox y CSS Grid** y **JavaScript Vanilla ES6+**) empaquetada con **Vite 5**.

En esta segunda entrega se consolida la arquitectura modular incorporando operaciones **CRUD** completas (Crear, Leer, Actualizar y Eliminar), persistencia segura en **`localStorage`** y **`sessionStorage`** protegida con bloques `try / catch`, consumo asíncrono de una **Mock API (`JSONPlaceholder`)** mediante `fetch()` y `async / await`, y un sistema de **búsqueda y filtrado multicriterio** en tiempo real con `.filter()`.

---

## 🚀 2. Características Implementadas (Rúbrica Avance 2)

1. **Persistencia Consolidada y Manejo Seguro de JSON (`src/modules/storage.js`):**
   - Operaciones `loadProjects`, `saveProjects`, `createProjectRecord`, `updateProjectRecord`, `deleteProjectRecord`, `mergeExternalProjects` y `resetToSeedProjects`.
   - Protección integral con `try / catch` frente a datos corruptos en `localStorage` o límites de cuota, con migración transparente desde Avance 1 (`v1` → `v2`).
   - Persistencia del estado de búsqueda, filtros y ordenamiento de la sesión en `sessionStorage` (`loadFilterState`, `saveFilterState`).
2. **Consumo Asíncrono de Mock API (`src/modules/api.js`):**
   - Integración con `https://jsonplaceholder.typicode.com/posts` usando `fetch()` y `async / await`.
   - Control de tiempo de espera mediante `AbortController`, validación de `response.ok` y transformación limpia de registros externos evitando duplicados.
   - Estados visuales dedicados en la interfaz: esqueletos animados de carga (*skeletons*), banner de estado asíncrono con botón de **Reintentar** ante fallos de red y notificación de sincronización.
3. **Ciclo CRUD Completo y Sin Alertas Bloqueantes:**
   - **Create:** Formulario semántico con validación en tiempo real en el DOM (`src/modules/validation.js`), sin `alert()`.
   - **Read:** Renderizado dinámico con `.map()` y *template literals* en tarjetas CSS Grid, además de barra de métricas KPI (Total, Completados, En Progreso, Mostrando).
   - **Update:** Modal accesible de edición completa (`#edit-modal`) reutilizando el módulo de validación, más botón de cambio rápido de estado cíclico (`Planeado` → `En Progreso` → `Completado`) directamente en cada tarjeta.
   - **Delete:** Modal de confirmación no bloqueante en el DOM (`#delete-modal`) antes de eliminar un registro.
4. **Búsqueda y Filtrado Dinámico (`src/main.js`):**
   - Búsqueda en tiempo real por título, descripción, categoría o tecnologías usando `.filter()`.
   - Filtros combinables por categoría, estado y ordenamiento (`más recientes`, `más antiguos`, `título A-Z`), con estado vacío diferenciado cuando no hay coincidencias y botón de reinicio rápido.
5. **Diseño Visual Pulido y Responsivo (`src/styles/style.css`):**
   - Variables CSS en `:root`, cabecera fija con *glassmorphism*, fondo con retícula sutil en Hero, franjas de color por estado en tarjetas, badges semánticos, notificaciones *toast* flotantes y diseño adaptable a escritorio, tablet y móvil sin desbordamiento horizontal.

---

## 📂 3. Estructura de Directorios

```text
Portafolio_Personal_Interactivo/
├── .gitignore
├── index.html               # HTML5 semántico + formularios, filtros y modales CRUD
├── package.json             # Dependencias y scripts de Vite
├── README.md                # Documentación técnica y guía de ejecución
├── vite.config.js           # Configuración del servidor Vite y build de producción
└── src/
    ├── main.js              # Orquestación de estado, filtros .filter(), CRUD y eventos
    ├── modules/
    │   ├── api.js           # Consumo asíncrono (fetch + async/await) de JSONPlaceholder
    │   ├── mockData.js      # Proyectos semilla iniciales y URL del repositorio
    │   ├── storage.js       # Persistencia LocalStorage/SessionStorage con try/catch
    │   ├── ui.js            # Renderizado .map(), skeletons, KPIs, banners y toasts
    │   └── validation.js    # Validación reutilizable para formularios de alta y edición
    └── styles/
        └── style.css        # Variables :root, Flexbox, CSS Grid, estados y responsividad
```

---

## 🛠️ 4. Instrucciones de Instalación y Ejecución

### Prerrequisitos
- **Node.js** (versión 18.x o superior).
- Gestor de paquetes **npm** (v9 o superior).

### Pasos de ejecución local

1. **Clonar el repositorio o abrir la carpeta del proyecto:**
   ```bash
   git clone https://github.com/CesarP-Prado/Portafolio_Personal_Interactivo.git
   cd Portafolio_Personal_Interactivo
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo con Vite:**
   ```bash
   npm run dev
   ```
   *Abre en tu navegador el enlace local indicado por Vite (por defecto `http://localhost:5174/`).*

4. **Compilar para producción y previsualizar:**
   ```bash
   npm run build
   npm run preview
   ```

---

## 🔗 5. Enlace al Repositorio y Demo en Vivo (GitHub Pages)

- **Repositorio Público:** [https://github.com/CesarP-Prado/Portafolio_Personal_Interactivo](https://github.com/CesarP-Prado/Portafolio_Personal_Interactivo)
- **Demo en Vivo (GitHub Pages):** [https://cesarp-prado.github.io/Portafolio_Personal_Interactivo/](https://cesarp-prado.github.io/Portafolio_Personal_Interactivo/)
