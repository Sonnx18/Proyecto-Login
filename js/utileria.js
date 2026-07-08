var REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var REGEX_CURP = /^[A-Z][AEIOUX][A-Z]{2}[0-9]{2}(0[1-9]|1[0-2])(0[1-9]|[12][0-9]|3[01])[HM](AS|BC|BS|CC|CS|CH|CL|CM|DF|DG|GT|GR|HG|JC|MC|MN|MS|NT|NL|OC|PL|QO|QR|SP|SL|SR|TC|TS|TL|VZ|YN|ZS|NE)[^AEIOU]{3}[0-9A-Z][0-9]$/;

function validarCorreo(correo) {
    return REGEX_CORREO.test(correo.trim());
}

function validarPassword(password) {
    return password.length >= 8;
}

function validarCURP(curp) {
    const curpNormalizada = curp.toUpperCase().trim();
    const regexCURP = REGEX_CURP;
    return regexCURP.test(curpNormalizada);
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
