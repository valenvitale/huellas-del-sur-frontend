# Alcance funcional de la versión final

## Índice

1. [Introducción](#1-introducción)
2. [Objetivo y alcance geográfico](#2-objetivo-y-alcance-geográfico)
3. [Funcionalidades del adoptante](#3-funcionalidades-del-adoptante)
4. [Funcionalidades del refugio](#4-funcionalidades-del-refugio)
5. [Funcionalidades del administrador](#5-funcionalidades-del-administrador)
6. [Estados de adopción](#6-estados-de-adopción)
7. [Nuevas funcionalidades](#7-nuevas-funcionalidades)
8. [Proyecto ad honorem y donaciones](#8-proyecto-ad-honorem-y-donaciones)
9. [Requerimientos no funcionales](#9-requerimientos-no-funcionales)
10. [Arquitectura e infraestructura](#10-arquitectura-e-infraestructura)
11. [Preparación para el lanzamiento público](#11-preparación-para-el-lanzamiento-público)

## 1. Introducción

Este documento establece el alcance previsto para la versión final de Huellas del Sur, recuperando las funcionalidades de la propuesta original que fueron simplificadas o postergadas durante el Prototipo V1 e incorporando nuevas mejoras.

Si bien el proyecto surge en el marco del Trabajo Final Integrador, nuestra intención es continuar su desarrollo y realizar un lanzamiento público.

La versión definitiva evolucionará a partir del prototipo existente, incorporando persistencia real, autenticación segura, mejoras funcionales y una reestructuración progresiva de su arquitectura.

## 2. Objetivo y alcance geográfico

Facilitar la adopción responsable de animales, centralizando las publicaciones de los refugios y organizando los procesos de adopción.

La plataforma estará inicialmente orientada a:

- Bahía Blanca.
- Punta Alta.
- Ingeniero White.
- General Daniel Cerri.
- Cabildo.

El sistema deberá permitir incorporar nuevas localidades sin requerir modificaciones significativas en su arquitectura.

Los visitantes podrán consultar el catálogo de animales y refugios sin necesidad de registrarse.

## 3. Funcionalidades del adoptante

- Registro, inicio de sesión y recuperación de contraseña.
- Verificación de correo electrónico.
- Visualización y edición del perfil.
- Registro de la localidad de residencia.
- Búsqueda, filtrado y ordenamiento de animales.
- Consulta de fichas y fotografías.
- Envío de solicitudes de adopción.
- Acceso a encuestas internas o formularios externos.
- Seguimiento e historial de solicitudes.
- Gestión de favoritos persistentes.
- Recepción de notificaciones relacionadas con sus solicitudes.
- Cancelación de solicitudes cuando las reglas del proceso lo permitan.

La información personal del adoptante únicamente estará disponible para aquellos usuarios que cuenten con los permisos correspondientes.

## 4. Funcionalidades del refugio

### Gestión de animales y refugios

- Administración de los datos del refugio.
- Registro, edición y baja de animales.
- Gestión de fotografías.
- Información sanitaria y de comportamiento.
- Compatibilidad con niños y otros animales.
- Actualización del estado de adopción.
- Historial de animales adoptados.
- Exportación de reportes.

Cada refugio podrá administrar únicamente los recursos que le correspondan.

Las bajas de registros deberán preservar la información histórica necesaria para mantener la integridad de los procesos de adopción.

### Encuestas personalizadas

Cada refugio podrá crear y administrar sus propias encuestas, definiendo preguntas obligatorias u opcionales y diferentes tipos de respuesta:

- Texto corto.
- Texto largo.
- Sí/No.
- Selección de una opción.
- Selección múltiple.

Podrá establecer una encuesta general o asignar diferentes encuestas según el animal.

Incorporaremos un mecanismo de versionado que permita conservar las preguntas y respuestas originales de las solicitudes, incluso cuando el refugio modifique posteriormente sus encuestas.

### Integración con Google Forms

Muchos refugios ya utilizan Google Forms para gestionar sus procesos de adopción.

Por este motivo, permitiremos que cada refugio pueda optar entre:

- Crear una encuesta dentro de Huellas del Sur.
- Vincular un formulario existente de Google Forms.
- Asignar formularios generales o específicos para cada animal.

El objetivo es facilitar la incorporación de refugios sin obligarlos a modificar sus procesos actuales.

Evaluaremos mecanismos para asociar las respuestas externas con las solicitudes de adopción, considerando los permisos necesarios y la privacidad de los datos.

Abrir un formulario externo no implicará que haya sido completado.

### Gestión de solicitudes

- Consulta de solicitudes recibidas.
- Visualización de los datos del interesado.
- Consulta de respuestas disponibles.
- Evaluación, aprobación y rechazo de solicitudes.
- Actualización de estados.
- Historial de cambios de estado.
- Historial de solicitudes y adopciones.
- Notificaciones relacionadas con el proceso.

La decisión sobre una adopción será responsabilidad del refugio. El sistema no aprobará ni rechazará automáticamente a los adoptantes.

## 5. Funcionalidades del administrador

- Administración de usuarios.
- Gestión de refugios.
- Evaluación y habilitación de refugios.
- Administración de perfiles y permisos.
- Supervisión y moderación de publicaciones.
- Consulta de estadísticas generales.
- Exportación de reportes.
- Administración de localidades.
- Administración de información general del sistema.
- Consulta de registros de auditoría.
- Gestión de cuentas inactivas o suspendidas.

Los permisos administrativos estarán restringidos y las operaciones sensibles deberán contar con mecanismos de auditoría.

## 6. Estados de adopción

### Estados del animal

| Estado | Descripción |
| --- | --- |
| Disponible | Puede recibir solicitudes. |
| Reservado o en proceso | Se encuentra en proceso de adopción. |
| Adoptado | Ya fue adoptado. |

Los animales adoptados podrán permanecer visibles en el catálogo, diferenciados visualmente y sin recibir nuevas solicitudes.

### Estados de las solicitudes

| Estado | Descripción |
| --- | --- |
| Pendiente | Todavía no fue evaluada. |
| En evaluación | Está siendo analizada por el refugio. |
| Aprobada | Fue aceptada por el refugio. |
| Rechazada | No fue aceptada. |
| Cancelada | La solicitud fue cancelada. |

Las transiciones entre estados y sus reglas de negocio se definirán durante la implementación.

También estableceremos los mecanismos necesarios para registrar la finalización efectiva de una adopción, evitar aprobaciones incompatibles y mantener la coherencia entre el estado del animal y sus solicitudes.

Los cambios de estado relevantes deberán conservarse en un historial.

## 7. Nuevas funcionalidades

### Tiempo de espera de adopción

Incorporaremos el atributo `fechaInicioEsperaAdopcion` para identificar cuánto tiempo lleva un animal esperando una familia.

- La fecha será registrada por el refugio.
- Será independiente de la fecha de publicación.
- No podrá ser posterior a la fecha actual.
- Si se desconoce, no se inventará un valor.
- El tiempo de espera se calculará automáticamente en días.
- No se mostrará en animales adoptados.

Ejemplo:

> Luna espera una familia hace **128 días**.

También incorporaremos un ordenamiento que permita visualizar primero los animales que llevan más tiempo esperando.

### Cercanía geográfica

Utilizaremos la localidad de residencia del adoptante para incorporar criterios de búsqueda y ordenamiento por cercanía.

La ubicación no constituirá una restricción para adoptar animales de otras localidades.

No será necesario recopilar la ubicación exacta del adoptante para ofrecer esta funcionalidad.

### Gestión de fotografías

Incorporaremos la carga, modificación y eliminación de fotografías, permitiendo asociar múltiples imágenes a cada animal y seleccionar una fotografía principal.

Las imágenes serán almacenadas mediante Supabase Storage, conservando sus referencias en PostgreSQL.

Estableceremos restricciones de tamaño, formato y cantidad de archivos para garantizar la seguridad y optimizar los recursos disponibles.

### Notificaciones

Incorporaremos un sistema de notificaciones para comunicar eventos relevantes, tales como:

- Recepción de nuevas solicitudes.
- Cambios de estado de las solicitudes.
- Aprobación o rechazo de solicitudes.
- Actualizaciones relevantes del proceso de adopción.

Evaluaremos el envío complementario de notificaciones por correo electrónico.

### Historial y auditoría

Registraremos los cambios relevantes relacionados con solicitudes, adopciones y operaciones administrativas.

Esto permitirá mejorar la trazabilidad, identificar errores y facilitar la resolución de incidentes.

## 8. Proyecto ad honorem y donaciones

Huellas del Sur será desarrollado ad honorem, con el objetivo de contribuir al bienestar animal mediante una plataforma gratuita para refugios y adoptantes.

### Página institucional

Incorporaremos una sección denominada "Sobre nosotros" donde comunicaremos:

- El origen del proyecto.
- Nuestra misión y objetivos.
- Los integrantes del equipo.
- El carácter ad honorem de la iniciativa.
- Los medios de contacto.
- Las formas de colaborar.

### Donaciones voluntarias

Contemplamos aceptar contribuciones voluntarias destinadas a cubrir los gastos de funcionamiento y mantenimiento de la plataforma:

- Alojamiento y base de datos.
- Dominio.
- Almacenamiento de fotografías.
- Servicios de correo electrónico.
- Infraestructura y copias de seguridad.
- Seguridad y monitoreo.
- Mantenimiento y actualizaciones.

Las donaciones no condicionarán el acceso a ninguna funcionalidad.

Comunicaremos de manera transparente su finalidad, diferenciándolas de las donaciones destinadas directamente a los refugios.

Los mecanismos de recepción y administración de las contribuciones deberán definirse antes del lanzamiento público, considerando la normativa aplicable.

## 9. Requerimientos no funcionales

- Persistencia real mediante PostgreSQL.
- Integridad y consistencia de los datos.
- Autenticación y autorización seguras.
- Prevención y detección de vulnerabilidades.
- Protección de datos personales.
- Diseño responsive y accesible.
- Rendimiento y disponibilidad.
- Mantenibilidad y escalabilidad.
- Pruebas automatizadas.
- Trazabilidad de operaciones relevantes.
- Copias de seguridad y recuperación de información.
- Monitoreo y mantenimiento periódico.

Aplicaremos principios de diseño y buenas prácticas de desarrollo que permitan garantizar la evolución sostenible del sistema.

Las decisiones técnicas se desarrollan en el documento [Decisiones de diseño](decisiones-de-diseno.md).

## 10. Arquitectura e infraestructura

Mantendremos una arquitectura con frontend y backend independientes, comunicados mediante una API REST.

| Componente | Tecnología |
| --- | --- |
| Frontend | React, TypeScript y Vite |
| Backend | Node.js, Express y TypeScript |
| Base de datos | PostgreSQL |
| ORM | Sequelize |
| Autenticación | Supabase Auth |
| Almacenamiento de fotografías | Supabase Storage |
| Infraestructura de datos | Supabase |
| Despliegue frontend | Vercel |
| Despliegue backend | Render |
| Control de versiones | Git y GitHub |
| Gestión del proyecto | Jira |

Utilizaremos Sequelize para gestionar la persistencia, los modelos, las relaciones y las migraciones de PostgreSQL.

Supabase proporcionará la infraestructura de base de datos, autenticación y almacenamiento de archivos.

El backend será responsable de la lógica de negocio, la validación de datos y la autorización de las operaciones correspondientes.

La estructura actual del Prototipo V1 no representa la arquitectura interna definitiva. Reorganizaremos progresivamente el código existente para mejorar su seguridad, modularidad, mantenibilidad y escalabilidad.

El modelo entidad-relación desarrollado durante el prototipo servirá como base para la implementación de la persistencia real.

## 11. Preparación para el lanzamiento público

Nuestra intención es ofrecer Huellas del Sur como una herramienta real para los refugios y adoptantes de la región.

Antes del lanzamiento contemplamos:

- Validación de funcionalidades con refugios.
- Implementación y validación del modelo de datos.
- Pruebas funcionales y de integración.
- Pruebas de autenticación y autorización.
- Evaluación de vulnerabilidades y revisión de seguridad.
- Verificación de accesibilidad y rendimiento.
- Elaboración de políticas de privacidad.
- Elaboración de términos y condiciones.
- Evaluación del cumplimiento de la normativa argentina.
- Definición de mecanismos de donaciones.
- Establecimiento de canales de contacto y soporte.
- Preparación de la infraestructura productiva.
- Realización de una etapa piloto.

El lanzamiento estará condicionado al cumplimiento de los requisitos funcionales, técnicos, legales y de seguridad necesarios para operar responsablemente.

Una vez realizado el lanzamiento, continuaremos incorporando mejoras a partir de las necesidades de los refugios y adoptantes.

---

**Huellas del Sur — Grupo 13**

Valentina Vitale Haag y Alesio Fabián Cragno.

**Conectamos huellas con hogares.**