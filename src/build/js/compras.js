
// document.addEventListener('DOMContentLoaded',()=>{
//     inicio();
// });
const year = document.querySelector('#year');
const month = document.querySelector('#month');
const day = document.querySelector('#day');
const add = document.querySelector('.add a');
const prod = document.querySelector('.productos');
const busqueda_sup = document.getElementById('suplidor');
const opciones_sup = document.getElementById('opciones');
const total_precios = document.getElementById('total');
const select_imp = document.getElementById("select_tipo_impuesto");
let imp_selected = false;
let imp_ind = 0;
const imp = document.getElementById('impuesto');
const desc = document.getElementById('descuento');
const total_comprado = document.getElementById('total_comprado');
const globales ={
    total: 0,
    impuesto: 0,
    descuento: 0,
    suplidor: 0,
    hasListener: 0,
    total_cantidad: 0,
    impuesto_unidad: 0,
    descuento_unidad: 0,
    conteo_prod:2
}
let compras = [];
let suplidores = [];
let productos = [];
let sup_filtrado =[];
let prod_filtrado =[];
let compra_ent = [];
let modal;
async function inicio() {
    Swal.showLoading();
    modal = new Modal();
    cancel();
    const [suplidor,producto] = await Promise.all([
        cargar(`suplidor`,'suplidores'),cargar(`producto/compra`,'productos')
    ]);
    suplidores = suplidor ;
    productos = producto ; 
    
    
    // setInterval(async ()=>{
    //     productos = await cargar(`producto/compra`,'productos');
    //     suplidores = await cargar(`suplidor`,'suplidores');
    // },30000);
    modal.cancelar.addEventListener('click',()=>cancel())
    modal.span.addEventListener('click',()=>cancel());
    add_fecha();
    select_imp.addEventListener('change',e=>{
        const ipg = document.getElementById('impuesto_global');
        const desg = document.getElementById('descuento_global')
        const ipi = document.querySelectorAll('.individual');
        if(e.target.checked){
            imp_selected = true;
            ipg.style.display = 'none';
            desg.style.display = 'none';
            globales.impuesto = 0;
            globales.descuento = 0;
            ipi.forEach(ip=>{
                ip.style.display = 'flex';
                ip.parentElement.style.justifyContent = 'space-between'; 
                //imp_ind += isNaN(parseFloat(ip.value))?0:parseFloat(ip.value);   
            });
            actualizar_precio((globales.total+imp_ind-globales.descuento))
            return;
        }
        ipi.forEach(ip=>{
            ip.parentElement.style.justifyContent = ''
            ip.style.display = 'none';
            //ip.lastElementChild.value = ''
        });
        globales.impuesto = isNaN(parseFloat(imp.value))? 0:parseFloat(imp.value);
        globales.descuento = isNaN(parseFloat(desc.value))? 0:parseFloat(desc.value);
        actualizar_precio((globales.total+globales.impuesto-globales.descuento))
        imp_selected = false;
        ipg.style.display = '';
        desg.style.display = '';
    });
    add.addEventListener('click',()=>{
        const producto_sig = document.createElement('div');
        producto_sig.classList.add('producto_'+(globales.hasListener+1));
        producto_sig.style.borderBottom = 'black 1px solid'
        producto_sig.innerHTML = `        
        <div style="display:flex; flex-direction:row;justify-content: space-between;">
            <h2 class="conteo_prod"> ${(globales.conteo_prod)} </h2>
            <button  class="btn-close" aria-label="Close eliminar" ></button> 
        </div>
        <label >Producto</label>
        <div>
            <input class="busqueda producto" type="text" placeholder="buscar">
            <menu class="producto opciones" type="context"></menu>
        </div>
        </div>

        <div>
                <label >Fecha de expiracion</label>
                <input class="fecha" type="date" >
        </div>

        <div class="config_imp" style="display: flex; flex-direction:row;">
                <div>
                    <label >Precio</label>
                    <input type="number" class="precio"  min="0" placeholder="precio">
                </div>
                <div class="individual" style="flex-direction:row">
                    <div>
                        <label >Impuesto</label>
                        <input type="number" class="impuesto"  min="0" placeholder="Impuesto" value="0">
                    </div>
                    <div>
                        <label >Descuento</label>
                        <input type="number" class="descuento"  min="0" placeholder="Descuento" value="0">
                    </div>           
                </div>
        </div>
        <div>
                <label>Tipo de conteo</label>
                <select class="conteo">
                        <option value="0" selected disabled>Seleccionar</option>
                        <option value="1">Unidades</option>
                        <option value="2">Paquetes</option>
                </select>
        </div>`
        prod.appendChild(producto_sig);
        actualizar_events();
        const offseetTop = add.offseetTop;
            scroll({
                top: offseetTop ,
                behavior: 'smooth' 
            });
        globales.conteo_prod +=1;
    });
    busqueda_sup.addEventListener('keypress',(e)=>{
        if(e.key === 'Enter'){
            if (e.target.nextElementSibling.firstElementChild) {
                const suplidor = sup_filtrado.find(op=>op.nombre.toLowerCase() === opciones_sup.firstChild.textContent.toLowerCase()) 
                asigna_suplidor(suplidor,e.target.nextElementSibling)   
            }
        }
    });
    busqueda_sup.addEventListener('input',(e)=>{
        borrarOpciones(e.target.nextElementSibling);
        sup_filtrado = suplidores.filter(op => op.nombre.toLowerCase().includes(e.target.value.toLowerCase())); 
        if (sup_filtrado.length >= 1) {
            for(let i = 0;i<sup_filtrado.length;i++){
                const sp= sup_filtrado[i];
                const opcion = document.createElement('MENUITEM');
                opcion.textContent = sp.nombre
                opciones_sup.appendChild(opcion);
                opcion.addEventListener("click",(e)=>{
                    asigna_suplidor(sp,e.target.parentElement);
                });
            }; 
        } 
    });
    busqueda_sup.addEventListener('change',(e)=>{
        sup_filtrado = suplidores.filter(op => op.nombre.toLowerCase().includes(busqueda_sup.value.toLowerCase())); 
        if(sup_filtrado[0].id !== globales.suplidor){
            asigna_suplidor(sup_filtrado[0],e.target.nextElementSibling);
        }
    });

    imp.addEventListener('change',e=>{
        if(isNaN(parseFloat(e.target.value))) return;
        globales.impuesto = parseFloat(e.target.value);
        actualizar_precio((parseFloat(e.target.value) + globales.total - globales.descuento));
    });
    desc.addEventListener('change',e=>{
        if(isNaN(parseFloat(e.target.value))) return;
        globales.descuento = parseFloat(e.target.value);
        actualizar_precio(( globales.total + globales.impuesto - parseFloat(e.target.value)));
    });
    //console.log(fecha.getDate());
    
    modal.btn_guardar.addEventListener('click', async ()=>{
        const error = document.querySelector('.error');
        if(!error){
            Swal.showLoading();     
            compra_ent = compra_ent.filter(p=>p.empresa_producto_id > 0);
                        
            if ((globales.impuesto/globales.total_cantidad)>0.00) {
                globales.impuesto_unidad = globales.impuesto/globales.total_cantidad;   
            }
            if ((globales.descuento/globales.total_cantidad)>0.00) {
                globales.descuento_unidad = globales.descuento/globales.total_cantidad;   
            }
            let alerta = {
                mensaje:'',
                icon:''
            };
            const fecha = fecha_hora();                
            const result = await agregar_compra(fecha);
            
        }
    });
    
}

function asigna_suplidor(suplidor,target){
    busqueda_sup.value = suplidor.nombre;
    globales.suplidor = suplidor.id;
    borrarOpciones(target);
}

function add_fecha(){
    let bisiesto = false;    
    cargar_compras(fecha_hora().split(' ')[0]);
    for (let i = 1; i <= 12; i++) {
        const mes = document.createElement('option');
        mes.textContent = i;
        mes.value = (i<10)? '0'+i: i;
        month.appendChild(mes);
        //month.firstElementChild.disabled = true;
    }
    let fecha = new Date();
    for(let i= fecha.getFullYear();i>=1950;i--){
        const y = document.createElement('option');
        y.textContent = i;
        y.value = i;
        year.appendChild(y);
        //year.firstElementChild.disabled = true;
    }
    year.onchange = (e) => {
        Swal.showLoading();
        limpiar_dias();
        e.target.value == 0? cargar_compras(fecha_hora().split(' ')[0].substring(0,8)):cargar_compras(`${e.target.value}-`)
        if(parseInt(e.target.value)%400 == 0 || (parseInt(e.target.value)%4 == 0 && parseInt(e.target.value)%100 != 0)){
            bisiesto = true;
            return;
        }
        bisiesto = false;
    };
    month.onchange = (e)=>{
        Swal.showLoading();
        if(e.target.value > 0 && year.value >0)cargar_compras(`${year.value}-${e.target.value}-`)
        else if (year.value >0)cargar_compras(`${year.value}-`);
        else if (e.target.value >0) cargar_compras(`-${e.target.value}-`);
        else cargar_compras(fecha_hora().split(' ')[0].substring(0,8))
        limpiar_dias();
        switch (e.target.value) {
            case '01':
            case '03':
            case '05':
            case '07':
            case '08':
            case '10':
            case '12':
                for (let i = parseInt(day.lastElementChild.value)+1; i <= 31; i++) {
                    const dia = document.createElement('option');
                    dia.textContent =  i;
                    dia.value =  (i>9)?i:'0'+i;
                    day.appendChild(dia);
                }
                break;
            case '02':
                const febrero = bisiesto? 29:28;           
                for (let i = parseInt(day.lastElementChild.value)+1; i <= febrero; i++) {
                    const dia = document.createElement('option');
                    dia.textContent =  i;
                    dia.value =  (i>9)?i:'0'+i;
                    day.appendChild(dia);
                }
                break;
        
            default:
                for (let i = parseInt(day.lastElementChild.value)+1; i <= 30; i++) {
                    const dia = document.createElement('option');
                    dia.textContent =  i;
                    dia.value =  (i>9)?i:'0'+i;
                    day.appendChild(dia);
                }
                break;
        }
        actualizar_dias();
    }
}
function limpiar_dias(){
    while (day.children.length>1) {
        day.lastChild.remove();
    }
}
function actualizar_dias() {
    day.onchange = (e)=>{
        Swal.showLoading();
        if(e.target.value > 0 && month.value >0 && year.value > 0) cargar_compras(`${year.value}-${month.value}-${e.target.value}`);
        else if (month.value >0 && year.value > 0)cargar_compras(`${year.value}-${month.value}-`);
        else if(year.value > 0) cargar_compras(`${year.value}-`);
        else if(e.target.value > 0 && month.value >0) cargar_compras(`-${month.value}-${e.target.value}`);
        else cargar_compras(fecha_hora().split(' ')[0].substring(0,8))
    }
}

function escapeHtmlCompras(text) {
    return String(text ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function tablaDetalleCompraHtml(lineas) {
    if (!Array.isArray(lineas) || lineas.length === 0) {
        return '<p class="text-muted mb-0">Sin productos en esta compra.</p>';
    }

    let rows = '';
    lineas.forEach((linea) => {
        const cantidad = parseFloat(linea.cantidad ?? 0);
        const precio = parseFloat(linea.precio ?? 0);
        const impuesto = parseFloat(linea.impuesto ?? 0);
        const descuento = parseFloat(linea.descuento ?? 0);
        const totalLinea = precio + impuesto - descuento;
        const precioUnidad = cantidad > 0 ? totalLinea / cantidad : totalLinea;
        rows += `<tr>
            <td>${escapeHtmlCompras(linea.descripcion ?? linea.codigo ?? '-')}</td>
            <td class="text-end">${cantidad}</td>
            <td class="text-end">${precio.toFixed(2)}</td>
            <td class="text-end">${impuesto.toFixed(2)}</td>
            <td class="text-end">${descuento.toFixed(2)}</td>
            <td class="text-end">${precioUnidad.toFixed(2)}</td>
            <td>${escapeHtmlCompras(linea.expira ?? '-')}</td>
        </tr>`;
    });

    return `<div class="table-responsive compras-detalle-swalt">
        <table class="table table-sm table-bodega table-hover align-middle mb-0">
            <thead><tr>
                <th>Producto</th>
                <th class="text-end">Cant.</th>
                <th class="text-end">Precio</th>
                <th class="text-end">Imp.</th>
                <th class="text-end">Desc.</th>
                <th class="text-end">P. unit.</th>
                <th>Expira</th>
            </tr></thead>
            <tbody>${rows}</tbody>
        </table>
    </div>`;
}

async function verDetalleCompra(compra) {
    Swal.showLoading();
    let lineas = await cargar(`compra_prod/${compra.id}`, 'detalle compra');
    if (!Array.isArray(lineas)) {
        lineas = [];
    }
    if (lineas.length === 0 && compras.length) {
        lineas = compras.filter((r) => String(r.id ?? r.id) === String(compra.id));
    }
    Swal.fire({
        title: `Compra #${compra.id}`,
        html: `<p class="text-muted small mb-2">${escapeHtmlCompras(compra.fecha)} · ${escapeHtmlCompras(compra.suplidor_nombre)}</p>${tablaDetalleCompraHtml(lineas)}`,
        width: '52rem',
        confirmButtonText: 'Cerrar',
    });
}

function mostrar_compras() {
    let total = 0;
    const tbody = document.querySelector('#tbody');
    while (tbody.firstElementChild) {
        tbody.firstElementChild.remove();
    }

    
    if (compras.length === 0) {
        total_comprado.textContent = formato_precio('0.00');
        return;
    }
    

    compras.forEach((comp) => {
        const tr = document.createElement('tr');
        const tdFecha = document.createElement('td');
        const tdSuplidor = document.createElement('td');
        const tdTotal = document.createElement('td');
        const tdAccion = document.createElement('td');

        const totalCompra = parseFloat(comp.total ?? 0);
        total += totalCompra;

        tdFecha.textContent = comp.fecha ?? '-';
        tdSuplidor.textContent = comp.nombre ?? '-';
        tdTotal.textContent = totalCompra.toFixed(2);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn btn-sm btn-info';
        btn.textContent = 'Ver mas';
        btn.addEventListener('click', () => verDetalleCompra(comp));
        tdAccion.appendChild(btn);

        tr.appendChild(tdFecha);
        tr.appendChild(tdSuplidor);
        tr.appendChild(tdTotal);
        tr.appendChild(tdAccion);
        tbody.appendChild(tr);
    });

    total_comprado.textContent = formato_precio(total.toFixed(2));
}

function cancel(){
    imp_selected = false;
    select_imp.checked = imp_selected;
    busqueda_sup.value = '';
    globales.suplidor = 0;
    globales.total = 0;
    globales.impuesto = 0;
    globales.total_cantidad = 0;
    globales.descuento = 0;
    globales.impuesto_unidad = 0;
    globales.descuento_unidad = 0;
    document.getElementById('impuesto_global').style.display = '';
    document.getElementById('descuento_global').style.display = '';
    compra_ent = [];
    imp.value = 0;
    desc.value = 0;
    total_precios.textContent = '$0';
    while(parseInt(prod.children.length) > 1){
        prod.lastElementChild.remove();
    }
    document.querySelector('.precio').value = '';
    document.querySelector('.busqueda.producto').value = '';
    document.querySelector('.fecha').value = '';
    document.querySelector('.impuesto').value ='';
    document.querySelector('.descuento').value ='';
    globales.hasListener = 0;
    globales.conteo_prod = 2;
    change(document.querySelector(`.producto_${globales.hasListener+1} .conteo`),0)
    document.querySelector(`.producto_${globales.hasListener+1} .conteo`).value = 0;
    document.querySelector(`.producto_${globales.hasListener+1} .impuesto`).value = '';
    actualizar_events();
}
/**
 * Cada vez que se agregue un elemento a lista se le agregara su funcionamiento a los campos del nuevo elemento 
 */
function actualizar_events(){
    
    const i = globales.hasListener;
    const conteo = document.querySelector(`.producto_${i+1} .conteo`);
    const busqueda_prod = document.querySelector(`.producto_${i+1} .busqueda.producto`);
    const precios = document.querySelector(`.producto_${i+1} .precio`);
    const fecha = document.querySelector(`.producto_${i+1} .fecha`);
    const eliminar = document.querySelector(`.producto_${i+1} .eliminar`);
    const impuesto = document.querySelector(`.producto_${i+1} .impuesto`);
    const descuento = document.querySelector(`.producto_${i+1} .descuento`);
    const individual = document.querySelector(`.producto_${i+1} .individual`);
    if(busqueda_prod){
        busqueda_prod.focus();
        const new_prod = {
            empresa_producto_id: 0,
            cantidad: 0,
            expira: null,
            precio: 0,
            impuesto: 0,
            descuento: 0
        }
        compra_ent.push(new_prod);
        if(imp_selected){
            individual.style.display = 'flex';
        }else{
            individual.style.display = 'none';
        }
        conteo.parentElement.parentElement.style.borderBottom = 'black 1px solid';
        conteo.parentElement.parentElement.style.paddingBottom = '10px';
        conteo.value = 0;
        conteo.addEventListener('input', e=>{
            change(e.target,e.target.value);
            switch(e.target.parentElement.parentElement.lastElementChild.children.length){
                case 1:
                   document.querySelector(`.producto_${i+1} .cantidad1`).addEventListener('change',c1 =>{
                        new_prod.cantidad = parseInt(c1.target.value);
                        globales.total_cantidad += new_prod.cantidad;
                  });
                break;
                case 2: 
                    document.querySelector(`.producto_${i+1} .cantidad`).addEventListener('change',c =>{
                        document.querySelector(`.producto_${i+1} .cantidad1`).addEventListener('change',c1=>{
                            new_prod.cantidad = parseInt(c1.target.value)*parseInt(c.target.value);
                            globales.total_cantidad += new_prod.cantidad;
                        })
                    });   
                break;
            }            
        });
        if(eliminar){
            eliminar.addEventListener('click',e=>{
                Swal.showLoading();
                compra_ent[i].empresa_producto_id = 0;
                globales.total -= compra_ent[i].precio;
                e.target.parentElement.parentElement.remove();
                actualizar_precio((globales.total+globales.impuesto-globales.descuento));
                actualizar_conteo();
            });
        }
        busqueda_prod.addEventListener('keypress',(e)=>{
            if(e.key === 'Enter'){
                if (e.target.nextElementSibling.firstElementChild) {
                    const filtro = prod_filtrado.find(op=>op.descripcion.toString().toLowerCase() === e.target.nextElementSibling.firstChild.textContent.toLowerCase()) 
                    busqueda_prod.value = filtro.descripcion;
                    compra_ent[i].empresa_producto_id = parseInt(filtro.id);
                    borrarOpciones(e.target.nextElementSibling);   
                }
            }
        });
        busqueda_prod.addEventListener('input',(e)=>{
            borrarOpciones(e.target.nextElementSibling);
            prod_filtrado = productos.filter(op => op.descripcion.toLowerCase().includes(e.target.value.toLowerCase()) || op.codigo == e.target.value); 
            if (e.target.value.length > 0) {
                for(let j = 0;j<prod_filtrado.length;j++){
                    const op = prod_filtrado[j];
                    const opcion = document.createElement('MENUITEM');
                    opcion.textContent = op.descripcion
                    e.target.nextElementSibling.appendChild(opcion);
                    opcion.addEventListener("click",(e)=>{ 
                        busqueda_prod.value = e.target.textContent;
                        compra_ent[i].empresa_producto_id = parseInt(op.id);
                        borrarOpciones(e.target.parentElement);
                    });
                };
                return; 
            }
            borrarOpciones(e.target.nextElementSibling);
        });
        fecha.addEventListener('change',(e)=>{
            new_prod.expira = e.target.value
        });
        precios.addEventListener('change',(e)=>{
            if(!isNaN(e.target.value)){
                if(compra_ent[i].precio > 0){
                    globales.total -= compra_ent[i].precio 
                }
                compra_ent[i].precio  = parseFloat(e.target.value)
                globales.total += compra_ent[i].precio;
                actualizar_precio((globales.total+(globales.impuesto>0?globales.impuesto: imp_ind) -globales.descuento));
            }
        });
        impuesto.value = 0;
        impuesto.addEventListener('change',(e)=>{
            if(!isNaN(e.target.value)){
                if(compra_ent[i].precio > 0){
                    imp_ind -= compra_ent[i].impuesto 
                }
                compra_ent[i].impuesto = parseFloat(e.target.value)
                imp_ind += compra_ent[i].impuesto;
            }else{
                imp_ind-= compra_ent[i].impuesto;
                compra_ent[i].impuesto = 0;
            }
            actualizar_precio((globales.total+imp_ind));
        });
        descuento.value = 0;
        descuento.addEventListener('change',(e)=>{
            if(e.target.value !== ''){
                if(compra_ent[i].precio > 0){
                    imp_ind += compra_ent[i].descuento 
                }
                compra_ent[i].descuento = parseFloat(e.target.value)
                imp_ind -= compra_ent[i].descuento;
            }else{
                imp_ind+= compra_ent[i].descuento
            }
            actualizar_precio((globales.total+imp_ind));
        });
        globales.hasListener++;
    }
}
function actualizar_precio(numero){
    total_precios.textContent  = formato_precio((numero).toFixed(2));
}
function actualizar_conteo(){
    const conteo_prod = document.querySelectorAll('.conteo_prod'); 
    globales.conteo_prod = conteo_prod.length
    for (let i = 0; i < conteo_prod.length; i++) {
        conteo_prod[i].textContent = globales.conteo_prod;
    }
    Swal.fire({
        title: 'Eliminado',
        text: 'Se ha eliminado un producto de la lista de compras',
        icon: 'info'
    });
}
/** 
  * Cambia la forma en que la cantidad sera contada (unidades o paquetes)
*/
function change(element,e){
    const opcion_exist = document.querySelector(`.${element.parentElement.parentElement.classList[0]} .tipo`);
    const opcion = document.createElement('div');
    opcion.classList.add('tipo');
    if (opcion_exist) {
        opcion_exist.remove();
    }
    switch(parseInt(e)){
        case 1:
            opcion.innerHTML = `<div><label >Unidades</label>
            <input type="number" min="0" class="cantidad1"></div>`
            if(opcion.classList.contains('flex')){
                opcion.classList.remove('flex')
            }
            break;
        case 2:
            opcion.innerHTML = `<div><label >Paquetes</label>
            <input type="number" min="0" class="cantidad"></div>
            <div><label >Unidades</label>
            <input type="number" min="0" class="cantidad1"></div>`
            if(!opcion.classList.contains('flex')){
                opcion.classList.add('flex')
            }
            break;
        default:
            opcion.innerHTML = '';
        
    }
    element.parentElement.parentElement.appendChild(opcion);
}

async function cargar_compras(fecha){
    compras = await cargar(`compra/${fecha}`,'compras');
    mostrar_compras();
    Swal.close();
}

function borrarOpciones(opciones){
    //borra todos los elementos de la busqueda
    while(opciones.firstChild){
        opciones.firstChild.remove()
    }
}

async function agregar_compra(fecha){
    try {
        const alerta={
            mensaje:'',
            icon:''
        }
        const global ={
            suplidor:globales.suplidor,
            fecha:fecha,
            total:globales.total
        }
        for(let i = 0;i<compra_ent.length;i++){
            const el = compra_ent[i];
            console.table({
                descuento:globales.descuento_unidad,
                impuesto:globales.impuesto_unidad
            });
            
            if(el.descuento == 0) el.descuento = (globales.descuento_unidad*el.cantidad).toFixed(2);
            
            if(el.impuesto == 0) el.impuesto = (globales.impuesto_unidad*el.cantidad).toFixed(2);
            el.precio += el.impuesto-el.descuento;     
        }
                
        const insert = await apiFetch('compra', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                compra:global,
                productos:compra_ent
            }),
        });
        const resultado = await insert.json();
        if(insert.status == 201){              
            global.id = resultado.id;
            global.nombre = busqueda_sup.value;
            compras = [global,...compras];
            alerta.mensaje = '<h3>productos agregados correctamente</h3>'; 
            alerta.icon = 'info';
            mostrar_compras();
            
        }else{
            alerta.mensaje= `<h3 class="error"> no se pudo agregar</h3>\n `;
            alerta.icon = 'error'
        }
        modal.modal.style.display = "none";
        cancel();
        Swal.fire({
            title: 'Resultado',
            html: alerta.mensaje,
            icon: alerta.icon
        });
         
    } catch (error) {
        console.log(error);
        
        return false;
    }     
}

async function quitar_descuento_compra(compraProdId){
    try {
        await apiFetch(
            'descuentos/compra?compra_prod_id=' + encodeURIComponent(compraProdId),
            { method: 'DELETE' }
        );
    } catch (error) {
        return false;
    }
}


