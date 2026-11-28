# Decisiones de diseño y evolución arquitectónica

## 1. Introducción

Este documento describe las principales decisiones de diseño adoptadas durante el desarrollo de Huellas del Sur y establece los lineamientos para su evolución arquitectónica posterior a la entrega del prototipo V1.

Nuestro objetivo es construir una aplicación mantenible, escalable y organizada, que permita incorporar nuevas funcionalidades sin comprometer las existentes.

## 2. Estrategia de desarrollo

Dividimos el desarrollo del proyecto en dos etapas principales:

### Etapa 1 — Prototipo V1

Priorizamos:

- La implementación de las funcionalidades principales.
- La navegación entre las diferentes vistas.
- La definición de los roles de usuario.
- La comunicación entre frontend y backend.
- La validación de los flujos de interacción.
- La construcción de una identidad visual consistente.
- El desarrollo colaborativo mediante Git, GitHub y Jira.

Utilizamos datos simulados y una estructura simplificada para concentrarnos en los requerimientos correspondientes a esta primera entrega.

### Etapa 2 — Versión final

Una vez entregado el prototipo, realizaremos una reestructuración progresiva del código para mejorar su organización, mantenibilidad, seguridad y capacidad de evolución.

Conservaremos las funcionalidades desarrolladas y trabajaremos sobre ellas para incorporar persistencia real, reglas de negocio, validaciones y una arquitectura con responsabilidades claramente diferenciadas.

## 3. Separación entre frontend y backend

Decidimos desarrollar el frontend y el backend como aplicaciones independientes, administradas en repositorios separados.

La comunicación entre ambas aplicaciones se realiza mediante una API REST.

Esta decisión permite:

- Separar las responsabilidades de presentación y procesamiento.
- Facilitar el trabajo simultáneo de los integrantes.
- Desplegar ambas aplicaciones de manera independiente.
- Mantener contratos de comunicación definidos.
- Reducir el acoplamiento entre la interfaz y la lógica del servidor.

La separación se mantendrá durante el desarrollo de la versión final.

## 4. Decisiones de diseño del frontend

### 4.1. Utilización de React

Elegimos React para construir la interfaz mediante componentes, favoreciendo la reutilización de elementos y la separación de responsabilidades.

### 4.2. Utilización de TypeScript

Utilizamos TypeScript tanto en el frontend como en el backend para definir tipos, interfaces y estructuras de datos.

Esto permite detectar determinados errores durante el desarrollo y mejorar la comprensión de los contratos entre los diferentes módulos.

### 4.3. Componentes reutilizables

Durante el desarrollo del prototipo incorporamos componentes comunes para botones, campos de entrada, tarjetas y otros elementos de interfaz.

En la versión final ampliaremos esta estrategia para reducir la duplicación de código y mantener una experiencia visual consistente.

### 4.4. Gestión del estado

Utilizamos el estado local de React para gestionar información específica de cada componente y React Context para compartir información relacionada con la autenticación simulada.

En la versión final evaluaremos las necesidades de gestión del estado antes de incorporar nuevas herramientas o dependencias.

### 4.5. Servicios de comunicación

Centralizamos las solicitudes HTTP en archivos de servicios, evitando realizar directamente las consultas a la API desde los componentes de presentación.

Esta separación facilita la modificación de los mecanismos de comunicación y permite reutilizar las operaciones entre diferentes vistas.

### 4.6. Identidad visual

Definimos una identidad visual orientada a transmitir confianza, cercanía y bienestar animal.

Priorizamos:

- Una paleta de colores naturales y cálidos.
- Interfaces simples y consistentes.
- Información organizada mediante tarjetas.
- Diferenciación visual de los estados de adopción.
- Componentes reutilizables.
- Diseño adaptable a diferentes tamaños de pantalla.
- Accesibilidad y legibilidad.

La identidad visual será conservada y perfeccionada durante la versión final.

## 5. Decisiones de diseño del backend

### 5.1. API REST

Utilizamos Node.js, Express y TypeScript para desarrollar una API REST que permite acceder a los recursos del sistema mediante solicitudes HTTP.

La API utiliza el prefijo `/api/v1`, permitiendo identificar la versión de los endpoints.

### 5.2. Datos simulados

Durante el prototipo utilizamos datos simulados para representar las entidades del sistema.

Esta decisión permite desarrollar y validar las operaciones de consulta, registro, modificación y eliminación sin depender inicialmente de una base de datos.

Los datos simulados no constituyen un mecanismo de persistencia definitiva.

### 5.3. Persistencia futura

Para la versión final prevemos incorporar PostgreSQL como sistema de gestión de bases de datos y Sequelize como ORM.

La incorporación de persistencia permitirá:

- Almacenar información de manera permanente.
- Representar las relaciones entre entidades.
- Aplicar restricciones de integridad.
- Realizar consultas y operaciones sobre datos reales.
- Gestionar migraciones de la estructura de la base de datos.
- Mantener la información entre reinicios del servidor.

## 6. Reestructuración arquitectónica posterior al prototipo

Una vez entregado el prototipo V1, reorganizaremos el backend mediante una arquitectura por capas.

El objetivo es evitar la concentración de responsabilidades en un mismo archivo y establecer límites claros entre la recepción de solicitudes, la lógica de negocio y el acceso a los datos.

### 6.1. Estructura propuesta del backend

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

tests/
├── unit/
└── integration/
```

Esta estructura representa una propuesta para la versión final y podrá ajustarse según las necesidades del proyecto.

### 6.2. Responsabilidades de cada capa

| Capa | Responsabilidad |
| --- | --- |
| Routes | Definir los endpoints y asociarlos con sus controladores. |
| Controllers | Recibir solicitudes HTTP y construir las respuestas correspondientes. |
| Services | Implementar la lógica de negocio y coordinar las operaciones del sistema. |
| Repositories | Encapsular las operaciones de acceso y persistencia de datos. |
| Models | Representar las entidades persistentes y sus relaciones mediante Sequelize. |
| Interfaces | Definir los contratos entre componentes y capas. |
| DTOs | Definir las estructuras de datos utilizadas para transferir información. |
| Validators | Validar los datos recibidos por la aplicación. |
| Middlewares | Gestionar responsabilidades transversales como autenticación, autorización y errores. |
| Database | Administrar la conexión, migraciones y configuración de la base de datos. |
| Config | Centralizar las configuraciones de la aplicación. |
| Tests | Verificar el comportamiento de los componentes y su integración. |

### 6.3. Flujo de una solicitud

```text
Cliente (Frontend)
        │
        ▼
      Routes
        │
        ▼
    Middlewares
        │
        ▼
    Controllers
        │
        ▼
     Services
        │
        ▼
   Repositories
        │
        ▼
      Models
        │
        ▼
    PostgreSQL
```

La respuesta regresará a través de las capas correspondientes hasta llegar al cliente.

Los middlewares podrán intervenir en diferentes etapas del procesamiento, según su responsabilidad.

## 7. Principios de diseño

Durante la reestructuración procuraremos aplicar los principios SOLID cuando resulten pertinentes para las necesidades del proyecto.

### 7.1. Principio de responsabilidad única (SRP)

Cada componente deberá tener una responsabilidad claramente definida y un único motivo principal de cambio.

Por ejemplo, un controlador de animales no deberá encargarse directamente de ejecutar consultas a la base de datos ni concentrar toda la lógica de negocio.

Estas responsabilidades estarán distribuidas entre controladores, servicios y repositorios.

### 7.2. Principio abierto/cerrado (OCP)

Buscaremos que los componentes puedan extender su comportamiento sin requerir modificaciones innecesarias sobre funcionalidades existentes.

### 7.3. Principio de sustitución de Liskov (LSP)

Las implementaciones de un mismo contrato deberán poder sustituirse entre sí respetando el comportamiento esperado.

Por ejemplo, un repositorio simulado y un repositorio con persistencia real deberán respetar las operaciones definidas en su interfaz.

### 7.4. Principio de segregación de interfaces (ISP)

Definiremos interfaces específicas y coherentes con las necesidades de los componentes, evitando obligarlos a depender de operaciones que no utilizan.

### 7.5. Principio de inversión de dependencias (DIP)

Los componentes que contienen lógica de negocio deberán depender de abstracciones y no directamente de implementaciones concretas de acceso a datos.

Esto permitirá reducir el acoplamiento entre la lógica del sistema y los mecanismos de persistencia.

## 8. Inyección de dependencias

Prevemos utilizar inyección de dependencias para proporcionar a los servicios y controladores las dependencias necesarias para su funcionamiento.

Por ejemplo, un servicio de animales podrá recibir un repositorio mediante una interfaz, sin depender directamente de una implementación específica de Sequelize.

```text
AnimalController
        │
        ▼
  AnimalService
        │
        ▼
 IAnimalRepository
        ▲
        │
        ├── AnimalMockRepository
        │
        └── AnimalSequelizeRepository
```

Esta estrategia permitirá:

- Reducir el acoplamiento.
- Sustituir implementaciones.
- Facilitar las pruebas unitarias.
- Separar la lógica de negocio de la persistencia.
- Reutilizar componentes.

La implementación de estas abstracciones se realizará cuando exista una necesidad concreta, evitando incorporar complejidad innecesaria.

## 9. Validación de datos y reglas de negocio

En la versión final centralizaremos las validaciones de los datos recibidos por el backend.

Evaluaremos la utilización de Zod para definir esquemas de validación y facilitar la comprobación de las estructuras recibidas.

Diferenciaremos entre:

- Validaciones de formato y estructura.
- Validaciones de campos obligatorios.
- Reglas de negocio.
- Restricciones de integridad de la base de datos.

Las validaciones del frontend tendrán como objetivo mejorar la experiencia del usuario, mientras que el backend será responsable de garantizar la validez de las operaciones.

## 10. Autenticación y autorización

El prototipo utiliza mecanismos simulados de autenticación y gestión de roles.

Para la versión final incorporaremos mecanismos reales que permitan:

- Registrar usuarios de manera segura.
- Almacenar contraseñas mediante algoritmos de hash adecuados.
- Autenticar usuarios.
- Gestionar sesiones.
- Validar permisos desde el backend.
- Restringir operaciones según el rol y la pertenencia de los recursos.
- Proteger los datos personales.
- Implementar la recuperación de contraseña.

La interfaz podrá ocultar acciones no autorizadas, pero la seguridad de las operaciones deberá garantizarse desde el servidor.

La elección definitiva del mecanismo de autenticación y gestión de sesiones se documentará durante su implementación.

## 11. Reestructuración del frontend

La evolución del frontend se realizará conservando la identidad visual y los flujos de navegación desarrollados durante el prototipo.

### 11.1. Mejoras previstas

- Dividir componentes que concentren demasiadas responsabilidades.
- Extraer lógica reutilizable mediante hooks personalizados.
- Separar los formularios de la lógica de comunicación con la API.
- Centralizar la configuración de las solicitudes HTTP.
- Unificar el tratamiento de errores.
- Reutilizar los mecanismos de paginación y filtrado.
- Centralizar las funciones de generación de documentos PDF.
- Mejorar la organización de los estilos.
- Consolidar las rutas y permisos según el rol.
- Ampliar las pruebas automatizadas.

### 11.2. Organización por módulos

Evaluaremos una organización por módulos funcionales que permita agrupar los componentes, servicios, hooks y tipos relacionados con cada dominio.

Una posible estructura es:

```text
src/
├── assets/
├── components/
│   ├── layout/
│   └── ui/
├── config/
├── context/
├── hooks/
├── modules/
│   ├── animales/
│   ├── refugios/
│   ├── usuarios/
│   ├── solicitudes/
│   └── encuestas/
├── pages/
├── routes/
├── services/
├── styles/
├── types/
├── utils/
├── App.tsx
└── main.tsx
```

La estructura definitiva se determinará durante la reestructuración, evitando duplicar responsabilidades entre los directorios generales y los módulos específicos.

## 12. Estrategia de pruebas

Ampliaremos progresivamente las pruebas automatizadas para verificar el comportamiento de la aplicación.

Contemplamos:

- Pruebas unitarias de lógica de negocio.
- Pruebas de servicios.
- Pruebas de controladores.
- Pruebas de validaciones.
- Pruebas de integración con la API.
- Pruebas de persistencia.
- Pruebas de componentes del frontend.
- Verificación de permisos y reglas de acceso.

Durante la reestructuración utilizaremos las pruebas como mecanismo para detectar regresiones y preservar las funcionalidades existentes.

Cuando resulte conveniente, aplicaremos desarrollo guiado por pruebas (TDD).

## 13. Estrategia de reestructuración progresiva

No realizaremos una reescritura completa del proyecto.

La reestructuración se llevará a cabo de manera incremental, siguiendo las siguientes etapas:

1. Identificar y documentar el comportamiento existente.
2. Incorporar pruebas sobre las funcionalidades principales.
3. Separar las responsabilidades del backend.
4. Definir interfaces y contratos entre las capas.
5. Extraer la lógica de negocio hacia los servicios.
6. Encapsular el acceso a datos mediante repositorios.
7. Incorporar PostgreSQL y Sequelize.
8. Implementar autenticación y autorización reales.
9. Reorganizar los componentes y servicios del frontend.
10. Incorporar las funcionalidades pendientes de la versión final.
11. Ejecutar pruebas de integración y validaciones generales.

Estas etapas podrán desarrollarse de manera iterativa según las dependencias y prioridades del proyecto.

Procuraremos mantener la compatibilidad de los contratos de la API durante la transición. Cuando sea necesario modificarlos, actualizaremos coordinadamente el frontend, el backend y su documentación.

## 14. Comparación entre las etapas

| Aspecto | Prototipo V1 | Versión final prevista |
| --- | --- | --- |
| Datos | Simulados | Persistentes |
| Base de datos | No incorporada | PostgreSQL |
| ORM | No incorporado | Sequelize |
| Arquitectura del backend | Simplificada | Arquitectura por capas |
| Acceso a datos | Operaciones sobre datos mock | Repositorios |
| Lógica de negocio | Distribuida según la implementación inicial | Servicios especializados |
| Validaciones | Iniciales | Centralizadas y ampliadas |
| Autenticación | Simulada | Real |
| Autorización | Principalmente desde el frontend | Validada desde el backend |
| Frontend | Componentes, páginas y servicios | Mayor modularización |
| Pruebas | Según el alcance del prototipo | Cobertura ampliada |
| Funcionalidades | Alcance del prototipo | Alcance de la versión final |

## 15. Criterios de evolución

Durante el desarrollo de la versión final procuraremos:

- Mantener el código comprensible y organizado.
- Evitar la duplicación de lógica.
- Reducir el acoplamiento entre componentes.
- Aplicar abstracciones cuando aporten un beneficio concreto.
- Mantener las funcionalidades existentes.
- Documentar las decisiones técnicas relevantes.
- Evitar la incorporación de dependencias innecesarias.
- Priorizar la seguridad y la integridad de los datos.
- Mantener la coherencia entre los requerimientos y la implementación.

## 16. Conclusión

La arquitectura del prototipo V1 constituye el punto de partida para el desarrollo de Huellas del Sur.

Las decisiones adoptadas durante esta etapa responden a la necesidad de construir una primera versión navegable que permita validar los requerimientos y los principales flujos de interacción.

La evolución posterior estará orientada a consolidar una aplicación mantenible, segura y preparada para incorporar nuevas funcionalidades, mediante una reestructuración progresiva y la aplicación de buenas prácticas de desarrollo de software.

---

**Huellas del Sur — Grupo 13**

Valentina Vitale Haag y Alesio Fabián Cragno.