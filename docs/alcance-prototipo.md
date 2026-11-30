# Huellas del Sur — Alcance del prototipo V1

**Grupo:** 13  
**Integrantes:** Valentina Vitale Haag y Alesio Fabián Cragno  
**Fecha de entrega:** 30/11/2026

## 1. Objetivo

Desarrollar un prototipo web funcional y navegable de Huellas del Sur, una plataforma que conecta refugios de animales de Bahía Blanca y la región con personas interesadas en adoptar mascotas, promoviendo la adopción responsable.

El Prototipo V1 permite demostrar los principales recorridos de los usuarios, la gestión de las entidades y la comunicación entre frontend y backend mediante una API REST con datos simulados, sin utilizar una base de datos persistente.

Esta versión constituye una primera etapa del proyecto, cuya finalidad a largo plazo es convertirse en una plataforma de acceso público, gratuita y sin fines de lucro.

## 2. Perfiles de usuario

- **Visitante:** puede explorar animales y refugios sin necesidad de registrarse.
- **Adoptante:** puede consultar animales, guardar favoritos, enviar solicitudes de adopción, responder encuestas y realizar el seguimiento de sus solicitudes.
- **Refugio:** puede administrar sus animales, consultar solicitudes recibidas, modificar sus estados y gestionar encuestas de adopción.
- **Administrador:** puede acceder a paneles administrativos y gestionar información general de la plataforma.

La autenticación y los permisos asociados a cada rol son simulados en esta versión.

## 3. Entidades principales

- Usuario.
- Refugio.
- Animal.
- Solicitud de adopción.
- Encuesta.
- Pregunta.
- Respuesta.
- Favorito.

Estas entidades representan los principales conceptos del dominio. El modelo entidad-relación propuesto para la versión definitiva contempla entidades adicionales y relaciones necesarias para una futura implementación con PostgreSQL.

## 4. Distribución del trabajo individual

### Valentina Vitale Haag — Entidad Animal

- API REST mock de animales.
- Listado con filtros, búsqueda, paginación, contador de resultados y ordenamiento.
- Consulta de animales por ID.
- Operaciones de alta, modificación y eliminación.
- Catálogo frontend y ficha individual.
- Formularios de alta y edición.
- Exportación de resultados en PDF.

### Alesio Fabián Cragno — Entidad Refugio

- API REST mock de refugios.
- Listado con filtros, búsqueda, paginación, contador de resultados y ordenamiento.
- Consulta de refugios por ID.
- Operaciones de alta, modificación y eliminación.
- Listado frontend y detalle del refugio.
- Formularios de alta y edición.
- Exportación de resultados en PDF o XLSX, según el alcance establecido.

Además de las entidades individuales, ambos integrantes participan en el desarrollo de funcionalidades transversales, integración, documentación y preparación de la entrega.

## 5. Pantallas del prototipo

### Acceso público

- Inicio (Home).
- Inicio de sesión.
- Registro.
- Recuperación de contraseña.
- Catálogo de animales.
- Detalle de animal.
- Listado de refugios.
- Detalle de refugio.
- Página de error 404.

### Usuarios autenticados

- Perfil de usuario.
- Dashboard según el rol.

### Adoptante

- Mis favoritos.
- Solicitud de adopción.
- Form