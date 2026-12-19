
const rol =  document.querySelector('#roles_id');
let modal;
let empleado = {
        id:Number,
        nombre:String,
        apellido:String,
        alias:String,
        entrada:Date,
        salida:Date,
        estatus:Number
    }
    let _estatus={
        id:Number,
        nombre:String
    }
let empleados =[empleado];
let estatuses = [_estatus];
const input_id = document.getElementById('Id');
const input_nombre = document.getElementById('nombre');
const input_apellido = document.getElementById('apellido');
const input_alias = document.getElementById('alias');
const input_email = document.getElementById('email');
const rolesSelect = document.getElementById('roles_id');
const rolOptAdmin = document.getElementById('rol_opt_admin');
const rolesOptAdmins = document.getElementById('roles_opt_admins');
const solicitudesPanel = document.getElementById('solicitudes-password');
const solicitudesTbody = document.getElementById('solicitudes-tbody');
const solicitudesBadge = document.getElementById('solicitudes-badge');

let filtro = empleados;
async function inicio(){
    Swal.showLoading();
    modal = new Modal();
    await aplicarPermisosEmpleados();
    await cargarSolicitudesPassword();
    estatuses = await cargar(`empleados/estatus`,'estatuses');
    empleados = await cargar(`empleados?rol=${rol.value}`,'empleados');
    muestra_empleados();
    rol.addEventListener('change',async function() {
        empleados = await cargar(`empleados?rol=${this.value}`,'empleados');
        muestra_empleados();
    });
    modal.btn.addEventListener('click',()=>{
        modal.btn_guardar.textContent = 'Guardar';
        limpiar();
    });
    modal.btn_guardar.addEventListener('click',async ()=>{
        const errores = document.querySelector('p.error');
        if(errores){
            return;
        }
        const roles = rolesSeleccionados();
        if (!roles.length) {
            Swal.fire({ icon: 'warning', title: 'Selecciona al menos un rol' });
            return;
        }
        Swal.showLoading();
         empleado={
            Id: input_id.value,
            nombre: input_nombre.value.toLowerCase(),
            apellido: input_apellido.value,
            alias: input_alias.value,
            email: input_email ? input_email.value.trim() : '',
            roles
        };
        //console.table(empleado);
        const bool = await guardar(empleado)
        if(bool){
            modal.modal.style.display = "none"
            empleados = await cargar(`empleados?rol=${rol.value}`,'empleados');
            muestra_empleados();
        }
        else{
            Swal.fire({title:"Ocurrio un error",icon: 'error'});
        }

    })
}

function muestra_empleados() {
    const tbody = document.querySelector('#tbody');
    while(tbody.firstElementChild){
        tbody.firstElementChild.remove();
    }
    for (let i = 0; i < empleados.length; i++) {
        const emp = empleados[i];
        const tr = document.createElement('tr');
        const nombre = document.createElement('td');
        const alias = document.createElement('td');
        const inicio = document.createElement('td');
        const tiempo = document.createElement('td');
        const estatus = document.createElement('td');
        const rolesIds = idsRoles(emp);
        const rolesTd = document.createElement('td');
        rolesTd.textContent = textoRoles(rolesIds);
        const editar_td = document.createElement('td');
        const editar = document.createElement('button');
        editar.type = 'button';
        editar.className = 'btn btn-sm btn-warning';
        editar.textContent = 'Roles';
        editar.addEventListener('click',()=>{
            modal.btn_guardar.textContent = 'Actualizar';
            input_id.value = idEmpleado(emp);
            input_nombre.value = emp.nombre || '';
            input_apellido.value = emp.apellido || '';
            input_alias.value = emp.alias || '';
            if (input_email) input_email.value = emp.email || '';
            camposIdentidad(true);
            marcarRoles(rolesIds);
            modal.modal.style.display = 'block';
        });
        editar_td.appendChild(editar);
        let fecha = new Date();
        let fecha2 = new Date(emp.entrada);
        let tiempo_fecha  = {
            year:fecha.getFullYear(),
            month: parseInt(fecha.getUTCMonth())+1,
        }
        let entrada = {
            year: fecha2.getFullYear(),
            month: parseInt(fecha2.getUTCMonth())+1
        }
        nombre.textContent = emp.nombre+' '+emp.apellido;
        alias.textContent = emp.alias;
        inicio.textContent = emp.entrada;
        tiempo.textContent = `${tiempo_fecha.year-entrada.year} años y ${tiempo_fecha.month-entrada.month} meses`;
        estatus.textContent = estatuses.find(s=>s.id==emp.estatus).nombre;
        //tr.id = emp.id;
        tr.appendChild(nombre);
        tr.appendChild(alias);
        tr.appendChild(inicio);
        tr.appendChild(tiempo);
        tr.appendChild(estatus);
        tr.appendChild(rolesTd);
        tr.appendChild(editar_td);
        tbody.appendChild(tr);
    }
    Swal.close();
}
async function guardar(obj){
    try {
        const esEdicion = Number(obj.Id) > 0;
        const consulta = await apiFetch(esEdicion ? `empleados/${obj.Id}` : 'usuario/empleado/crear',{
            method: esEdicion ? 'PATCH' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                nombre: obj.nombre,
                apellido: obj.apellido,
                alias: obj.alias,
                email: obj.email || '',
                roles: obj.roles,
            }),
        });
        const json = await consulta.json();
        Swal.close();
        limpiar();
        if (json.resultado === false || json.error) {
            Swal.fire({ icon: 'error', title: json.error || 'No se pudo crear' });
            return false;
        }
        return true;
    } catch (error) {
        return false;
    }
}
function limpiar() {
    input_id.value = 0
    input_nombre.value = '';  
    input_apellido.value = ''; 
    input_alias.value = ''; 
    if (input_email) input_email.value = '';
    camposIdentidad(false);
    marcarRoles([2]);
}

function idEmpleado(emp) {
    return Number(emp.id || emp.Id || 0);
}

function idsRoles(emp) {
    const raw = emp.roles != null && String(emp.roles) !== '' ? String(emp.roles) : '';
    return raw.split(',').map((n) => Number(n.trim())).filter((n) => n === 1 || n === 2);
}

function textoRoles(ids) {
    const nombres = [];
    if (ids.includes(1)) nombres.push('Supervisor');
    if (ids.includes(2)) nombres.push('Cajero');
    return nombres.join(' y ') || '—';
}

function rolesSeleccionados() {
    return [...document.querySelectorAll('input[name="roles_empleado"]:checked')].map((el) => Number(el.value));
}

function marcarRoles(ids) {
    document.querySelectorAll('input[name="roles_empleado"]').forEach((el) => {
        el.checked = ids.includes(Number(el.value));
    });
}

function camposIdentidad(bloqueados) {
    [input_nombre, input_apellido, input_alias, input_email].forEach((el) => {
        if (el) el.readOnly = bloqueados;
    });
}

async function aplicarPermisosEmpleados() {
    try {
        const verSupervisores = !!(window.__SESSION && window.__SESSION.es_propietario);
        if (!verSupervisores) {
            if (rolesOptAdmins) rolesOptAdmins.remove();
            if (rolOptAdmin) rolOptAdmin.remove();
            if (rolesSelect) rolesSelect.value = '2';
        }
    } catch (e) {
        console.error(e);
    }
}

async function cargarSolicitudesPassword() {
    if (!solicitudesPanel || !solicitudesTbody) {
        return;
    }

    try {
        const consulta = await apiFetch('usuario/solicitudes_password');
        const datos = await consulta.json();
        if (datos.error && !Array.isArray(datos)) {
            return;
        }
        const items = Array.isArray(datos) ? datos : (datos.resultado || []);
        renderSolicitudesPassword(items);
    } catch (err) {
        console.error(err);
    }
}

function conteoSolicitudesPendientes(items) {
    return items.filter((s) => (s.estado || s.Estado || 'pendiente') === 'pendiente').length;
}

function actualizarNavBadgeSolicitudes(count) {
    const navBadge = document.getElementById('nav-solicitudes-badge');
    if (!navBadge) {
        return;
    }
    if (count > 0) {
        navBadge.textContent = String(count);
        navBadge.classList.remove('d-none');
    } else {
        navBadge.classList.add('d-none');
    }
}

function renderSolicitudesPassword(items) {
    solicitudesTbody.innerHTML = '';
    const pendientes = conteoSolicitudesPendientes(items);
    actualizarNavBadgeSolicitudes(pendientes);

    if (!items.length) {
        solicitudesPanel.classList.add('d-none');
        if (solicitudesBadge) {
            solicitudesBadge.textContent = '0';
        }
        return;
    }

    solicitudesPanel.classList.remove('d-none');
    if (solicitudesBadge) {
        solicitudesBadge.textContent = String(pendientes);
    }

    items.forEach((item) => {
        const tr = document.createElement('tr');

        const tdAlias = document.createElement('td');
        tdAlias.textContent = item.alias;

        const tdNombre = document.createElement('td');
        tdNombre.textContent = `${item.nombre} ${item.apellido}`;

        const tdFecha = document.createElement('td');
        tdFecha.textContent = item.fecha_solicitud;

        const tdAcciones = document.createElement('td');
        tdAcciones.className = 'text-nowrap';

        const btnAprobar = document.createElement('button');
        btnAprobar.type = 'button';
        btnAprobar.className = 'btn btn-sm btn-success me-1';
        btnAprobar.textContent = 'Restablecer';
        btnAprobar.addEventListener('click', () => aprobarSolicitud(item.id, item.alias));

        const btnRechazar = document.createElement('button');
        btnRechazar.type = 'button';
        btnRechazar.className = 'btn btn-sm btn-outline-danger';
        btnRechazar.textContent = 'Rechazar';
        btnRechazar.addEventListener('click', () => rechazarSolicitud(item.id));

        tdAcciones.append(btnAprobar, btnRechazar);
        tr.append(tdAlias, tdNombre, tdFecha, tdAcciones);
        solicitudesTbody.appendChild(tr);
    });
}

function escapeHtml(text) {
    return String(text ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

async function aprobarSolicitud(solicitudId, alias) {
    const { value: password, isConfirmed } = await Swal.fire({
        title: `Nueva contrasena para ${alias}`,
        input: 'password',
        inputLabel: 'Minimo 6 caracteres',
        inputAttributes: { minlength: 6, maxlength: 72, autocomplete: 'new-password' },
        showCancelButton: true,
        confirmButtonText: 'Guardar',
        cancelButtonText: 'Cancelar',
        inputValidator: (value) => {
            if (!value || value.length < 6) {
                return 'La contrasena debe tener al menos 6 caracteres';
            }
            return undefined;
        }
    });

    if (!isConfirmed || !password) {
        return;
    }

    const data = new FormData();
    data.append('solicitud_id', solicitudId);
    data.append('password', password);

    const consulta = await apiFetch(`solicitudes_password/${solicitudId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estado: 'aprobada', password, nota: 'restablecida' }),
    });
    const resultado = await consulta.json();

    if (resultado.resultado) {
        await Swal.fire({
            title: 'Contrasena actualizada',
            html: `Usuario: <strong>${escapeHtml(alias)}</strong><br>Nueva contrasena: <code>${escapeHtml(password)}</code><br><small>Comunica esta contrasena al empleado de forma segura.</small>`,
            icon: 'success'
        });
        await cargarSolicitudesPassword();
        return;
    }

    Swal.fire({
        title: 'Error',
        text: resultado.error || 'No se pudo restablecer la contrasena',
        icon: 'error'
    });
}

async function rechazarSolicitud(solicitudId) {
    const confirmacion = await Swal.fire({
        title: '¿Rechazar solicitud?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Rechazar',
        cancelButtonText: 'Cancelar'
    });

    if (!confirmacion.isConfirmed) {
        return;
    }

    const data = new FormData();
    data.append('solicitud_id', solicitudId);

    const consulta = await apiFetch(`solicitudes_password/${solicitudId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estado: 'rechazada' }),
    });
    const resultado = await consulta.json();

    if (resultado.resultado) {
        Swal.fire({ title: 'Solicitud rechazada', icon: 'info', timer: 2000, showConfirmButton: false });
        await cargarSolicitudesPassword();
        return;
    }

    Swal.fire({
        title: 'Error',
        text: resultado.error || 'No se pudo rechazar',
        icon: 'error'
    });
}