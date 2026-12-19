//  document.addEventListener('DOMContentLoaded',()=>{
//     inicio();
//  });

 let historial_cliente;

 async function inicio() {
    historial_cliente = await cargar(`cliente/${window.location.search.replace('?','').split('=')[1]}`, 'Cliente');
    
    mostrar_cliente();
    mostrar_pagos();
    mostrar_deudas();
 }

 function mostrar_cliente(){
    const nombre = document.querySelector('.nombre');
    const ident = document.querySelector('.ident');
    const deuda = document.querySelector('.deuda');
    nombre.textContent = historial_cliente.nombre;
    ident.textContent = historial_cliente.cedula;
    deuda.textContent = formato_precio(historial_cliente.deuda)
 }

 function mostrar_pagos() {
    const tabla = document.querySelector('.pagos');
    for (let i = 0; i < historial_cliente.pagos.length; i++) {
        const pago = historial_cliente.pagos[i];
        const tr = document.createElement('tr');
        const pagado = document.createElement('td');
        pagado.textContent = pago.pagado;
        const resta = document.createElement('td');
        resta.textContent = pago.resta;
        const fecha = document.createElement('td');
        fecha.textContent = pago.fecha??'-';
        
        tr.appendChild(pagado);
        tr.appendChild(resta);
        tr.appendChild(fecha);
        tabla.appendChild(tr);
    }
 }

 function  mostrar_deudas(){
    const tabla = document.querySelector('.deudas');
    for (let i = 0; i < historial_cliente.deudas.length; i++) {  
      const deuda = historial_cliente.deudas[i];
      console.table(deuda);
        const tr = document.createElement('tr');
        const venta = document.createElement('td');
        venta.textContent = deuda.venta;
        const total = document.createElement('td');
        total.textContent = deuda.total;
        const fecha = document.createElement('td');
        fecha.textContent = deuda.fecha??'-';
        const tdAccion = document.createElement('td');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn btn-sm btn-info';
        btn.textContent = 'Ver mas';
        btn.addEventListener('click', () => verDetalleDeuda(deuda));
        tdAccion.appendChild(btn);
        
        tr.appendChild(venta);
        tr.appendChild(total);
        tr.appendChild(fecha);
        tr.appendChild(tdAccion);
        tabla.appendChild(tr);
    }
 }
 async function verDetalleDeuda(deuda) {
    Swal.showLoading();
    let lineas = await cargar(`venta_producto/${deuda.venta}`, 'detalle deuda');
    if (!Array.isArray(lineas)) {
        lineas = [];
    }
    Swal.fire({
        title: `Compra #${deuda.venta}`,
        html: `<p class="text-muted small mb-2">Fact.: ${deuda.venta} <br> Fecha: ${deuda.fecha}</p>${tablaDetalleDeudaHtml(lineas)}`,
        width: '52rem',
        confirmButtonText: 'Cerrar',
    });
}
function escapeHtmlDeuda(text) {
    return String(text ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}
function tablaDetalleDeudaHtml(lineas) {
    if (!Array.isArray(lineas) || lineas.length === 0) {
        return '<p class="text-muted mb-0">Sin productos en esta compra.</p>';
    }

    let rows = '';
    lineas.forEach((linea) => {
        const cantidad = parseFloat(linea.cantidad ?? 0);
        const precio = parseFloat(linea.total ?? 0);
        const precioUnidad = cantidad > 0 ? precio / cantidad : precio;
        rows += `<tr>
            <td>${escapeHtmlDeuda(linea.descripcion ?? linea.codigo ?? '-')}</td>
            <td class="text-end">${cantidad}</td>
            <td class="text-end">${precio.toFixed(2)}</td>
            <td class="text-end">${precioUnidad.toFixed(2)}</td>
        </tr>`;
    });

    return `<div class="table-responsive compras-detalle-swalt">
        <table class="table table-sm table-bodega table-hover align-middle mb-0">
            <thead><tr>
                <th>Producto</th>
                <th class="text-end">Cant.</th>
                <th class="text-end">Total</th>
                <th class="text-end">P. unit.</th>
            </tr></thead>
            <tbody>${rows}</tbody>
        </table>
    </div>`;
}