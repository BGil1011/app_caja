const TIPOS_CONTACTO = {
    1: 'Telefono',
    2: 'Correo electronico',
    3: 'WhatsApp',
    4: 'Direccion',
    5: 'Otro',
};

const elNombre = document.getElementById('suplidor-nombre');
const elRnc = document.getElementById('suplidor-rnc');
const elSuplidorId = document.getElementById('suplidor_id');
const tbodyContactos = document.getElementById('tbody-contactos');
const sinContactos = document.getElementById('sin-contactos');
const contactosCount = document.getElementById('contactos-count');
const formContacto = document.getElementById('form-contacto');
const selectTipo = document.getElementById('tipo_contacto');
const inputInformacion = document.getElementById('informacion_contacto');

let suplidorActual = null;

function getSuplidorIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id') || params.get('suplidorId') || params.get('Id');
}

function textoTipoContacto(tipo) {
    const n = parseInt(tipo, 10);
    return TIPOS_CONTACTO[n] || `Tipo ${tipo}`;
}

function textoInformacionContacto(fila) {
    return (
        fila.intormacion
        ?? fila.informacion
        ?? fila.Informacion
        ?? '—'
    );
}

function normalizarContactos(datos) {
    const raw = datos?.contactos;
    if (Array.isArray(raw)) {
        return raw;
    }
    if (raw && typeof raw === 'object') {
        return [raw];
    }
    return [];
}

async function inicio() {
    const id = getSuplidorIdFromUrl();
    if (!id) {
        Swal.fire({
            title: 'Suplidor no indicado',
            text: 'Abra esta pagina desde la lista de suplidores (Ver).',
            icon: 'warning',
        }).then(() => {
            window.location.href = '/admin/suplidor';
        });
        return;
    }

    if (elSuplidorId) {
        elSuplidorId.value = id;
    }

    Swal.showLoading();
    await cargarSuplidor(id);
    Swal.close();

    if (formContacto) {
        formContacto.addEventListener('submit', (e) => {
            e.preventDefault();
            guardarContacto();
        });
    }
}

async function cargarSuplidor(id) {
    try {
        const consulta = await apiFetch(`suplidor/${encodeURIComponent(id)}`);
        if (consulta.status === 401) {
            await clearUiSession();
            window.location.reload();
            return;
        }
        if (consulta.status === 404) {
            Swal.fire({ title: 'Suplidor no encontrado', icon: 'error' });
            return;
        }
        const datos = await consulta.json();
        if (datos.error) {
            Swal.fire({ title: 'Error', text: datos.error, icon: 'error' });
            return;
        }
        suplidorActual = datos;
        mostrarSuplidor(datos);
        mostrarContactos(normalizarContactos(datos));
    } catch (err) {
        console.error(err);
        Swal.fire({ title: 'Error al cargar suplidor', icon: 'error' });
    }
}

function mostrarSuplidor(datos) {
    if (elNombre) {
        elNombre.textContent = datos.nombre ?? datos.Nombre ?? '—';
    }
    if (elRnc) {
        elRnc.textContent = datos.rnc ?? datos.Rnc ?? '—';
    }
}

function mostrarContactos(lista) {
    if (!tbodyContactos) {
        return;
    }
    while (tbodyContactos.firstChild) {
        tbodyContactos.firstChild.remove();
    }

    const vacio = !lista || lista.length === 0;
    if (sinContactos) {
        sinContactos.classList.toggle('d-none', !vacio);
    }
    if (contactosCount) {
        contactosCount.textContent = String(lista?.length ?? 0);
    }

    if (vacio) {
        return;
    }

    lista.forEach((fila) => {
        const tr = document.createElement('tr');
        const tdTipo = document.createElement('td');
        tdTipo.textContent = textoTipoContacto(fila.tipo_contacto);
        const tdInfo = document.createElement('td');
        tdInfo.textContent = textoInformacionContacto(fila);
        tr.appendChild(tdTipo);
        tr.appendChild(tdInfo);
        tbodyContactos.appendChild(tr);
    });
}

async function guardarContacto() {
    const suplidorId = parseInt(elSuplidorId?.value || getSuplidorIdFromUrl(), 10);
    const tipo = parseInt(selectTipo?.value, 10);
    const informacion = String(inputInformacion?.value || '').trim();

    if (!suplidorId || !tipo || informacion === '') {
        Swal.fire({ title: 'Complete tipo e informacion', icon: 'warning' });
        return;
    }

    Swal.showLoading();
    try {
        const res = await apiFetch('contacto_suplidor', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                suplidorId,
                tipo_contacto: tipo,
                intormacion: informacion,
            }),
        });
        const resultado = await res.json();
        if (!res.ok || resultado.error) {
            const msg = Array.isArray(resultado.error)
                ? resultado.error.join('\n')
                : (resultado.error || 'No se pudo guardar');
            Swal.fire({ title: 'Error', text: msg, icon: 'error' });
            return;
        }

        Swal.fire({ title: 'Contacto agregado', icon: 'success', timer: 1400, /*showConfirmButton: false*/ });
        if (selectTipo) {
            selectTipo.selectedIndex = 0;
        }
        if (inputInformacion) {
            inputInformacion.value = '';
        }
        await cargarSuplidor(suplidorId);
        Swal.close();
    } catch (err) {
        console.error(err);
        Swal.fire({ title: 'Error al guardar contacto', icon: 'error' });
    }
}