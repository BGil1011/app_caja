
const alias = document.querySelector('#alias');
const password = document.querySelector('#password');
const log = document.querySelector('#log');
const loginForm = document.querySelector('#loginForm');
const acc = document.querySelector('.acciones');

function traerPosicion() {
    
    navigator.geolocation.getCurrentPosition(
                (pos) => {
                    //const lat = pos.coords.latitude;
                    //const lon = pos.coords.longitude;

                    // Obtener información del dispositivo
                    const dispositivoInfo = navigator.userAgent;

                    return dispositivoInfo
                },
                (err) => {
                    let mensajeError;
                    switch (err.code) {
                        case err.PERMISSION_DENIED:
                            mensajeError = "Permiso denegado para obtener ubicación.";
                            break;
                        case err.POSITION_UNAVAILABLE:
                            mensajeError = "Ubicación no disponible.";
                            break;
                        case err.TIMEOUT:
                            mensajeError = "Tiempo de espera agotado.";
                            break;
                        default:
                            mensajeError = "Error desconocido.";
                    }
                    console.log(mensajeError);
                    
                    return [];
                },
                {
                    enableHighAccuracy: true, // mayor precisión
                    timeout: 5000,            // máximo 5 segundos
                    maximumAge: 0             // no usar caché
                }
            );
    
}

function validarCampoTexto(input, minLength, mensaje) {
    const valor = input.value.trim();
    if (valor === '' || valor.length < minLength) {
        marcarInvalido(input, mensaje);
        return false;
    }
    marcarValido(input);
    return true;
}

function marcarInvalido(input, mensaje) {
    input.classList.add('is-invalid');
    input.classList.remove('is-valid');
    error(input, mensaje);
}

function marcarValido(input) {
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
}

function mensajeFromResultado(resultado) {
    return resultado.error?.confirmacion
        || resultado.error?.password
        || resultado.error?.alias
        || resultado.error
        || 'No se pudo iniciar sesion';
}

async function inicio(){
    const usuarios_query = await apiFetch('usuario/count');
    const usuarios = await usuarios_query.json();
    const conteo = Number(usuarios?.resultado?.[0]?.conteo ?? 0);
    const puedeRegistrar = usuarios.puede_registrar !== false && conteo === 0;
    if(!puedeRegistrar && acc){
        acc.remove();
    }

    alias.addEventListener('change', function(){
        validarCampoTexto(this, 3, 'El usuario debe tener al menos 3 caracteres');
    });

    password.addEventListener('change', function(){
        validarCampoTexto(this, 6, 'La contrasena debe tener al menos 6 caracteres');
    });

    loginForm.addEventListener('submit', async (e)=>{
        e.preventDefault();

        const aliasValido = validarCampoTexto(alias, 3, 'El usuario debe tener al menos 3 caracteres');
        const passwordValido = validarCampoTexto(password, 6, 'La contrasena debe tener al menos 6 caracteres');

        if(!aliasValido || !passwordValido){
            return;
        }

        log.disabled = true;
        log.textContent = 'Verificando...';
        const data ={
            alias:alias.value.trim(),
            email: alias.value.trim(),
            password: password.value,
            info: traerPosicion() ??null
        }

        try {
            const query = await apiFetch('usuario/login',{
                headers:{
                    'Content-Type':'application/json'
                },
                method: 'POST',
                body: JSON.stringify(data)
            });
            const resultado = await query.json();

            if(resultado.resultado){
                await syncSessionFromLogin(resultado, {
                    alias: alias.value.trim(),
                });
                window.location.href = resultado.ruta;
                return;
            }

            if (resultado.requiere_confirmacion && resultado.email) {
                try {
                    sessionStorage.setItem('registro_email_pendiente', resultado.email);
                } catch {
                    /* ignore */
                }
                await Swal.fire({
                    title: 'Confirma tu correo',
                    text: mensajeFromResultado(resultado),
                    icon: 'info',
                });
                window.location.href =
                    '/auth/confirmar-cuenta?email=' + encodeURIComponent(resultado.email);
                return;
            }

            const mensaje = mensajeFromResultado(resultado);
            marcarInvalido(password, mensaje);
            password.value = '';
        } catch (err) {
            marcarInvalido(password, 'Error de conexion. Verifica que la API este en http://localhost:3020');
        } finally {
            log.disabled = false;
            log.textContent = 'Iniciar Sesion';
        }
    });
}
