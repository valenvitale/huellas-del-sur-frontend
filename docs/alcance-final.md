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
10. [Preparación para el lanzamiento público](#10-preparación-para-el-lanzamiento-público)

## 1. Introducción

Este documento establece el alcance previsto para la versión final
de Huellas del Sur, recuperando las funcionalidades de la propuesta
original que fueron simplificadas o postergadas durante el prototipo
V1 e incorporando nuevas mejoras.

Si bien el proyecto surge en el marco del Trabajo Final Integrador,
nuestra intención es continuar su desarrollo y realizar un
lanzamiento público.

## 2. Objetivo y alcance geográfico

Facilitar la adopción responsable de animales, centralizando las
publicaciones de los refugios y organizando los procesos de adopción.

La plataforma estará inicialmente orientada a:

- Bahía Blanca.
- Punta Alta.
- Ingeniero White.
- General Daniel Cerri.
- Cabildo.

El sistema deberá permitir incorporar nuevas localidades.

## 3. Funcionalidades del adoptante

- Registro, inicio de sesión y recuperación de contraseña.
- Visualización y edición del perfil.
- Registro de la localidad de residencia.
- Búsqueda, filtrado y ordenamiento de animales.
- Consulta de fichas y fotografías.
- Solicitudes de adopción.
- Acceso a encuestas internas o formularios externos.
- Seguimiento e historial de solicitudes.
- Gestión de favoritos persistentes.

## 4. Funcionalidades del refugio

### Gestión de animales y refugios

- Administración de los datos del refugio.
- Registro, edición y eliminación de animales.
- Gestión de fotografías.
- Información sanitaria y de comportamiento.
- Compatibilidad con niños y otros animales.
- Actualización del estado de adopción.
- Historial de animales adoptados.
- Exportación de reportes.

### Encuestas personalizadas

Cada refugio podrá crear y administrar sus propias encuestas,
definiendo preguntas obligatorias u opcionales y diferentes
tipos de respuesta:

- Texto libre.
- Sí/No.
- Selección de una opción.
- Selección múltiple.

Podrá establecer una encuesta general o asignar diferentes
encuestas según el animal.

### Integración con Google Forms

Muchos refugios ya utilizan Google Forms para gestionar sus
procesos de adopción.

Por este motivo, permitiremos que cada refugio pueda optar entre:

- Crear una encuesta dentro de Huellas del Sur.
- Vincular un formulario existente de Google Forms.
- Asignar formularios generales o específicos para cada animal.

El objetivo es facilitar la incorporación de refugios sin
obligarlos a modificar sus procesos actuales.

Evaluaremos mecanismos para asociar las respuestas externas
con las solicitudes de adopción, considerando los permisos
necesarios y la privacidad de los datos.

Abrir un formulario externo no implicará que haya sido completado.

### Gestión de solicitudes

- Consulta de solicitudes recibidas.
- Visualización de los datos del interesado.
- Consulta de respuestas disponibles.
- Evaluación, aprobación y rechazo de solicitudes.
- Actualización de estados.
- Historial de solicitudes y adopciones.

La decisión sobre una adopción será responsabilidad del refugio.
El sistema no aprobará ni rechazará automáticamente a los adoptantes.

## 5. Funcionalidades del administrador

- Administración de usuarios.
- Gestión de refugios.
- Administración de perfiles y permisos.
- Supervisión y moderación de publicaciones.
- Consulta de estadísticas generales.
- Exportación de reportes.
- Administración de información general del sistema.

## 6. Estados de adopción

Recuperaremos los estados establecidos en la propuesta original.

### Estados del animal

| Estado | Descripción |
| --- | --- |
| Disponible | Puede recibir solicitudes. |
| Reservado | Se encuentra en proceso de adopción. |
| Adoptado | Ya fue adoptado. |

Los animales adoptados podrán permanecer visibles en el catálogo,
diferenciados visualmente y sin recibir nuevas solicitudes.

### Estados de las solicitudes

| Estado | Descripción |
| --- | --- |
| Pendiente | Todavía no fue evaluada. |
| En evaluación | Está siendo analizada por el refugio. |
| Aprobada | Fue aceptada por el refugio. |
| Rechazada | No fue aceptada. |
| Finalizada | El proceso concluyó. |

Las transiciones entre estados y sus reglas de negocio se
definirán durante la implementación.

## 7. Nuevas funcionalidades

### Tiempo de espera de adopción

Incorporaremos el atributo `fechaInicioEsperaAdopcion` para
identificar cuánto tiempo lleva un animal esperando una familia.

- La fecha será registrada por el refugio.
- Será independiente de la fecha de publicación.
- No podrá ser posterior a la fecha actual.
- Si se desconoce, no se inventará un valor.
- El tiempo de espera se calculará automáticamente en días.
- No se mostrará en animales adoptados.

Ejemplo:

> Luna espera una familia hace **128 días**.

También incorporaremos un ordenamiento que permita visualizar
primero los animales que llevan más tiempo esperando.

### Cercanía geográfica

Utilizaremos la localidad de residencia del adoptante para
incorporar criterios de búsqueda y ordenamiento por cercanía.

La ubicación no constituirá una restricción para adoptar
animales de otras localidades.

### Gestión de fotografías

Incorporaremos la carga, modificación y eliminación de
fotografías, permitiendo asociar múltiples imágenes a cada animal
y seleccionar una fotografía principal.

## 8. Proyecto ad honorem y donaciones

Huellas del Sur será desarrollado ad honorem, con el objetivo
de contribuir al bienestar animal mediante una plataforma
gratuita para refugios y adoptantes.

### Página institucional

Incorporaremos una sección denominada "Sobre nosotros" donde
comunicaremos:

- El origen del proyecto.
- Nuestra misión y objetivos.
- Los integrantes del equipo.
- El carácter ad honorem de la iniciativa.
- Los medios de contacto.
- Las formas de colaborar.

### Donaciones voluntarias

Aceptaremos contribuciones voluntarias destinadas a cubrir
los gastos de funcionamiento y mantenimiento de la plataforma:

- Alojamiento y base de datos.
- Dominio.
- Almacenamiento de fotografías.
- Servicios de correo electrónico.
- Infraestructura y copias de seguridad.
- Seguridad y monitoreo.
- Mantenimiento y actualizaciones.

Las donaciones no condicionarán el acceso a ninguna funcionalidad.

Comunicaremos de manera transparente su finalidad, diferenciándolas
de las donaciones destinadas directamente a los refugios.

## 9. Requerimientos no funcionales

- Persistencia real mediante PostgreSQL.
- Autenticación y autorización seguras.
- Prevención y detección de vulnerabilidades.
- Protección de datos personales.
- Diseño responsive y accesible.
- Rendimiento y disponibilidad.
- Mantenibilidad y escalabilidad.
- Pruebas automatizadas.
- Copias de seguridad.
- Monitoreo y mantenimiento periódico.

Las decisiones técnicas se desarrollan en el documento
[Decisiones de diseño](decisiones-de-diseno.md).

## 10. Preparación para el lanzamiento público

Nuestra intención es ofrecer Huellas del Sur como una herramienta
real para los refugios y adoptantes de la región.

Antes del lanzamiento contemplamos:

- Validación de funcionalidades con refugios.
- Pruebas funcionales y de integración.
- Evaluación de vulnerabilidades y revisión de seguridad.
- Elaboración de políticas de privacidad.
- Elaboración de términos y condiciones.
- Evaluación del cumplimiento de la normativa argentina.
- Definición de mecanismos de donaciones.
- Establecimiento de canales de contacto y soporte.
- Preparación de la infraestructura productiva.
- Realización de una etapa piloto.

El lanzamiento estará condicionado al cumplimiento de los
requisitos funcionales, técnicos, legales y de seguridad
necesarios para operar responsablemente.

---

**Huellas del Sur — Grupo 13**

Valentina Vitale Haag y Alesio Fabián Cragno.

**Conectamos huellas con hogares.**