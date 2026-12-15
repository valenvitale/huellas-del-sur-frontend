# Decisiones de diseño y evolución arquitectónica

## Índice

1. [Introducción](#1-introducción)
2. [Etapas del proyecto](#2-etapas-del-proyecto)
3. [Arquitectura y tecnologías](#3-arquitectura-y-tecnologías)
4. [Modelo de datos](#4-modelo-de-datos)
5. [Reestructuración del backend](#5-reestructuración-del-backend)
6. [Reestructuración del frontend](#6-reestructuración-del-frontend)
7. [Principios de diseño](#7-principios-de-diseño)
8. [Ciberseguridad y privacidad](#8-ciberseguridad-y-privacidad)
9. [Pruebas y calidad del código](#9-pruebas-y-calidad-del-código)
10. [Infraestructura y mantenimiento](#10-infraestructura-y-mantenimiento)

## 1. Introducción

Este documento establece las decisiones técnicas de Huellas del Sur y la estrategia de evolución arquitectónica posterior a la entrega del Prototipo V1.

Nuestro objetivo es desarrollar una aplicación segura, mantenible, accesible y escalable, con la intención de realizar un lanzamiento público que contribuya a promover la adopción responsable de animales en Bahía Blanca y la región.

La arquitectura y la estructura del código actuales responden al alcance académico del prototipo y no representan la implementación definitiva del sistema.

## 2. Etapas del proyecto

- **Prototipo V1:** implementación de las funcionalidades principales, navegación, interfaces, operaciones mediante una API REST mock y almacenamiento local.
- **Versión definitiva:** incorporación de persistencia, autenticación real, reestructuración arquitectónica, seguridad y funcionalidades pendientes.
- **Lanzamiento público:** validación con refugios, revisión integral de seguridad y preparación de la infraestructura productiva.
- **Mantenimiento y evolución:** incorporación de mejoras a partir de las necesidades y experiencias de los usuarios.

Priorizaremos una reestructuración progresiva del código existente, conservando las funcionalidades y componentes que puedan reutilizarse y reemplazando aquellos que no resulten adecuados para producción.

## 3. Arquitectura y tecnologías

Durante el Prototipo V1 utilizamos una arquitectura con frontend y backend independientes, comunicados mediante una API REST.

### Tecnologías del prototipo

| Componente | Tecnología |
| --- | --- |
| Frontend | React, TypeScript y Vite |
| Backend | Node.js, Express y TypeScript |
| Comunicación | API REST y JSON |
| Persistencia simulada | Mocks y LocalStorage |
| Testing frontend | Vitest y React Testing Library |
| Calidad de código | ESLint |
| Control de versiones | Git y GitHub |
| Gestión del proyecto | Jira |
| Pruebas de API | Postman |
| Despliegue inicial | Vercel y Render |

### Tecnologías previstas para producción

| Componente | Tecnología |
| --- | --- |
| Frontend | React, TypeScript y Vite |
| Backend | Node.js, Express y TypeScript |
| Comunicación | API REST y JSON |
| Base de datos | PostgreSQL |
| ORM | Sequelize |
| Infraestructura de datos | Supabase |
| Autenticación | Supabase Auth |
| Almacenamiento de fotografías | Supabase Storage |
| Despliegue frontend | Vercel |
| Despliegue backend | Render |

Mantendremos una arquitectura con frontend y backend independientes, comunicados mediante una API REST.

El frontend será desplegado en Vercel y el backend en Render. Utilizaremos PostgreSQL mediante Supabase como base de datos y Sequelize como ORM para gestionar los modelos, relaciones, consultas y migraciones.

Supabase también proporcionará los servicios de autenticación y almacenamiento de fotografías.

Esta arquitectura permitirá aprovechar el código existente y avanzar progresivamente hacia una implementación segura, mantenible y escalable.

## 4. Modelo de datos

Seleccionamos PostgreSQL como motor de base de datos para la futura versión de Huellas del Sur, debido a la naturaleza relacional de las entidades del sistema y a sus mecanismos de integridad, restricciones y transacciones.

El modelo entidad-relación propuesto contempla los siguientes módulos:

- Usuarios, roles y autenticación.
- Refugios y localidades.
- Animales y fotografías.
- Favoritos.
- Solicitudes de adopción e historial de estados.
- Encuestas, versiones, preguntas, opciones y respuestas.
- Notificaciones.
- Auditoría.

El modelo incorpora claves primarias, claves foráneas, cardinalidades y restricciones de unicidad.

También contempla el versionado de encuestas para preservar las respuestas históricas de los adoptantes cuando un refugio modifica sus formularios.

Las fotografías se almacenarán mediante un servicio de almacenamiento de archivos, conservando sus referencias en PostgreSQL.

La documentación del modelo se encuentra en el repositorio backend, dentro de la carpeta `docs`, mediante el diagrama entidad-relación y su correspondiente archivo DBML.

El modelo representa una propuesta para la versión definitiva. Su implementación, normalización, restricciones adicionales y políticas de acceso deberán validarse antes de ejecutar las migraciones correspondientes.

## 5. Reestructuración del backend

En caso de conservar el backend Express, reorganizaremos progresivamente su código mediante una arquitectura por capas, separando la lógica de negocio, el acceso a datos y el procesamiento de solicitudes HTTP.

### Estructura propuesta

```text
src/
├── config/
├── controllers/
├── database/
├── dtos/
├── interfaces/
├── middlewares/
├── models/
├── repositories/
├── routes/
├── services/
├── types/
├── validators/
├── app.ts
└── server.ts
```

### Responsabilidades

| Capa | Responsabilidad |
| --- | --- |
| Routes | Definición de endpoints. |
| Controllers | Procesamiento de solicitudes y respuestas HTTP. |
| Services | Lógica y reglas de negocio. |
| Repositories | Acceso y persistencia de datos. |
| Models | Representación de entidades y relaciones. |
| Interfaces | Contratos entre componentes. |
| DTOs | Transferencia de datos. |
| Validators | Validación de entradas. |
| Middlewares | Autenticación, autorización y gestión de errores. |

Evaluaremos Zod para centralizar las validaciones y Sequelize para gestionar los modelos, relaciones y consultas a PostgreSQL.

Esta estructura es orientativa y podrá modificarse según la arquitectura seleccionada para producción.

Independientemente de la infraestructura elegida, las operaciones sensibles y las reglas de negocio deberán validarse del lado del servidor o mediante mecanismos seguros de la base de datos.

## 6. Reestructuración del frontend

Conservaremos la identidad visual y las funcionalidades existentes, mejorando progresivamente la organización del código.

Contemplamos:

- Organización por módulos funcionales.
- Reutilización de componentes y hooks.
- Separación de responsabilidades.
- Centralización de solicitudes HTTP y gestión de errores.
- Reutilización de filtros, paginación y exportaciones PDF.
- Consolidación de rutas y permisos.
- Sustitución progresiva de los servicios mock por servicios reales.
- Mejoras de accesibilidad, diseño responsive y rendimiento.

Las integraciones externas, como Google Forms, deberán mantenerse separadas de la lógica principal de la aplicación.

La estructura actual del frontend no será necesariamente la definitiva. Evaluaremos una organización modular que facilite el crecimiento del proyecto y reduzca el acoplamiento entre funcionalidades.

### Evolución arquitectónica durante HDS-43

Durante HDS-43 avanzamos en la separación de responsabilidades del frontend, conservando la estructura general, la identidad visual y las funcionalidades del Prototipo V1.

Incorporamos hooks personalizados para gestionar los estados, efectos y operaciones de las funcionalidades de animales y refugios.

También separamos las validaciones del formulario de refugios y la generación de documentos PDF mediante funciones independientes de los componentes.

Estas modificaciones permiten mejorar la mantenibilidad, reducir el acoplamiento y facilitar las pruebas automatizadas.

La estructura, las responsabilidades, los flujos de datos y las convenciones de desarrollo se encuentran documentados en [Arquitectura frontend](./arquitectura-frontend.md).

## 7. Principios de diseño

Aplicaremos los principios SOLID cuando resulten pertinentes:

- **SRP:** responsabilidad única de cada componente.
- **OCP:** extensión del comportamiento sin modificaciones innecesarias.
- **LSP:** sustitución de implementaciones respetando sus contratos.
- **ISP:** interfaces específicas según las necesidades.
- **DIP:** dependencia de abstracciones y no de implementaciones concretas.

Utilizaremos inyección de dependencias cuando contribuya a reducir el acoplamiento y facilitar las pruebas automatizadas.

También priorizaremos los siguientes criterios:

- Separación de responsabilidades.
- Reutilización de código.
- Simplicidad y legibilidad.
- Mantenibilidad.
- Bajo acoplamiento y alta cohesión.
- Documentación de decisiones técnicas relevantes.

Evitaremos incorporar abstracciones o patrones que no aporten beneficios concretos al proyecto.

### Aplicación de principios durante HDS-43

Durante la reestructuración del frontend aplicamos principalmente los siguientes criterios:

- Responsabilidad única (SRP).
- Separación de presentación y lógica de las funcionalidades.
- Encapsulamiento de estados y operaciones mediante hooks.
- Bajo acoplamiento entre hooks y mecanismos de navegación.
- Alta cohesión de las responsabilidades.
- Reutilización de componentes y funciones auxiliares.
- Testeabilidad de hooks y validaciones.

Priorizamos una refactorización progresiva que conserve el comportamiento existente y evite incorporar abstracciones innecesarias.

## 8. Ciberseguridad y privacidad

La seguridad será una prioridad transversal debido a nuestra intención de realizar un lanzamiento público.

Aplicaremos criterios de Security by Design, Privacy by Design, mínimo privilegio y defensa en profundidad.

### Medidas previstas

- Autenticación y autorización reales.
- Verificación de correo electrónico.
- Gestión segura de credenciales y sesiones.
- Validación de permisos y pertenencia de recursos.
- Políticas Row Level Security (RLS) cuando corresponda.
- Prevención de inyecciones SQL, XSS, CSRF, SSRF e IDOR/BOLA.
- Rate limiting y protección contra fuerza bruta.
- Configuración segura de CORS y cabeceras HTTP.
- Utilización de HTTPS.
- Protección de credenciales y variables de entorno.
- Validación de archivos, fotografías y enlaces externos.
- Auditoría y actualización de dependencias.
- Monitoreo y registro seguro de eventos.
- Minimización de los datos personales recopilados.
- Copias de seguridad y recuperación de información.

En caso de utilizar Supabase Auth, la gestión de contraseñas será responsabilidad del servicio de autenticación. No almacenaremos contraseñas directamente en las tablas de negocio.

Las claves secretas y las credenciales de conexión a PostgreSQL no deberán exponerse en el frontend ni incorporarse al control de versiones.

La protección de rutas del frontend será complementaria a los controles de autorización del servidor y de la base de datos, pero no los reemplazará.

### Herramientas y referencias

Evaluaremos la utilización de:

| Herramienta o estándar | Finalidad |
| --- | --- |
| OWASP Top 10 | Identificación de riesgos web. |
| OWASP API Security Top 10 | Seguridad de APIs. |
| OWASP ASVS | Verificación de controles de seguridad. |
| Helmet | Cabeceras HTTP de seguridad en Express. |
| Zod | Validación de datos. |
| Supabase Auth | Autenticación y gestión de sesiones. |
| PostgreSQL RLS | Control de acceso a registros. |
| npm audit y Dependabot | Vulnerabilidades en dependencias. |
| CodeQL | Análisis estático de seguridad. |
| OWASP ZAP | Pruebas dinámicas de seguridad. |

También evaluaremos el cumplimiento de la Ley 25.326 de Protección de los Datos Personales y demás normativa aplicable.

Antes del lanzamiento realizaremos una revisión integral de seguridad, combinando herramientas automatizadas y verificaciones manuales.

El Prototipo V1 no está destinado al tratamiento de información personal real.

## 9. Pruebas y calidad del código

Durante el desarrollo del Prototipo V1 incorporamos herramientas de testing y análisis estático para verificar el comportamiento de los componentes y las funcionalidades principales.

En el frontend utilizamos Vitest, React Testing Library y ESLint, contemplando pruebas de:

- Componentes reutilizables.
- Catálogo de animales.
- Búsqueda, filtros y paginación.
- Navegación según el rol.
- Rutas protegidas.
- Estados de carga y errores.

Para la versión definitiva ampliaremos la cobertura mediante:

- Pruebas unitarias.
- Pruebas de integración.
- Pruebas de persistencia.
- Pruebas de componentes.
- Pruebas de autenticación y autorización.
- Pruebas de extremo a extremo (E2E).
- Pruebas de seguridad y regresión.
- Pruebas de accesibilidad y rendimiento.

Aplicaremos TDD cuando resulte conveniente y utilizaremos herramientas de análisis estático para mantener la calidad del código.

También contemplaremos la ejecución automatizada de pruebas y verificaciones mediante pipelines de integración continua.

### Ampliación del testing durante HDS-43

Durante la refactorización del frontend incorporamos 67 nuevas pruebas automatizadas, ampliando la cantidad de tests de 62 a 129.

Las nuevas pruebas verifican el comportamiento de los hooks de animales y refugios, la carga de datos, los filtros, la paginación, las operaciones de guardado y eliminación, el manejo de errores y las validaciones del formulario de refugios.

Al finalizar esta etapa obtuvimos los siguientes resultados:

| Verificación | Resultado |
| --- | --- |
| Tests automatizados | 129 de 129 aprobados |
| Archivos de pruebas | 11 de 11 aprobados |
| ESLint | Sin errores |
| Build | Exitoso |

La advertencia de Vite relacionada con el tamaño de algunos archivos generados durante la compilación permanece como una oportunidad de optimización futura.

La estrategia de testing y el detalle de las pruebas incorporadas se encuentran documentados en [Arquitectura frontend](./arquitectura-frontend.md).

### Pruebas de regresión durante HDS-47

Durante HDS-47 revisamos las pruebas automatizadas existentes del módulo de refugios para comprobar que las refactorizaciones realizadas no introduzcan regresiones en los comportamientos cubiertos.

Priorizamos la reutilización de las pruebas existentes y la incorporación de nuevos casos únicamente cuando aportan una cobertura adicional.

En el frontend incorporamos 14 pruebas del componente `FormularioRefugio`, separando las comprobaciones de presentación e interacción de las pruebas de lógica del hook.

La simulación de dependencias permite verificar el comportamiento de los componentes de manera aislada y facilita la detección de regresiones.

Como criterio de integración, ejecutamos las pruebas automatizadas, el análisis estático y la compilación antes de incorporar los cambios a la rama `dev`.

El detalle de las pruebas y sus resultados se encuentra documentado en [Arquitectura frontend](./arquitectura-frontend.md).

## 10. Infraestructura y mantenimiento

Evaluaremos la infraestructura definitiva considerando seguridad, rendimiento, disponibilidad, escalabilidad y costos operativos.

Contemplamos:

- Separación de ambientes de desarrollo, pruebas y producción.
- Integración y despliegue continuo.
- Gestión segura de variables de entorno.
- Persistencia de datos mediante PostgreSQL.
- Almacenamiento de fotografías mediante Supabase Storage.
- Monitoreo y respuesta ante incidentes.
- Copias de seguridad y pruebas de restauración.
- Actualizaciones periódicas de dependencias.
- Optimización de recursos.
- Validación progresiva con refugios antes del lanzamiento público.

El proyecto será desarrollado ad honorem y contemplará donaciones voluntarias para contribuir con sus gastos operativos, tales como alojamiento, base de datos, dominio, almacenamiento, servicios de correo electrónico y mantenimiento.

Buscamos que Huellas del Sur sea una plataforma gratuita, accesible y sin fines de lucro.

La reducción de costos no deberá comprometer la seguridad, disponibilidad ni integridad de los datos.

---

**Huellas del Sur — Grupo 13**

Valentina Vitale Haag y Alesio Fabián Cragno.

*Conectamos huellas con hogares.*