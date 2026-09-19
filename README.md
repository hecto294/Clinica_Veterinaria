# Clínica Veterinaria - Sistema de Gestión de Pacientes

Este es un proyecto que hice para la clase de bc-expressjs.
Es una herramienta de línea de comandos que lee datos de una clínica veterinaria
desde un archivo JSON y genera un reporte con la información.

---

## ¿Qué hace?

- Lee un archivo `animals.json` con información de los pacientes.
- Muestra un resumen en la terminal: total de pacientes, activos/inactivos,
  peso promedio, el más pesado y el más ligero.
- Permite filtrar los pacientes por especie usando `--category`.
- Guarda un reporte en formato JSON dentro de la carpeta `output/`.

---

## Tecnologías que usé

- Node.js
- TypeScript
- pnpm (como gestor de paquetes)
- fs/promises para leer y escribir archivos

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
# semana 2


## 1. Resumen 

El presente proyecto consiste en el desarrollo de una API REST para la gestión de pacientes de una clínica veterinaria. La solución implementa operaciones CRUD (Crear, Leer, Actualizar y Eliminar) sobre el recurso principal "Animal", utilizando el framework Express 5 con TypeScript. La API sigue los principios REST y maneja adecuadamente los códigos de estado HTTP, incluyendo middlewares para logging, manejo de errores y rutas no encontradas.

**Dominio:** Clínica Veterinaria  
**Recurso Principal:** Animal (Paciente)  
**Tecnología:** Node.js, Express 5, TypeScript, pnpm

---

## 2. Especificación del Recurso

### 2.1 Entidad Animal

La entidad principal del sistema es "Animal", que representa a los pacientes de la clínica veterinaria.

| Campo | Tipo | Descripción | Obligatorio |
|-------|------|-------------|-------------|
| id | number | Identificador único del paciente | Sí |
| name | string | Nombre del animal | Sí |
| species | string | Especie (perro, gato, conejo, etc.) | Sí |
| breed | string | Raza del animal | Sí |
| age | number | Edad en años | Sí |
| weight | number | Peso en kilogramos | Sí |
| ownerId | number | Identificador del dueño | Sí |
| active | boolean | Estado activo/inactivo | Sí |
| medicalHistory | string[] | Historial médico | No |
| lastVisit | string | Fecha de última visita (ISO 8601) | No |

### 2.2 Estructura de Datos

**Estructura de la interfaz Animal:**

- **id:** number - Identificador único del paciente
- **name:** string - Nombre del animal
- **species:** string - Especie (perro, gato, conejo, etc.)
- **breed:** string - Raza del animal
- **age:** number - Edad en años
- **weight:** number - Peso en kilogramos
- **ownerId:** number - Identificador del dueño
- **active:** boolean - Estado activo/inactivo
- **medicalHistory:** string[] - Historial médico
- **lastVisit:** string - Fecha de última visita (ISO 8601)

---

## 3. Arquitectura de la API

### 3.1 Endpoints Implementados

| Método | Endpoint | Descripción | Código de Éxito |
|--------|----------|-------------|-----------------|
| GET | /api/v1/animals | Obtiene todos los animales registrados | 200 OK |
| GET | /api/v1/animals/:id | Obtiene un animal por su ID | 200 OK |
| POST | /api/v1/animals | Registra un nuevo animal en el sistema | 201 Created |
| PUT | /api/v1/animals/:id | Actualiza la información de un animal | 200 OK |
| DELETE | /api/v1/animals/:id | Elimina un animal del sistema | 204 No Content |

### 3.2 Códigos de Error Implementados

| Código | Descripción | Escenario |
|--------|-------------|-----------|
| 400 Bad Request | Solicitud inválida | ID no numérico o campos requeridos faltantes |
| 404 Not Found | Recurso no encontrado | Animal no existe o ruta incorrecta |
| 405 Method Not Allowed | Método no permitido | Uso de método HTTP no soportado |
| 500 Internal Server Error | Error interno | Fallo inesperado en el servidor |

### 3.3 Middlewares Implementados

Se implementaron los siguientes middlewares para mejorar la calidad y robustez de la API:

- **Logger Personalizado:** Registra cada petición con método, URL, código de estado y tiempo de respuesta en milisegundos.
- **Handler 404:** Gestiona las rutas no encontradas, devolviendo un mensaje descriptivo.
- **Error Handler Global:** Captura y procesa errores internos, asegurando respuestas consistentes.

---

## 4. Evidencias de Pruebas

### 4.1 Pruebas Realizadas

| # | Prueba | Endpoint | Método | Código Esperado |
|---|--------|----------|--------|-----------------|
| 1 | Listar animales | /api/v1/animals | GET | 200 OK |
| 2 | Obtener animal por ID | /api/v1/animals/1 | GET | 200 OK |
| 3 | Crear nuevo animal | /api/v1/animals | POST | 201 Created |
| 4 | Actualizar animal | /api/v1/animals/1 | PUT | 200 OK |
| 5 | Eliminar animal | /api/v1/animals/3 | DELETE | 204 No Content |
| 6 | ID inválido | /api/v1/animals/abc | GET | 400 Bad Request |
| 7 | Animal no encontrado | /api/v1/animals/99 | GET | 404 Not Found |
| 8 | Ruta inexistente | /api/v1/animales | GET | 404 Not Found |

### 4.2 Evidencia de Ejecución

Las pruebas se realizaron utilizando:

- **Cliente HTTP integrado de IntelliJ IDEA** para pruebas locales
- **Curl** para validación desde terminal
- **Navegador web** para verificación de endpoints GET
# Semana 03 - API REST con Arquitectura en Capas

refactorizamos la API de la Semana 02 aplicando una **arquitectura profesional en 4 capas** (Routes → Controllers → Services → Repositories). Esto separa las responsabilidades del código, mejora la mantenibilidad y prepara el proyecto para escalar.

## Arquitectura en 4 Capas

| Capa | Responsabilidad |
|------|-----------------|
| **Routes** | Define los endpoints de la API |
| **Controllers** | Maneja peticiones y respuestas HTTP |
| **Services** | Contiene la lógica de negocio y validaciones |
| **Repositories** | Accede a los datos (store en memoria) |


# Semana 04 - Validación, Errores y Logging

---

## Resumen : 



* En la Semana 04, mejoramos la API de la Semana 03 agregando:

- Validación profesional de datos
- Manejo estructurado de errores
- Logging para monitorear lo que pasa en el servidor

---

### 1. Validación con Zod

**Antes (Semana 03):** Validábamos manualmente con `if (!data.name)`.

**Ahora (Semana 04):** Definimos un esquema Zod que valida automáticamente.

Si falta un campo obligatorio → Zod devuelve **400** con lista de errores.

---

### 2. Manejo de Errores con AppError

**Antes (Semana 03):** Usábamos `throw new Error('...')` y el error handler genérico devolvía 500.

**Ahora (Semana 04):** Creamos `AppError` que permite definir el código de estado.

**Resultado:** Errores operacionales (404, 400) tienen su propio código HTTP.

---

### 3. Logging con Winston + Morgan

**Antes (Semana 03):** Usábamos `console.log()` para todo.

**Ahora (Semana 04):** Usamos:

- **Winston** → logs estructurados
- **Morgan** → logs HTTP

---------

# Semana 05 — PostgreSQL + Prisma ORM

---

## Resumen

En la Semana 05, migramos la API de la Clínica Veterinaria de un almacenamiento en memoria a una base de datos **PostgreSQL** utilizando **Prisma ORM**, logrando persistencia real de los datos.

---

## ¿Qué hicimos?

### 1. Configuramos PostgreSQL con Docker

Levantamos un contenedor de PostgreSQL en nuestra máquina usando Docker Compose.

### 2. Instalamos y configuramos Prisma

Instalamos Prisma ORM, generamos el cliente y conectamos la API con la base de datos.

### 3. Definimos los modelos de datos

Creamos dos modelos relacionados:

- **Species** (Especies): perro, gato, conejo
- **Animal** (Pacientes): con una relación 1:N hacia Species

### 4. Ejecutamos migraciones

Creamos las tablas en PostgreSQL a partir de los modelos definidos en Prisma.

### 5. Cargamos datos de prueba (Seed)

Insertamos 3 especies y 12 animales de ejemplo en la base de datos.

### 6. Adaptamos la API para usar Prisma

Actualizamos los repositorios para que usen Prisma Client en lugar del store en memoria.

---

# Semana 06 — MongoDB + Mongoose ORM



---

## Resumen

En la Semana 06, migramos la API de la Clínica Veterinaria de PostgreSQL a **MongoDB** utilizando **Mongoose ODM**. La API ahora utiliza una base de datos NoSQL con dos entidades relacionadas: **Species** (Especies) y **Animal** (Pacientes), implementando `populate()` para obtener los datos relacionados.

---

##  ¿Qué hicimos?

### 1. Configuramos MongoDB con Docker

Levantamos un contenedor de MongoDB en nuestra máquina usando Docker Compose.

### 2. Instalamos y configuramos Mongoose

Instalamos Mongoose ODM, creamos el cliente de conexión y conectamos la API con la base de datos.

### 3. Definimos los modelos de datos

Creamos dos modelos relacionados:
- **Species** (Especies): perro, gato, conejo
- **Animal** (Pacientes): con referencia a Species usando `ObjectId`

### 4. Implementamos `populate()`

Al listar animales, usamos `.populate('speciesId')` para que devuelva la especie completa en lugar del ID.

### 5. Cargamos datos de prueba (Seed)

Insertamos 3 especies y 12 animales de ejemplo en la base de datos.

### 6. Adaptamos la API para usar Mongoose

Actualizamos los repositorios, servicios, controladores y rutas para usar Mongoose en lugar de Prisma.

---

##  Modelos Creados

### Species (Especie)

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `_id` | ObjectId | Identificador único |
| `name` | String | Nombre de la especie (único) |
| `description` | String | Descripción opcional |
| `createdAt` | Date | Fecha de creación |
| `updatedAt` | Date | Fecha de actualización |

### Animal (Paciente)

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `_id` | ObjectId | Identificador único |
| `name` | String | Nombre del animal |
| `speciesId` | ObjectId (ref) | Referencia a Species |
| `breed` | String | Raza |
| `age` | Number | Edad en años |
| `weight` | Number | Peso en kg |
| `ownerId` | Number | ID del dueño |
| `active` | Boolean | Activo/Inactivo |
| `medicalHistory` | [String] | Historial médico |
| `lastVisit` | Date | Última visita |
| `createdAt` | Date | Fecha de creación |
| `updatedAt` | Date | Fecha de actualización |

---

##  Endpoints de la API

### Species (Entidad secundaria)

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/v1/species` | Listar especies |
| GET | `/api/v1/species/:id` | Obtener especie por ID |
| POST | `/api/v1/species` | Crear especie |
| PUT | `/api/v1/species/:id` | Actualizar especie |
| DELETE | `/api/v1/species/:id` | Eliminar especie |

### Animal (Entidad principal con populate)

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/v1/animals` | Listar animales (con populate) |
| GET | `/api/v1/animals/:id` | Obtener animal (con populate) |
| POST | `/api/v1/animals` | Crear animal (con speciesId) |
| PUT | `/api/v1/animals/:id` | Actualizar animal |
| DELETE | `/api/v1/animals/:id` | Eliminar animal |

---

##  Pruebas Realizadas

| # | Prueba | Código | Descripción |
|---|--------|--------|-------------|
| 1 | GET /species | 200 OK | Listar especies |
| 2 | GET /animals | 200 OK | Listar animales con populate |
| 3 | POST /animals (válido) | 201 Created | Crear animal con speciesId válido |
| 4 | POST /animals ID inválido | 400 | speciesId no es ObjectId válido |
| 5 | POST /animals duplicado | 409 | Nombre de animal duplicado |
| 6 | PUT /animals | 200 OK | Actualizar animal |
| 7 | DELETE /animals | 204 No Content | Eliminar animal |

---

##  Resumen de Logros

-  MongoDB corriendo en Docker
-  Mongoose ODM configurado y conectado
- Modelos Species y Animal con relación
-  `populate()` funcionando en GET /animals
-  Seed con 12 animales y 3 especies
-  API CRUD funcionando con Mongoose
-  Manejo de errores: CastError (400), 11000 (409), 404

---

# Semana 07 — Autenticación con JWT


---

##  Resumen

En la Semana 07, agregamos autenticación a la API de la Clínica Veterinaria usando **JWT (JSON Web Tokens)** con **bcrypt** para hashear contraseñas y **cookies HttpOnly** para almacenar los tokens de forma segura.

---

##  ¿Qué hicimos?

### 1. Hasheo de contraseñas con bcrypt

Implementamos bcrypt para hashear las contraseñas antes de guardarlas en la base de datos y verificar las credenciales durante el login.

### 2. Generación de JWT

Creamos dos tipos de tokens:
- **Access Token:** Corta duración (15 minutos) para acceder a rutas protegidas
- **Refresh Token:** Larga duración (7 días) para renovar el access token

### 3. Cookies HttpOnly

Los tokens se almacenan en cookies HttpOnly, lo que los protege contra ataques XSS (Cross-Site Scripting).

### 4. Flujo de autenticación

Implementamos el flujo completo:
- **Registro:** Crear usuario con contraseña hasheada
- **Login:** Verificar credenciales y emitir tokens
- **Refresh:** Renovar el access token usando el refresh token
- **Logout:** Invalidar el refresh token y limpiar cookies

### 5. Middleware de autenticación

Creamos un middleware `authMiddleware` que protege las rutas del recurso (animales) verificando el access token.

---

##  Modelos Creados

### User (Usuario)

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `email` | String (único) | Correo electrónico del usuario |
| `password` | String | Contraseña hasheada con bcrypt |
| `refreshToken` | String | Hash del refresh token (opcional) |
| `role` | String | Rol del usuario (user/admin) |
| `createdAt` | Date | Fecha de creación |
| `updatedAt` | Date | Fecha de actualización |

---

##  Endpoints de Autenticación

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/v1/auth/register` | Registrar un nuevo usuario |
| POST | `/api/v1/auth/login` | Iniciar sesión (emite cookies) |
| GET | `/api/v1/auth/me` | Obtener perfil del usuario autenticado |
| POST | `/api/v1/auth/refresh` | Renovar access token |
| POST | `/api/v1/auth/logout` | Cerrar sesión (invalida refresh token) |

### Cookies HttpOnly

| Cookie | Descripción |
|--------|-------------|
| `accessToken` | JWT de acceso (15 minutos) |
| `refreshToken` | JWT de renovación (7 días) |

---

##  Pruebas Realizadas

| # | Prueba | Código | Resultado |
|---|--------|--------|-----------|
| 1 | POST /auth/register | 201 | `Usuario registrado exitosamente` |
| 2 | POST /auth/login | 200 | `Login exitoso` |
| 3 | GET /auth/me (con cookie) | 200 | Datos del usuario |
| 4 | GET /auth/me (sin cookie) | 401 | `No autorizado. Token no proporcionado.` |
| 5 | POST /auth/refresh | 200 | `Token renovado exitosamente` |

---

## Criterios de Seguridad Implementados

| Criterio | Descripción | Estado |
|----------|-------------|--|
| Contraseñas hasheadas | `bcrypt.hash()` con salt rounds 10 |  |
| Secrets distintos | `JWT_ACCESS_SECRET` ≠ `JWT_REFRESH_SECRET` |  |
| Tokens en cookies HttpOnly | No en localStorage ni en body |  |
| Rotación de refresh token | Cada /refresh invalida el anterior |  |
| Rutas protegidas | Todas las rutas de animales usan `authMiddleware` |  |
| Sin secrets hardcodeados | Solo en `.env`, nunca en el código |  |

---


---

##  Resumen

En la Semana 09, agregamos **pruebas automatizadas** a la API de la Clínica Veterinaria usando **Jest** y **Supertest**. Implementamos tests unitarios (con mocks) y tests de integración (con MongoDB Memory Server), logrando una cobertura ≥ 80%.

---

##  ¿Qué hicimos?

### 1. Configuramos Jest con TypeScript

Instalamos y configuramos Jest junto a `ts-jest` para ejecutar tests en TypeScript con módulos ESM.

### 2. Creamos tests unitarios

Probamos los servicios en aislamiento (con mocks) para verificar la lógica de negocio sin depender de la base de datos.

### 3. Creamos tests de integración

Probamos las rutas HTTP completas usando **Supertest** y **MongoDB Memory Server** (base de datos en memoria).

### 4. Medimos la cobertura

Configuramos umbrales de cobertura en `jest.config.ts` para garantizar la calidad del código.

---

##  Dependencias Instaladas

| Dependencia | Propósito |
|-------------|-----------|
| `jest` | Framework de testing |
| `ts-jest` | Soporte de TypeScript en Jest |
| `@types/jest` | Tipos de Jest |
| `supertest` | Testing de endpoints HTTP |
| `@types/supertest` | Tipos de Supertest |
| `mongodb-memory-server` | MongoDB en memoria para tests |
| `cross-env` | Variables de entorno multiplataforma |

---

##  Estructura de Tests
src/
└── tests/
├── animal.service.test.ts # Unit tests del servicio de animales
├── auth.service.test.ts # Unit tests del servicio de auth
└── animal.routes.test.ts # Integration tests de las rutas

text

---

## Tests Implementados

### 1. Unit Tests — `animal.service.test.ts`

| # | Test | Descripción |
|---|------|-------------|
| 1 | `findAll` | Retorna todos los animales con paginación |
| 2 | `findById` | Retorna un animal por ID |
| 3 | `findById` 404 | Lanza AppError 404 si no existe |
| 4 | `create` | Crea un animal con datos válidos |
| 5 | `update` | Actualiza un animal |
| 6 | `update` 404 | Lanza AppError 404 si no existe |
| 7 | `delete` | Elimina un animal |
| 8 | `delete` 404 | Lanza AppError 404 si no existe |

### 2. Unit Tests — `auth.service.test.ts`

| # | Test | Descripción |
|---|------|-------------|
| 1 | `register` | Registra un usuario nuevo |
| 2 | `register` 409 | Lanza AppError 409 si el email ya existe |
| 3 | `login` | Login exitoso con tokens |
| 4 | `login` 401 | Lanza AppError 401 si credenciales inválidas |

### 3. Integration Tests — `animal.routes.test.ts`

| # | Test | Descripción |
|---|------|-------------|
| 1 | GET /animals | Retorna array vacío inicialmente |
| 2 | POST /animals | Crea animal con datos válidos (auth) |
| 3 | POST /animals 401 | Sin token → 401 |
| 4 | GET /animals/:id 404 | ID inexistente → 404 |
| 5 | DELETE /animals/:id 403 | Sin rol admin → 403 |

---

