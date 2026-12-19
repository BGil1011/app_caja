const year = document.getElementById('year');
const month = document.getElementById('month');
const day = document.getElementById('day');
const fecha_desde = document.getElementById('fecha_desde');
const fecha_hasta = document.getElementById('fecha_hasta');
const btn_filtrar_rango = document.getElementById('btn_filtrar_rango');
const btn_hoy = document.getElementById('btn_hoy');
const tabla = document.querySelector('#tbody');
const totalv = document.getElementById('totalv');
const totalg = document.getElementById('totalg');
const totalc = document.getElementById('totalc');
const detalle_tbody = document.getElementById('detalle_tbody');
const detalle_total = document.getElementById('detalle_totalv');
const detalle_capital = document.getElementById('detalle_totalc');
const detalle_ganancia = document.getElementById('detalle_totalg');
let ventas = [];
let venta_productos = [];
const info = {
    total: 0,
    capital: 0,
    ganancia: 0
};
let tipos_pagos = [];
let t_ganancia = 0;
let t_capital = 0;
let t_venta = 0;
let modal;
let bisiesto = false;
let filtroModo = 'hoy';

function hoyLocalISO() {
    return fecha_hora().split(' ')[0];
}

function partesHoy() {
    const [y, m, d] = hoyLocalISO().split('-');
    return { y, m, d };
}



function construirQueryVentas() {
    if (filtroModo === 'rango') {
        const desde = fecha_desde?.value || '';
        const hasta = fecha_hasta?.value || '';
        const params = new URLSearchParams();
        if (desde) {
            params.set('desde', desde);
        }
        if (hasta) {
            params.set('hasta', hasta);
        }
        if ([...params.keys()].length === 0) {
            params.set('fecha', hoyLocalISO());
        }
        return `venta?${params.toString()}`;
    }

    const y = year?.value || '';
    const m = month?.value || '';
    const d = day?.value || '';

    if (y && m && d) {
        return `venta?fecha=${y}-${m}-${d}`;
    }
    if (y && m) {
        return `venta?fecha=${y}-${m}`;
    }
    if (y) {
        return `venta?fecha=${y}`;
    }

    return `venta?fecha=${hoyLocalISO()}`;
}

async function inicio() {
    Swal.showLoading();
    const hoy = partesHoy();

    for (let i = 1; i <= 12; i++) {
        const mes = document.createElement('option');
        const val = i < 10 ? '0' + i : String(i);
        mes.textContent = val;
        mes.value = val;
        month.appendChild(mes);
    }

    const fecha = new Date();
    for (let i = fecha.getFullYear(); i >= 1950; i--) {
        const y = document.createElement('option');
        y.textContent = String(i);
        y.value = String(i);
        year.appendChild(y);
    }

    year.value = hoy.y;
    month.value = hoy.m;
    poblarDias(hoy.m, parseInt(hoy.y, 10));
    day.value = hoy.d;

    if (fecha_desde) {
        fecha_desde.value = hoyLocalISO();
    }
    if (fecha_hasta) {
        fecha_hasta.value = hoyLocalISO();
    }

    year.addEventListener('change', () => {
        filtroModo = 'ymd';
        month.value = '';
        day.value = '';
        limpiar_dias();
        if (!year.value) {
            return;
        }
        bisiesto = esBisiesto(parseInt(year.value, 10));
        cargar_ventas();
    });

    month.addEventListener('change', () => {
        if (!month.value) {
            return;
        }
        filtroModo = 'ymd';
        if (!year.value) {
            year.value = hoy.y;
        }
        bisiesto = esBisiesto(parseInt(year.value, 10));
        limpiar_dias();
        poblarDias(month.value, parseInt(year.value, 10));
        day.value = '';
        cargar_ventas();
    });

    day.addEventListener('change', () => {
        if (!day.value) {
            return;
        }
        filtroModo = 'ymd';
        if (!year.value) {
            year.value = hoy.y;
        }
        if (!month.value) {
            month.value = hoy.m;
            limpiar_dias();
            poblarDias(month.value, parseInt(year.value, 10));
        }
        cargar_ventas();
    });

    btn_filtrar_rango?.addEventListener('click', () => {
        filtroModo = 'rango';
        cargar_ventas();
    });

    btn_hoy?.addEventListener('click', () => {
        filtroModo = 'hoy';
        const p = partesHoy();
        year.value = p.y;
        month.value = p.m;
        limpiar_dias();
        poblarDias(p.m, parseInt(p.y, 10));
        day.value = p.d;
        if (fecha_desde) {
            fecha_desde.value = hoyLocalISO();
        }
        if (fecha_hasta) {
            fecha_hasta.value = hoyLocalISO();
        }
        cargar_ventas();
    });

    await cargar_ventas();
}

function esBisiesto(y) {
    return y % 400 === 0 || (y % 4 === 0 && y % 100 !== 0);
}

function diasEnMes(mes, anio) {
    const m = parseInt(mes, 10);
    if ([1, 3, 5, 7, 8, 10, 12].includes(m)) {
        return 31;
    }
    if (m === 2) {
        return esBisiesto(anio) ? 29 : 28;
    }
    return 30;
}

function poblarDias(mes, anio) {
    const total = diasEnMes(mes, anio);
    for (let i = 1; i <= total; i++) {
        const dia = document.createElement('option');
        const val = i < 10 ? '0' + i : String(i);
        dia.textContent = val;
        dia.value = val;
        day.appendChild(dia);
    }
}

function limpiar_dias() {
    while (day.children.length > 1) {
        day.lastChild.remove();
    }
}

async function cargar_ventas() {
    Swal.showLoading();
    const query = construirQueryVentas();
    tipos_pagos = await cargar('venta/tipo_pago', 'tipo_venta');
    const lista = await cargar(query, 'ventas');
    ventas = lista;
    mostrar_ventas();
    modal = new Modal();
}

function mostrar_ventas() {
    t_ganancia = 0;
    t_capital = 0;
    t_venta = 0;
    while (tabla.firstElementChild) {
        tabla.firstElementChild.remove();
    }
    ventas.forEach((venta) => {
        const tipo_pago_index= Object.values(tipos_pagos).indexOf(venta.tipo_pago)
        t_venta += parseFloat(venta.total);
        t_capital += parseFloat(venta.capital);
        const tr = document.createElement('tr');
        const tdFecha = document.createElement('td');
        const capital = document.createElement('td');
        const ganancia = document.createElement('td');
        const total = document.createElement('td');
        const tipo_pago = document.createElement('td');
        const td = document.createElement('td');
        const link_btn = document.createElement('button');
        link_btn.type = 'button';
        link_btn.classList.add('btn', 'btn-info', 'agregar');
        link_btn.id = `No_${venta.id}`;
        link_btn.addEventListener( 'click',async () => {
            Swal.showLoading();
            await mostrar_info(venta.id, venta.fecha, venta.tipo_pago);
            modal = new Modal();
            Swal.close();
            modal.mostrar_modal();
        });
        link_btn.textContent = 'Detalles';
        tdFecha.textContent = venta.fecha;
        capital.textContent = parseFloat(venta.capital).toFixed(2);
        ganancia.textContent = parseFloat(venta.total - venta.capital).toFixed(2);
        total.textContent = parseFloat(venta.total).toFixed(2);
        tipo_pago.textContent = Object.keys(tipos_pagos)[tipo_pago_index]
        
        td.appendChild(link_btn);
        tr.appendChild(tdFecha);
        tr.appendChild(capital);
        tr.appendChild(ganancia);
        tr.appendChild(total);
        tr.appendChild(tipo_pago);
        tr.appendChild(td);
        tabla.appendChild(tr);
    });
    t_ganancia = parseFloat(t_venta - t_capital);
    totalv.textContent = formato_precio(t_venta.toFixed(2));
    totalc.textContent = formato_precio(t_capital.toFixed(2));
    totalg.textContent = formato_precio(t_ganancia.toFixed(2));
    setTimeout(() => {
        Swal.close();
    }, 300);
}

async function mostrar_info(id, fecha) {
    venta_productos = await cargar(`venta_producto/${id}`, 'Venta Producto');
    document.getElementById('No_venta').textContent = 'NO.: ' + id;
    document.getElementById('fecha_venta').textContent = 'Fecha: ' + fecha;
    info.capital = 0;
    info.ganancia = 0;
    info.total = 0;
    while (detalle_tbody.firstChild) {
        detalle_tbody.firstChild.remove();
    }
    if (!Array.isArray(venta_productos)) {
        venta_productos = [];
    }
    venta_productos.forEach((venta) => {
        const tr = document.createElement('tr');
        const descripcion = document.createElement('td');
        const cantidad = document.createElement('td');
        const total = document.createElement('td');
        const capital = document.createElement('td');
        const ganancia = document.createElement('td');
        descripcion.textContent = venta.descripcion;
        cantidad.textContent = venta.cantidad;
        total.textContent = parseFloat(venta.total).toFixed(2);
        capital.textContent = parseFloat(venta.capital).toFixed(2);
        ganancia.textContent = parseFloat(venta.total - venta.capital).toFixed(2);
        tr.appendChild(descripcion);
        tr.appendChild(cantidad);
        tr.appendChild(total);
        tr.appendChild(capital);
        tr.appendChild(ganancia);
        detalle_tbody.appendChild(tr);
        info.capital += parseFloat(venta.capital);
        info.total += parseFloat(venta.total);
        info.ganancia += venta.total - venta.capital;
    });
    detalle_total.textContent = info.total.toFixed(2);
    detalle_capital.textContent = info.capital.toFixed(2);
    detalle_ganancia.textContent = parseFloat(info.ganancia).toFixed(2);
}
