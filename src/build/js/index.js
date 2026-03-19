// document.addEventListener('DOMContentLoaded',()=>{
//     inicio();
// });

const buscar_cliente = document.querySelector('#cedula');
const b_cliente = document.querySelector('#b_cliente');
//const ident_cliente = document.querySelector("#ident_opciones")
// Constante para mostrar el total
const precio_t = document.querySelector(".total");
const precio_tarj = document.querySelector(".total_tarj");
const addCuenta = document.getElementById('addCuenta');
const nombre_cliente = document.getElementById('nombre');
const identificacion_cliente = document.getElementById('identificacion');
const pago = document.getElementById('pagar');
let lista = [];
let lista1 =[];
let clientes = [];
//let clientes_filtrado = []; 
let filtrado = []; 
let cuentas = 
localStorage.getItem('cuentas')==null || JSON.parse(localStorage.getItem('cuentas')).length==0? [
    {
        numero:1,
        cliente: null,
        acumulado: [],
        total: 0.00,
        capital: 0.00,
    }
]:
JSON.parse(localStorage.getItem('cuentas'));
let cuenta_conteo = cuentas.length;
let actual = cuentas[0];
let modal;


async function inicio(){
    const [producto,cliente] = await Promise.all([
        cargar('producto/venta','Productos de venta'),cargar('cliente', 'Clientes')
    ]);
    lista = producto;
    clientes = cliente;
    ident.value = '';
    modal =  new Modal(`#cuenta${actual.numero}`)
    pago.value = '';
    for (let i = 0; i < cuentas.length; i++) {
        cuentas[i].numero = i+1;
        if(i>0){
            newTab(cuentas[i].numero);
        }
        if(cuentas[i].cliente)document.querySelector(`#cuenta${cuentas[i].numero}-tab`).innerText = cuentas[i].cliente.nombre.toUpperCase();
        recuperar(cuentas[i]);
        addEvento(cuentas[i].numero);
    }
    
    addCuenta.addEventListener('click',function(){
        cuenta_conteo++;
        obj = {
            numero:cuenta_conteo,
            cliente: null,
            acumulado: [],
            total: 0.00,
            capital: 0.00
        }
        cuentas.push(obj);
        newTab(cuenta_conteo);    
    });
        
    let time = false;
    setInterval(()=>{
        let hora = fecha_hora().split(' ')[1].split(':'); 
        if((parseInt(hora[0]) === 23 || parseInt(hora[0]) < 4) && parseInt( hora[1]) > 2 && !time){
            Actualizar_precios();
            time = true;
        }
    },3000);
      
    b_cliente.addEventListener('click',()=>{
        document.querySelector('.cliente').style.display = '';
        document.querySelector('.pago').style.display = 'none';
        modal.mostrar_modal();
        const span = document.querySelector('.cliente .close');
        ident.focus();
        span.onclick = ()=> {
            modal.cancelar.click();
        }
    });

    document.querySelector('.modal-content.cliente .close').addEventListener('click',function(){
        this.parentElement.style = 'display:none'
    });
    
    ident.addEventListener('keypress',(e)=>{
        if(e.key === 'Enter'){
            const cliente = clientes.find(op=>op.cedula === ident.value ) 
                if(!cliente) return;
                find_cliente(cliente);
        }
    });
    modal.btn.addEventListener('click',()=>{
        document.querySelector('.cliente').style.display = 'none';
        document.querySelector('.pago').style.display = '';
        modal.mostrar_modal();
        pago.focus();
    });
    // ident.addEventListener('input',function(){
    //     while(ident_cliente.firstElementChild){
    //         ident_cliente.firstElementChild.remove();
    //     }
    //     clientes_filtrado = clientes.filter(op => op.nombre.toLowerCase().includes(this.value)); 
    //     if (this.value.length > 0) {
    //         for(let i = 0;i<clientes_filtrado.length;i++){
    //             const op= clientes_filtrado[i];
    //             const opcion = document.createElement('MENUITEM');
    //             opcion.textContent = op.nombre
    //             ident_cliente.appendChild(opcion);
    //             opcion.addEventListener("click",(e)=>{ 
    //                 ident.value = this.textContent;
    //                 //this.parentElement.parentElement.style = 'display:none'
    //                 find_cliente(op.Id);
    //             });
    //         }; 
    //     }     
    // });
    pago.addEventListener('keypress',e=>{
        if(e.key === 'Enter')modal.btn_guardar.click();
    })
    modal.cancelar.addEventListener('click',()=>{
        document.querySelector(`#cuenta${actual.numero} .busqueda_opciones .busqueda`).focus();    
    });
    modal.btn_guardar.addEventListener('click',async ()=>{
        const error = document.querySelector('.error');
        if(actual.acumulado.length == 0) return;
        if(!error){
            Swal.showLoading();
            actual.total = parseFloat(actual.total.toFixed(2))
            if(parseInt(pago.value) >= actual.total){
                const fecha =fecha_hora();
                const result = await guardar_venta(fecha);
                if(result.resultado == true){ 
                    await guardar_venta_prod(result.Id);
                   
                   if(actual.cliente != null){
                        //abonar_compra(result.Id)
                   }
                   modal.modal.style.display = "none";
                   Swal.fire({
                       title:'Pago Completado',
                       html:`<h2 style="font-size:30px;" >Devuelta de: ${(parseInt(pago.value) - actual.total).toFixed(2)}</h2>`,
                       icon: 'success',
                       confirmButtonText: "Aceptar",
                    }).then((result) => {
                        /* Read more about isConfirmed, isDenied below */
                        if(result.isConfirmed) {
                            //busqueda.focus();
                        }
                    });
                   limpiar();
                }else{
                    Swal.fire({
                        title:'Error',
                        text: 'No se pudo registrar la venta',
                        icon: 'error'
                    });    
                }
            }else{
                Swal.fire({
                    title:'Pago Incompletado',
                    text: 'Dinero insuficiente',
                    icon: 'error'
                });
                pago.value = '';
                pago.focus();
            }
        }
    });
    actualizar();
}

function newTab(conteo){
    const newLink = document.createElement('li');
    newLink.classList.add('nav-item');
    newLink.role ="presentation";
    newLink.innerHTML = `
        <div class="btn-group" role="group"">
                        <button
            class="nav-link"
            id="cuenta${conteo}-tab"
            data-bs-toggle="tab"
            data-bs-target="#cuenta${conteo}"
            type="button"
            role="tab"
            aria-controls="cuenta${conteo}"
            aria-selected="false"
        >
            Cuenta${conteo}
        </button>
        <button type="button" 
                class="btn btn-outline-danger"
                id="cuenta${conteo}-del"
            >
            X
            </button>
        </div>
    `;
    addCuenta.parentElement.before(newLink);
    const tab = document.querySelector('.tab-content');
    const newTab = document.createElement('div');
    newTab.classList.add('tab-pane');
    newTab.id = `cuenta${conteo}`;
    newTab.role = 'tabpanel';
    newTab['aria-labelledby'] = `cuenta${conteo}-tab`;
    newTab.innerHTML = `
        <div class="card">
                    <br>
                        <div class="card-body">
                        <div class="row">
                                    <div class="col-9">
                                        <div class="lista">
                                            <table class="table table-striped table-hover">
                                                <thead>
                                                    <tr>
                                                        <th scope="col">Cantidad</th>
                                                        <th scope="col">Descripción</th>
                                                        <th scope="col">Precio</th>
                                                        <th scope="col">total</th>
                                                        <th scope="col">Eliminar</th>
                                                    </tr>
                                                </thead>
                                                <tbody class="tbody">
                                                
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                    <div class="col">
                                        <div class='col' style='justify-content:space-between'>
                                            
                                            <button type="button"  class="btn btn-success agregar">Pagar</button>
                                            <button type="button"  class="btn btn-danger abortar">Cancelar</button>
                                            <button type="button"  class="btn btn-info abonar aborta-cierra" style="display: none;">Abonar</button>
                                        </div>
                                        <br>
                                        <div class="busqueda_opciones">
                                                <input class="busqueda" type="text" placeholder="buscar">
                                                <menu  class="opciones" type="context"></menu>
                                        </div>
                                    </div>
                                </div>
                        </div>
                    </div>
    
    `
    
    tab.appendChild(newTab);
    addEvento(conteo);
}

function addEvento(conteo){
    localStorage.removeItem('cuentas');
    const opciones = document.querySelector(`#cuenta${conteo} .busqueda_opciones .opciones`);
    const busqueda = document.querySelector(`#cuenta${conteo} .busqueda_opciones .busqueda`);
    const tabla = document.querySelector(`#cuenta${conteo} .tbody`); 
    const abonar = document.querySelector(`#cuenta${conteo} .abonar`);
    const abortar = document.querySelector(`#cuenta${conteo} .abortar`);
    const borrar = document.getElementById(`cuenta${conteo}-del`);
    const actualTab = document.querySelector(`#cuenta${conteo}-tab`);
    abortar.addEventListener('click',()=>{
        limpiar();
        busqueda.focus();    
     });

    actualTab.addEventListener('click',(e)=>{
            document.querySelector(`#cuenta${actual.numero}-tab`).classList.remove('active', 'bg-secondary');
            actual = cuentas.find(c => c.numero === parseInt(e.target.getAttribute('data-bs-target').replace('#cuenta','')));
            document.querySelector(`#cuenta${actual.numero}-tab`).classList.add('active','bg-secondary');
            modal =  new Modal(`#cuenta${actual.numero}`);
            pago.value = '';
            actualizar();
    });

    if(borrar){
        borrar.addEventListener('click',e=>{ 
            const tabBorrado = cuentas.find(c => c.numero === parseInt(e.target.getAttribute('id').split('-')[0].replace('cuenta','')));
            if(!tabBorrado) return;

            if(actual.acumulado.length>0){
                Swal.fire({
                    title:'Aviso Importante',
                    html:`
                    <h1 style="font-size:large;" >Esta cuenta tiene productos agregados</h1>
                    <h2 style="font-size:large;" >¿Desea cerrarlo de todas formas?
                    `,
                    icon: 'info',
                    showDenyButton: true,
                    confirmButtonText: "Sí",
                    cancelButtonText: "No"
                }).then(async (result) => {
                    /* Read more about isConfirmed, isDenied below */
                    if(result.isConfirmed) {
                        borra();
                    } 
                });
                return;
            }
            borra();

            function borra(){
            const link =document.querySelector(`#cuenta${tabBorrado.numero}-del`);
                        const tab =document.querySelector(`#cuenta${tabBorrado.numero}`);
                        cuentas = cuentas.filter(c=>c.numero !== tabBorrado.numero);
                        if(actual.numero == tabBorrado.numero){
                            actual = cuentas.find(c=>c.numero == (cuentas[cuentas.length-1].numero));
                        }
                        link.parentElement.parentElement.remove();
                        tab.remove();
                        const tabPanel = document.getElementById(`cuenta${actual.numero}-tab`);
                        tabPanel.classList.add('active','bg-secondary');
                        tabPanel.setAttribute('aria-selected','true');
                        document.getElementById(`cuenta${actual.numero}`).classList.add('active');
                        actualizar()
        }
        });
    }

    busqueda.addEventListener('input',(e)=>{
        borrarOpciones(opciones);
        filtrado = lista.filter(op => ((op.descripcion.toLowerCase().includes(e.target.value)|| op.codigo == e.target.value))); // op.descripcion  || op.codigo
        if (e.target.value !== '') {
            for(let i = 0;i<filtrado.length;i++)
            {
                const op = filtrado[i];
                const opcion = document.createElement('MENUITEM');
                opcion.textContent = op.descripcion.toLowerCase() //op.descripcion
                opciones.appendChild(opcion);
                opcion.addEventListener("click",()=> {
                    agregar(op,tabla);
                    borrarOpciones(opciones);
                    e.target.value = ''
                });
            };
            return; 
        }
        borrarOpciones(opciones);
    });
    busqueda.addEventListener('keypress',(e)=>{
        if(e.key === 'Enter'){
            if (opciones.firstChild) {
                const filtro = filtrado.find(op=>opciones.firstChild.textContent || op.codigo == e.target.value );
                agregar(filtro,tabla);
                borrarOpciones(opciones);   
            }
            e.target.value = '';
            e.target.focus();
        }
    });

    abonar.addEventListener('click',async()=>{
        Swal.showLoading();
        const fecha =fecha_hora();
        const resultado = await guardar_venta(fecha);
        if(resultado.resultado){
            await guardar_venta_prod(resultado.Id);
            await abonar_deuda(resultado.Id);
            Swal.fire("Registrado Correctamente", "", "success");
            ident.value = '';
            actual.cliente.deuda = parseFloat(actual.cliente.deuda)+actual.total;
            limpiar();
        }else{
            Swal.fire("Ha ocurrido un error", "", "Error");
        }
        Swal.hideLoading();
    });
    localStorage.setItem('cuentas',JSON.stringify(cuentas));
}




function Actualizar_precios() {
    for(let i = 0;i<lista.length;i++ ){
        lista[i].precio = (parseFloat(lista[i].precio)+(parseFloat(lista[i].precio) *lista[i].porciento )).toFixed(2);
    }
}
function agregar(op,tabla){    

    const obj = {
        cantidad: 1,
        Id: 0,
        descripcion: '',
        precio:0,
        total:0,
        capital:0,
        descuento: 0,
        condicion:0,
        descontar:0
    }
    
    // variable para confirmar si el elemento que se va a agregar existe
    const confirma = document.querySelector(`#cuenta${actual.numero} #p${op.Id}`); //op.codigo
    
    if(confirma){
        //Se obtiene la cantidad del elemento y se le suma 1
        confirma.firstChild.firstChild.value = parseInt(confirma.firstChild.firstChild.value)+1;
        // Se busca el elemento en el cuentas.acumulado y luego se le cambia la cantidad
        actual.total = 0;
        actual.capital = 0;
        for(let i = 0;i<actual.acumulado.length;i++){
            const c = actual.acumulado[i];
            if(c.Id  === op.Id){
                c.cantidad = parseFloat(parseFloat(confirma.firstChild.firstChild.value).toFixed(2));
                c.total = parseFloat((c.cantidad*op.precio)).toFixed(2);
                c.capital = parseFloat(c.capital*c.cantidad).toFixed(2);
                if( c.condicion != null){
                    c.total = parseFloat((c.cantidad*op.precio)-(parseInt(c.cantidad / c.condicion)*c.descontar)).toFixed(2);
                }
                confirma.children[confirma.children.length-2].textContent = c.total;
            }
            actual.capital += parseFloat(c.capital);
            actual.total += parseFloat(c.total);
        };

    }else{
        // Agregando valores al objeto obj
        obj.Id = op.Id
        obj.capital = op.precio_compra??0
        obj.descuento = op.descuento;
        obj.descontar = op.descontar;
        obj.condicion = op.condicion;
        obj.descripcion = op.descripcion;
        obj.precio = op.precio;

        // Creacion de div que se agregara a la tabla
        const nuevo = document.createElement('tr');
        // Creacion de boton eliminar
        const td_nuevo_count = document.createElement('td');
        td_nuevo_count.scope = "row";
        const nuevo_count = document.createElement('INPUT');
        nuevo_count.type = 'number';
        nuevo_count.value = '1';
        nuevo_count.min = 1;
        nuevo_count.max = parseFloat(op.cantidad_disponible).toFixed(2);
        const total_P = document.createElement('td');

        // Actualiza el total
        nuevo_count.addEventListener('keypress',(e)=>{ //e.preventDefault()
            switch (e.key) {
                case '0':
                case '1':
                case '2':
                case '3':
                case '4':
                case '5':
                case '6':
                case '7':
                case '8':
                case '9':
                case '.':
                case ',':                
            
                break;
                case 'Enter':
                    document.querySelector(`#cuenta${actual.numero} .busqueda_opciones .busqueda`);
                break;
            
                default:
                    e.preventDefault();
                break;
            }
        });
        nuevo_count.addEventListener('input',e=>{
            if(parseFloat(e.target.max) < parseFloat(e.target.value)){
                e.target.value = e.target.max;
            }
        })
        nuevo_count.addEventListener('change',e=>{
            if(e.target.value.length > 0){
                actual.capital = 0;
                actual.total = 0;
                for(let i = 0;i<actual.acumulado.length;i++) { 
                    const a = actual.acumulado[i];
                    if(a.Id == op.Id){          
                        a.cantidad = parseFloat(e.target.value).toFixed(2);
                        a.total = parseFloat((a.cantidad* op.precio).toFixed(2));
                        a.capital = isNaN(parseFloat(op.precio_compra)*a.cantidad)? 0:(parseFloat(op.precio_compra*a.cantidad).toFixed(2));
                        if( a.condicion != null){
                            a.total = parseFloat((a.cantidad*op.precio)-(parseInt(a.cantidad / a.condicion)*a.descontar)).toFixed(2);
                        }
                        total_P.textContent = formato_precio(a.total);
                    }
                    actual.total += parseFloat(a.total);
                    actual.capital += parseFloat(a.capital);
                    
                };  
                actualizar();
            }
        });
        const descripcion = document.createElement("td");
        descripcion.textContent = op.descripcion //op.descripcion
        const precio = document.createElement("td");
        precio.textContent = formato_precio(op.precio); 
        const td_nuevo_eliminar = document.createElement("td");
        const nuevo_eliminar = document.createElement("BUTTON");
        nuevo_eliminar.textContent = "X";
        nuevo_eliminar.classList.add('btn-danger','btn');

        op.cantidad = 1;
        op.total = parseFloat(op.precio);
        actual.total+= parseFloat(op.total); //op.precio        
        actual.capital += parseFloat(op.precio_compra);
        nuevo_eliminar.addEventListener('click',(t)=>{
            localStorage.removeItem('cuentas')
            actual.acumulado = actual.acumulado.filter(c=> c.Id != obj.Id)
            actual.total-=(op.precio*parseFloat(t.target.parentElement.parentElement.children[0].firstElementChild.value)); // op.precio
            actual.capital -= op.precio_compra;
            //total = Math.abs(total);
            actualizar();
            t.target.parentElement.parentElement.remove();
    
        });
        obj.total = parseFloat(op.total).toFixed(2)
        total_P.textContent = formato_precio(obj.total);
        actual.acumulado = [...actual.acumulado, obj];
        
        //console.log(nuevo_count);
        nuevo.id = 'p'+op.Id; // op.codigo
        td_nuevo_count.appendChild(nuevo_count);
        nuevo.appendChild(td_nuevo_count);
        nuevo.appendChild(descripcion);
        nuevo.appendChild(precio)
        td_nuevo_eliminar.appendChild(nuevo_eliminar);
        nuevo.appendChild(total_P);
        nuevo.appendChild(td_nuevo_eliminar);
        tabla.appendChild(nuevo);
    }
    actualizar()
}

function recuperar(cuenta){

    const tabla = document.querySelector(`#cuenta${cuenta.numero} .tbody`);
    cuenta.acumulado.forEach(op=>{
        // Creacion de div que se agregara a la tabla
        const nuevo = document.createElement('tr');
        // Creacion de boton eliminar
        const td_nuevo_count = document.createElement('td');
        td_nuevo_count.scope = "row";
        const nuevo_count = document.createElement('INPUT');
        nuevo_count.type = 'number';
        nuevo_count.value = op.cantidad;
        nuevo_count.min = 1;
        nuevo_count.max = parseFloat(op.cantidad_disponible).toFixed(2);
        const total_P = document.createElement('td');

        // Actualiza el total
        nuevo_count.addEventListener('keypress',(e)=>{ //e.preventDefault()
            switch (e.key) {
                case '0':
                case '1':
                case '2':
                case '3':
                case '4':
                case '5':
                case '6':
                case '7':
                case '8':
                case '9':
                case '.':
                case ',':                
            
                break;
                case 'Enter':
                    //busqueda.focus();
                break;
            
                default:
                    e.preventDefault();
                break;
            }
        });
        nuevo_count.addEventListener('input',e=>{
            if(parseFloat(e.target.max) < parseFloat(e.target.value)){
                e.target.value = e.target.max;
            }
        })
        nuevo_count.addEventListener('change',e=>{
            localStorage.removeItem('cuentas')
            if(e.target.value.length > 0){
                actual.capital = 0;
                actual.total = 0;
                for(let i = 0;i<actual.acumulado.length;i++) { 
                    const a = actual.acumulado[i];
                    if(a.Id == op.Id){          
                        a.cantidad = parseFloat(e.target.value).toFixed(2);
                        a.total = parseFloat((a.cantidad* op.precio).toFixed(2));
                        a.capital = isNaN(parseFloat(op.precio_compra)*a.cantidad)? 0:(parseFloat(op.precio_compra*a.cantidad).toFixed(2));
                        if( a.condicion != null){
                            a.total = parseFloat((a.cantidad*op.precio)-(parseInt(a.cantidad / a.condicion)*a.descontar)).toFixed(2);
                        }
                        total_P.textContent = formato_precio(a.total);
                    }
                    actual.total += parseFloat(a.total);
                    actual.capital += parseFloat(a.capital);
                    
                };  
                actualizar();
            }
    
        });
        const descripcion = document.createElement("td");
        descripcion.textContent = op.descripcion //op.descripcion
        const precio = document.createElement("td");
        precio.textContent = formato_precio(op.precio); 
        const td_nuevo_eliminar = document.createElement("td");
        const nuevo_eliminar = document.createElement("BUTTON");
        nuevo_eliminar.textContent = "X";
        nuevo_eliminar.classList.add('btn-danger','btn');

        // Elimina el elemento
        nuevo_eliminar.addEventListener('click',(t)=>{
            actual.acumulado = actual.acumulado.filter(c=> c.Id != op.Id)
            actual.total-=(op.precio*parseFloat(t.target.parentElement.parentElement.children[0].firstElementChild.value)); // op.precio
            actual.capital -= op.precio_compra;
            //total = Math.abs(total);
            actualizar();
            t.target.parentElement.parentElement.remove();
            //console.log(cuentas.acumulado);
        });
        total_P.textContent = op.total;
        //console.log(nuevo_count);
        nuevo.id = 'p'+op.Id; // op.codigo
        td_nuevo_count.appendChild(nuevo_count);
        nuevo.appendChild(td_nuevo_count);
        nuevo.appendChild(descripcion);
        nuevo.appendChild(precio)
        td_nuevo_eliminar.appendChild(nuevo_eliminar);
        nuevo.appendChild(total_P);
        nuevo.appendChild(td_nuevo_eliminar);
        tabla.appendChild(nuevo);
    });
    actualizar();
}

function borrarOpciones(opciones){
    //borra todos los elementos de la busqueda
    while(opciones.firstChild){
        opciones.firstChild.remove()
    }
}
function actualizar(){
    localStorage.removeItem('cuentas');
    const abonar = document.querySelector(`#cuenta${actual.numero} .abonar`);
    if(actual.acumulado.length == 0){
        modal.btn.disabled = true;
        abonar.disabled = true;
    }else{
        modal.btn.disabled = false;
        abonar.disabled = false;
    }
    
    const tab = document.querySelector(`#cuenta${actual.numero}-tab`);
    if(isNaN(actual.total)){ 
        precio_t.innerText = "$0.00";
        precio_tarj.innerText = "$0.00"; 
    }else { 
        precio_t.innerText =  formato_precio(actual.total.toFixed(2));
        precio_tarj.innerText =  formato_precio((actual.total+(actual.total*0.05)).toFixed(2));
    }

    if(actual.cliente !== null){
        abonar.style.display = '';
        tab.innerText = actual.cliente.nombre.toUpperCase();
        nombre_cliente.innerText = `Nombre: ${actual.cliente.nombre.toUpperCase()}`;
        identificacion_cliente.innerText = `Identificación: ${actual.cliente.cedula.substring(1,actual.cliente.cedula.length-1)}`;
    }else{
        tab.innerText = 'cuenta '+actual.numero;
        abonar.style.display = 'none'
        nombre_cliente.innerText = 'Nombre:';
        identificacion_cliente.innerText = 'Identificación:' ;
    }
    document.querySelector(`#cuenta${actual.numero} .busqueda_opciones .busqueda`).focus();
    localStorage.setItem('cuentas',JSON.stringify(cuentas));
}
function limpiar() { 

    const tabla = document.querySelector(`#cuenta${actual.numero} .tbody`)
    while(tabla.firstChild){
        tabla.firstChild.remove();
    }
    actual.cliente = null;
    actual.acumulado = [];
    actual.total=0;
    actual.capital = 0;
    pago.value = '';
    actualizar();
}

async function guardar_venta(fecha){
    try {
        let formData = new FormData();
        formData.append("total",actual.total)
        formData.append("capital", actual.capital)
        formData.append("fecha", fecha)
        
        const insert = await fetch(`http://${window.location.host}/database.php/venta`, {
            method: "POST",
            body: formData
        });
        const resultado = await insert.json();
        return resultado
    } catch (error) {
        console.log(error);
    }
}

async function guardar_venta_prod(ventaId){
    try {
        // let formData = new FormData();
        // formData.append("cantidad", obj.cantidad)
        // formData.append("producto_id", obj.Id)
        // formData.append("total",obj.total)
        // formData.append("capital", obj.capital)
        // formData.append("venta_id", ventaId)
        let newAcumulado = [];
        actual.acumulado.forEach(info=>{
            newAcumulado.push( {
                producto_id:info.Id,
                venta_id: ventaId,
                cantidad: info.cantidad,
                total: info.total,
                capital: info.capital 
                }
            );
        });

        const insert = await fetch(`http://${window.location.host}/database.php/venta_producto`, {
            headers: {
                'Conten-Type':'application/json'
            },
            method: "POST",
            body: JSON.stringify(newAcumulado)
        });
        const resultado  = await insert.json();
        if(resultado.resultado){
            Swal.hideLoading();
        }
    } catch (error) {
        console.log(error);
    }
}

async function find_cliente(cliente) {
    try {
        if(cliente){
           modal.modal.style.display = "none";
            Swal.fire({
                title:'La deuda se registra a:',
                html:`
                <h3 style="font-size:large;" >Nombre: ${cliente.nombre}</h3>
                <h3 style="font-size:large;" >Apodo: ${cliente.apodo}</h3>
                <h3 style="font-size:large;" >Identificación: ${cliente.cedula.substring(1,cliente.cedula.length-1)}</h3>`,
                icon: 'info',
                showDenyButton: true,
                confirmButtonText: "Aceptar",
                cancelButtonText: `Cancelar`
            }).then(async (result) => {
                /* Read more about isConfirmed, isDenied below */
                if(result.isConfirmed) {
                
                    Swal.showLoading();
                    actual.cliente = cliente;
                    ident.value = '';
                    document.querySelector(`#cuenta${actual.numero} .abonar`).style.display = '';
                    actualizar();
            
                } else {
                  Swal.fire("Cancelado", "", "info");
                }
            });

        }else{
            Swal.fire({
                title:"Error",
                text: "Cliente no encontrado",
                icon:"error"
            });    
            ident.value = '';
        }
        
    } catch (error) {
        Swal.fire({
          title:"Error",
          text: "Cliente no encontrado",
          icon:"error"
        });
        ident.value = '';
    }
}

async function abonar_deuda(ventaId) {
    try {
        let newAcumulado = [];
        actual.acumulado.forEach(info=>{
            newAcumulado.push({
                cliente_id:  actual.cliente.Id,
                producto_id: info.Id,
                venta_id: ventaId
                }
            );
        });
        // let formData = new FormData();
        // formData.append("cliente_id", actual.cliente.Id)
        // formData.append("producto_id", obj.Id)
        // formData.append("venta",ventaId)

        const insert = await fetch(`http://${window.location.host}/database.php/deuda`, {
            headers: {
                'Conten-Type':'application/json'
            },
            method: "POST",
            body: JSON.stringify(newAcumulado)
        });
        const resultado = await insert.json();
        
    } catch (error) {
        console.log(error); 
    }
}
async function abonar_compra(ventaId) {
    try {
        let formData = new FormData();
        formData.append("cliente_id", actual.cliente.Id)
        formData.append("venta",ventaId)

        const insert = await fetch(`http://${window.location.host}/database.php/compra_cliente`, {
            method: "POST",
            body: formData
        });
        const resultado = await insert.json();
        
    } catch (error) {
        console.log(error); 
    }
}