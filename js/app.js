var usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
var alumnos = JSON.parse(localStorage.getItem('alumnos') || '[]');
var alumnoTemporal = null;

if (usuarios.length === 0) {
    usuarios.push({ nombre: 'Admin Sistema', correo: 'micorreo@dominio.com', telefono: '555-123-4567' });
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
}

window.addEventListener('load', function () {
    var usuarioActual = sessionStorage.getItem('usuarioActual') || 'Usuario';
    document.getElementById('nombreNavbar').textContent = usuarioActual;
    renderizarUsuarios();
    renderizarAlumnos();
});

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('sidebar-cerrado');
}

function toggleDropdownUsuario() {
    document.getElementById('dropdownUsuario').classList.toggle('oculto');
}

function cerrarSesion() {
    sessionStorage.removeItem('usuarioActual');
    window.location.href = 'index.html';
}

function mostrarSeccion(id) {
    document.querySelectorAll('.seccion').forEach(function (s) {
        s.classList.add('oculto');
    });
    var idCapitalizado = id.charAt(0).toUpperCase() + id.slice(1);
    document.getElementById('seccion' + idCapitalizado).classList.remove('oculto');
}

function toggleSubmenuUsuarios() {
    document.getElementById('submenuUsuarios').classList.toggle('oculto');
}

function cerrarModal() {
    alumnoTemporal = null;
    document.getElementById('modalEdad').classList.remove('activo');
    document.getElementById('formRegistro').reset();
    document.querySelectorAll('#formRegistro .form-control').forEach(function (c) {
        c.classList.remove('valido', 'invalido');
    });
}

function confirmarAlumno() {
    if (!alumnoTemporal) return;
    alumnos.push(alumnoTemporal);
    alumnoTemporal = null;
    localStorage.setItem('alumnos', JSON.stringify(alumnos));
    renderizarAlumnos();
    cerrarModal();
    mostrarToast('Alumno registrado correctamente.');
}

function mostrarToast(mensaje, tipo) {
    var contenedor = document.getElementById('toastContenedor');
    var toast = document.createElement('div');
    toast.className = 'notif' + (tipo === 'error' ? ' notif-error' : '');
    toast.textContent = mensaje;
    contenedor.appendChild(toast);
    setTimeout(function () { toast.classList.add('visible'); }, 10);
    setTimeout(function () {
        toast.classList.remove('visible');
        setTimeout(function () { toast.remove(); }, 300);
    }, 3000);
}

function registrarUsuario(event) {
    event.preventDefault();

    var nombre = document.getElementById('capturaNombre');
    var correo = document.getElementById('capturaCorreo');
    var password = document.getElementById('capturaPassword');
    var telefono = document.getElementById('capturaTelefono');
    var errorNombre = document.getElementById('errorCapturaNombre');
    var errorCorreo = document.getElementById('errorCapturaCorreo');
    var errorPassword = document.getElementById('errorCapturaPassword');
    var errorTelefono = document.getElementById('errorCapturaTelefono');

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

    var telefonoFormateado = '';
    if (telefono.value.trim() !== '') {
        telefonoFormateado = formatearTelefono(telefono.value);
        if (telefonoFormateado === '') {
            mostrarError(telefono, errorTelefono, 'Ingresa un número de 10 dígitos.');
            valido = false;
        } else {
            telefono.value = telefonoFormateado;
            limpiarError(telefono, errorTelefono);
        }
    } else {
        limpiarError(telefono, errorTelefono);
    }

    if (!valido) return false;

    usuarios.push({ nombre: nombre.value, correo: correo.value.trim(), telefono: telefonoFormateado });
    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    renderizarUsuarios();
    mostrarToast('Usuario registrado correctamente.');

    document.getElementById('formCaptura').reset();
    [nombre, correo, password, telefono].forEach(function (input) {
        input.classList.remove('valido', 'invalido');
    });

    return false;
}

function renderizarUsuarios() {
    var lista = document.getElementById('listaUsuarios');
    if (!lista) return;

    if (usuarios.length === 0) {
        lista.innerHTML = '<p class="text-muted">No hay usuarios registrados.</p>';
        return;
    }

    var html = '<div class="table-responsive"><table class="table table-bordered"><thead><tr><th>Nombre</th><th>Correo</th><th>Teléfono</th><th>Acción</th></tr></thead><tbody>';
    usuarios.forEach(function (u, i) {
        html += '<tr><td>' + u.nombre + '</td><td>' + u.correo + '</td><td>' + (u.telefono || '—') + '</td>';
        html += '<td><button class="btn btn-sm btn-danger" onclick="eliminarUsuario(' + i + ')">Eliminar</button></td></tr>';
    });
    html += '</tbody></table></div>';
    html += '<button class="btn btn-danger btn-sm" onclick="eliminarTodosUsuarios()">Eliminar todo</button>';
    lista.innerHTML = html;
}

function eliminarUsuario(indice) {
    usuarios.splice(indice, 1);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    renderizarUsuarios();
    mostrarToast('Usuario eliminado.', 'error');
}

function eliminarTodosUsuarios() {
    usuarios = [];
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    renderizarUsuarios();
    mostrarToast('Todos los usuarios eliminados.', 'error');
}

function validarAlumno(event) {
    event.preventDefault();

    var nombre = document.getElementById('alumnoNombre');
    var curp = document.getElementById('curp');
    var numControl = document.getElementById('alumnoNumControl');
    var fecha = document.getElementById('alumnoFecha');
    var errorNombre = document.getElementById('errorAlumnoNombre');
    var errorCurp = document.getElementById('errorCurp');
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

    if (curp.value.trim() === '') {
        mostrarError(curp, errorCurp, 'La CURP es obligatoria.');
        valido = false;
    } else if (!validarCURP(curp.value)) {
        mostrarError(curp, errorCurp, 'CURP no válida. Verifica el formato.');
        valido = false;
    } else {
        limpiarError(curp, errorCurp);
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

    alumnoTemporal = {
        nombre: nombre.value,
        curp: curp.value.toUpperCase().trim(),
        numControl: numControl.value.trim(),
        fecha: fecha.value,
        edad: edad
    };

    document.getElementById('modalNombre').textContent = alumnoTemporal.nombre;
    document.getElementById('modalCurp').textContent = alumnoTemporal.curp;
    document.getElementById('modalNumControl').textContent = alumnoTemporal.numControl;
    document.getElementById('modalFecha').textContent = alumnoTemporal.fecha;
    document.getElementById('edadCalculada').textContent = edad;
    document.getElementById('estadoEdad').textContent = edad >= 18 ? 'Mayor de edad' : 'Menor de edad';
    document.getElementById('modalEdad').classList.add('activo');

    return false;
}

function renderizarAlumnos() {
    var lista = document.getElementById('listaAlumnos');
    if (!lista) return;

    if (alumnos.length === 0) {
        lista.innerHTML = '<p class="text-muted">No hay alumnos registrados.</p>';
        return;
    }

    var html = '<div class="table-responsive"><table class="table table-bordered"><thead><tr><th>Nombre</th><th>CURP</th><th>N° Control</th><th>Fecha Nac.</th><th>Edad</th><th>Acción</th></tr></thead><tbody>';
    alumnos.forEach(function (a, i) {
        html += '<tr><td>' + a.nombre + '</td><td>' + a.curp + '</td><td>' + a.numControl + '</td><td>' + a.fecha + '</td><td>' + a.edad + '</td>';
        html += '<td><button class="btn btn-sm btn-danger" onclick="eliminarAlumno(' + i + ')">Eliminar</button></td></tr>';
    });
    html += '</tbody></table></div>';
    html += '<button class="btn btn-danger btn-sm mt-2" onclick="eliminarTodosAlumnos()">Eliminar todo</button>';
    lista.innerHTML = html;
}

function eliminarAlumno(indice) {
    alumnos.splice(indice, 1);
    localStorage.setItem('alumnos', JSON.stringify(alumnos));
    renderizarAlumnos();
    mostrarToast('Alumno eliminado.', 'error');
}

function eliminarTodosAlumnos() {
    alumnos = [];
    localStorage.setItem('alumnos', JSON.stringify(alumnos));
    renderizarAlumnos();
    mostrarToast('Todos los alumnos eliminados.', 'error');
}
