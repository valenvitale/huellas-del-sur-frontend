# Decisiones de diseño y evolución arquitectónica

## Índice

1. [Introducción](#1-introducción)
2. [Etapas del proyecto](#2-etapas-del-proyecto)
3. [Arquitectura y tecnologías](#3-arquitectura-y-tecnologías)
4. [Reestructuración del backend](#4-reestructuración-del-backend)
5. [Reestructuración del frontend](#5-reestructuración-del-frontend)
6. [Principios de diseño](#6-principios-de-diseño)
7. [Ciberseguridad y privacidad](#7-ciberseguridad-y-privacidad)
8. [Pruebas y calidad del código](#8-pruebas-y-calidad-del-código)
9. [Infraestructura y mantenimiento](#9-infraestructura-y-mantenimiento)

## 1. Introducción

Este documento establece las decisiones técnicas de Huellas del Sur
y la estrategia de evolución arquitectónica posterior a la entrega
del prototipo V1.

Buscamos desarrollar una aplicación segura, mantenible y escalable,
con posibilidades de realizar un lanzamiento público.

## 2. Etapas del proyecto

- **Prototipo V1:** implementación de las funcionalidades principales,
  navegación, interfaces y operaciones con datos simulados.
- **Versión final:** incorporación de persistencia, reestructuración
  arquitectónica, seguridad y funcionalidades pendientes.
- **Lanzamiento público:** validación con refugios, revisión de
  seguridad y preparación de la infraestructura productiva.

No realizaremos una reescritura completa del proyecto, sino una
reestructuración progresiva del código existente.

## 3. Arquitectura y tecnologías

Mantendremos la separación entre frontend y backend, utilizando
repositorios independientes y comunicación mediante una API REST.

| Componente | Tecnología |
| --- | --- |
| Frontend | React, TypeScript y Vite |
| Backend | Node.js, Express y TypeScript |
| Base de datos prevista | PostgreSQL |
| ORM previsto | Sequelize |
| Control de versiones | Git y GitHub |
| Gestión del proyecto | Jira |
| Despliegue inicial | Vercel y Render |

## 4. Reestructuración del backend

Reorganizaremos el backend mediante una arquitectura por capas,
separando la lógica de negocio del acceso a datos y del
procesamiento de solicitudes HTTP.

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
| Models | Entidades y relaciones de la base de datos. |
| Interfaces | Contratos entre componentes. |
| DTOs | Transferencia de datos. |
| Validators | Validación de entradas. |
| Middlewares | Autenticación, autorización y gestión de errores. |

Evaluaremos Zod para centralizar las validaciones.

## 5. Reestructuración del frontend

Conservaremos la identidad visual y las funcionalidades existentes,
mejorando progresivamente la organización del código.

Contemplamos:

- Organización por módulos funcionales.
- Reutilización de componentes y hooks.
- Separación de responsabilidades.
- Centralización de solicitudes HTTP y gestión de errores.
- Reutilización de filtros, paginación y exportaciones PDF.
- Consolidación de rutas y permisos.
- Mejoras de accesibilidad y rendimiento.

Las integraciones externas, como Google Forms, deberán mantenerse
separadas de la lógica principal de la aplicación.

## 6. Principios de diseño

Aplicaremos los principios SOLID cuando resulten pertinentes,
priorizando:

- **SRP:** responsabilidad única de cada componente.
- **OCP:** extensión del comportamiento sin modificaciones innecesarias.
- **LSP:** sustitución de implementaciones respetando sus contratos.
- **ISP:** interfaces específicas según las necesidades.
- **DIP:** dependencia de abstracciones y no de implementaciones concretas.

Utilizaremos inyección de dependencias para reducir el acoplamiento
y facilitar las pruebas automatizadas.

Evitaremos incorporar abstracciones o patrones que no aporten
beneficios concretos al proyecto.

## 7. Ciberseguridad y privacidad

La seguridad será una prioridad transversal debido a nuestra
intención de realizar un lanzamiento público.

Aplicaremos criterios de Security by Design, Privacy by Design,
mínimo privilegio y defensa en profundidad.

### Medidas previstas

- Autenticación y autorización reales.
- Hash seguro de contraseñas.
- Gestión segura de sesiones.
- Validación de permisos y pertenencia de recursos desde el backend.
- Prevención de inyecciones SQL, XSS, CSRF, SSRF e IDOR/BOLA.
- Rate limiting y protección contra fuerza bruta.
- Configuración segura de CORS y cabeceras HTTP.
- Utilización de HTTPS.
- Protección de credenciales y variables de entorno.
- Validación de archivos, fotografías y enlaces externos.
- Auditoría y actualización de dependencias.
- Monitoreo y registro seguro de eventos.
- Copias de seguridad y recuperación de información.

### Herramientas y referencias

Evaluaremos la utilización de:

| Herramienta o estándar | Finalidad |
| --- | --- |
| OWASP Top 10 | Identificación de riesgos web. |
| OWASP API Security Top 10 | Seguridad de APIs. |
| OWASP ASVS | Verificación de controles de seguridad. |
| Helmet | Cabeceras HTTP de seguridad. |
| Zod | Validación de datos. |
| Argon2id o bcrypt | Hash de contraseñas. |
| npm audit y Dependabot | Vulnerabilidades en dependencias. |
| CodeQL | Análisis estático de seguridad. |
| OWASP ZAP | Pruebas dinámicas de seguridad. |

También evaluaremos el cumplimiento de la Ley 25.326 de Protección
de los Datos Personales y demás normativa aplicable.

Antes del lanzamiento realizaremos una revisión integral de seguridad,
combinando herramientas automatizadas y verificaciones manuales.

## 8. Pruebas y calidad del código

Ampliaremos las pruebas automatizadas para contemplar:

- Pruebas unitarias.
- Pruebas de integración.
- Pruebas de persistencia.
- Pruebas de componentes.
- Pruebas de autenticación y autorización.
- Pruebas de seguridad y regresión.

Aplicaremos TDD cuando resulte conveniente y utilizaremos herramientas
de análisis estático para mantener la calidad del código.

## 9. Infraestructura y mantenimiento

Evaluaremos la infraestructura definitiva considerando seguridad,
rendimiento, disponibilidad y costos operativos.

Contemplamos:

- Separación de ambientes de desarrollo, pruebas y producción.
- Integración y despliegue continuo.
- Almacenamiento persistente de fotografías.
- Monitoreo y respuesta ante incidentes.
- Copias de seguridad y pruebas de restauración.
- Actualizaciones periódicas.
- Optimización de recursos.

El proyecto será desarrollado ad honorem y contemplará donaciones
voluntarias para contribuir con sus gastos operativos.

La reducción de costos no deberá comprometer la seguridad ni la
integridad de los datos.

---

**Huellas del Sur — Grupo 13**

Valentina Vitale Haag y Alesio Fabián Cragno.