const TIPOS_PAGO_LABEL = {
    1: 'Efectivo',
    2: 'Transferencia',
    3: 'Tarjeta',
    4: 'Fiado / cuenta cliente',
};

function getQueryParam(name) {
    return new URLSearchParams(window.location.search).get(name);
}

function getUsuarioActivoLabel() {
    const s = window.__SESSION || {};
    const nombre = [s.nombre, s.apellido].filter(Boolean).join(' ').trim();
    if (nombre) {
        return nombre;
    }
    if (s.alias) {
        return s.alias;
    }
    return 'Usuario';
}

function getEmpresaNombreRecibo() {
    try {
        const n = sessionStorage.getItem('empresa_activa_nombre');
        if (n) {
            return n;
        }
    } catch {
        /* ignore */
    }
    return window.__SESSION?.empresa_nombre || 'Empresa';
}

async function inicio() {
    const ventaId = getQueryParam('venta') || getQueryParam('id');
    const fecha = getQueryParam('fecha') || '';
    const tipo = getQueryParam('tipo');
    const recibido = getQueryParam('recibido');
    const devuelta = getQueryParam('devuelta');

    if (!ventaId) {
        document.body.innerHTML = '<p class="p-3">Venta no indicada.</p>';
        return;
    }

    document.getElementById('recibo-empresa').textContent = decodeURIComponent(getQueryParam('empresa') || '') || getEmpresaNombreRecibo();
    document.getElementById('recibo-numero').textContent = ventaId;
    document.getElementById('recibo-fecha').textContent = fecha ? `Fecha: ${decodeURIComponent(fecha)}` : '';
    const tipoLabel = decodeURIComponent(getQueryParam('tipo_label') || '') || TIPOS_PAGO_LABEL[parseInt(tipo, 10)] || '';
    if (tipoLabel) {
        document.getElementById('recibo-tipo-pago').textContent = `Pago: ${tipoLabel}`;
    }

    const usuario = getQueryParam('usuario');
    const elUsuario = document.getElementById('recibo-usuario');
    if (elUsuario && usuario) {
        elUsuario.textContent = `Atendido por: ${decodeURIComponent(usuario)}`;
    } else if (elUsuario) {
        elUsuario.textContent = `Atendido por: ${getUsuarioActivoLabel()}`;
    }

    const encfTipo = getQueryParam('encf_tipo');
    if (encfTipo) {
        document.getElementById('recibo-encf-tipo').textContent = decodeURIComponent(encfTipo);
        document.getElementById('recibo-encf-numero').textContent = decodeURIComponent(getQueryParam('encf_numero') || 'Pendiente');
        document.getElementById('recibo-encf-estado').textContent = decodeURIComponent(getQueryParam('encf_estado') || 'Por emitir');
        document.getElementById('recibo-encf-nota').textContent = decodeURIComponent(getQueryParam('encf_nota') || '');
    } else {
        const consumidor = !getQueryParam('cliente_nombre');
        document.getElementById('recibo-encf-tipo').textContent = consumidor ? 'E32 · Consumidor final' : 'E31 · Credito fiscal';
        document.getElementById('recibo-encf-numero').textContent = 'Pendiente';
        document.getElementById('recibo-encf-estado').textContent = 'Por emitir (integracion DGII)';
        document.getElementById('recibo-encf-nota').textContent = 'El e-NCF se generara al conectar la facturacion electronica.';
    }

    const clienteNom = getQueryParam('cliente_nombre');
    if (clienteNom) {
        const el = document.getElementById('recibo-cliente');
        el.classList.remove('d-none');
        el.textContent = `Cliente: ${decodeURIComponent(clienteNom)}`;
    }

    if (recibido !== null && recibido !== '') {
        document.getElementById('recibo-recibido').textContent = formato_precio(parseFloat(recibido).toFixed(2));
    }
    if (devuelta !== null && devuelta !== '') {
        document.getElementById('recibo-devuelta').textContent = formato_precio(parseFloat(devuelta).toFixed(2));
    }

    const lineas = await cargar(`venta_producto/${ventaId}`, 'detalle venta');
    const tbody = document.getElementById('recibo-tbody');
    let total = 0;

    (Array.isArray(lineas) ? lineas : []).forEach((row) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${row.descripcion ?? '—'}</td>
            <td class="text-end">${row.cantidad ?? '—'}</td>
            <td class="text-end">${formato_precio(parseFloat(row.total || 0).toFixed(2))}</td>
        `;
        tbody.appendChild(tr);
        total += parseFloat(row.total || 0);
    });

    document.getElementById('recibo-total').textContent = formato_precio(total.toFixed(2));

    document.getElementById('recibo-cerrar')?.addEventListener('click', () => window.close());
    document.getElementById('recibo-imprimir')?.addEventListener('click', () => window.print());
}