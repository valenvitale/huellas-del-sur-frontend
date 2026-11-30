<div align="center">

  <img src="./src/assets/logo.png" alt="Huellas del Sur" width="220"/>

  <h1>Huellas del Sur</h1>

  <p><strong>Conectamos huellas con hogares.</strong></p>

  <p>
    Plataforma web de adopción responsable de animales.<br/>
    Conectamos refugios y adoptantes de Bahía Blanca y la zona.
  </p>

  <p>
    Trabajo Final Integrador · Grupo 13 · Tecnicatura Universitaria en Programación · 2026
  </p>

  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white"/>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white"/>
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white"/>
  <img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white"/>
  <img src="https://img.shields.io/badge/Express-5-404040?style=flat-square&logo=express&logoColor=white"/>
  <img src="https://img.shields.io/badge/ESLint-4B32C3?style=flat-square&logo=eslint&logoColor=white"/>

</div>

## 📌 Sobre el proyecto

Huellas del Sur es una plataforma web que busca promover la adopción responsable de animales, conectando refugios y potenciales adoptantes de Bahía Blanca y la región.

El proyecto nace como Trabajo Final Integrador de la Tecnicatura Universitaria en Programación, con la intención de evolucionar hacia una plataforma de acceso público, gratuita y sin fines de lucro.

## 👥 Integrantes

**Grupo 13 — Trabajo Final Integrador 2026**

- Valentina Vitale Haag
- Alesio Fabián Cragno

## 📑 Índice

- [Funcionalidades](#funcionalidades)
- [Roles de usuario](#roles-de-usuario)
- [Tecnologías](#tecnologías)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Usuarios de prueba](#usuarios-de-prueba)
- [Comandos disponibles](#comandos-disponibles)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Control de versiones](#control-de-versiones)
- [Despliegue](#despliegue)
- [Limitaciones del prototipo](#limitaciones-del-prototipo)
- [Documentación](#documentación)
- [Evolución del proyecto](#evolución-del-proyecto)

## Funcionalidades

### Animales

- Catálogo de animales en adopción.
- Búsqueda, filtros, paginación y contador de resultados.
- Visualización detallada de animales.
- Registro, edición y eliminación.
- Información sanitaria y de comportamiento.
- Exportación de resultados en PDF.
- Gestión de animales favoritos.

### Refugios

- Listado, búsqueda, filtros y paginación.
- Visualización de información individual.
- Gestión de refugios según los permisos del usuario.
- Gestión de animales asociados.

### Adopciones y encuestas

- Envío de solicitudes de adopción.
- Seguimiento del estado de las solicitudes.
- Gestión de solicitudes por parte de los refugios.
- Formularios de adopción configurables.
- Validación de respuestas obligatorias.

### Usuarios y navegación

- Inicio de sesión y registro simulados.
- Recuperación de contraseña simulada.
- Visualización y edición de perfiles.
- Paneles de gestión según el rol.
- Rutas protegidas y navegación diferenciada.
- Diseño responsive.
- Gestión de errores y página 404.

## Roles de usuario

| Rol | Responsabilidades |
| --- | --- |
| Visitante | Consultar animales y refugios sin iniciar sesión. |
| Adoptante | Guardar favoritos, solicitar adopciones y consultar su estado. |
| Refugio | Gestionar animales, solicitudes y encuestas de adopción. |
| Administrador | Supervisar y gestionar la información general de la plataforma. |

Los permisos y la autenticación son simulados durante esta etapa del proyecto.

## Tecnologías

| Tecnología | Utilización |
| --- | --- |
| React | Desarrollo de interfaces. |
| TypeScript | Tipado estático. |
| Vite | Desarrollo y compilación. |
| React Router | Navegación y protección de rutas. |
| CSS | Diseño e identidad visual. |
| Lucide React | Iconografía. |
| jsPDF y AutoTable | Generación de documentos PDF. |
| Vitest | Ejecución de pruebas automatizadas. |
| React Testing Library | Pruebas de componentes e interacciones. |
| ESLint | Análisis estático del código. |
| Vercel | Despliegue del frontend. |

El frontend se comunica con una API REST desarrollada con Node.js, Express y TypeScript.

## Instalación y ejecución

### Requisitos previos

- Git.
- Node.js compatible con Vite 8.
- npm.
- Backend de Huellas del Sur disponible.

### 1. Clonar el repositorio

```bash
git clone https://github.com/valenvitale/huellas-del-sur-frontend.git
cd huellas-del-sur-frontend
```

### 2. Instalar las dependencias

```bash
npm install
```

### 3. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto tomando como referencia `.env.example`.

```env
VITE_API_URL=http://localhost:3000/api/v1
```

El archivo `.env` no debe incluirse en el control de versiones.

### 4. Ejecutar el proyecto

```bash
npm run dev
```

La aplicación estará disponible, por defecto, en:

http://localhost:5173

Para utilizar las funcionalidades que dependen de la API, el backend deberá encontrarse en ejecución.

## Usuarios de prueba

| Rol | Correo electrónico | Contraseña |
| --- | --- | --- |
| Adoptante | adoptante@huellas.com | Demo1234 |
| Refugio | refugio@huellas.com | Demo1234 |
| Administrador | admin@huellas.com | Demo1234 |

Estas credenciales son simuladas y se utilizan exclusivamente con fines académicos y de demostración.

## Comandos disponibles

| Comando | Descripción |
| --- | --- |
| `npm install` | Instala las dependencias. |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Verifica el tipado y genera la compilación de producción. |
| `npm run preview` | Visualiza la compilación de producción. |
| `npm run lint` | Ejecuta el análisis estático. |
| `npm run test` | Ejecuta las pruebas automatizadas. |
| `npm run test:watch` | Ejecuta las pruebas en modo observación. |

Las pruebas automatizadas contemplan componentes reutilizables, navegación, permisos, rutas protegidas y funcionalidades del catálogo de animales.

## Estructura del proyecto

```text
huellas-del-sur-frontend/
├── docs/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── mocks/
│   ├── pages/
│   ├── routes/
│   ├── services/
│   ├── styles/
│   ├── test/
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── .gitignore
├── eslint.config.js
├── package.json
├── vite.config.ts
└── README.md
```

La estructura actual del proyecto corresponde al Prototipo V1 y busca separar las responsabilidades de los componentes, las vistas, los servicios, los modelos, los estilos y la gestión del estado compartido.

**Esta estructura no representa la arquitectura definitiva de Huellas del Sur.** A medida que avancemos hacia el lanzamiento público de la plataforma, será revisada y refactorizada para mejorar la modularidad, escalabilidad, mantenibilidad, seguridad y reutilización del código.

Durante esta evolución, contemplaremos la aplicación de principios SOLID, buenas prácticas de desarrollo y patrones de diseño adecuados a las necesidades reales del sistema.

## Control de versiones

Utilizamos Git y GitHub para el desarrollo colaborativo y Jira para la planificación, asignación y seguimiento de tareas.

Nuestra estrategia de ramas contempla:

- `main`: versión estable.
- `dev`: integración de funcionalidades.
- Ramas individuales por tarea: seguimiento del trabajo de cada integrante.
- `feature/*`: desarrollo de funcionalidades.
- `fix/*`: corrección de errores.
- `docs/*`: documentación del proyecto.

Los commits y Pull Requests permiten mantener la trazabilidad de los cambios realizados durante el desarrollo.

## Despliegue

| Componente | Plataforma | URL |
| --- | --- | --- |
| Frontend | Vercel | Pendiente de despliegue |
| Backend | Render | Pendiente de verificación |

Para el despliegue del frontend, se debe configurar la variable `VITE_API_URL` en Vercel con la URL correspondiente a la API desplegada.

### Repositorios y tablero

- [Repositorio frontend](https://github.com/valenvitale/huellas-del-sur-frontend)
- [Repositorio backend](https://github.com/valenvitale/huellas-del-sur-backend)
- [Tablero de Jira](https://huellasdelsur.atlassian.net/jira/software/projects/HDS/boards/1?filter=&groupBy=none)

## Limitaciones del prototipo

La versión actual corresponde a un prototipo funcional y navegable.

- Utiliza datos simulados.
- No cuenta con una base de datos persistente.
- La autenticación y autorización son simuladas.
- Algunas funcionalidades utilizan almacenamiento local del navegador.
- No realiza envíos reales de correos electrónicos.
- Los datos del backend pueden restablecerse al reiniciar el servicio.

El prototipo no está destinado al tratamiento de información personal real.

## Documentación

| Documento | Descripción |
| --- | --- |
| [Alcance del prototipo](docs/alcance-prototipo.md) | Funcionalidades y requerimientos de la primera entrega. |
| [Decisiones de diseño](docs/decisiones-de-diseno.md) | Arquitectura, criterios de diseño y seguridad. |
| [Alcance final](docs/alcance-final.md) | Funcionalidades previstas para el lanzamiento público. |

El modelo entidad-relación y los contratos de la API se encuentran documentados en el repositorio backend.

## Evolución del proyecto

Nuestro objetivo es continuar desarrollando Huellas del Sur después de la entrega académica, incorporando:

- Base de datos PostgreSQL mediante Supabase.
- Autenticación y autorización reales.
- Almacenamiento de fotografías.
- Protección de datos personales y ciberseguridad.
- Mejoras de arquitectura, accesibilidad y rendimiento.
- Incorporación progresiva de refugios de Bahía Blanca y la región.
- Lanzamiento público de la plataforma.

---

**Huellas del Sur — Grupo 13**

Conectamos huellas con hogares. 🐾