# 🚀 Sistema de Gestión de Proyectos Dinámico & Portafolio Interactivo — Proyecto Final

> **Institución:** Centro de Estudios Superiores del Noroeste (CESUN Universidad)  
> **Carrera:** Licenciatura en Ingeniería en Desarrollo de Software  
> **Asignatura:** Desarrollo de Software Frontend I  
> **Profesor:** Mtro. José Alfredo Martínez Cosío  
> **Alumno:** Cesar Enrique Prado Prado (Matrícula: 2402230132)  
> **Grupo:** 08IDESVA | **Cuatrimestre:** Octavo | **Actividad:** 7.1 Producto Final de Aprendizaje (Proyecto Final — Semana 14)

---

## 📌 1. Panorama General del Proyecto

Este proyecto constituye el **Producto Integrador Final** de la asignatura **Desarrollo de Software Frontend I**, consolidando la evolución iniciada en el Avance 1 (Act. 5.2) y el Avance 2 (Act. 6.2). Se trata de una aplicación web modular y responsiva (*DevHub / Sistema de Gestión de Proyectos Dinámico*) construida exclusivamente con estándares nativos (**HTML5 Semántico**, **CSS3 moderno con variables en `:root`, Flexbox y CSS Grid** y **JavaScript Vanilla ES6+**) empaquetada con **Vite 5**.

La aplicación permite crear, leer, editar, cambiar de estado y eliminar proyectos mediante un ciclo **CRUD** estable, persistir la información de manera segura en **`localStorage`** y **`sessionStorage`** (protegido con `try / catch`), sincronizar registros externos de forma asíncrona desde la Mock API pública **JSONPlaceholder** (`fetch` + `async / await`), y filtrar registros en tiempo real con `.filter()` sin depender de frameworks pesados ni cuadros de diálogo intrusivos (`alert()` / `confirm()`).

---

## 🚀 2. Características Técnicas (Rúbrica Proyecto Final)

1. **Ciclo CRUD Completo y Estable (`src/main.js`, `src/modules/storage.js`):**
   - **Create (Crear):** Formulario semántico (`#project-form`) con validación en tiempo real en el DOM (`src/modules/validation.js`), mensajes de error en línea y retroalimentación no intrusiva.
   - **Read (Leer):** Renderizado dinámico con `.map()` y *template literals* en tarjetas CSS Grid, acompañado de una barra de métricas KPI (`Total Registrados`, `Completados`, `En Progreso`, `Mostrando Ahora`).
   - **Update (Actualizar):** Modal accesible de edición completa (`#edit-modal`) que reutiliza el motor de validación y restaura el foco al cerrarse, además de un botón de cambio rápido de estado cíclico (`Planeado` → `En Progreso` → `Completado`).
   - **Delete (Eliminar):** Modal de confirmación propio en el DOM (`#delete-modal`) con soporte para cierre mediante tecla `Escape` y actualización inmediata en memoria y `localStorage`.
2. **Arquitectura Modular ES6+ Limpia:**
   - Separación estricta de responsabilidades entre almacenamiento (`storage.js`), consumo HTTP asíncrono (`api.js`), validación (`validation.js`), datos semilla (`mockData.js`), renderizado de interfaz (`ui.js`) y orquestación (`main.js`).
3. **Persistencia Protegida y Consumo Asíncrono (`storage.js` & `api.js`):**
   - Lectura y escritura en `localStorage` protegida con `try / catch`, normalización de esquemas y migración transparente `v1` → `v2`.
   - Conservación del estado de búsqueda, filtros y ordenamiento en `sessionStorage`.
   - Consumo asíncrono desde `https://jsonplaceholder.typicode.com/posts` mediante `fetch()`, `async / await`, `AbortController` (timeout de 8s) y validación de `response.ok`, mostrando *loading skeletons*, banner de estado con botón **Reintentar** y notificaciones *toast*.
4. **Filtrado Dinámico y Búsqueda en Tiempo Real:**
   - Filtrado instantáneo por texto (título, descripción, categoría o tecnologías), selector de categoría, selector de estado y ordenamiento (`más recientes`, `más antiguos`, `título A-Z`) usando `Array.prototype.filter()`.
5. **Pulido Visual y Responsividad CSS (`src/styles/style.css`):**
   - Variables CSS en `:root`, cabecera fija translúcida, Flexbox para navegación/controles, CSS Grid (`repeat(auto-fill, minmax(min(100%, 320px), 1fr))`) y media queries para escritorio, tablet y móvil sin desbordamiento horizontal.

---

## 📂 3. Estructura de Directorios

```text
Portafolio_Personal_Interactivo/
├── .github/
│   └── workflows/
│       └── deploy.yml       # Despliegue continuo (CI/CD) hacia GitHub Pages
├── .gitignore
├── index.html               # HTML5 semántico, formularios, KPIs, filtros y modales CRUD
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

1. **Clonar el repositorio:**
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
   *Abre en tu navegador el enlace local indicado por Vite (por defecto `http://localhost:5174/Portafolio_Personal_Interactivo/`).*

4. **Compilar para producción y previsualizar:**
   ```bash
   npm run build
   npm run preview
   ```

---

## 🔗 5. Enlaces del Proyecto

- **Repositorio Público en GitHub:** [https://github.com/CesarP-Prado/Portafolio_Personal_Interactivo](https://github.com/CesarP-Prado/Portafolio_Personal_Interactivo)
- **Demo en Vivo (GitHub Pages):** [https://cesarp-prado.github.io/Portafolio_Personal_Interactivo/](https://cesarp-prado.github.io/Portafolio_Personal_Interactivo/)
