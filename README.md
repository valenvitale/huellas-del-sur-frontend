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
  <img src="https://img.shields.io/badge/Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white"/>
  <img src="https://img.shields.io/badge/Zod-4-3E67B1?style=flat-square&logo=zod&logoColor=white"/>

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
- [Pruebas y calidad del código](#pruebas-y-calidad-del-código)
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
- Alta, edición y eliminación de animales según el rol y los permisos del usuario.
- Gestión de animales según el refugio al que pertenecen.
- Información sobre su salud y comportamiento.
- Exportación de resultados en PDF según los permisos del usuario.
- Posibilidad de guardar animales como favoritos.

### Refugios

- Listado, búsqueda, filtros, paginación y cantidad de resultados.
- Consulta de información de cada refugio.
- Alta y eliminación de refugios por parte del administrador.
- Edición de refugios según el rol y la pertenencia del usuario.
- Exportación de resultados en PDF según los permisos del usuario.
- Gestión de los animales de cada refugio.

### Adopciones y encuestas

- Envío de solicitudes de adopción.
- Consulta del estado de las solicitudes.
- Gestión de solicitudes por parte de los refugios.
- Filtrado de solicitudes según el refugio asociado.
- Visualización de los datos del adoptante, animal y refugio responsable.
- Consulta de las respuestas del cuestionario.
- Actualización del estado de las solicitudes.
- Validación para evitar solicitudes activas duplicadas para un mismo animal.
- Creación de encuestas personalizadas por refugio.
- Incorporación, edición y eliminación de preguntas.
- Configuración de preguntas obligatorias y opcionales.
- Activación y desactivación de encuestas.
- Envío de solicitudes sin cuestionario cuando el refugio no tiene una encuesta activa.
- Validación de preguntas obligatorias.
- Persistencia de solicitudes y encuestas mediante localStorage.

### Usuarios y navegación

- Inicio y cierre de sesión simulados.
- Registro y recuperación de contraseña simulados.
- Asignación automática del rol Adoptante a los nuevos usuarios.
- Persistencia de sesión mediante sessionStorage.
- Consulta y edición del perfil.
- Paneles de gestión según el rol.
- Rutas protegidas.
- Control de acceso según el rol y la pertenencia del usuario.
- Diseño adaptable a distintos tamaños de pantalla.
- Manejo de errores y página 404.

## Roles de usuario

| Rol | ¿Qué puede hacer? |
| --- | --- |
| Visitante | Consultar animales y refugios sin iniciar sesión. |
| Adoptante | Guardar favoritos, solicitar adopciones, consultar sus solicitudes y exportar el catálogo de animales en PDF. |
| Refugio | Administrar sus propios animales, editar la información de su refugio, gestionar solicitudes y encuestas, y exportar reportes PDF según sus permisos. |
| Administrador | Administrar usuarios, refugios y animales, y exportar reportes PDF. |

### Permisos de gestión

| Funcionalidad | Visitante | Adoptante | Refugio | Administrador |
| --- | :---: | :---: | :---: | :---: |
| Consultar animales y refugios | Sí | Sí | Sí | Sí |
| Guardar animales como favoritos | No | Sí | No | No |
| Solicitar adopciones | No | Sí | No | No |
| Consultar sus solicitudes de adopción | No | Sí | No | No |
| Registrar animales | No | No | Sí, propios | Sí |
| Editar animales | No | No | Sí, propios | Sí |
| Eliminar animales | No | No | Sí, propios | Sí |
| Registrar refugios | No | No | No | Sí |
| Editar refugios | No | No | Solo el propio | Sí |
| Eliminar refugios | No | No | No | Sí |
| Exportar catálogo de animales en PDF | No | Sí | Sí | Sí |
| Exportar listado de refugios en PDF | No | No | Sí | Sí |
| Gestionar solicitudes recibidas | No | No | Sí, propias | No |
| Gestionar encuestas | No | No | Sí, propias | No |
| Administrar usuarios | No | No | No | Sí |

Los permisos del rol Refugio que requieren gestionar una institución o sus recursos dependen de que el usuario tenga un refugio asociado.

En esta primera versión, el inicio de sesión y los permisos de los usuarios son simulados y se controlan desde el frontend.

## Tecnologías

| Tecnología | ¿Para qué la utilizamos? |
| --- | --- |
| React | Crear las interfaces de la aplicación. |
| TypeScript | Trabajar con tipos y detectar errores en el código. |
| Zod 4 | Validar datos en tiempo de ejecución y derivar los DTOs de refugios a partir de esquemas. |
| Vite | Ejecutar y compilar el proyecto. |
| React Router | Manejar la navegación y las rutas. |
| React Context | Gestionar el estado de autenticación del usuario. |
| CSS | Dar estilo a las pantallas. |
| Lucide React | Incorporar iconos. |
| jsPDF y AutoTable | Generar archivos PDF. |
| sessionStorage | Mantener la sesión simulada del usuario durante la navegación y recarga de la página. |
| localStorage | Almacenar información simulada en el navegador. |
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

| Rol | Usuario o refugio | Correo electrónico | Contraseña |
| --- | --- | --- | --- |
| Adoptante | Adoptante Demo | adoptante@huellas.com | Demo1234 |
| Adoptante | Adoptante Demo 2 | adoptante2@huellas.com | Demo1234 |
| Adoptante | Adoptante Demo 3 | adoptante3@huellas.com | Demo1234 |
| Adoptante | Adoptante Demo 4 | adoptante4@huellas.com | Demo1234 |
| Refugio | Refugio Patitas Felices | refugio@huellas.com | Demo1234 |
| Refugio | Huellitas del Sur | refugio2@huellas.com | Demo1234 |
| Refugio | Refugio Esperanza Animal | refugio3@huellas.com | Demo1234 |
| Refugio | Amigos de Cuatro Patas | refugio4@huellas.com | Demo1234 |
| Administrador | Administrador Demo | admin@huellas.com | Demo1234 |

Estas cuentas fueron creadas para recorrer y probar las distintas funcionalidades del prototipo.

Cada usuario con rol Refugio tiene una institución asociada y puede gestionar sus propios animales, solicitudes y encuestas.

La sesión se mantiene al recargar la página mediante sessionStorage y se elimina al cerrar sesión.

Los favoritos, las solicitudes y las encuestas se guardan en el navegador mediante localStorage. Estos datos no se comparten entre diferentes dispositivos o navegadores.

Para probar el proceso completo de adopción, recomendamos utilizar el mismo navegador e iniciar sesión primero como adoptante y luego como el refugio correspondiente.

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
| `npm audit` | Revisa vulnerabilidades conocidas en las dependencias. |
| `npm audit --omit=dev` | Revisa vulnerabilidades en las dependencias de producción. |
| `npm audit fix` | Intenta corregir las vulnerabilidades detectadas. |

## Pruebas y calidad del código

Para comprobar el funcionamiento y la calidad del frontend utilizamos pruebas automatizadas, análisis estático del código y pruebas funcionales manuales.

### Pruebas automatizadas

Utilizamos Vitest y React Testing Library para comprobar el comportamiento de componentes y funcionalidades de la aplicación.

Las pruebas incluyen:

- Componentes reutilizables.
- Botones e inputs.
- Tarjetas de animales.
- Header y navegación.
- Rutas protegidas.
- Permisos de acceso.
- Funcionalidades del catálogo de animales.
- Hooks personalizados de animales y refugios.
- Estados de carga y manejo de errores.
- Búsquedas, filtros y paginación.
- Carga y eliminación de refugios.
- Creación y actualización de refugios.
- Validación y normalización de datos.
- Componentes de filtros, listado, tarjetas y paginación de refugios.
- Hooks de paginación y exportación PDF.
- Servicio de refugios: peticiones HTTP simuladas, filtros, ordenamiento y manejo de errores.
- Esquemas de Zod y utilidad de mensajes de error.
- Componente de formulario de refugios: renderizado, permisos, estados de carga, errores, interacción con campos, guardado, cancelación y navegación.

### Estado actual del testing

Durante HDS-43 incorporamos 67 nuevas pruebas automatizadas como parte de la refactorización del frontend. En HDS-45 incorporamos otras 83 pruebas para los componentes, hooks, servicio, validaciones y utilidades del módulo de refugios.

Durante HDS-47 verificamos las pruebas existentes e incorporamos 14 nuevas pruebas del componente `FormularioRefugio`, reforzando la prevención de regresiones.

Durante HDS-108 corregimos vulnerabilidades en dependencias indirectas de desarrollo y volvimos a ejecutar las 226 pruebas existentes. No fue necesario incorporar nuevos tests ni modificar el código fuente del frontend.

| Indicador | Resultado |
| --- | ---: |
| Tests del Prototipo V1 | 62 |
| Tests incorporados durante HDS-43 | 67 |
| Tests incorporados durante HDS-45 | 83 |
| Tests incorporados durante HDS-47 | 14 |
| Tests incorporados durante HDS-108 | 0 |
| Tests aprobados | 226 de 226 |
| Archivos de pruebas aprobados | 21 de 21 |
| ESLint | Sin errores |
| Build | Exitoso |
| Vulnerabilidades detectadas mediante npm audit al finalizar HDS-108 | 0 |

La compilación mantiene una advertencia no bloqueante de Vite relacionada con el tamaño de algunos archivos generados, que será considerada en futuras optimizaciones.

Para ejecutar las pruebas:

```bash
npm test
```

### Análisis estático y compilación

Utilizamos ESLint para detectar errores y malas prácticas en el código.

También verificamos que TypeScript y Vite puedan generar correctamente la compilación de producción.

```bash
npm run lint
npm run build
```

### Pruebas funcionales manuales

Durante la validación del prototipo realizamos pruebas sobre:

- Inicio de sesión y registro mock.
- Navegación de los distintos roles.
- Control de permisos y acceso a rutas protegidas.
- Persistencia y cierre de sesión.
- Listados, búsquedas, filtros y paginación.
- Cantidad de registros encontrados.
- Fichas y formularios de animales y refugios.
- Alta, edición y eliminación de registros.
- Exportación de reportes PDF.
- Solicitudes de adopción y actualización de estados.
- Visualización de las respuestas de los cuestionarios.
- Gestión de encuestas mock.
- Funcionamiento en dispositivos móviles.

Durante HDS-45 también se comprobó manualmente el módulo de refugios con el backend en ejecución, incluyendo listados, filtros, formularios, permisos, exportación PDF y compatibilidad con los formularios de animales.

Los errores detectados durante las pruebas se registran y corrigen mediante tareas de Jira y ramas individuales en GitHub.

### Auditoría de dependencias y seguridad — HDS-108

Realizamos una auditoría de las dependencias mediante los siguientes comandos:

```bash
npm audit
npm audit --omit=dev
```

La auditoría inicial detectó una vulnerabilidad crítica en `cross-spawn` y una de severidad baja en `minimatch`. Ambas correspondían a dependencias indirectas de las herramientas de desarrollo. La auditoría inicial de dependencias de producción no detectó vulnerabilidades.

Aplicamos las correcciones mediante `npm audit fix`, sin utilizar `--force`.

| Dependencia | Versión inicial | Versión actualizada | Severidad inicial |
| --- | --- | --- | --- |
| cross-spawn | 7.0.6 | 7.1.2 | Crítica |
| minimatch | 11.0.9 | 11.0.13 | Baja |

Las actualizaciones quedaron registradas en `package-lock.json`, sin modificar `package.json` ni el código fuente.

| Verificación del 15/12/2026 | Resultado |
| --- | --- |
| Vulnerabilidades iniciales | 2 |
| Vulnerabilidades después de las correcciones | 0 |
| Tests automatizados | 226 de 226 aprobados |
| Archivos de pruebas | 21 de 21 aprobados |
| ESLint | Sin errores |
| Build | Exitoso |

El resultado de npm audit corresponde al momento de la auditoría y no garantiza la ausencia de vulnerabilidades desconocidas o futuras.

También revisamos las llamadas a métodos de consola mediante:

```bash
git grep -n -E 'console\.(log|error|warn|info|debug|trace|dir)' -- src
```

La búsqueda no encontró coincidencias en los archivos rastreados de `src/`. No fue necesario modificar el código fuente por esta revisión.

Revisamos el estado de las herramientas de seguridad de GitHub. Dependabot Alerts se encuentra deshabilitado y CodeQL no está configurado. No se realizaron análisis mediante estas herramientas; su habilitación requiere revisar la disponibilidad y los permisos junto con la propietaria del repositorio.

Las evidencias consolidadas de ambos repositorios se documentan en `docs/seguridad-http.md` del [repositorio backend](https://github.com/valenvitale/huellas-del-sur-backend).

## Estructura del proyecto

```text
huellas-del-sur-frontend/
├── dist/              # Generada al compilar
├── docs/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── animales/
│   │   ├── layout/
│   │   ├── refugios/
│   │   └── ui/
│   ├── context/
│   ├── dtos/
│   ├── hooks/
│   ├── mocks/
│   ├── pages/
│   ├── routes/
│   ├── services/
│   ├── styles/
│   ├── test/
│   │   ├── components/
│   │   ├── fixtures/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── validation/
│   │   └── setup.ts
│   ├── types/
│   ├── utils/
│   ├── validation/
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── .gitignore
├── eslint.config.js
├── package-lock.json
├── package.json
├── vite.config.ts
└── README.md
```

Organizamos el proyecto en distintas carpetas para separar las responsabilidades y facilitar la comprensión, el mantenimiento y la ampliación del código.

### Arquitectura frontend

Durante HDS-43 y HDS-45 avanzamos en la reestructuración del frontend mediante la separación de responsabilidades:

| Carpeta | Responsabilidad |
| --- | --- |
| `assets/` | Recursos gráficos. |
| `components/` | Componentes visuales reutilizables y específicos de cada módulo. |
| `context/` | Estado global de autenticación. |
| `dtos/` | Contratos de entrada del servicio de refugios, inferidos a partir de esquemas de Zod. |
| `hooks/` | Estados, efectos y lógica de las funcionalidades. |
| `mocks/` | Datos simulados. |
| `pages/` | Pantallas y coordinación de la interfaz. |
| `routes/` | Navegación y protección de rutas. |
| `services/` | Acceso a datos y comunicación con la API. |
| `styles/` | Estilos visuales. |
| `test/` | Pruebas automatizadas y fixtures. |
| `types/` | Tipos, interfaces y contratos de TypeScript. |
| `utils/` | Funciones auxiliares, como la generación de PDF y la obtención de mensajes de error. |
| `validation/` | Validaciones independientes de React y esquemas de Zod para refugios. |

El flujo habitual de una funcionalidad que consume la API es el siguiente:

```mermaid
flowchart LR
    A[Página o componente] --> B[Hook]
    B --> C[Servicio]
    C --> D[API REST]
```

En el módulo de refugios, los DTOs de creación, actualización y filtros se derivan de los esquemas de Zod mediante `z.infer`. Los formularios validan los datos antes de guardarlos y el servicio valida los filtros antes de realizar la petición HTTP. El procesamiento de respuestas HTTP se centraliza en `procesarRespuesta` y los hooks utilizan `obtenerMensajeError` para recuperar mensajes de error o recurrir a mensajes alternativos.

Priorizamos la responsabilidad única (SRP), el encapsulamiento, la reutilización de código, el bajo acoplamiento y la facilidad para realizar pruebas automatizadas.

Esta arquitectura constituye una base para continuar el desarrollo de Huellas del Sur y evolucionará según las necesidades del proyecto.

Para conocer en detalle la arquitectura, las responsabilidades, los flujos de datos y las convenciones de desarrollo, consultar [Arquitectura frontend](docs/arquitectura-frontend.md).

## Control de versiones

Utilizamos Git y GitHub para trabajar en equipo y Jira para organizar y hacer un seguimiento de las tareas.

Trabajamos con las siguientes ramas:

- `main`: versión estable del proyecto.
- `dev`: rama donde integramos los cambios.
- `release/v1`: preservación de la versión entregada del Prototipo V1.
- Ramas individuales por tarea: permiten identificar el trabajo de cada integrante.
- `feature/*`: nuevas funcionalidades y refactorizaciones.
- `fix/*`: corrección de errores.
- `docs/*`: cambios en la documentación.

Mediante los commits y Pull Requests podemos llevar un registro de los cambios realizados por cada integrante.

Antes de integrar los cambios, verificamos el funcionamiento de las funcionalidades modificadas, ejecutamos las pruebas automatizadas y comprobamos el lint y la compilación del proyecto. También revisamos las dependencias mediante npm audit.

## Despliegue

El Prototipo V1 se encuentra desplegado y disponible para su evaluación.

| Componente | Plataforma | URL |
| --- | --- | --- |
| Frontend | Vercel | [Acceder a Huellas del Sur](https://huellas-del-sur-frontend.vercel.app) |
| Backend | Render | [API de Huellas del Sur](https://huellas-del-sur-backend.onrender.com/api/v1/animales) |

El frontend se comunica con el backend mediante la variable de entorno VITE_API_URL, configurada en Vercel.

Los despliegues se actualizan automáticamente al integrar cambios en la rama main.

El backend utiliza el plan gratuito de Render, por lo que puede entrar en reposo después de un período de inactividad. La primera consulta puede demorar mientras el servidor vuelve a iniciarse.

### Repositorios y tablero

- [Repositorio frontend](https://github.com/valenvitale/huellas-del-sur-frontend)
- [Repositorio backend](https://github.com/valenvitale/huellas-del-sur-backend)
- [Tablero de Jira](https://huellasdelsur.atlassian.net/jira/software/projects/HDS/boards/1?filter=&groupBy=none)

Las mejoras de seguridad HTTP de HDS-108 se implementaron en el backend. La compatibilidad efectiva del frontend con las nuevas protecciones en producción deberá comprobarse después del despliegue, previa validación de la configuración del proxy inverso en Render.

## Limitaciones del prototipo

La versión actual es un prototipo que permite recorrer y probar las principales funcionalidades del proyecto.

Por el momento:

- Trabajamos con datos simulados (mocks).
- No contamos con una base de datos real.
- El inicio de sesión y los permisos son simulados.
- Los controles de autorización se realizan desde el frontend y no representan un mecanismo de seguridad real en el backend.
- La sesión del usuario se conserva mediante sessionStorage durante la navegación y recarga de la página.
- Los usuarios registrados de forma simulada no se conservan en el servicio de usuarios al recargar la aplicación.
- Algunas operaciones sobre usuarios recién registrados pueden verse afectadas después de una recarga.
- Los favoritos, las solicitudes de adopción y las encuestas se almacenan mediante localStorage.
- Los cambios realizados sobre animales y refugios se comparten entre los usuarios mientras el backend permanece en ejecución.
- Los datos almacenados en el navegador no se comparten entre distintos navegadores o dispositivos.
- No enviamos correos electrónicos reales.
- Los datos del backend pueden perderse cuando se reinicia el servidor.
- Las pruebas automatizadas actuales no cubren la totalidad de las funcionalidades del sistema.
- Dependabot Alerts no se encuentra habilitado y CodeQL no está configurado.
- La auditoría de dependencias no reemplaza otras verificaciones de seguridad.
- La compatibilidad con las nuevas protecciones HTTP del backend en producción permanece pendiente de validación.

Esta versión fue desarrollada con fines académicos y no debe utilizarse con datos personales reales.

## Documentación

| Documento | Descripción |
| --- | --- |
| [Alcance del prototipo](docs/alcance-prototipo.md) | Funcionalidades de la primera entrega. |
| [Decisiones de diseño](docs/decisiones-de-diseno.md) | Decisiones técnicas y estrategia de evolución arquitectónica. |
| [Alcance final](docs/alcance-final.md) | Funcionalidades previstas para la versión final. |
| [Arquitectura frontend](docs/arquitectura-frontend.md) | Estructura, responsabilidades, flujos de datos, principios de diseño y convenciones de desarrollo del frontend. |

El diagrama entidad-relación, los contratos de la API y el documento de seguridad HTTP y auditoría de dependencias (`docs/seguridad-http.md`) se encuentran en el [repositorio backend](https://github.com/valenvitale/huellas-del-sur-backend).

## Evolución del proyecto

Nuestra intención es continuar desarrollando Huellas del Sur después de la entrega académica y convertirlo en una plataforma que pueda ser utilizada por refugios y adoptantes reales.

### Evolución posterior al Prototipo V1

Durante HDS-43 iniciamos la evolución arquitectónica del frontend mediante las siguientes modificaciones:

- Extracción de la lógica de los listados de animales y refugios mediante hooks personalizados.
- Separación de la lógica del detalle y del formulario de refugios.
- Extracción de las validaciones del formulario de refugios.
- Separación de las funciones responsables de generar documentos PDF.
- Incorporación de 67 nuevas pruebas automatizadas.
- Documentación de la arquitectura frontend y las convenciones de desarrollo.
- Preservación del Prototipo V1 mediante la rama `release/v1`.

Durante HDS-45 continuamos la evolución del módulo de refugios mediante:

- Extracción de `RefugioCard`, `FiltrosRefugios`, `ListadoRefugios` y `PaginacionRefugios`.
- Extracción de los hooks `usePaginacion` y `useExportarRefugiosPDF`, con estado de exportación independiente.
- Centralización del procesamiento de respuestas HTTP y del manejo de mensajes de error.
- Incorporación de DTOs de creación, actualización y filtros inferidos mediante Zod 4.
- Validación de formularios, filtros y paginación, conservando las reglas existentes de teléfono y email.
- Compatibilidad del servicio con los parámetros de ordenamiento `sortBy` y `order`, sin incorporar controles visuales nuevos.
- Adaptación de los formularios de alta y edición de animales al nuevo contrato del servicio de refugios.
- Incorporación de 83 nuevas pruebas automatizadas y verificación de 212 tests en total.
- Pruebas funcionales manuales con el backend en ejecución.

Durante HDS-47 reforzamos las pruebas de regresión del módulo de refugios mediante:

- Revisión de las pruebas existentes de componentes, hooks y validaciones.
- Incorporación de 14 pruebas automatizadas del componente `FormularioRefugio`.
- Verificación del renderizado de los formularios de creación y edición.
- Comprobación de permisos según el rol y la pertenencia del usuario.
- Verificación de estados de carga, errores e interacciones con el formulario.
- Comprobación de la navegación y del identificador del refugio de destino.
- Simulación del hook del formulario para probar el componente de manera aislada.
- Verificación de 226 pruebas automatizadas, lint y compilación.

Estas modificaciones buscan mejorar la mantenibilidad y la testeabilidad del código, conservando las funcionalidades existentes.

### Seguridad y auditoría de dependencias — HDS-108

Durante HDS-108 reforzamos la seguridad del proyecto mediante la revisión y corrección de dependencias del frontend y la incorporación de protecciones HTTP en el backend.

En el frontend realizamos las siguientes actividades:

- Auditoría de dependencias de desarrollo y producción mediante npm audit.
- Corrección de una vulnerabilidad crítica y una de severidad baja mediante `npm audit fix`, sin utilizar `--force`.
- Actualización de `cross-spawn` de 7.0.6 a 7.1.2 y de `minimatch` de 11.0.9 a 11.0.13.
- Revisión de llamadas a métodos de consola en el código fuente.
- Revisión del estado de Dependabot Alerts y CodeQL.
- Verificación de las 226 pruebas existentes, ESLint y compilación.
- Documentación de los resultados y limitaciones de seguridad.

La auditoría posterior a las correcciones finalizó con cero vulnerabilidades detectadas. No se realizaron modificaciones en el código fuente del frontend ni se incorporaron nuevas pruebas.

La validación de las protecciones HTTP del backend en producción y la evaluación de la habilitación de Dependabot y CodeQL permanecen pendientes.

### Mejoras previstas

Para la versión final tenemos previsto:

- Incorporar PostgreSQL mediante Supabase.
- Utilizar Sequelize para trabajar con la base de datos.
- Implementar autenticación real mediante Supabase Auth.
- Implementar controles de autorización y permisos desde el backend.
- Guardar fotografías mediante Supabase Storage.
- Incorporar persistencia real de usuarios, animales, refugios, solicitudes y encuestas.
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