var CORREO_VALIDO = 'micorreo@dominio.com';
var PASSWORD_VALIDA = 'Clave123.';

function manejarLoginForm(event) {
    event.preventDefault();

    var correo = document.getElementById('correoLogin');
    var password = document.getElementById('passwordLogin');
    var errorCorreo = document.getElementById('errorCorreoLogin');
    var errorPassword = document.getElementById('errorPasswordLogin');

    var valido = true;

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

    if (correo.value.trim() !== CORREO_VALIDO || password.value !== PASSWORD_VALIDA) {
        mostrarError(correo, errorCorreo, 'Correo o contraseña incorrectos.');
        mostrarError(password, errorPassword, '');
        return false;
    }

    sessionStorage.setItem('usuarioActual', correo.value.trim());
    window.location.href = 'inicio.html';
    return false;
}
