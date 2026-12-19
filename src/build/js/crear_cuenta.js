
const nombre = document.querySelector('#nombre');
const apellido = document.querySelector('#apellido');
const alias = document.querySelector('#alias');
const email = document.querySelector('#email');
const password = document.querySelector('#password');
const confirma_password = document.querySelector('#confirma_password');
const empresaNombre = document.querySelector('#empresa_nombre');
const empresaDireccion = document.querySelector('#empresa_direccion');
const empresaRnc = document.querySelector('#empresa_rnc');
const crear = document.querySelector('#crear');
const crearCuentaForm = document.querySelector('#crearCuentaForm');

function validarCampoTexto(input, minLength, mensaje) {
    const valor = input.value.trim();
    if (valor === '' || valor.length < minLength) {
        input.classList.add('is-invalid');
        input.classList.remove('is-valid');
        error(input, mensaje);
        return false;
    }
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    return true;
}

function validarFormularioCuenta() {
    let valido = true;
    valido = validarCampoTexto(nombre, 3, 'El nombre debe tener al menos 3 caracteres') && valido;
    valido = validarCampoTexto(apellido, 3, 'El apellido debe tener al menos 3 caracteres') && valido;
    valido = validarCampoTexto(alias, 3, 'El alias debe tener al menos 3 caracteres') && valido;
    if (!email.value.trim() || !email.checkValidity()) {
        email.classList.add('is-invalid');
        error(email, 'Ingresa un correo valido');
        valido = false;
    } else {
        email.classList.remove('is-invalid');
        email.classList.add('is-valid');
    }
    valido = validarCampoTexto(password, 6, 'La contrasena debe tener al menos 6 caracteres') && valido;
    valido = validarCampoTexto(empresaNombre, 2, 'Indica el nombre de la empresa') && valido;
    valido = validarCampoTexto(empresaDireccion, 3, 'La direccion es obligatoria') && valido;

    const rnc = empresaRnc.value.trim();
    if (rnc !== '' && rnc.replace(/\D/g, '').length < 9) {
        empresaRnc.classList.add('is-invalid');
        error(empresaRnc, 'El RNC debe tener al menos 9 digitos');
        valido = false;
    } else if (rnc !== '') {
        empresaRnc.classList.remove('is-invalid');
        empresaRnc.classList.add('is-valid');
    }

    if(confirma_password.value === '' || confirma_password.value !== password.value){
        confirma_password.classList.add('is-invalid');
        error(confirma_password, 'Las contrasenas no coinciden');
        valido = false;
    } else {
        confirma_password.classList.remove('is-invalid');
        confirma_password.classList.add('is-valid');
    }

    return valido;
}

async function verificarPuedeRegistrar() {
    try {
        const res = await apiFetch('usuario/count');
        const json = await res.json();
        const conteo = json?.resultado?.[0]?.conteo ?? 0;
        const puede = json.puede_registrar !== false && Number(conteo) === 0;
        if (!puede) {
            await Swal.fire({
                title: 'Registro cerrado',
                text: 'La empresa ya fue registrada. Pide acceso al propietario o supervisor.',
                icon: 'info',
            });
            window.location.href = '/auth/login';
        }
    } catch {
        await Swal.fire({
            title: 'Sin conexion',
            text: 'No se pudo verificar el registro. Comprueba la API en http://localhost:3020',
            icon: 'warning',
        });
    }
}

async function inicio() {
    await verificarPuedeRegistrar();

    [nombre, apellido, alias, email, password, confirma_password, empresaNombre, empresaDireccion, empresaRnc].forEach(campo => {
        if (campo) campo.addEventListener('blur', validarFormularioCuenta);
    });

    crearCuentaForm.addEventListener('submit', async (e)=>{
        e.preventDefault();

        if(!validarFormularioCuenta()){
            return;
        }

        crear.disabled = true;
        crear.textContent = 'Registrando...';

        try {
            const query = await apiFetch('logins/registrar',{
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    nombre: nombre.value.trim(),
                    apellido: apellido.value.trim(),
                    alias: alias.value.trim(),
                    email: email.value.trim(),
                    password: password.value,
                    empresa_nombre: empresaNombre.value.trim(),
                    empresa_direccion: empresaDireccion.value.trim(),
                    empresa_rnc: empresaRnc.value.trim(),
                }),
            });
            const resultado = await query.json();

            if(resultado.resultado === true || resultado.id){
                const correo = email.value.trim();
                try {
                    sessionStorage.setItem('registro_email_pendiente', correo);
                } catch {
                    /* ignore */
                }

                await Swal.fire({
                    title: 'Revisa tu correo',
                    text: resultado.message || 'Te enviamos un codigo de 6 digitos para confirmar tu cuenta.',
                    icon: 'info',
                });
                window.location.href =
                    '/auth/confirmar-cuenta?email=' + encodeURIComponent(correo);
                return;
            }

            const mensaje = typeof resultado.error === 'string'
                ? resultado.error
                : (Array.isArray(resultado.error) ? resultado.error.join(' ') : 'No se pudo completar el registro');
            Swal.fire({ title: 'Error', text: mensaje, icon: 'error' });
        } catch (err) {
            Swal.fire({ title: 'Error', text: 'Error de conexion con la API', icon: 'error' });
        } finally {
            crear.disabled = false;
            crear.textContent = 'Registrar propietario y empresa';
        }
    });
}
