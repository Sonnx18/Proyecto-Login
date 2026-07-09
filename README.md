# Sistema Escolar - Proyecto Login

Sistema web para el registro y gestión de usuarios y alumnos, con inicio de sesión, validación de formularios y navegación por secciones.

## Integrantes

- Yhudiel Mendoza Sanchez
- Noel Lopez Herrera

---

## Estructura del proyecto

```
Proyecto-Login/
├── index.html          # Página de inicio de sesión
├── inicio.html         # Sistema principal (panel de control)
├── css/
│   └── login.css       # Estilos compartidos de todo el proyecto
├── js/
│   ├── utileria.js     # Funciones reutilizables: validaciones y formateo
│   ├── login.js        # Lógica del formulario de login
│   └── app.js          # Lógica del sistema: navegación, registros, listas
└── img/
    └── cap1-10.png     # Capturas de pantalla del sistema
```

---

## Descripción de archivos

### `index.html`
Página de inicio de sesión. Contiene el formulario con campos de correo y contraseña. Las credenciales de acceso están definidas en `login.js`. Al ingresar correctamente redirige a `inicio.html`.

### `inicio.html`
Panel principal del sistema. Incluye:
- Navbar superior con el correo del usuario activo y menú para cerrar sesión
- Sidebar con animación de deslizamiento y submenú de Usuarios
- Sección **Inicio**: tabla de usuarios registrados con opción de eliminar
- Sección **Captura**: formulario para registrar nuevos usuarios (nombre, correo, contraseña, teléfono)
- Sección **Alumnos**: formulario de validación y lista de alumnos registrados
- Modal de confirmación con los datos del alumno antes de guardar
- Notificaciones tipo toast al registrar o eliminar

### `css/login.css`
Hoja de estilos compartida entre ambas páginas. Contiene estilos para el login, navbar, sidebar con transición, modal, notificaciones y estados de validación de campos (borde verde/rojo).

> Las clases del modal y las notificaciones usan nombres propios (`.cuadro-modal`, `.notif`) para evitar conflictos con Bootstrap 5.

### `js/utileria.js`
Funciones reutilizables cargadas en ambas páginas:

| Función | Descripción |
|---|---|
| `validarCorreo(correo)` | Verifica formato de correo con regex |
| `validarPassword(password)` | Mínimo 8 caracteres |
| `validarCURP(curp)` | Valida el formato oficial de CURP mexicana (18 caracteres) |
| `capitalizarNombre(nombre)` | Primera letra de cada palabra en mayúscula |
| `formatearTelefono(telefono)` | Convierte 10 dígitos a formato `555-123-4567` |
| `mostrarError(input, errorEl, mensaje)` | Pone borde rojo y muestra mensaje de error |
| `limpiarError(input, errorEl)` | Pone borde verde y borra el mensaje |

### `js/login.js`
Maneja el formulario de login. Valida campos usando `utileria.js`, verifica las credenciales contra los valores predefinidos y guarda el correo en `sessionStorage` antes de redirigir a `inicio.html`.

### `js/app.js`
Lógica completa del sistema principal:

| Función | Descripción |
|---|---|
| `toggleSidebar()` | Abre/cierra el sidebar con animación CSS |
| `toggleDropdownUsuario()` | Muestra/oculta el menú del usuario en el navbar |
| `cerrarSesion()` | Borra el `sessionStorage` y redirige al login |
| `mostrarSeccion(id)` | Oculta todas las secciones y muestra la indicada |
| `toggleSubmenuUsuarios()` | Despliega el submenú de Usuarios en el sidebar |
| `mostrarToast(mensaje, tipo)` | Muestra notificación animada (verde o roja) |
| `registrarUsuario(event)` | Valida y guarda un usuario nuevo en `localStorage` |
| `renderizarUsuarios()` | Construye la tabla de usuarios en la sección Inicio |
| `eliminarUsuario(indice)` | Elimina un usuario por índice |
| `eliminarTodosUsuarios()` | Vacía la lista de usuarios |
| `validarAlumno(event)` | Valida el formulario y muestra el modal con los datos |
| `confirmarAlumno()` | Guarda el alumno desde el modal |
| `cerrarModal()` | Cierra el modal y descarta el alumno temporal |
| `renderizarAlumnos()` | Construye la tabla de alumnos |
| `eliminarAlumno(indice)` | Elimina un alumno por índice |
| `eliminarTodosAlumnos()` | Vacía la lista de alumnos |

---

## Instalación y uso

### Requisitos
- Servidor local con soporte para HTML/CSS/JS (XAMPP, WAMP, Live Server, etc.)
- Navegador moderno (Chrome, Firefox, Brave, Edge)

### Pasos

1. Clonar el repositorio:
```bash
git clone https://github.com/Sonnx18/Proyecto-Login.git
```

2. Mover la carpeta al directorio del servidor local:
```
/opt/lampp/htdocs/Proyecto-Login/   (Linux con XAMPP)
C:\xampp\htdocs\Proyecto-Login\     (Windows con XAMPP)
```

3. Iniciar el servidor (XAMPP → Start Apache)

4. Abrir en el navegador:
```
http://localhost/Proyecto-Login/
```

5. Iniciar sesión con las credenciales de prueba:
```
Correo:     micorreo@dominio.com
Contraseña: Clave123.
```

> También funciona sin servidor local abriendo directamente `index.html` en el navegador, ya que no usa backend.

---

## Capturas de pantalla

### Inicio de sesión
![Login](img/cap1.png)

### Validación de campos en login
![Validación login](img/cap2.png)

### Panel principal - Sección Inicio
![Inicio](img/cap3.png)

### Captura de usuario
![Captura usuario](img/cap4.png)

### Registro de usuario con validación
![Validación usuario](img/cap5.png)

### Sección Alumnos - Formulario
![Formulario alumnos](img/cap6.png)

### Modal de confirmación de alumno
![Modal alumno](img/cap7.png)

### Lista de alumnos registrados
![Lista alumnos](img/cap8.png)

### Notificación toast
![Toast](img/cap9.png)

### Sidebar con submenú
![Sidebar](img/cap10.png)

---

## Demo

Sitio publicado en GitHub Pages:

[https://sonnx18.github.io/Proyecto-Login/](https://sonnx18.github.io/Proyecto-Login/)
