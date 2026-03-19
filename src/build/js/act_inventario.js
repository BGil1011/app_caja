'Use strict'
// document.addEventListener('DOMContentLoaded',()=>{
//     inicio();
// });
let lista = [];
let lista_filtro = [];
 
const ventas = {
    total: 0,
    capital: 0
};
let mercancia = 0,deudas = 0, otros_ingresos = 0, 
gasto_externo = 0, perdidas = 0,re_inversion=0,
ganancia = 0, pagos = 0,comprado = 0;
const tabla = document.querySelector('#tbody');
const dinero = document.querySelector('#dinero');
const actualizar_inv = document.getElementById('actualizar');
const filtro_inv = document.getElementById("filtro"); 
async function inicio(){
    Swal.showLoading();
    dinero.value = '';
    dinero.min = 0;
    const fecha = fecha_hora();
    const resp = await cargar(`inventario/${fecha}`,'inventario');
    lista = resp['lista'];
    dinero.placeholder = resp['dinero'];
    lista_filtro = lista;
    let ventas_arr =resp['ventas'] 
    ventas.total = ventas_arr.total??0.00;
    ventas.capital = ventas_arr.capital??0.00;
    deudas = resp['deudas']??0.00;
    otros_ingresos = resp['otros ingresos']??0.00;
    gasto_externo = resp['gastos externos']??0.00;
    perdidas = resp['perdidas']??0.00;
    pagos = resp['pagos']??0.00;
    mostrar_inventario();
    actualizar_inv.addEventListener('click',async ()=>{
        confirmar();
        if(!document.querySelector('.error')){
            const fecha = fecha_hora(); 
            Swal.showLoading();
            const result = await insertar(fecha);
            if( result.resultado == true && result.Id ){ 
                lista_filtro = lista.filter(e=>(e.ultima_compra != null ||  e.ultima_venta != null) || parseFloat(e.cantidad_disponible) > 0 || e.comprado>0)
                await insertar_inv(result.Id);
                dinero.value = '';
                Swal.close();
                Swal.fire({
                    title: 'Resultado',
                    html: '<h3 style="color:black;">Inventario actualizado</h3>',
                    icon: 'success'
                });
                lista_filtro = lista;
                filtro_inv.value = '';
                window.location = "/src/admin/inventario.php";
                mostrar_copia();
            }
        }
    });
    filtro_inv.value ="";
    filtro_inv.addEventListener('keypress',(e)=>{
        if(e.key === 'Enter'){
            lista_filtro = lista.filter(op=> op.descripcion.toLowerCase().includes(e.target.value.toLowerCase()) || op.codigo == e.target.value.toLowerCase())
            if(e.target.value == "") lista_filtro = lista;
            mostrar_copia();
            filtro_inv.value = ''
        }
    });
    filtro_inv.addEventListener("input",(e)=>{
        lista_filtro = lista.filter(op=> op.descripcion.toLowerCase().includes(e.target.value.toLowerCase()) || op.codigo == e.target.value.toLowerCase())
        if(e.target.value == "") lista_filtro = lista;
        mostrar_copia(); 
    });
}
function mostrar_inventario() {
    mercancia = 0;
    re_inversion = 0;
    fiado = 0;
    for(let i = 0; i<lista.length;i++){
        const el = lista[i];
        const tr = document.createElement('tr');
        const producto = document.createElement('td');
        const cant_comp = document.createElement('td');
        const cant_ven = document.createElement('td');
        const cant_fiado = document.createElement('td');
        const disponible = document.createElement('td');
        const cdisponible = document.createElement('input');
        cdisponible.classList.add('disp');
        cdisponible.type = 'number';
        cdisponible.min = 0;
        cdisponible.value = cdisponible.value==''? el.cantidad_disponible:cdisponible.value;
        cdisponible.id = el.Id;
        cdisponible.style.width = '50%';
        cdisponible.addEventListener('change',(e)=>{
           const r = lista.findIndex(t=>t.Id == e.target.id);
           lista[r].cantidad_disponible = e.target.value;
        });
        disponible.appendChild(cdisponible);
        const l_comp = document.createElement('td');
        const l_ven = document.createElement('td');
        producto.textContent = el.descripcion;
        cant_comp.textContent = el.cantidad_comprada;
        cant_ven.textContent = el.cantidad_vendida;
        cant_fiado.textContent = el.fiado;
        l_comp.textContent = el.ultima_compra?? '-';
        l_ven.textContent = el.ultima_venta?? '-';
        mercancia += parseFloat(el.mercancia??'0.00');
        re_inversion += parseFloat(el.comprado??'0.00')
        fiado += parseFloat(el.fiado??'0.00');
        comprado += parseFloat(el.comprado??'0.00')
        tr.appendChild(producto);
        tr.appendChild(cant_comp);
        tr.appendChild(cant_ven);
        tr.appendChild(cant_fiado);
        tr.appendChild(disponible);
        tr.appendChild(l_comp);
        tr.appendChild(l_ven);
        tabla.appendChild(tr);
    };
    document.querySelector('.capital_inv').textContent = formato_precio(parseFloat(mercancia??'0.00').toFixed(2));
    document.querySelector('.ventas_inv').textContent = formato_precio(parseFloat(ventas.total??'0.00').toFixed(2));
    document.querySelector('.ganancia_inv').textContent = formato_precio(parseFloat(ventas.total-ventas.capital).toFixed(2));
    document.querySelector('.fiado_inv').textContent = formato_precio(parseFloat(deudas??'0.00').toFixed(2));
    document.querySelector('.otros_ingresos').textContent = formato_precio(parseFloat(otros_ingresos??'0.00').toFixed(2));
    document.querySelector('.perdidas').textContent = formato_precio(parseFloat(perdidas??'0.00').toFixed(2));
    document.querySelector('.gastos_externo').textContent = formato_precio(parseFloat(gasto_externo??'0.00').toFixed(2));
    document.querySelector('.re_inversion').textContent = formato_precio(parseFloat(re_inversion??'0.00').toFixed(2))
    
    Swal.close();
}

function mostrar_copia(){
    while(tabla.firstChild){
        tabla.firstChild.remove();
    }
    for(let i = 0; i<lista_filtro.length;i++){
        const el = lista_filtro[i];
        const tr = document.createElement('tr');
        const producto = document.createElement('td');
        const cant_comp = document.createElement('td');
        const cant_ven = document.createElement('td');
        const cant_fiado = document.createElement('td');
        const disponible = document.createElement('td');
        const cdisponible = document.createElement('input');
        cdisponible.classList.add('disp');
        cdisponible.type = 'number';
        cdisponible.min = 0;
        cdisponible.value = cdisponible.value==''? el.cantidad_disponible:cdisponible.value;
        cdisponible.id = el.Id;
        cdisponible.style.width = '50%';
        cdisponible.addEventListener('change',(e)=>{
           const r = lista.findIndex(t=>t.Id == e.target.id);
           lista[r].cantidad_disponible = e.target.value;
        });
        disponible.appendChild(cdisponible);
        const l_comp = document.createElement('td');
        const l_ven = document.createElement('td');
        producto.textContent = el.descripcion;
        cant_comp.textContent = el.cantidad_comprada;
        cant_ven.textContent = el.cantidad_vendida;
        cant_fiado.textContent = el.fiado;
        l_comp.textContent = el.ultima_compra?? '-';
        l_ven.textContent = el.ultima_venta?? '-';
        tr.appendChild(producto);
        tr.appendChild(cant_comp);
        tr.appendChild(cant_ven);
        tr.appendChild(cant_fiado);
        tr.appendChild(disponible);
        tr.appendChild(l_comp);
        tr.appendChild(l_ven);
        tabla.appendChild(tr);
    }
}

async function insertar(fecha){
    const form = new FormData();
    form.append('capital', mercancia.toFixed(2));
    form.append('vendido', ventas.total.toFixed(2));
    form.append('ganancia',ganancia.toFixed(2) );
    form.append('gastado', gasto_externo.toFixed(2));
    form.append('fiado',deudas.toFixed(2) );
    form.append('comprado',comprado.toFixed(2) );
    form.append('dinero',dinero.value);
    form.append('pagado',pagos.toFixed(2) );
    form.append('perdida',perdidas.toFixed(2) );
    form.append('fecha',fecha);

    try {
        const url = `http://${window.location.host}/database.php/historial_inventario`;
        const consulta = await fetch(url,{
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
    // const form = new FormData();
    // form.append('inventario_id',Id);
    // form.append('producto_id', obj.Id);
    // form.append('comprado',obj.comprado);
    // form.append('vendido',obj.cantidad_vendida);
    // form.append('disponible', obj.cantidad_disponible);
    // form.append('fiado', obj.fiado);
    const newLista = [];
    lista_filtro.forEach(producto => {
        newLista.push({
            inventario_id: Id,
            producto_id:producto.Id,
            comprado:producto.comprado,
            vendido:producto.cantidad_vendida,
            disponible:producto.cantidad_disponible, 
            fiado:producto.fiado
        });

    });
    try {
        const url = `http://${window.location.host}/database.php/historial_inventario_prod`;
        const consulta = await fetch(url,{
            headers: {
                'Conten-Type':'application/json'
            },
            method: 'POST',
            body: JSON.stringify(newLista)
        });
        const resultado = await consulta.json()
        return resultado;
    } catch (error) {
        console.log(error);
    }
}
