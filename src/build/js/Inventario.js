// document.addEventListener('DOMContentLoaded',()=>{
//     try{
//         inicio();
//     }catch(er){
//         console.log(er);
//     }   
// });
let lista = [];
let lista_filtro = [];
const ventas = {
    total: 0,
    capital: 0
};

let mercancia = 0,fiado = 0, otros_ingresos = 0, dinero = 0 , gasto_externo = 0, perdidas = 0,capital=0,re_inversion=0,pagos = 0,deudas = 0;
const tabla = document.querySelector('#tbody');
async function inicio(){
    Swal.showLoading();
    const fecha = fecha_hora();
    const resp = await cargar(`inventario/${fecha}`,'inventario');
    lista = resp['lista'];
    dinero = resp['dinero'];
    lista_filtro = lista;
    let ventas_arr =resp['ventas'] 
    ventas.total = ventas_arr.total??0.00;
    ventas.capital = ventas_arr.capital??0.00;
    fiado = resp['fiado'];
    otros_ingresos = resp['otros ingresos']??0.00;
    gasto_externo = resp['gastos externos']??0.00;
    perdidas = resp['perdidas']??0.00;
    pagos = resp['pagos']??0.00;
    deudas = resp['deudas']??0.00;
    mostrar_inventario(lista);
    // setInterval(async ()=>{
    //     const fecha = fecha_hora();
    //     const resp = await cargar(`inventario/${fecha}`,'inventario');
    //     lista = resp['lista'];
    //     dinero = resp['dinero'];
    //     lista_filtro = lista;
    //     let ventas_arr =resp['ventas'] 
    //     ventas.total = ventas_arr.total;
    //     ventas.capital = ventas_arr.capital;
    //     fiado = resp['fiado'];
    //     otros_ingresos = resp['otros ingresos']??0.00;
    //     gasto_externo = resp['gastos externos']??0.00;
    //     perdidas = resp['perdidas']??0.00;
    //     mostrar_inventario(lista);  
    // },40000);
    document.getElementById("filtro").value ="";
    document.getElementById("filtro").addEventListener("input",(e)=>{
        lista_filtro = lista.filter(op=> op.descripcion.toLowerCase().includes(e.target.value.toLowerCase()) || op.codigo == e.target.value.toLowerCase())
        if(e.target.value == "") lista_filtro = lista;
        mostrar_copia(); 
    });
}
function mostrar_inventario() {
    while(tabla.firstChild){
        tabla.firstChild.remove();
    }
    re_inversion = 0;
    mercancia = 0;
    for(let i = 0;i<lista.length;i++){
        const el= lista[i];
        const tr = document.createElement('tr');
        const producto = document.createElement('td');
        const cant_comp = document.createElement('td');
        const cant_ven = document.createElement('td');
        const fiado = document.createElement('td');
        const disponible = document.createElement('td');
        disponible.value = disponible.textContent==''? el.cantidad_disponible:0;
        const l_comp = document.createElement('td');
        const l_ven = document.createElement('td');
        producto.textContent = el.descripcion;
        cant_comp.textContent = el.cantidad_comprada;
        cant_ven.textContent = el.cantidad_vendida-el.fiado;
        fiado.textContent = el.fiado;
        disponible.textContent = el.cantidad_disponible??0.00;
        l_comp.textContent = el.ultima_compra?? '-';
        l_ven.textContent = el.ultima_venta?? '-';
        re_inversion += parseFloat(el.comprado??0.00)
        mercancia += parseFloat(el.mercancia??0.00);
        tr.appendChild(producto);
        tr.appendChild(cant_comp);
        tr.appendChild(cant_ven);
        tr.appendChild(fiado);
        tr.appendChild(disponible);
        tr.appendChild(l_comp);
        tr.appendChild(l_ven);
        tabla.appendChild(tr);
    };
    document.querySelector('.capital_inv').textContent = formato_precio(parseFloat(mercancia??'0.00').toFixed(2));
    document.querySelector('.ventas_inv').textContent = formato_precio(parseFloat(ventas.total??'0.00').toFixed(2));
    document.querySelector('.ganancia_inv').textContent = formato_precio(parseFloat(ventas.total-ventas.capital).toFixed(2));
    document.querySelector('.fiado_inv').textContent = formato_precio(parseFloat(fiado??'0.00').toFixed(2));
    document.querySelector('.dinero').textContent = formato_precio(parseFloat(dinero??'0.00').toFixed(2));
    document.querySelector('.otros_ingresos').textContent = formato_precio(parseFloat(otros_ingresos??'0.00').toFixed(2));
    document.querySelector('.perdidas').textContent = formato_precio(parseFloat(perdidas??'0.00').toFixed(2));
    document.querySelector('.gastos_externo').textContent = formato_precio(parseFloat(gasto_externo??'0.00').toFixed(2));
    document.querySelector('.re_inversion').textContent = formato_precio(parseFloat(re_inversion??'0.00').toFixed(2))
    document.querySelector('.pagado').textContent = formato_precio(parseFloat(pagos??'0.00').toFixed(2));
    document.querySelector('.deudas_inv').textContent = formato_precio(parseFloat(deudas??'0.00').toFixed(2));
    Swal.close();
}

function mostrar_copia() {
    while(tabla.firstChild){
        tabla.firstChild.remove();
    }
    for(let i = 0;i<lista_filtro.length;i++){
        const el= lista_filtro[i];
        const tr = document.createElement('tr');
        const producto = document.createElement('td');
        const cant_comp = document.createElement('td');
        const cant_ven = document.createElement('td');
        const fiado = document.createElement('td');
        const disponible = document.createElement('td');
        disponible.value = disponible.textContent==''? el.cantidad_disponible:0;
        const l_comp = document.createElement('td');
        const l_ven = document.createElement('td');
        producto.textContent = el.descripcion;
        cant_comp.textContent = el.cantidad_comprada;
        cant_ven.textContent = el.cantidad_vendida-el.fiado;
        fiado.textContent = el.fiado;
        disponible.textContent = el.cantidad_disponible;
        l_comp.textContent = el.ultima_compra?? '-';
        l_ven.textContent = el.ultima_venta?? '-';
        tr.appendChild(producto);
        tr.appendChild(cant_comp);
        tr.appendChild(cant_ven);
        tr.appendChild(fiado);
        tr.appendChild(disponible);
        tr.appendChild(l_comp);
        tr.appendChild(l_ven);
        tabla.appendChild(tr);
    };
 
    Swal.close();
}
