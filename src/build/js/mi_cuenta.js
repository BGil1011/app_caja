const form = document.querySelector('#cambiarPasswordForm');
const btn = document.querySelector('#btnGuardarPassword');

async function inicio() {
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const actual = document.querySelector('#password_actual').value;
        const nueva = document.querySelector('#password_nueva').value;
        const confirmar = document.querySelector('#password_confirmar').value;

        if (nueva.length < 6) {
            Swal.fire({ icon: 'warning', title: 'La nueva contrasena debe tener al menos 6 caracteres' });
            return;
        }
        if (nueva !== confirmar) {
            Swal.fire({ icon: 'warning', title: 'Las contrasenas nuevas no coinciden' });
            return;
        }

        btn.disabled = true;
        const data = new FormData();
        data.append('password_actual', actual);
        data.append('password_nueva', nueva);

        try {
            const res = await apiFetch('usuario/cambiar_password', {
                method: 'POST',
                body: data,
            });
            const json = await res.json();
            if (json.resultado) {
                Swal.fire({ icon: 'success', title: 'Contrasena actualizada' });
                form.reset();
            } else {
                Swal.fire({ icon: 'error', title: json.error || 'No se pudo actualizar' });
            }
        } catch {
            Swal.fire({ icon: 'error', title: 'Error de conexion' });
        } finally {
            btn.disabled = false;
        }
    });
}
