
const alias = document.querySelector('#alias');
const codigo = document.querySelector('#codigo');
const passwordNueva = document.querySelector('#password_nueva');
const passwordConfirmar = document.querySelector('#password_confirmar');
const olvideForm = document.querySelector('#olvideForm');
const enviar = document.querySelector('#enviar');
const pasoCodigo = document.querySelector('#pasoCodigo');
const pasoPassword = document.querySelector('#pasoPassword');
const pasoConfirmar = document.querySelector('#pasoConfirmar');
const pasoAlias = document.querySelector('#pasoAlias');

let fase = 'solicitar';

function validarAlias() {
    const valor = alias.value.trim();
    if (valor === '' || valor.length < 3) {
        alias.classList.add('is-invalid');
        error(alias, 'El alias debe tener al menos 3 caracteres');
        return false;
    }
    alias.classList.remove('is-invalid');
    alias.classList.add('is-valid');
    return true;
}

function mostrarFaseRestablecer() {
    fase = 'restablecer';
    alias.readOnly = true;
    pasoCodigo.classList.remove('d-none');
    pasoPassword.classList.remove('d-none');
    pasoConfirmar.classList.remove('d-none');
    enviar.textContent = 'Cambiar contrasena';
    document.querySelector('#olvideSubtitle').textContent =
        'Ingresa el codigo y elige tu nueva contrasena';
}

async function inicio() {
    alias.addEventListener('blur', validarAlias);

    olvideForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (fase === 'solicitar') {
            if (!validarAlias()) {
                return;
            }

            enviar.disabled = true;
            enviar.textContent = 'Enviando...';

            try {
                const query = await apiFetch('usuario/olvide', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ alias: alias.value.trim() }),
                });
                const resultado = await query.json();

                if (resultado.resultado) {
                    await Swal.fire({
                        title: 'Revisa tu correo',
                        text: resultado.mensaje || 'Te enviamos un codigo de 6 digitos.',
                        icon: 'info',
                    });
                    mostrarFaseRestablecer();
                    return;
                }

                Swal.fire({
                    title: 'Error',
                    text: resultado.error || 'No se pudo procesar la solicitud',
                    icon: 'error',
                });
            } catch {
                Swal.fire({ title: 'Error', text: 'Error de conexion con la API', icon: 'error' });
            } finally {
                enviar.disabled = false;
                if (fase === 'solicitar') {
                    enviar.textContent = 'Enviar codigo';
                }
            }
            return;
        }

        const cod = codigo.value.trim();
        const pwd = passwordNueva.value;
        const pwd2 = passwordConfirmar.value;

        if (cod.length < 4) {
            error(codigo, 'Ingresa el codigo de 6 digitos');
            return;
        }
        if (pwd.length < 6) {
            error(passwordNueva, 'Minimo 6 caracteres');
            return;
        }
        if (pwd !== pwd2) {
            error(passwordConfirmar, 'Las contrasenas no coinciden');
            return;
        }

        enviar.disabled = true;
        enviar.textContent = 'Guardando...';

        try {
            const query = await apiFetch('usuario/restablecer_password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    alias: alias.value.trim(),
                    codigo: cod,
                    password_nueva: pwd,
                }),
            });
            const resultado = await query.json();

            if (resultado.resultado) {
                await Swal.fire({
                    title: 'Contrasena actualizada',
                    text: 'Ya puedes iniciar sesion con tu nueva contrasena.',
                    icon: 'success',
                });
                window.location.href = '/auth/login';
                return;
            }

            Swal.fire({
                title: 'Error',
                text: resultado.error || 'Codigo invalido o expirado',
                icon: 'error',
            });
        } catch {
            Swal.fire({ title: 'Error', text: 'Error de conexion', icon: 'error' });
        } finally {
            enviar.disabled = false;
            enviar.textContent = 'Cambiar contrasena';
        }
    });
}
