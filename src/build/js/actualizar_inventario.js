'Use strict'
let inventarioDb = [];
let lista = [];
let lista_filtro = [];
let productoConteo = null;
let catalogoTimer = null;
let catalogoItems = [];

const ventas = {
    total: 0,
    capital: 0
};
let mercancia = 0, deudas = 0, otros_ingresos = 0,
gasto_externo = 0, perdidas = 0, re_inversion = 0,
ganancia = 0, pagos = 0, comprado = 0, dineroCargado = 0;

const tabla = document.querySelector('#tbody');
const dinero = document.getElementById('dinero');
const dineroActual = document.querySelector('.dinero-actual');
const actualizar_inv = document.getElementById('actualizar');
const filtro_inv = document.getElementById('filtro');
const menuInv = document.getElementById('opciones');
const modalConteo = document.getElementById('myModal');
const modalProductos = document.getElementById('modalProductos');
const tipoConteo = document.getElementById('tipo-conteo');
const camposConteo = document.getElementById('conteo-campos');
const buscarProducto = document.getElementById('buscar-producto');
const menuProductos = document.getElementById('opciones-productos');

function num(valor) {
    const n = parseFloat(valor);
    return Number.isFinite(n) ? n : 0;
}

function redondear(valor) {
    return Math.round(num(valor) * 100) / 100;
}

function clave(op) {
    if (!op) return '';
    if (op.codigo) return 'c:' + String(op.codigo);
    return 'i:' + String(op.empresa_producto_id ?? op.producto_id ?? op.Id ?? op.id ?? '');
}

function mismaFila(a, b) {
    return clave(a) !== '' && clave(a) === clave(b);
}

function limpiarMenu(menu) {
    while (menu.firstChild) {
        menu.firstChild.remove();
    }
}

async function inicio(){
    Swal.showLoading();
    const fecha = fecha_hora();
    const resp = await cargar(`inventario/${fecha}`,'inventario');
    inventarioDb = Array.isArray(resp['lista']) ? resp['lista'] : [];
    lista = [];
    lista_filtro = lista;
    dineroCargado = num(resp['dinero']);
    dineroActual.textContent = 'Actual: ' + formato_precio(dineroCargado.toFixed(2));
    dinero.value = dineroCargado;
    let ventas_arr = resp['ventas'] || {};
    ventas.total = ventas_arr.total ?? 0.00;
    ventas.capital = ventas_arr.capital ?? 0.00;
    ganancia = num(ventas.total) - num(ventas.capital);
    deudas = resp['deudas'] ?? resp['fiado'] ?? 0.00;
    otros_ingresos = resp['otros ingresos'] ?? 0.00;
    gasto_externo = resp['gastos externos'] ?? 0.00;
    perdidas = resp['perdidas'] ?? 0.00;
    pagos = resp['pagos'] ?? 0.00;
    pintarResumen();
    pintarTabla();
    actualizar_inv.addEventListener('click', async () => {
        if (dinero.value === '') {
            dinero.value = dineroCargado;
        }
        if (!document.querySelector('.error')) {
            const fechaGuardar = fecha_hora();
            Swal.showLoading();
            const result = await insertar(fechaGuardar);
            if (result && result.resultado == true && result.Id) {
                lista_filtro = lista.slice();
                if (lista_filtro.length > 0) {
                    await insertar_inv(result.Id);
                }
                Swal.close();
                Swal.fire({
                    title: 'Resultado',
                    html: '<h3 style="color:black;">Inventario actualizado</h3>',
                    icon: 'success'
                });
                window.location = '/src/admin/inventario.php';
            }
        }
    });
    filtro_inv.value = '';
    filtro_inv.addEventListener('input', (e) => {
        pintarOpcionesInventario(e.target.value);
    });
    filtro_inv.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        const texto = e.target.value.trim();
        const exacto = inventarioDb.find(op => String(op.codigo || '').toLowerCase() === texto.toLowerCase());
        if (exacto) {
            elegirInventario(exacto);
            return;
        }
        const primera = menuInv.querySelector('menuitem[data-indice]');
        if (primera) {
            elegirInventario(inventarioDb[Number(primera.dataset.indice)]);
            return;
        }
        if (texto !== '') {
            abrirBusquedaProductos(texto);
        }
    });
    tipoConteo.addEventListener('change', () => pintarCamposConteo(tipoConteo.value));
    document.getElementById('guardar-conteo').addEventListener('click', confirmarConteo);
    document.getElementById('cancelar-conteo').addEventListener('click', cerrarConteo);
    document.getElementById('cerrar-conteo').addEventListener('click', cerrarConteo);
    document.getElementById('cerrar-productos').addEventListener('click', cerrarProductos);
    document.getElementById('cancelar-productos').addEventListener('click', cerrarProductos);
    buscarProducto.addEventListener('input', (e) => programarCatalogo(e.target.value));
    buscarProducto.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        const primera = menuProductos.querySelector('menuitem');
        if (primera && catalogoItems[Number(primera.dataset.indice)]) {
            elegirCatalogo(catalogoItems[Number(primera.dataset.indice)]);
        }
    });
    Swal.close();
}

function pintarResumen() {
    mercancia = 0;
    re_inversion = 0;
    comprado = 0;
    inventarioDb.forEach(el => {
        mercancia += num(el.mercancia);
        re_inversion += num(el.comprado);
        comprado += num(el.comprado);
    });
    document.querySelector('.capital_inv').textContent = formato_precio(mercancia.toFixed(2));
    document.querySelector('.ventas_inv').textContent = formato_precio(num(ventas.total).toFixed(2));
    document.querySelector('.ganancia_inv').textContent = formato_precio(ganancia.toFixed(2));
    document.querySelector('.fiado_inv').textContent = formato_precio(num(deudas).toFixed(2));
    document.querySelector('.otros_ingresos').textContent = formato_precio(num(otros_ingresos).toFixed(2));
    document.querySelector('.perdidas').textContent = formato_precio(num(perdidas).toFixed(2));
    document.querySelector('.gastos_externo').textContent = formato_precio(num(gasto_externo).toFixed(2));
    document.querySelector('.re_inversion').textContent = formato_precio(num(re_inversion).toFixed(2));
    const pagado = document.querySelector('.pagado');
    if (pagado) pagado.textContent = formato_precio(num(pagos).toFixed(2));
    const deudasEl = document.querySelector('.deudas_inv');
    if (deudasEl) deudasEl.textContent = formato_precio(num(deudas).toFixed(2));
}

function pintarTabla() {
    while (tabla.firstChild) {
        tabla.firstChild.remove();
    }
    if (lista.length === 0) {
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = 7;
        td.className = 'text-muted';
        td.textContent = 'Busca un producto para contarlo y agregarlo a la lista.';
        tr.appendChild(td);
        tabla.appendChild(tr);
        return;
    }
    lista.forEach(el => {
        const tr = document.createElement('tr');
        const producto = document.createElement('td');
        const cant_comp = document.createElement('td');
        const cant_ven = document.createElement('td');
        const cant_fiado = document.createElement('td');
        const disponible = document.createElement('td');
        const cdisponible = document.createElement('input');
        cdisponible.classList.add('disp', 'form-control', 'form-control-sm');
        cdisponible.type = 'number';
        cdisponible.min = 0;
        cdisponible.step = 'any';
        cdisponible.value = num(el.cantidad_disponible);
        cdisponible.dataset.clave = clave(el);
        cdisponible.addEventListener('change', (e) => {
            const row = lista.find(t => clave(t) === e.target.dataset.clave);
            if (row) row.cantidad_disponible = num(e.target.value);
        });
        disponible.appendChild(cdisponible);
        const l_comp = document.createElement('td');
        const l_ven = document.createElement('td');
        producto.textContent = el.descripcion;
        cant_comp.textContent = el.cantidad_comprada ?? 0;
        cant_ven.textContent = el.cantidad_vendida ?? 0;
        cant_fiado.textContent = el.fiado ?? 0;
        l_comp.textContent = el.ultima_compra ?? '-';
        l_ven.textContent = el.ultima_venta ?? '-';
        tr.appendChild(producto);
        tr.appendChild(cant_comp);
        tr.appendChild(cant_ven);
        tr.appendChild(cant_fiado);
        tr.appendChild(disponible);
        tr.appendChild(l_comp);
        tr.appendChild(l_ven);
        tabla.appendChild(tr);
    });
}

function pintarOpcionesInventario(texto) {
    limpiarMenu(menuInv);
    const q = String(texto || '').trim().toLowerCase();
    if (q === '') return;
    let mostrados = 0;
    inventarioDb.forEach((op, indice) => {
        if (mostrados >= 20) return;
        const desc = String(op.descripcion || '').toLowerCase();
        const codigo = String(op.codigo || '').toLowerCase();
        if (!desc.includes(q) && codigo !== q) return;
        mostrados += 1;
        const item = document.createElement('menuitem');
        item.dataset.indice = String(indice);
        item.textContent = op.descripcion;
        item.addEventListener('mousedown', (e) => {
            e.preventDefault();
            elegirInventario(op);
        });
        menuInv.appendChild(item);
    });
    const buscar = document.createElement('menuitem');
    buscar.textContent = 'Buscar en productos';
    buscar.addEventListener('mousedown', (e) => {
        e.preventDefault();
        abrirBusquedaProductos(String(texto || '').trim());
    });
    menuInv.appendChild(buscar);
}

function elegirInventario(op) {
    if (!op) return;
    filtro_inv.value = '';
    limpiarMenu(menuInv);
    abrirConteo(op);
}

function abrirConteo(op) {
    productoConteo = op;
    document.getElementById('conteo-nombre').textContent = op.descripcion || '';
    const ya = lista.find(p => mismaFila(p, op));
    document.getElementById('conteo-aviso').textContent = ya
        ? `Ya está en la lista con ${num(ya.cantidad_disponible)}. Esta cantidad se sumará.`
        : 'Se agregará a la lista con la cantidad contada.';
    tipoConteo.value = '';
    camposConteo.innerHTML = '';
    modalConteo.style.display = 'block';
    tipoConteo.focus();
}

function cerrarConteo() {
    modalConteo.style.display = 'none';
    productoConteo = null;
    tipoConteo.value = '';
    camposConteo.innerHTML = '';
}

function pintarCamposConteo(tipo) {
    camposConteo.innerHTML = '';
    if (tipo === '1') {
        camposConteo.innerHTML = `<div><label for="unidades-conteo">Unidades</label>
            <input type="number" min="0" step="any" id="unidades-conteo" class="cantidad1 form-control"></div>`;
    } else if (tipo === '2') {
        camposConteo.innerHTML = `<div class="d-flex">
            <div><label for="paquetes-conteo">Paquetes</label>
            <input type="number" min="0" step="any" id="paquetes-conteo" class="cantidad form-control"></div>
            <div><label for="unidades-paquete">Unidades</label>
            <input type="number" min="0" step="any" id="unidades-paquete" class="cantidad1 form-control"></div>
        </div>`;
    }
    const primero = camposConteo.querySelector('input');
    if (primero) primero.focus();
}

function cantidadContada() {
    const tipo = tipoConteo.value;
    const unidades = num(camposConteo.querySelector('.cantidad1')?.value);
    const paquetes = num(camposConteo.querySelector('.cantidad')?.value);
    if (tipo === '1') return unidades;
    if (tipo === '2') return redondear(paquetes * unidades);
    return 0;
}

function confirmarConteo() {
    if (!productoConteo) return;
    if (tipoConteo.value !== '1' && tipoConteo.value !== '2') {
        Swal.fire({ title: 'Selecciona unidades o paquetes', icon: 'warning' });
        return;
    }
    const cantidad = cantidadContada();
    if (cantidad <= 0) {
        Swal.fire({ title: 'Escribe una cantidad mayor que cero', icon: 'warning' });
        return;
    }
    incorporar(productoConteo, cantidad);
    cerrarConteo();
    filtro_inv.focus();
}

function incorporar(base, cantidad) {
    const ya = lista.find(p => mismaFila(p, base));
    if (ya) {
        ya.cantidad_disponible = redondear(num(ya.cantidad_disponible) + cantidad);
    } else {
        lista.push({
            ...base,
            Id: base.producto_id ?? base.Id ?? base.empresa_producto_id ?? base.id,
            producto_id: base.producto_id ?? base.Id ?? base.empresa_producto_id ?? base.id,
            cantidad_disponible: cantidad
        });
    }
    lista_filtro = lista;
    pintarTabla();
}

function abrirBusquedaProductos(texto) {
    filtro_inv.value = '';
    limpiarMenu(menuInv);
    cerrarConteo();
    buscarProducto.value = texto || '';
    limpiarMenu(menuProductos);
    catalogoItems = [];
    modalProductos.style.display = 'block';
    buscarProducto.focus();
    if (String(texto || '').trim().length >= 2) {
        programarCatalogo(texto);
    }
}

function cerrarProductos() {
    modalProductos.style.display = 'none';
    buscarProducto.value = '';
    limpiarMenu(menuProductos);
    catalogoItems = [];
}

function programarCatalogo(texto) {
    clearTimeout(catalogoTimer);
    const q = String(texto || '').trim();
    limpiarMenu(menuProductos);
    if (q.length < 2) return;
    catalogoTimer = setTimeout(() => buscarCatalogo(q), 280);
}

async function buscarCatalogo(q) {
    const items = await cargar('producto/catalogo?q=' + encodeURIComponent(q), 'productos');
    catalogoItems = Array.isArray(items) ? items : [];
    limpiarMenu(menuProductos);
    if (catalogoItems.length === 0) {
        const vacio = document.createElement('menuitem');
        vacio.textContent = 'Sin resultados';
        menuProductos.appendChild(vacio);
        return;
    }
    catalogoItems.forEach((item, indice) => {
        const opcion = document.createElement('menuitem');
        opcion.dataset.indice = String(indice);
        opcion.textContent = `${item.codigo} — ${item.descripcion}`;
        opcion.addEventListener('mousedown', (e) => {
            e.preventDefault();
            elegirCatalogo(item);
        });
        menuProductos.appendChild(opcion);
    });
}

function elegirCatalogo(item) {
    const enInventario = inventarioDb.find(op => String(op.codigo || '') === String(item.codigo || ''));
    cerrarProductos();
    if (enInventario) {
        abrirConteo(enInventario);
        return;
    }
    abrirConteo({
        id: item.Id,
        Id: item.Id,
        producto_id: item.Id,
        codigo: item.codigo,
        descripcion: item.descripcion,
        cantidad_comprada: 0,
        cantidad_vendida: 0,
        cantidad_disponible: 0,
        fiado: 0,
        comprado: 0,
        ultima_compra: null,
        ultima_venta: null,
        precio_compra: 0,
        precio: 0,
        mercancia: 0
    });
}

async function insertar(fecha){
    const form = new FormData();
    form.append('capital', mercancia.toFixed(2));
    form.append('vendido', num(ventas.total).toFixed(2));
    form.append('ganancia', ganancia.toFixed(2));
    form.append('gastado', num(gasto_externo).toFixed(2));
    form.append('fiado', num(deudas).toFixed(2));
    form.append('comprado', comprado.toFixed(2));
    form.append('dinero', dinero.value === '' ? dineroCargado : dinero.value);
    form.append('pagado', num(pagos).toFixed(2));
    form.append('perdida', num(perdidas).toFixed(2));
    form.append('fecha', fecha);

    try {
        const consulta = await apiFetch('historial_inventario',{
            method: 'POST',
            body: form
        });
        const resultado = await consulta.json();
        return resultado;
    } catch (error) {
        console.log(error);
    }
}

async function insertar_inv(Id){
    const newLista = [];
    lista_filtro.forEach(producto => {
        newLista.push({
            inventario_id: Id,
            producto_id: producto.producto_id ?? producto.Id ?? producto.id ?? producto.empresa_producto_id,
            comprado: producto.comprado ?? 0,
            vendido: producto.cantidad_vendida ?? 0,
            disponible: producto.cantidad_disponible,
            fiado: producto.fiado ?? 0
        });
    });
    try {
        const consulta = await apiFetch('historial_inventario_prod',{
            headers: {
                'Content-Type': 'application/json'
            },
            method: 'POST',
            body: JSON.stringify(newLista)
        });
        const resultado = await consulta.json();
        return resultado;
    } catch (error) {
        console.log(error);
    }
}
