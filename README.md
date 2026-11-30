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

Huellas del Sur es una plataforma web que busca facilitar la adopción responsable de animales, conectando refugios con personas interesadas en adoptar en Bahía Blanca y la zona.

Este proyecto nace como parte del Trabajo Final Integrador de la Tecnicatura Universitaria en Programación.

Nuestra idea es seguir desarrollándolo después de la entrega y lograr que sea una plataforma pública, gratuita y sin fines de lucro.

## 👥 Integrantes

**Grupo 13 — Trabajo Final Integrador 2026**

- Valentina Vitale Haag.
- Alesio Fabián Cragno.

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
- Búsqueda, filtros, paginación y cantidad de resultados.
- Consulta de la ficha de cada animal.
- Alta, edición y eliminación de animales.
- Información sobre su salud y comportamiento.
- Exportación de resultados en PDF.
- Posibilidad de guardar animales como favoritos.

### Refugios

- Listado, búsqueda, filtros y paginación.
- Consulta de información de cada refugio.
- Administración de refugios según el rol del usuario.
- Gestión de los animales de cada refugio.

### Adopciones y encuestas

- Envío de solicitudes de adopción.
- Consulta del estado de las solicitudes.
- Gestión de solicitudes por parte de los refugios.
- Formularios de adopción personalizados.
- Validación de preguntas obligatorias.

### Usuarios y navegación

- Inicio y cierre de sesión simulados.
- Registro y recuperación de contraseña simulados.
- Consulta y edición del perfil.
- Paneles de gestión según el rol.
- Rutas protegidas.
- Diseño adaptable a distintos tamaños de pantalla.
- Manejo de errores y página 404.

## Roles de usuario

| Rol | ¿Qué puede hacer? |
| --- | --- |
| Visitante | Consultar animales y refugios sin iniciar sesión. |
| Adoptante | Guardar favoritos, solicitar adopciones y consultar sus solicitudes. |
| Refugio | Administrar animales, solicitudes y encuestas. |
| Administrador | Administrar usuarios, refugios y animales. |

En esta primera versión, el inicio de sesión y los permisos de los usuarios son simulados.

## Tecnologías

| Tecnología | ¿Para qué la utilizamos? |
| --- | --- |
| React | Crear las interfaces de la aplicación. |
| TypeScript | Trabajar con tipos y detectar errores en el código. |
| Vite | Ejecutar y compilar el proyecto. |
| React Router | Manejar la navegación y las rutas. |
| CSS | Dar estilo a las pantallas. |
| Lucide React | Incorporar iconos. |
| jsPDF y AutoTable | Generar archivos PDF. |
| Vitest | Ejecutar pruebas automatizadas. |
| React Testing Library | Probar componentes y sus comportamientos. |
| ESLint | Detectar problemas en el código. |
| Vercel | Desplegar el frontend. |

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
npm ci
```

### 3. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto utilizando como ejemplo el archivo `.env.example`.

```env
VITE_API_URL=http://localhost:3000/api/v1
```

El archivo `.env` no debe subirse a GitHub.

### 4. Ejecutar el proyecto

```bash
npm run dev
```

La aplicación estará disponible en:

http://localhost:5173

Para que funcionen las operaciones que utilizan la API, el backend también deberá estar en ejecución.

## Usuarios de prueba

| Rol | Correo electrónico | Contraseña |
| --- | --- | --- |
| Adoptante | adoptante@huellas.com | Demo1234 |
| Refugio | refugio@huellas.com | Demo1234 |
| Administrador | admin@huellas.com | Demo1234 |

Estas cuentas son de prueba y fueron creadas para poder recorrer las distintas funcionalidades del prototipo.

## Comandos disponibles

| Comando | Descripción |
| --- | --- |
| `npm install` | Instala las dependencias. |
| `npm ci` | Instala las dependencias respetando el archivo de versiones. |
| `npm run dev` | Inicia el proyecto en modo desarrollo. |
| `npm run build` | Compila el proyecto para producción. |
| `npm run preview` | Permite visualizar el proyecto compilado. |
| `npm run lint` | Revisa el código con ESLint. |
| `npm run test` | Ejecuta las pruebas automatizadas. |
| `npm run test:watch` | Ejecuta las pruebas al detectar cambios. |

Realizamos pruebas sobre componentes, navegación, permisos, rutas protegidas y funcionalidades del catálogo de animales.

## Estructura del proyecto

```text
huellas-del-sur-frontend/
├── dist /             # Generada al compilar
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

Organizamos el proyecto en distintas carpetas para separar los componentes, las pantallas, los servicios, los tipos y los estilos.

**Esta estructura corresponde al Prototipo V1 y no será la definitiva.**

A medida que avancemos con el proyecto, vamos a reorganizar y mejorar el código para que sea más fácil de entender, mantener y ampliar.

También buscamos aplicar principios SOLID, patrones de diseño y buenas prácticas de programación cuando sea necesario.

## Control de versiones

Utilizamos Git y GitHub para trabajar en equipo y Jira para organizar y hacer un seguimiento de las tareas.

Trabajamos con las siguientes ramas:

- `main`: versión estable del proyecto.
- `dev`: rama donde integramos los cambios.
- Ramas individuales por tarea: permiten identificar el trabajo de cada integrante.
- `feature/*`: nuevas funcionalidades.
- `fix/*`: corrección de errores.
- `docs/*`: cambios en la documentación.

Mediante los commits y Pull Requests podemos llevar un registro de los cambios realizados por cada integrante.

## Despliegue

| Componente | Plataforma | URL |
| --- | --- | --- |
| Frontend | Vercel | Pendiente de despliegue |
| Backend | Render | Pendiente de verificación |

Para conectar el frontend con el backend desplegado, debemos configurar la variable `VITE_API_URL` en Vercel con la dirección de nuestra API.

### Repositorios y tablero

- [Repositorio frontend](https://github.com/valenvitale/huellas-del-sur-frontend)
- [Repositorio backend](https://github.com/valenvitale/huellas-del-sur-backend)
- [Tablero de Jira](https://huellasdelsur.atlassian.net/jira/software/projects/HDS/boards/1?filter=&groupBy=none)

## Limitaciones del prototipo

La versión actual es un prototipo que permite recorrer y probar las principales funcionalidades del proyecto.

Por el momento:

- Trabajamos con datos simulados (mocks).
- No contamos con una base de datos real.
- El inicio de sesión y los permisos son simulados.
- Algunas funcionalidades guardan información en el almacenamiento local del navegador (LocalStorage).
- No enviamos correos electrónicos reales.
- Los datos del backend pueden perderse cuando se reinicia el servidor.

Esta versión fue desarrollada con fines académicos y no debe utilizarse con datos personales reales.

## Documentación

| Documento | Descripción |
| --- | --- |
| [Alcance del prototipo](docs/alcance-prototipo.md) | Funcionalidades de la primera entrega. |
| [Decisiones de diseño](docs/decisiones-de-diseno.md) | Decisiones técnicas y mejoras que queremos realizar. |
| [Alcance final](docs/alcance-final.md) | Funcionalidades previstas para la versión final. |

El diagrama entidad-relación y los contratos de la API se encuentran en el repositorio backend.

## Evolución del proyecto

Nuestra intención es continuar desarrollando Huellas del Sur después de la entrega académica y convertirlo en una plataforma que pueda ser utilizada por refugios y adoptantes reales.

Para la versión final tenemos previsto:

- Incorporar PostgreSQL mediante Supabase.
- Utilizar Sequelize para trabajar con la base de datos.
- Implementar autenticación real mediante Supabase Auth.
- Guardar fotografías mediante Supabase Storage.
- Mantener el frontend en Vercel y el backend en Render.
- Mejorar la organización del código.
- Incorporar nuevas funcionalidades.
- Mejorar la seguridad y proteger los datos personales.
- Ampliar las pruebas automatizadas.
- Mejorar la accesibilidad y el rendimiento.
- Incorporar refugios de Bahía Blanca y la zona.
- Realizar un lanzamiento público.

Queremos que Huellas del Sur sea un proyecto gratuito y desarrollado ad honorem, que ayude a los refugios y facilite la adopción responsable de animales.

---

**Huellas del Sur — Grupo 13**
Conectamos huellas con hogares. 🐾