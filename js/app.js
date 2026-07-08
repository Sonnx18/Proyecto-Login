function toggleSidebar() {
    var sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('sidebar-cerrado');
}

function toggleDropdownUsuario() {
    var dropdown = document.getElementById('dropdownUsuario');
    dropdown.classList.toggle('oculto');
}

function cerrarSesion() {
    window.location.href = 'login.html';
}

function mostrarSeccion(id) {
    document.querySelectorAll('.seccion').forEach(function (s) {
        s.classList.add('oculto');
    });
    var idCapitalizado = id.charAt(0).toUpperCase() + id.slice(1);
    document.getElementById('seccion' + idCapitalizado).classList.remove('oculto');
}

function toggleSubmenuUsuarios() {
    var submenu = document.getElementById('submenuUsuarios');
    submenu.classList.toggle('oculto');
}

function cerrarModal() {
    document.getElementById('modalEdad').classList.remove('activo');
    document.getElementById('formRegistro').reset();
}

function registrarUsuario(event) {
    event.preventDefault();

    var nombre = document.getElementById('capturaNombre');
    var correo = document.getElementById('capturaCorreo');
    var password = document.getElementById('capturaPassword');
    var errorNombre = document.getElementById('errorCapturaNombre');
    var errorCorreo = document.getElementById('errorCapturaCorreo');
    var errorPassword = document.getElementById('errorCapturaPassword');

    var valido = true;

    if (nombre.value.trim() === '') {
        mostrarError(nombre, errorNombre, 'El nombre es obligatorio.');
        valido = false;
    } else {
        nombre.value = capitalizarNombre(nombre.value);
        limpiarError(nombre, errorNombre);
    }

    if (correo.value.trim() === '') {
        mostrarError(correo, errorCorreo, 'El correo es obligatorio.');
        valido = false;
    } else if (!validarCorreo(correo.value)) {
        mostrarError(correo, errorCorreo, 'Ingresa un correo con formato válido.');
        valido = false;
    } else {
        limpiarError(correo, errorCorreo);
    }

    if (password.value === '') {
        mostrarError(password, errorPassword, 'La contraseña es obligatoria.');
        valido = false;
    } else if (!validarPassword(password.value)) {
        mostrarError(password, errorPassword, 'Mínimo 8 caracteres.');
        valido = false;
    } else {
        limpiarError(password, errorPassword);
    }

    if (!valido) return false;

    document.getElementById('mensajeCaptura').textContent = 'Usuario registrado correctamente.';
    document.getElementById('formCaptura').reset();
    [nombre, correo, password].forEach(function (input) {
        input.classList.remove('valido');
    });

    return false;
}

function registrarAlumno(event) {
    event.preventDefault();

    var nombre = document.getElementById('alumnoNombre');
    var numControl = document.getElementById('alumnoNumControl');
    var fecha = document.getElementById('alumnoFecha');
    var errorNombre = document.getElementById('errorAlumnoNombre');
    var errorNumControl = document.getElementById('errorAlumnoNumControl');
    var errorFecha = document.getElementById('errorAlumnoFecha');

    var valido = true;

    if (nombre.value.trim() === '') {
        mostrarError(nombre, errorNombre, 'El nombre es obligatorio.');
        valido = false;
    } else {
        nombre.value = capitalizarNombre(nombre.value);
        limpiarError(nombre, errorNombre);
    }

    if (numControl.value.trim().length !== 6 || isNaN(numControl.value.trim())) {
        mostrarError(numControl, errorNumControl, 'Ingresa un número de control de 6 dígitos.');
        valido = false;
    } else {
        limpiarError(numControl, errorNumControl);
    }

    if (fecha.value === '') {
        mostrarError(fecha, errorFecha, 'La fecha de nacimiento es obligatoria.');
        valido = false;
    } else {
        limpiarError(fecha, errorFecha);
    }

    if (!valido) return false;

    var hoy = new Date();
    var nacimiento = new Date(fecha.value);
    var edad = hoy.getFullYear() - nacimiento.getFullYear();
    var diferenciaMes = hoy.getMonth() - nacimiento.getMonth();
    if (diferenciaMes < 0 || (diferenciaMes === 0 && hoy.getDate() < nacimiento.getDate())) {
        edad--;
    }

    document.getElementById('edadCalculada').textContent = edad;
    document.getElementById('estadoEdad').textContent = edad >= 18 ? 'Mayor de edad' : 'Menor de edad';
    document.getElementById('modalEdad').classList.add('activo');

    return false;
}
