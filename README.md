<div align="center">

  <img src="./src/assets/logo.png" alt="Huellas del Sur" width="220"/>

  <h1>Huellas del Sur</h1>

  <p><strong>Conectamos huellas con hogares.</strong></p>

  <p>
    Plataforma web de adopción responsable de animales.<br/>
    Conectamos refugios y adoptantes de Bahía Blanca y la región.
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

## Índice

- [Proyecto académico](#proyecto-académico)
- [Objetivos](#objetivos)
- [Alcance del prototipo V1](#alcance-del-prototipo-v1)
- [Funcionalidades implementadas](#funcionalidades-implementadas)
- [Roles de usuario](#roles-de-usuario)
- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Requisitos previos](#requisitos-previos)
- [Instalación](#instalación)
- [Variables de entorno](#variables-de-entorno)
- [Ejecución local](#ejecución-local)
- [Usuarios de prueba](#usuarios-de-prueba)
- [Comandos disponibles](#comandos-disponibles)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Identidad visual](#identidad-visual)
- [Control de versiones](#control-de-versiones)
- [Despliegue](#despliegue)
- [Limitaciones del prototipo](#limitaciones-del-prototipo)
- [Documentación complementaria](#documentación-complementaria)
- [Estado del proyecto](#estado-del-proyecto)

## Proyecto académico

Trabajo Final Integrador — Grupo 13.

### Integrantes

- Valentina Vitale Haag
- Alesio Fabián Cragno

## Objetivos

- Facilitar la búsqueda de animales en adopción.
- Promover la adopción responsable.
- Dar mayor visibilidad a los animales y refugios de la región.
- Centralizar la información de los animales disponibles.
- Facilitar la gestión de animales, refugios y solicitudes de adopción.
- Proporcionar una interfaz intuitiva, accesible y fácil de utilizar.

## Alcance del prototipo V1

El prototipo V1 tiene como objetivo presentar una primera versión funcional y navegable de la plataforma, permitiendo validar sus principales funcionalidades, interfaces y flujos de interacción.

Esta versión utiliza datos simulados y se comunica con una API REST desarrollada en un repositorio independiente.

El prototipo no cuenta con persistencia en una base de datos ni con un sistema de autenticación real.

## Funcionalidades implementadas

### Inicio

- Presentación de la plataforma.
- Buscador de animales conectado con el catálogo.
- Acceso directo al módulo de refugios.

### Animales

- Catálogo de animales.
- Búsqueda por nombre.
- Filtros por especie, tamaño, localidad y estado de adopción.
- Paginación y contador de resultados.
- Visualización de fichas individuales.
- Información general, sanitaria y de comportamiento.
- Registro, edición y eliminación de animales según el rol del usuario.
- Confirmación previa a la eliminación.
- Exportación de resultados en formato PDF.
- Diferenciación visual de los animales adoptados.
- Gestión de estados de carga, errores y ausencia de resultados.

### Refugios

- Listado de refugios.
- Búsqueda y filtrado.
- Paginación.
- Visualización de información individual de cada refugio.

### Usuarios

- Inicio de sesión simulado.
- Registro de usuarios simulado.
- Recuperación de contraseña simulada.
- Visualización y edición del perfil.
- Cierre de sesión.
- Gestión del acceso a determinadas funcionalidades según el rol.

## Roles de usuario

La plataforma contempla tres roles principales.

| Rol | Responsabilidad |
| --- | --- |
| Adoptante | Consultar animales y refugios e interactuar con el proceso de adopción. |
| Refugio | Gestionar la información de su refugio y los animales bajo su responsabilidad. |
| Administrador | Supervisar y gestionar la información general de la plataforma. |

En el prototipo, los permisos se gestionan de manera simulada desde el frontend.

La autorización real y su validación desde el backend forman parte de la evolución prevista para la versión final.

## Tecnologías utilizadas

### Frontend

| Tecnología | Utilización |
| --- | --- |
| React 19 | Desarrollo de interfaces mediante componentes. |
| TypeScript 6 | Tipado estático y definición de modelos. |
| Vite 8 | Entorno de desarrollo y compilación. |
| React Router 7 | Navegación y gestión de rutas. |
| CSS | Estilos e identidad visual. |
| Lucide React | Iconografía. |
| jsPDF | Generación de documentos PDF. |
| jsPDF-AutoTable | Generación de tablas dentro de los PDF. |
| ESLint | Análisis estático y calidad del código. |

### Backend

El frontend se comunica con una API REST desarrollada mediante:

- Node.js.
- Express.
- TypeScript.

El backend se mantiene en un repositorio independiente.

## Requisitos previos

Para ejecutar el proyecto localmente se requiere:

- Git.
- Node.js en una versión compatible con Vite 8.
- npm.
- Backend de Huellas del Sur en ejecución o acceso a una instancia desplegada de la API.

## Instalación

Clonar el repositorio frontend:

```bash
git clone https://github.com/valenvitale/huellas-del-sur-frontend.git
```

Ingresar al directorio del proyecto:

```bash
cd huellas-del-sur-frontend
```

Instalar las dependencias:

```bash
npm install
```

## Variables de entorno

Crear un archivo `.env` en la raíz del proyecto tomando como referencia el archivo `.env.example`.

```env
VITE_API_URL=http://localhost:3000/api/v1
```

La variable `VITE_API_URL` establece la URL base de la API REST utilizada por el frontend.

Para un entorno de producción, deberá configurarse con la URL correspondiente al backend desplegado.

El archivo `.env` no debe incluirse en el control de versiones.

## Ejecución local

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Por defecto, la aplicación estará disponible en:

http://localhost:5173

Para utilizar las funcionalidades que dependen de la API, el backend deberá encontrarse en ejecución.

## Usuarios de prueba

El prototipo dispone de usuarios simulados para facilitar la validación de las funcionalidades correspondientes a cada rol.

| Rol | Correo electrónico | Contraseña |
| --- | --- | --- |
| Adoptante | adoptante@huellas.com | Demo1234 |
| Refugio | refugio@huellas.com | Demo1234 |
| Administrador | admin@huellas.com | Demo1234 |

Estas credenciales se utilizan exclusivamente con fines académicos y de demostración.

## Comandos disponibles

| Comando | Descripción |
| --- | --- |
| `npm install` | Instala las dependencias del proyecto. |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Verifica el tipado y genera la compilación de producción. |
| `npm run lint` | Ejecuta el análisis estático mediante ESLint. |
| `npm run preview` | Permite visualizar localmente la compilación de producción. |

### Compilación

```bash
npm run build
```

Los archivos generados se almacenan en el directorio `dist/`.

### Calidad del código

```bash
npm run lint
```

Utilizamos ESLint para detectar problemas de código y mantener criterios de desarrollo consistentes.

### Vista previa de producción

```bash
npm run preview
```

Este comando requiere haber generado previamente la compilación del proyecto.

## Estructura del proyecto

```text
huellas-del-sur-frontend/
├── docs/
│   └── alcance-prototipo.md
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── mocks/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── types/
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

### Responsabilidades de los directorios

| Directorio | Responsabilidad |
| --- | --- |
| `assets/` | Recursos gráficos e identidad visual. |
| `components/` | Componentes reutilizables y específicos de cada módulo. |
| `context/` | Gestión de estados compartidos mediante React Context. |
| `hooks/` | Hooks personalizados. |
| `mocks/` | Datos simulados utilizados por el prototipo. |
| `pages/` | Vistas principales de la aplicación. |
| `services/` | Comunicación con la API REST. |
| `styles/` | Estilos globales y específicos de los módulos. |
| `types/` | Interfaces y tipos de TypeScript. |
| `public/` | Recursos estáticos de acceso público. |
| `docs/` | Documentación funcional y técnica. |

## Identidad visual

La identidad visual de Huellas del Sur busca transmitir confianza, cercanía, responsabilidad y bienestar animal.

### Paleta de colores

| Color | Código | Utilización |
| --- | --- | --- |
| Verde principal | `#416B54` | Botones y elementos principales. |
| Crema | `#F6F3EC` | Fondos y elementos cálidos. |
| Terracota | `#D99166` | Elementos destacados. |
| Verde oscuro | `#26382F` | Textos y contrastes. |
| Verde claro | `#E8F1E8` | Fondos secundarios. |
| Verde grisáceo | `#F2F4EF` | Contenedor de filtros de animales. |

## Control de versiones

Utilizamos Git y GitHub para gestionar el código fuente y trabajar de manera colaborativa.

La estrategia de ramas contempla:

- `main`: versión estable del proyecto.
- `dev`: integración de funcionalidades.
- `feature/*`: desarrollo de nuevas funcionalidades.
- `fix/*`: corrección de errores y mejoras específicas.

Los cambios se integran mediante Pull Requests.

Utilizamos Jira para organizar las tareas, asignar responsabilidades y realizar el seguimiento del desarrollo.

## Despliegue

El despliegue del prototipo contempla los siguientes servicios:

| Componente | Plataforma |
| --- | --- |
| Frontend | Vercel |
| Backend | Render |

Las URLs de producción se incorporarán una vez finalizada y verificada la configuración de ambos servicios.

## Limitaciones del prototipo

El prototipo V1 presenta las siguientes limitaciones:

- No cuenta con persistencia en una base de datos.
- La autenticación y la gestión de sesiones son simuladas.
- Los permisos del frontend no constituyen un mecanismo de seguridad real.
- Los datos de prueba pueden restablecerse al reiniciar la aplicación o el backend.
- La recuperación de contraseña no realiza envíos reales de correos electrónicos.
- Algunas funcionalidades y reglas de negocio se encuentran simplificadas.
- La arquitectura está orientada al alcance de esta primera entrega.

Estas limitaciones serán abordadas progresivamente durante el desarrollo de la versión final.

## Documentación complementaria

| Documento | Descripción |
| --- | --- |
| [Alcance del prototipo](docs/alcance-prototipo.md) | Requerimientos de la primera entrega. |
| [Decisiones de diseño](docs/decisiones-de-diseno.md) | Arquitectura, reestructuración y ciberseguridad. |
| [Alcance final](docs/alcance-final.md) | Funcionalidades previstas y lanzamiento público. |

## Estado del proyecto

**Prototipo V1 en desarrollo.**

Una vez finalizada la entrega del prototipo, continuaremos con la evolución funcional y arquitectónica de la plataforma, incorporando persistencia real, mecanismos de seguridad, nuevas funcionalidades y mejoras en la organización del código.

---

**Huellas del Sur — Grupo 13**

Conectamos huellas con hogares. 🐾