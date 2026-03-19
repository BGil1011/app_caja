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
    ident.textContent = historial_cliente.cedula.substring(1,historial_cliente.cedula.length-1);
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
        const tr = document.createElement('tr');
        const producto = document.createElement('td');
        producto.textContent = deuda.descripcion;
        const cantidad = document.createElement('td');
        cantidad.textContent = deuda.cantidad;
        const precio_producto = document.createElement('td');
        precio_producto.textContent = deuda.total;
        const total_precio = document.createElement('td');
        total_precio.textContent = (parseFloat(deuda.total)/parseFloat(deuda.cantidad)).toFixed(2);
        const fecha = document.createElement('td');
        fecha.textContent = deuda.fecha??'-';
        
        tr.appendChild(producto);
        tr.appendChild(cantidad);
        tr.appendChild(precio_producto);
        tr.appendChild(total_precio);
        tr.appendChild(fecha)
        tabla.appendChild(tr);
    }
 }