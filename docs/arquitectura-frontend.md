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

Este documento describe la arquitectura frontend de Huellas del Sur, establecida durante la evolución del Prototipo V1 mediante HDS-43 y ampliada en HDS-45 con la refactorización del módulo de refugios.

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
| Zod 4 | Validación de datos en tiempo de ejecución e inferencia de tipos para DTOs. |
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
├── dtos/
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
│   ├── services/
│   ├── utils/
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
| `dtos/` | Tipos de datos de entrada para las operaciones de la API, inferidos desde esquemas de validación. |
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

Las páginas y componentes coordinan la navegación, las confirmaciones y los permisos de presentación. En el módulo de refugios, el hook de exportación también gestiona la alerta ante errores del reporte PDF.

### Hooks

Los hooks personalizados encapsulan estados, efectos y operaciones relacionadas con una funcionalidad.

Exponen los datos y las operaciones necesarias para los componentes, evitando exponer directamente sus setters internos cuando no resulte necesario.

Priorizamos que los hooks reciban sus parámetros desde los componentes, evitando dependencias directas de React Router cuando sea posible.

### Servicios

Los servicios centralizan las operaciones de acceso a datos y la comunicación con el backend.

Los servicios HTTP se encargan de construir las solicitudes, enviar parámetros, procesar respuestas y gestionar errores de comunicación.

Durante la transición hacia la versión definitiva, algunos servicios todavía utilizan datos simulados o almacenamiento local.

### DTOs y validaciones

Los DTOs (Data Transfer Objects) definen los datos de entrada de las operaciones de alta, actualización y filtrado de refugios. Se declaran en `dtos/refugio.dto.ts` mediante `z.infer`, a partir de los esquemas de `validation/refugio.schema.ts`. Esto evita duplicar la definición de tipos y reglas de validación.

Los tipos de entidad y respuesta de la API permanecen en `types/Refugio.ts`. El tipado estático de TypeScript no sustituye la validación en tiempo de ejecución.


Las validaciones independientes de React se implementan mediante funciones que reciben datos y devuelven un resultado.

Esta separación permite verificar las reglas de validación mediante pruebas unitarias sin renderizar componentes. En refugios, `validarRefugio` utiliza `safeParse` y devuelve el primer mensaje de validación o una cadena vacía si los datos son válidos. El servicio valida los filtros antes de realizar la petición HTTP.

### Utilidades

Las utilidades contienen operaciones auxiliares que no dependen directamente de los estados de React.

Actualmente incluyen funciones responsables de generar y descargar documentos PDF a partir de los datos recibidos y la función `obtenerMensajeError`, que recupera un mensaje no vacío de un objeto `Error` o devuelve un mensaje alternativo.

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
    C --> Z[Esquema Zod]
    Z --> D{Datos válidos}
    D -->|Sí| E[refugiosService]
    D -->|No| F[Estado de error]
    E --> G[API REST]
    G --> E
    E --> B
    F --> A
    B --> A
```

### Listado y filtros de refugios

```mermaid
flowchart TD
    A[Refugios] --> B[FiltrosRefugios]
    A --> C[ListadoRefugios]
    C --> D[RefugioCard]
    A --> E[PaginacionRefugios]
    A --> F[useRefugios]
    F --> G[usePaginacion]
    F --> H[refugiosService]
    H --> I{Filtros válidos según Zod}
    I -->|Sí| J[API REST]
    I -->|No| K[Error]
    J --> H
    H --> F
    K --> F
```

La página coordina los componentes visuales y les transmite los datos y callbacks del hook. Los cambios de filtros reinician la paginación. El hook administra los estados de carga y error y evita aplicar respuestas de efectos que ya fueron limpiados.

### Exportación de documentos PDF

En refugios, la coordinación de la exportación se encapsula en un hook específico:

```mermaid
flowchart TD
    A[Refugios] --> B[useExportarRefugiosPDF]
    B --> C{Permiso y resultados disponibles}
    C -->|Sí| D[refugiosService]
    C -->|No| E[No exportar]
    D --> F[API REST]
    F --> D
    D --> B
    B --> G[refugiosPdf]
    G --> H[Documento PDF]
```

El hook comprueba los permisos, evita iniciar otra exportación mientras el estado de exportación está activo y solicita todos los resultados del filtro vigente mediante `page: 1` y `limit: totalRefugios`. Gestiona los errores mediante `obtenerMensajeError` y restablece el estado de exportación al finalizar.

En animales se conserva la coordinación de la exportación desde la página. Las utilidades PDF reciben los datos y se encargan exclusivamente de construir y descargar los documentos, sin realizar peticiones HTTP.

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

Durante HDS-43 realizamos una reestructuración progresiva de las funcionalidades de refugios y animales. HDS-45 profundiza esta separación en el módulo de refugios, sin alterar los endpoints de la API ni las funcionalidades visibles.

### Listado de refugios

| Archivo | Responsabilidad |
| --- | --- |
| `pages/Refugios.tsx` | Coordinación de la interfaz, permisos y navegación. |
| `components/refugios/FiltrosRefugios.tsx` | Campos de búsqueda por nombre y localidad. |
| `components/refugios/ListadoRefugios.tsx` | Resultados, cantidad de registros, estados de carga, error y listado vacío. |
| `components/refugios/RefugioCard.tsx` | Presentación de un refugio y evento de consulta de detalle. |
| `components/refugios/PaginacionRefugios.tsx` | Controles visuales de paginación y sus límites. |
| `hooks/useRefugios.ts` | Carga de datos, filtros, estados y coordinación de la paginación. |
| `hooks/usePaginacion.ts` | Estado de página actual, total de páginas, navegación y reinicio. |
| `hooks/useExportarRefugiosPDF.ts` | Coordinación de la exportación, permisos, estado y errores. |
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
| `validation/validarRefugio.ts` | Adaptación de los resultados de Zod a los mensajes del formulario. |
| `validation/refugio.schema.ts` | Esquemas de alta, actualización y filtros. |
| `dtos/refugio.dto.ts` | DTOs inferidos de los esquemas Zod. |
| `services/refugiosService.ts` | Creación y actualización de refugios mediante la API. |

### DTOs y servicio de refugios (HDS-45)

| DTO | Uso |
| --- | --- |
| `CrearRefugioDTO` | Datos de alta de un refugio. |
| `ActualizarRefugioDTO` | Datos completos de edición mediante PUT. |
| `FiltrarRefugiosDTO` | Filtros opcionales por nombre y localidad, paginación y ordenamiento. |

Los esquemas de alta y edición validan campos obligatorios, teléfono, correo electrónico opcional y estado (`activo` o `inactivo`). Los filtros admiten páginas y límites enteros positivos, ordenamiento por nombre o localidad y dirección ascendente o descendente.

El servicio `obtenerRefugios` recibe un objeto de filtros, con página 1 y límite 2 como valores predeterminados del frontend. Se actualizaron los consumidores de este servicio, incluidas las páginas `AnimalNuevo.tsx` y `AnimalEditar.tsx`. Los endpoints, métodos HTTP y estructuras de respuesta de la API se conservan; cambia la firma interna del servicio de listado.

### Manejo de errores (HDS-45)

`refugiosService.ts` centraliza el procesamiento de respuestas mediante `procesarRespuesta`. Ante una respuesta HTTP no exitosa utiliza el mensaje del backend cuando está disponible y, en su ausencia o si la respuesta no contiene JSON válido, utiliza el mensaje alternativo de la operación. Los errores de conexión se propagan al consumidor.

Los hooks de listado, detalle, formulario y exportación utilizan `utils/obtenerMensajeError.ts` para obtener mensajes de error de manera uniforme. Esta centralización no implica validación de los esquemas de respuesta de la API ni sustituye la gestión de permisos existente.

Las refactorizaciones mantienen los contratos HTTP existentes y buscan conservar el comportamiento funcional y visual del Prototipo V1.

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

### Pruebas incorporadas durante HDS-45

| Archivo | Cantidad de tests |
| --- | ---: |
| `obtenerMensajeError.test.ts` | 6 |
| `usePaginacion.test.ts` | 7 |
| `useExportarRefugiosPDF.test.ts` | 8 |
| `RefugioCard.test.tsx` | 7 |
| `FiltrosRefugios.test.tsx` | 7 |
| `ListadoRefugios.test.tsx` | 6 |
| `PaginacionRefugios.test.tsx` | 8 |
| `refugiosService.test.ts` | 17 |
| `refugio.schema.test.ts` | 17 |
| **Total** | **83** |

También se adaptaron las pruebas existentes de `useRefugios` a la nueva firma del servicio y al manejo de errores.

### Pruebas incorporadas durante HDS-47

| Archivo | Cantidad de tests |
| --- | ---: |
| `FormularioRefugio.test.tsx` | 14 |
| **Total** | **14** |

Las pruebas verifican el comportamiento visual y las interacciones del formulario de refugios, incluyendo permisos, estados de carga, errores, modificación de campos, guardado, cancelación y navegación.

Se utiliza `vi.mock()` para simular el hook `useFormularioRefugio`, permitiendo probar el componente de manera aislada sin realizar peticiones HTTP reales.

La autenticación se simula mediante `AuthContext.Provider` y la navegación mediante `MemoryRouter`, utilizando las rutas correspondientes al módulo de refugios.

Esta estrategia complementa las pruebas existentes del hook y permite verificar de manera independiente la presentación y la lógica del formulario, respetando el principio de responsabilidad única (SRP).

### Estado del testing

| Indicador | Cantidad |
| --- | ---: |
| Tests del Prototipo V1 | 62 |
| Tests incorporados durante HDS-43 | 67 |
| Tests incorporados durante HDS-45 | 83 |
| Tests incorporados durante HDS-47 | 14 |
| Total de tests aprobados | 226 de 226 |
| Archivos de pruebas | 21 de 21 |
| ESLint | Sin errores |
| Build | Exitoso |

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
- Esquemas Zod y filtros inválidos.
- Servicios HTTP mediante mocks de `fetch`.
- Componentes de listado y controles de paginación.
- Exportación PDF, permisos y manejo de errores.

Para las pruebas de hooks utilizamos mocks de los servicios, permitiendo verificar su comportamiento sin depender de una API en ejecución.

Las funciones de validación se prueban de manera independiente, utilizando datos válidos, inválidos y casos límite.

### Verificaciones

```bash
npm test
npm run lint
npm run build
```

Al finalizar las refactorizaciones frontend de HDS-43 y HDS-45, las tres verificaciones finalizaron correctamente. En HDS-45 también se realizaron pruebas funcionales manuales del módulo de refugios, incluyendo listados, filtros, paginación, operaciones de alta, edición y eliminación, permisos, exportación PDF y compatibilidad con los formularios de animales.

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
- Inferir los DTOs a partir de esquemas Zod cuando corresponda.
- Reutilizar mecanismos de procesamiento de respuestas y mensajes de error sin ocultar los errores necesarios para el diagnóstico.
- Mantener las funciones auxiliares independientes de los componentes.
- Incorporar pruebas para las nuevas funcionalidades y correcciones.
- Ejecutar tests, lint y build antes de integrar cambios.
- Relacionar ramas, commits y pull requests con las tareas de Jira.
- Realizar revisiones de código entre los integrantes del equipo.

No será obligatorio crear un hook, una utilidad o una abstracción para cada componente. La separación deberá responder a una necesidad concreta de organización, reutilización o testing.

## 11. Seguridad

La gestión de permisos y la protección de rutas del frontend permiten controlar la navegación y la disponibilidad de determinadas acciones en la interfaz.

Estos mecanismos no reemplazan los controles de autorización que deberán implementarse en el backend y en la base de datos.

Las validaciones del frontend, incluidas las realizadas mediante Zod, contribuyen a mejorar la experiencia del usuario, pero las entradas deben validarse nuevamente del lado del servidor.

Las credenciales secretas y las claves privadas no deberán almacenarse en el código frontend ni incorporarse al control de versiones.

La autenticación y los mecanismos de seguridad simulados durante el Prototipo V1 deberán reemplazarse progresivamente por implementaciones adecuadas para producción.

## 12. Evolución de la arquitectura

La arquitectura establecida durante HDS-43 y ampliada en HDS-45 constituye una base para continuar el desarrollo de Huellas del Sur.

Contemplamos las siguientes mejoras futuras:

- Integración con mecanismos de autenticación reales.
- Sustitución progresiva de los datos simulados.
- Integración con los endpoints definitivos del backend.
- Consolidación de los mecanismos de comunicación HTTP en los demás módulos.
- Extensión progresiva de los DTOs, esquemas de validación y manejo uniforme de errores a otras funcionalidades.
- Revisión y resolución de las vulnerabilidades de dependencias detectadas durante el desarrollo, en una tarea de seguridad independiente.
- Incorporación de nuevas pruebas de integración y E2E.
- Mejoras de accesibilidad y diseño responsive.
- Optimización del tamaño de los archivos generados durante la compilación.
- Automatización de verificaciones mediante integración continua.

La arquitectura evolucionará según las necesidades del proyecto, priorizando la simplicidad, la mantenibilidad y la seguridad.

---

**Huellas del Sur — Grupo 13**

Valentina Vitale Haag y Alesio Fabián Cragno.

*Conectamos huellas con hogares.*