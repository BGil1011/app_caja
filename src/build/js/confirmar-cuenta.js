
const emailInput = document.querySelector('#email');
const codigoInput = document.querySelector('#codigo');
const confirmarForm = document.querySelector('#confirmarCuentaForm');
const confirmarBtn = document.querySelector('#confirmarBtn');
const reenviarCodigo = document.querySelector('#reenviarCodigo');

function obtenerEmailInicial() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('email');
    if (fromQuery && fromQuery.trim() !== '') {
        return fromQuery.trim();
    }
    try {
        return sessionStorage.getItem('registro_email_pendiente') || '';
    } catch {
        return '';
    }
}

function guardarEmailSesion(email) {
    try {
        sessionStorage.setItem('registro_email_pendiente', email);
    } catch {
        /* ignore */
    }
}

function validarCodigo() {
    const cod = codigoInput.value.replace(/\D/g, '');
    codigoInput.value = cod;
    if (cod.length !== 6) {
        codigoInput.classList.add('is-invalid');
        error(codigoInput, 'Ingresa los 6 digitos del correo');
        return false;
    }
    codigoInput.classList.remove('is-invalid');
    codigoInput.classList.add('is-valid');
    return true;
}

async function inicio() {
    const email = obtenerEmailInicial();
    if (!email) {
        await Swal.fire({
            title: 'Sin correo',
            text: 'Completa el registro inicial o abre el enlace desde el formulario de crear cuenta.',
            icon: 'warning',
        });
        window.location.href = '/auth/crear_cuenta';
        return;
    }

    emailInput.value = email;
    guardarEmailSesion(email);
    codigoInput.focus();

    codigoInput.addEventListener('input', () => {
        codigoInput.value = codigoInput.value.replace(/\D/g, '').slice(0, 6);
    });

    reenviarCodigo.addEventListener('click', async () => {
        reenviarCodigo.disabled = true;
        try {
            const res = await apiFetch('usuario/reenviar_confirmacion', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: emailInput.value.trim() }),
            });
            const json = await res.json();
            await Swal.fire({
                title: json.resultado ? 'Codigo reenviado' : 'Aviso',
                text: json.mensaje || json.error || 'Revisa tu correo.',
                icon: json.resultado ? 'success' : 'info',
            });
        } catch {
            Swal.fire({ title: 'Error', text: 'No se pudo contactar la API', icon: 'error' });
        } finally {
            reenviarCodigo.disabled = false;
        }
    });

    confirmarForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!validarCodigo()) {
            return;
        }

        confirmarBtn.disabled = true;
        confirmarBtn.textContent = 'Confirmando...';

        try {
            const res = await apiFetch('usuario/confirmar_cuenta', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: emailInput.value.trim(),
                    codigo: codigoInput.value.trim(),
                }),
            });
            const json = await res.json();

            if (json.resultado) {
                try {
                    sessionStorage.removeItem('registro_email_pendiente');
                } catch {
                    /* ignore */
                }
                await Swal.fire({
                    title: 'Cuenta confirmada',
                    text: json.message || 'Ya puedes iniciar sesion.',
                    icon: 'success',
                });
                window.location.href = '/auth/login';
                return;
            }

            Swal.fire({
                title: 'Error',
                text: json.error || 'Codigo invalido o expirado',
                icon: 'error',
            });
        } catch {
            Swal.fire({ title: 'Error', text: 'Error de conexion con la API', icon: 'error' });
        } finally {
            confirmarBtn.disabled = false;
            confirmarBtn.textContent = 'Confirmar cuenta';
        }
    });
}
