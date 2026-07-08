var REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validarCorreo(correo) {
    return REGEX_CORREO.test(correo.trim());
}

function validarPassword(password) {
    return password.length >= 8;
}

function capitalizarNombre(nombre) {
    return nombre.trim().split(' ').map(function (palabra) {
        return palabra.charAt(0).toUpperCase() + palabra.slice(1).toLowerCase();
    }).join(' ');
}

function formatearTelefono(telefono) {
    var digitos = telefono.replace(/\D/g, '');
    if (digitos.length !== 10) return '';
    return digitos.slice(0, 3) + '-' + digitos.slice(3, 6) + '-' + digitos.slice(6);
}

function mostrarError(input, errorEl, mensaje) {
    input.classList.remove('valido');
    input.classList.add('invalido');
    errorEl.textContent = mensaje;
}

function limpiarError(input, errorEl) {
    input.classList.remove('invalido');
    input.classList.add('valido');
    errorEl.textContent = '';
}
