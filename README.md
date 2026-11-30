# Lab-Track

<p align="center">
  <img src="https://img.shields.io/badge/React-19-b3131e?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-b3131e?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/JavaScript-ES2022-b3131e?style=for-the-badge&logo=javascript&logoColor=white" alt="JavaScript" />
  <img src="https://img.shields.io/badge/React_Router-7-b3131e?style=for-the-badge&logo=reactrouter&logoColor=white" alt="React Router 7" />
  <br />
  <img src="https://img.shields.io/badge/Firebase-Authentication-b3131e?style=for-the-badge&logo=firebase&logoColor=white" alt="Firebase Authentication" />
  <img src="https://img.shields.io/badge/Cloud_Firestore-Base_de_datos-b3131e?style=for-the-badge&logo=firebase&logoColor=white" alt="Cloud Firestore" />
  <img src="https://img.shields.io/badge/Vitest-Pruebas-b3131e?style=for-the-badge&logo=vitest&logoColor=white" alt="Vitest" />
  <img src="https://img.shields.io/badge/ESLint-Calidad-b3131e?style=for-the-badge&logo=eslint&logoColor=white" alt="ESLint" />
</p>

Lab-Track es un sistema web orientado a la gestión y administración de préstamos de material de laboratorio. Su desarrollo se basa en **React y Vite** para la construcción de la interfaz, **Firebase Authentication** para la gestión de usuarios y **Cloud Firestore** para el almacenamiento y la sincronización de datos en tiempo real.

## Instalación y configuración

### Configuración de Firebase

La aplicación requiere un proyecto de Firebase con los siguientes servicios habilitados:

- **Firebase Authentication:** autenticación mediante correo electrónico y contraseña.
- **Cloud Firestore:** almacenamiento de información en una base de datos configurada en modo de producción.

La configuración inicial contempla el registro de una aplicación web en Firebase y la obtención de las credenciales correspondientes, las cuales se utilizan mediante variables de entorno.

### Instalación de dependencias

La instalación y ejecución del proyecto se realizan desde su directorio raíz:

```bash
npm install
cp .env.example .env
npm run dev
```

El archivo `.env` contiene las variables de configuración necesarias para establecer la conexión con Firebase.

**Autenticación institucional:** mediante la variable `VITE_DOMINIO_INSTITUCIONAL` es posible habilitar el acceso utilizando la matrícula del estudiante. Al establecer un dominio institucional, como `universidad.mx`, el sistema transforma automáticamente una matrícula como `A01234567` en la dirección `a01234567@universidad.mx`.

### Reglas de seguridad

La seguridad de los datos se administra mediante las reglas de Cloud Firestore definidas en `firestore.rules`. Su publicación se realiza desde el apartado **Firestore Database → Reglas** de la consola de Firebase, donde se establecen las condiciones de acceso y validación para las operaciones de la aplicación.

## Gestión de usuarios y roles

El sistema contempla dos perfiles de acceso: estudiante y encargado. El registro desde la aplicación asigna inicialmente el rol de estudiante; por tanto, la habilitación de una cuenta administrativa requiere modificar el campo `rol` del documento correspondiente en la colección `usuarios`, utilizando el valor `encargado`.

El perfil de encargado dispone de funcionalidades para administrar solicitudes, préstamos, devoluciones e inventario.

### Carga del catálogo de materiales

El módulo **Inventario** incorpora la funcionalidad **Cargar catálogo**, destinada al registro inicial de los materiales del laboratorio. El catálogo contempla Arduinos, Raspberry Pi, compuertas lógicas, protoboards, herramientas, cables HDMI y memorias microSD.

La operación identifica los registros existentes y agrega únicamente los materiales faltantes, evitando la duplicación de elementos.

Por otra parte, el proceso de registro de estudiantes incluye la lectura y aceptación de la política de uso del laboratorio, cuya firma se realiza mediante la introducción de la matrícula correspondiente.

## Arquitectura y estructura del proyecto

La organización del código responde a una separación de responsabilidades entre la interfaz de usuario, el acceso a los servicios externos y la lógica de negocio. Esta distribución facilita el mantenimiento, la reutilización de componentes y la evolución de las funcionalidades.

```text
src/
├── assets/                  # Recursos gráficos y archivos estáticos
├── components/              # Vistas y componentes de la interfaz
│   ├── Login, Registro, RecuperarContrasena
│   ├── Inicio, Buscar, Bolsita, Prestamos, Historial, Perfil
│   │                          # Módulos del estudiante
│   ├── Solicitudes, PrestamosActivos, Inventario,
│   │   Devoluciones, Reportes
│   │                          # Módulos del encargado
│   └── Pagina, Modal, ModalQR, ModalDevolucion, Chip, ...
│                              # Componentes compartidos
├── data/                    # Acceso y operaciones con Firebase
│   ├── auth.js              # Autenticación y recuperación de contraseña
│   ├── usuarios.js          # Perfiles, bolsita y notificaciones
│   ├── materiales.js        # Operaciones del inventario
│   └── prestamos.js         # Operaciones de los préstamos
├── logic/                   # Lógica y reglas de negocio
│   ├── auth.js, fechas.js, catalogo.js,
│   │   bolsita.js, prestamos.js, politica.js
├── test/                    # Pruebas automatizadas con Vitest
├── App.jsx                  # Definición de rutas
├── AuthContext.jsx          # Contexto de autenticación
├── useAuth.js               # Hook de acceso a la sesión
├── useDatos.js              # Hooks de consulta en tiempo real
├── firebase.js              # Configuración de Firebase
├── main.jsx                 # Punto de entrada de React
├── App.css
└── index.css

firestore.rules              # Reglas de seguridad de Firestore
```

## Modelo de datos

La persistencia de información se estructura mediante tres colecciones principales en Cloud Firestore, cada una asociada a una entidad fundamental del sistema: usuarios, materiales y préstamos.

| Colección | Descripción | Campos principales |
|---|---|---|
| `usuarios` | Almacena la información de los usuarios, sus perfiles y preferencias. | `nombre`, `matricula`, `correo`, `rol`, `carrera`, `semestre`, `telefono`, `notificaciones`, `bolsita`, `bolsitaDesde`, `avisos`, `politicaFirma`, `politicaFecha` |
| `materiales` | Contiene los registros del inventario y sus condiciones de disponibilidad. | `codigo`, `nombre`, `categoria`, `total`, `disponibles`, `enReparacion`, `ubicacion`, `maxDias`, `activo` |
| `prestamos` | Registra las solicitudes y el seguimiento de cada operación de préstamo. | `estudianteId`, `estudianteNombre`, `items`, `estado`, `fechaSolicitud`, `fechaInicio`, `fechaLimite`, `fechaDevolucion`, `motivo`, `notas`, `observaciones`, `codigo`, `renovado` |

### Estados de los préstamos

El ciclo de vida de cada préstamo se representa mediante una secuencia de estados que permite identificar su situación dentro del proceso:

```text
pendiente → reservado → entregado → devuelto
    ↘
  rechazado
```

El estado `rechazado` representa una resolución alternativa durante la revisión de una solicitud.

## Flujo de operación

El funcionamiento del sistema se organiza en etapas que articulan las acciones del estudiante con las operaciones administrativas del encargado.

1. **Solicitud de material:** el estudiante selecciona los materiales requeridos, los incorpora a su bolsita y genera una solicitud de préstamo. Se contempla la posibilidad de realizar reservas con hasta siete días de anticipación.

2. **Revisión y aprobación:** el encargado consulta las solicitudes pendientes, verifica la disponibilidad de las piezas y determina su aprobación. Cuando la solicitud es aceptada, su estado cambia a `reservado`.

3. **Identificación de la reserva:** una vez aprobada la solicitud, se genera un código de préstamo y su representación mediante un código QR, disponibles para su consulta desde la cuenta del estudiante.

4. **Registro de entrega:** el encargado verifica la reserva y registra la entrega del material. Esta operación actualiza las existencias del inventario mediante el descuento de las piezas correspondientes y modifica el estado del préstamo a `entregado`.

5. **Renovación del préstamo:** se permite una renovación por préstamo, mediante la cual el plazo de devolución se amplía tres días.

6. **Registro de devolución:** el encargado registra la recepción del material y actualiza las existencias correspondientes. Las piezas que presentan daños se clasifican para reparación y, una vez concluido el proceso, el préstamo adquiere el estado `devuelto`.

## Validaciones e integridad de los datos

El control de inventario constituye una de las restricciones fundamentales del sistema. Para preservar la consistencia de las existencias, se establece que la cantidad de piezas disponibles, junto con las que se encuentran en reparación, debe permanecer dentro del intervalo definido por el inventario total:

$$
0 \leq disponibles \quad \text{y} \quad disponibles + enReparacion \leq total
$$

El cumplimiento de esta condición se aborda mediante dos mecanismos complementarios:

- **Validación en la lógica de negocio:** la función `registrarEntrega`, ubicada en `data/prestamos.js`, implementa una transacción de Firestore que verifica la disponibilidad del material antes de efectuar los descuentos. Cuando las existencias son insuficientes, la operación se cancela, evitando actualizaciones parciales del inventario.

- **Validación mediante reglas de seguridad:** el archivo `firestore.rules` establece restricciones sobre las escrituras que puedan generar cantidades disponibles negativas y limita las modificaciones del estado de los préstamos a las cuentas con rol de encargado.

La combinación de ambos mecanismos permite reforzar la integridad de los datos, prevenir inconsistencias en el inventario y controlar las operaciones realizadas de manera concurrente.

## Comandos disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm test` | Ejecuta las pruebas automatizadas mediante Vitest. |
| `npm run lint` | Analiza el código fuente mediante ESLint. |
| `npm run build` | Genera los archivos optimizados para su despliegue en producción. |
