'use strict';

let clientes = [];
let cedula_total = '';

const nombre = document.getElementById('nombre');
const cedula = document.getElementById('cedula');
const apodo = document.getElementById('apodo');
const agregarBtn = document.querySelector('#Agregar');

async function inicio() {
    clientes = await cargar('cliente', 'Clientes');

    agregarBtn.addEventListener('click', async () => {
        if (cedula.disabled === true) {
            await nuevo_cliente();
        } else {
            error(cedula, 'Valida la cedula con Enter antes de guardar');
        }
    });

    cedula.addEventListener('keypress', (e) => {
        if (e.key !== 'Enter') {
            return;
        }

        cedula_total = e.target.value.trim();
        
        if (clientes.find((c) => c.cedula === cedula_total)) {
            error(e.target, 'Existe un usuario con esta identificacion');
            return;
        }

        if (cedula_total.length > 11) {
            e.target.disabled = true;
            e.target.classList.add('is-valid');
            // Swal.fire({
            //     title: 'Cedula valida',
            //     text: 'Ya puedes guardar el cliente',
            //     icon: 'success',
            //     timer: 1500,
            //     showConfirmButton: false
            // });
        } else {
            error(e.target, 'Identificacion no valida');
        }
    });
}

async function nuevo_cliente() {
    if (!nombre.value.trim() || !apodo.value.trim()) {
        Swal.fire({ title: 'Campos incompletos', icon: 'warning' });
        return;
    }

    agregarBtn.disabled = true;

    const cliente = {
        nombre: nombre.value.trim().toLowerCase(),
        cedula: cedula_total,
        apodo: apodo.value.trim() || 'n/a',
    }
    try {
        const request = await apiFetch('cliente/crear', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(cliente)
        });

        if (request.status == 201) {
            await Swal.fire({
                title: 'Cliente agregado',
                icon: 'success',
                confirmButtonText: 'Ok'
            });
            window.location.href = 'clientes';
            return;
        }

        Swal.fire({
            title: 'Error',
            text: response.mensaje || 'No se pudo crear el cliente',
            icon: 'error'
        });
    } catch (err) {
        Swal.fire({ title: 'Error de conexion', icon: 'error' });
    } finally {
        agregarBtn.disabled = false;
    }
}
