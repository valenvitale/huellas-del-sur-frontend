# Arquitectura frontend

## Índice

1. [Introducción](#1-introducción)
2. [Objetivos](#2-objetivos)
3. [Tecnologías](#3-tecnologías)
4. [Estructura del proyecto](#4-estructura-del-proyecto)
5. [Responsabilidades](#5-responsabilidades)
6. [Flujo de datos](#6-flujo-de-datos)
7. [Principios de diseño](#7-principios-de-diseño)
8. [Refactorizaciones realizadas](#8-refactorizaciones-realizadas)
9. [Pruebas y calidad del código](#9-pruebas-y-calidad-del-código)
10. [Convenciones de desarrollo](#10-convenciones-de-desarrollo)
11. [Seguridad](#11-seguridad)
12. [Evolución de la arquitectura](#12-evolución-de-la-arquitectura)

## 1. Introducción

Este documento describe la arquitectura frontend de Huellas del Sur, establecida durante la evolución del Prototipo V1 mediante la tarea HDS-43.

La arquitectura se basa en la separación de responsabilidades, la reutilización de componentes y hooks, el encapsulamiento de la lógica y la comunicación con el backend mediante servicios.

Buscamos conservar las funcionalidades y la identidad visual existentes, mejorando progresivamente la organización, mantenibilidad y calidad del código.

## 2. Objetivos

- Separar la presentación de la lógica de las funcionalidades.
- Centralizar el acceso a datos mediante servicios.
- Reducir el acoplamiento entre componentes.
- Favorecer la reutilización de código.
- Facilitar las pruebas automatizadas.
- Mantener la legibilidad y simplicidad del código.
- Conservar las funcionalidades implementadas durante el Prototipo V1.
- Facilitar la incorporación de nuevas funcionalidades.
- Preparar el frontend para la integración progresiva con servicios reales.

## 3. Tecnologías

| Tecnología | Finalidad |
| --- | --- |
| React | Construcción de interfaces de usuario. |
| TypeScript | Tipado estático y definición de contratos. |
| Vite | Entorno de desarrollo y compilación. |
| React Router | Navegación y gestión de rutas. |
| Context API | Gestión del estado global de autenticación. |
| Fetch API | Comunicación HTTP con el backend. |
| jsPDF | Generación de documentos PDF. |
| jsPDF-AutoTable | Generación de tablas en documentos PDF. |
| Lucide React | Iconografía. |
| Vitest | Ejecución de pruebas automatizadas. |
| React Testing Library | Pruebas de componentes y hooks. |
| ESLint | Análisis estático y calidad del código. |

## 4. Estructura del proyecto

```text
src/
├── assets/
├── components/
│   ├── animales/
│   ├── layout/
│   ├── refugios/
│   └── ui/
├── context/
├── hooks/
├── mocks/
├── pages/
├── routes/
├── services/
├── styles/
├── test/
│   ├── components/
│   ├── fixtures/
│   ├── hooks/
│   ├── pages/
│   ├── routes/
│   ├── validation/
│   └── setup.ts
├── types/
├── utils/
├── validation/
├── App.css
├── App.tsx
├── index.css
└── main.tsx
```

La organización combina carpetas definidas por responsabilidades con componentes agrupados según sus módulos funcionales.

Esta estructura permite incorporar nuevas funcionalidades sin modificar innecesariamente los componentes existentes.

## 5. Responsabilidades

| Carpeta | Responsabilidad |
| --- | --- |
| `assets/` | Recursos gráficos utilizados por la aplicación. |
| `components/` | Componentes visuales reutilizables y específicos de cada módulo. |
| `context/` | Estado global compartido y autenticación. |
| `hooks/` | Estados, efectos y lógica de las funcionalidades. |
| `mocks/` | Datos simulados utilizados durante el desarrollo. |
| `pages/` | Pantallas, presentación y coordinación de la interfaz. |
| `routes/` | Definición de rutas y protección de accesos. |
| `services/` | Acceso a datos, comunicación HTTP y operaciones simuladas. |
| `styles/` | Estilos globales y específicos de las funcionalidades. |
| `test/` | Pruebas automatizadas, configuración y fixtures. |
| `types/` | Interfaces, tipos y contratos de TypeScript. |
| `utils/` | Funciones auxiliares independientes de los componentes. |
| `validation/` | Funciones de validación de datos independientes de React. |

### Componentes y páginas

Los componentes y las páginas se encargan principalmente de la presentación visual, la interacción con los usuarios y la coordinación de eventos de la interfaz.

Las decisiones relacionadas con la navegación, las confirmaciones y las alertas permanecen en esta capa.

### Hooks

Los hooks personalizados encapsulan estados, efectos y operaciones relacionadas con una funcionalidad.

Exponen los datos y las operaciones necesarias para los componentes, evitando exponer directamente sus setters internos cuando no resulte necesario.

Priorizamos que los hooks reciban sus parámetros desde los componentes, evitando dependencias directas de React Router cuando sea posible.

### Servicios

Los servicios centralizan las operaciones de acceso a datos y la comunicación con el backend.

Los servicios HTTP se encargan de construir las solicitudes, enviar parámetros, procesar respuestas y gestionar errores de comunicación.

Durante la transición hacia la versión definitiva, algunos servicios todavía utilizan datos simulados o almacenamiento local.

### Validaciones

Las validaciones independientes de React se implementan mediante funciones que reciben datos y devuelven un resultado.

Esta separación permite verificar las reglas de validación mediante pruebas unitarias sin renderizar componentes.

### Utilidades

Las utilidades contienen operaciones auxiliares que no dependen directamente de los estados de React.

Actualmente incluyen funciones responsables de generar y descargar documentos PDF a partir de los datos recibidos.

## 6. Flujo de datos

El flujo habitual de una funcionalidad que consume la API es el siguiente:

```mermaid
flowchart TD
    A[Usuario] --> B[Página o componente]
    B --> C[Hook personalizado]
    C --> D[Servicio]
    D --> E[API REST]
    E --> D
    D --> C
    C --> B
    B --> A
```

Las páginas reciben los eventos de interacción del usuario y ejecutan las operaciones expuestas por los hooks.

Los hooks gestionan los estados correspondientes y utilizan los servicios para acceder a los datos.

Las respuestas del servicio actualizan los estados del hook y React renderiza nuevamente los componentes correspondientes.

### Validación y guardado de refugios

```mermaid
flowchart TD
    A[FormularioRefugio] --> B[useFormularioRefugio]
    B --> C[validarRefugio]
    C --> D{Datos válidos}
    D -->|Sí| E[refugiosService]
    D -->|No| F[Estado de error]
    E --> G[API REST]
    G --> E
    E --> B
    F --> A
    B --> A
```

### Exportación de documentos PDF

```mermaid
flowchart TD
    A[Página] --> B[Servicio]
    B --> C[API REST]
    C --> B
    B --> A
    A --> D[Utilidad PDF]
    D --> E[Documento PDF]
```

Las páginas coordinan la obtención de los datos necesarios para la exportación.

Las utilidades PDF reciben los datos y se encargan exclusivamente de construir y descargar los documentos, sin realizar peticiones HTTP.

Estos flujos representan las convenciones arquitectónicas adoptadas y no impiden que un componente consuma directamente un servicio cuando resulte adecuado.

## 7. Principios de diseño

### Responsabilidad única (SRP)

Aplicamos el principio de responsabilidad única mediante la separación de la presentación, los estados, las operaciones de acceso a datos, las validaciones y las utilidades.

Cada archivo debe tener una responsabilidad principal claramente identificable.

### Encapsulamiento

Los hooks encapsulan sus estados internos y exponen los datos y las operaciones necesarias para los componentes.

Esto permite modificar su implementación interna reduciendo el impacto sobre las páginas que los utilizan.

### Bajo acoplamiento

Priorizamos componentes, hooks y funciones que dependan únicamente de los elementos necesarios para cumplir sus responsabilidades.

Por ejemplo, los hooks reciben parámetros de navegación desde las páginas en lugar de depender directamente de React Router.

### Alta cohesión

Agrupamos las operaciones relacionadas con una misma responsabilidad dentro de un mismo archivo o módulo.

### Reutilización

Utilizamos componentes visuales, hooks y funciones auxiliares reutilizables cuando representan una necesidad concreta del proyecto.

Evitaremos incorporar abstracciones que no aporten beneficios a la implementación.

### Testeabilidad

La separación de responsabilidades facilita la ejecución de pruebas aisladas de componentes, hooks y funciones de validación.

## 8. Refactorizaciones realizadas

Durante HDS-43 realizamos una reestructuración progresiva de las funcionalidades de refugios y animales.

### Listado de refugios

| Archivo | Responsabilidad |
| --- | --- |
| `pages/Refugios.tsx` | Presentación y coordinación de la interfaz. |
| `hooks/useRefugios.ts` | Carga de datos, filtros, estados y paginación. |
| `utils/refugiosPdf.ts` | Generación y descarga del reporte PDF. |
| `services/refugiosService.ts` | Comunicación con la API de refugios. |

### Listado de animales

| Archivo | Responsabilidad |
| --- | --- |
| `pages/Animales.tsx` | Presentación, permisos y coordinación de la exportación. |
| `hooks/useAnimales.ts` | Carga de datos, filtros, paginación y reintentos. |
| `utils/animalesPdf.ts` | Generación y descarga del reporte PDF. |
| `services/animalesService.ts` | Comunicación con la API de animales. |

### Detalle de refugios

| Archivo | Responsabilidad |
| --- | --- |
| `pages/RefugioDetalle.tsx` | Presentación, permisos, confirmaciones y navegación. |
| `hooks/useRefugioDetalle.ts` | Carga del refugio, estados y eliminación. |
| `services/refugiosService.ts` | Comunicación con la API de refugios. |

### Formulario de refugios

| Archivo | Responsabilidad |
| --- | --- |
| `components/refugios/FormularioRefugio.tsx` | Presentación, permisos, eventos y navegación. |
| `hooks/useFormularioRefugio.ts` | Estados, carga, actualización de campos y guardado. |
| `validation/validarRefugio.ts` | Validación de los datos del formulario. |
| `services/refugiosService.ts` | Creación y actualización de refugios mediante la API. |

Las refactorizaciones mantienen los contratos existentes de los servicios y buscan conservar el comportamiento funcional y visual del Prototipo V1.

## 9. Pruebas y calidad del código

Utilizamos Vitest, React Testing Library y ESLint para verificar el comportamiento de las funcionalidades y mantener la calidad del código.

### Pruebas incorporadas durante HDS-43

| Archivo | Cantidad de tests |
| --- | ---: |
| `useRefugios.test.ts` | 11 |
| `useAnimales.test.ts` | 16 |
| `useRefugioDetalle.test.ts` | 10 |
| `useFormularioRefugio.test.ts` | 16 |
| `validarRefugio.test.ts` | 14 |
| **Total** | **67** |

### Estado del testing

| Indicador | Cantidad |
| --- | ---: |
| Tests del Prototipo V1 | 62 |
| Tests incorporados durante HDS-43 | 67 |
| Total de tests aprobados | 129 |
| Archivos de pruebas | 11 |

### Estrategia de testing

Contemplamos pruebas de:

- Componentes reutilizables.
- Rutas protegidas y navegación según el rol.
- Listados de animales y refugios.
- Estados de carga.
- Búsquedas, filtros y paginación.
- Manejo de errores y reintentos.
- Carga y eliminación de refugios.
- Creación y actualización de refugios.
- Validación y normalización de datos.

Para las pruebas de hooks utilizamos mocks de los servicios, permitiendo verificar su comportamiento sin depender de una API en ejecución.

Las funciones de validación se prueban de manera independiente, utilizando datos válidos, inválidos y casos límite.

### Verificaciones

```bash
npm test
npm run lint
npm run build
```

Al finalizar las refactorizaciones frontend de HDS-43, las tres verificaciones finalizaron correctamente.

Vite mantiene una advertencia no bloqueante relacionada con el tamaño de algunos archivos generados durante la compilación.

La cantidad de pruebas aprobadas no garantiza la ausencia de errores ni reemplaza las pruebas manuales, de integración, de extremo a extremo y de seguridad.

## 10. Convenciones de desarrollo

Para las próximas funcionalidades tendremos en cuenta los siguientes criterios:

- Utilizar nombres descriptivos y coherentes.
- Mantener el tipado de TypeScript.
- Evitar duplicaciones innecesarias.
- Mantener los componentes centrados en la presentación.
- Extraer lógica de estados y efectos mediante hooks cuando resulte conveniente.
- Centralizar las peticiones HTTP en los servicios.
- Separar las validaciones que puedan probarse independientemente.
- Mantener las funciones auxiliares independientes de los componentes.
- Incorporar pruebas para las nuevas funcionalidades y correcciones.
- Ejecutar tests, lint y build antes de integrar cambios.
- Relacionar ramas, commits y pull requests con las tareas de Jira.
- Realizar revisiones de código entre los integrantes del equipo.

No será obligatorio crear un hook, una utilidad o una abstracción para cada componente. La separación deberá responder a una necesidad concreta de organización, reutilización o testing.

## 11. Seguridad

La gestión de permisos y la protección de rutas del frontend permiten controlar la navegación y la disponibilidad de determinadas acciones en la interfaz.

Estos mecanismos no reemplazan los controles de autorización que deberán implementarse en el backend y en la base de datos.

Las validaciones del frontend contribuyen a mejorar la experiencia del usuario, pero las entradas deberán validarse nuevamente del lado del servidor.

Las credenciales secretas y las claves privadas no deberán almacenarse en el código frontend ni incorporarse al control de versiones.

La autenticación y los mecanismos de seguridad simulados durante el Prototipo V1 deberán reemplazarse progresivamente por implementaciones adecuadas para producción.

## 12. Evolución de la arquitectura

La arquitectura establecida durante HDS-43 constituye una base para continuar el desarrollo de Huellas del Sur.

Contemplamos las siguientes mejoras futuras:

- Integración con mecanismos de autenticación reales.
- Sustitución progresiva de los datos simulados.
- Integración con los endpoints definitivos del backend.
- Consolidación de los mecanismos de comunicación HTTP.
- Incorporación de nuevas pruebas de integración y E2E.
- Mejoras de accesibilidad y diseño responsive.
- Optimización del tamaño de los archivos generados durante la compilación.
- Automatización de verificaciones mediante integración continua.

La arquitectura evolucionará según las necesidades del proyecto, priorizando la simplicidad, la mantenibilidad y la seguridad.

---

**Huellas del Sur — Grupo 13**

Valentina Vitale Haag y Alesio Fabián Cragno.

*Conectamos huellas con hogares.*