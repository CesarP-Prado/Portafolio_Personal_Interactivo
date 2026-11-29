# 🌟 Portafolio Personal Interactivo — Avance 1

> **Institución:** Centro de Estudios Superiores del Noroeste (CESUN Universidad)  
> **Carrera:** Licenciatura en Ingeniería en Desarrollo de Software  
> **Asignatura:** Desarrollo de Software Frontend I  
> **Profesor:** Mtro. José Alfredo Martínez Cosío  
> **Alumno:** Cesar Enrique Prado Prado (Matrícula: 2402230132)  
> **Grupo:** 08IDESVA | **Cuatrimestre:** Octavo | **Semana:** Semana 5 (Avance 1)

---

## 📌 1. Panorama General del Proyecto

Este proyecto corresponde a la entrega del **Avance 1 (Cimentación Visual, Modularidad y Flujo Inicial)** del proyecto integrador de la materia **Desarrollo de Software Frontend I**. Se trata de una aplicación web interactiva que funciona como un portafolio profesional para mostrar proyectos, capacidades y habilidades técnicas de desarrollo de software.

La aplicación ha sido desarrollada utilizando estándares modernos de desarrollo FrontEnd sin librerías ni frameworks pesados (JavaScript Vanilla ES6+), empaquetada mediante **Vite**, maquetada con **HTML5 Semántico**, estilizada con **CSS Grid y Flexbox**, e implementando validación de formularios en el DOM y persistencia segura en **LocalStorage**.

---

## 🚀 2. Características Principales Implementadas (Rúbrica Avance 1)

1. **Arquitectura y Modularidad ES6+:**
   - Estructuración limpia en módulos nativos de JavaScript con `import` y `export`.
   - Separación de responsabilidades:
     - `src/modules/storage.js`: Persistencia segura en `LocalStorage` con manejo de excepciones `try / catch`.
     - `src/modules/validation.js`: Validación en cliente de campos con retroalimentación visual en el DOM (sin `alert()`).
     - `src/modules/ui.js`: Renderizado dinámico de tarjetas con `Array.prototype.map()`, template literals y actualización del contador.
     - `src/modules/mockData.js`: Semilla inicial de proyectos demostrativos.
     - `src/main.js`: Orquestador principal de eventos y ciclo de vida de la aplicación.
2. **Diseño y Maquetación CSS Moderna:**
   - Variables CSS centralizadas en `:root` para colores, tipografía, radios y sombras.
   - Alineación y distribución con **Flexbox** en cabecera, barra de navegación, hero y botones.
   - Galería de tarjetas responsiva basada en **CSS Grid** (`repeat(auto-fill, minmax(320px, 1fr))`).
   - Estados visuales interactivos: hover en tarjetas, badges para roles/tecnologías y efecto `pulse` en el contador.
3. **Captura y Validación Visual de Formulario:**
   - Formulario semántico con 5 campos de captura (Título, Categoría, Tecnologías, Enlace y Descripción).
   - Control del evento `submit` con `e.preventDefault()` para evitar recargas del navegador.
   - Feedback visual en tiempo real en el DOM ante campos vacíos o inválidos, indicando mensajes específicos y resaltando bordes en rojo.
   - Notificación visual de éxito (banner verde) tras un registro exitoso.
4. **Renderizado Dinámico y Persistencia Inicial:**
   - Renderizado dinámico de tarjetas en el DOM mediante el método `.map()` y template literals.
   - Guardado automático e inmediato en `LocalStorage` (`JSON.stringify`).
   - Recuperación al recargar (`F5`) o abrir una nueva sesión (`JSON.parse`).
   - Contador de proyectos activo en tiempo real (`updateProjectCounter`).
   - Soporte para eliminación individual de proyectos y botón para restaurar la semilla inicial.

---

## 📂 3. Estructura de Directorios

```text
Portafolio_Personal_Interactivo/
├── .gitignore
├── index.html               # Estructura semántica HTML5 (<header>, <nav>, <main>, <section>, <form>, <footer>)
├── package.json             # Configuración del proyecto, scripts y dependencias de Vite
├── README.md                # Documentación oficial de arquitectura y ejecución
├── vite.config.js           # Configuración del bundler Vite (servidor, puertos, build)
└── src/
    ├── main.js              # Script principal y orquestador de eventos
    ├── modules/
    │   ├── mockData.js      # Datos semilla iniciales del portafolio
    │   ├── storage.js       # Persistencia en LocalStorage con try/catch
    │   ├── ui.js            # Renderizado dinámico con .map() y contador
    │   └── validation.js    # Reglas de validación y feedback visual en DOM
    └── styles/
        └── style.css        # Variables en :root, Flexbox, CSS Grid y microinteracciones
```

---

## 🛠️ 4. Instrucciones de Instalación y Ejecución

### Prerrequisitos
- **Node.js** (versión 18.x o superior recomendada).
- Gestor de paquetes **npm** (v9 o superior).

### Pasos de ejecución local

1. **Abrir la terminal en la carpeta del proyecto:**
   ```bash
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
   *La terminal mostrará la URL local (por defecto `http://localhost:5174/` o `http://localhost:5173/`). Abre ese enlace en tu navegador.*

4. **Compilar para producción (Build):**
   ```bash
   npm run build
   ```
   *Genera los archivos optimizados y minificados en el directorio `dist/`.*

5. **Previsualizar la compilación de producción:**
   ```bash
   npm run preview
   ```

---

## 🔗 5. Enlace al Repositorio de GitHub

El repositorio público en GitHub se encuentra alojado en:
👉 **[https://github.com/CesarPrado/Portafolio_Personal_Interactivo](https://github.com/CesarPrado/Portafolio_Personal_Interactivo)**

*(Para subir los cambios locales por primera vez, ejecuta en tu terminal:)*
```bash
git remote add origin https://github.com/CesarPrado/Portafolio_Personal_Interactivo.git
git branch -M main
git push -u origin main
```

---

## 📄 6. Conclusión y Aprendizajes

El desarrollo de este primer avance me permitió consolidar los fundamentos de la arquitectura moderna en Frontend. La separación de responsabilidades en módulos ES6 nativos no solo mantiene el código limpio y legible, sino que facilita la escalabilidad hacia el Avance 2 (donde se incorporarán operaciones CRUD avanzadas y consumo de APIs asíncronas). Asimismo, la combinación de CSS Grid y Flexbox demuestra ser la solución estándar para maquetar interfaces responsivas de alto impacto visual sin depender de bibliotecas externas.
