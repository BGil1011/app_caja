// document.addEventListener('DOMContentLoaded',()=>{
//     inicio();
// });

const buscar_cliente = document.querySelector('#cedula');
const b_cliente = document.querySelector('#b_cliente');
const ident = document.getElementById('ident');
//const ident_cliente = document.querySelector("#ident_opciones")
// Constante para mostrar el total
const precio_t = document.querySelector(".total");
const _tipo = document.getElementById('tipo_pago');
const wrapComprobante = document.getElementById('wrap-comprobante');
const inputComprobante = document.getElementById('comprobante_transferencia');
const TIPO_TRANSFERENCIA = 2;
const COMPROBANTE_MAX_BYTES = 5 * 1024 * 1024;
const COMPROBANTE_TIPOS = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
const addCuenta = document.getElementById('addCuenta');
const nombre_cliente = document.getElementById('nombre');
const identificacion_cliente = document.getElementById('identificacion');
const pago = document.getElementById('pagar');
let lista = [{
    id: Number,
    cantidad_comprada: Number,
    cantidad_vendida: Number,
    cantidad_disponible: Number,
    codigo: String,
    descripcion: String,
    precio: Number,
    precio_compra: Number,
    descuento: Boolean,
    descontar: Number ,
    condicion: Number,
    porciento: Number,
    empresa_id: Number
}];
let producto = {
    cantidad: Number,
    id: Number,
    descripcion: String,
    precio:Number,
    total:Number,
    capital:Number,
    precio_compra:Number,
    descuento: Boolean,
    condicion:Boolean,
    descontar:Boolean,
    cantidad_disponible:Number
}
let agotado =[];
let disponible =[{
    id:Number,
    cantidad:Number
}];
disponible = localStorage.getItem('disponible')==null || JSON.parse(localStorage.getItem('disponible')).length==0? []:
JSON.parse(localStorage.getItem('disponible'));
let clientes = [];
let filtrado = [];
let cuenta = {
        numero:Number ,
        cliente: Object,
        acumulado: Array,
        total: Number,
        capital: Number,
    }
let cuentas =[cuenta];
cuentas =localStorage.getItem('cuentas')==null || JSON.parse(localStorage.getItem('cuentas')).length==0? [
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
let ultimoResumenVenta = null;
let reciboModalBs = null;

const TIPOS_PAGO_LABEL = {
    1: 'Efectivo',
    2: 'Transferencia',
    3: 'Tarjeta',
    4: 'Fiado / cuenta cliente',
};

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

function datosEncfReserva(resumen) {
    const consumidorFinal = !resumen.cliente;
    return {
        tipo: consumidorFinal ? 'E32 · Consumidor final' : 'E31 · Credito fiscal',
        numero: 'Pendiente',
        estado: 'Por emitir (integracion DGII)',
        nota: 'El e-NCF se generara al conectar la facturacion electronica.',
    };
}

function getNombreEmpresaActiva() {
    try {
        const nombre = sessionStorage.getItem('empresa_activa_nombre');
        if (nombre) {
            return nombre;
        }
    } catch {
        /* ignore */
    }
    return window.__SESSION?.empresa_nombre || 'Empresa';
}

function getTipoPagoLabel(tipo) {
    const opt = _tipo?.selectedOptions?.[0];
    if (opt && parseInt(opt.value, 10) === parseInt(tipo, 10)) {
        return opt.textContent || TIPOS_PAGO_LABEL[tipo] || String(tipo);
    }
    return TIPOS_PAGO_LABEL[tipo] || String(tipo);
}

function capturarResumenVenta(ventaId, fecha, tipoPago, montoRecibido) {
    const recibido = montoRecibido != null && !Number.isNaN(montoRecibido) ? parseFloat(montoRecibido) : null;
    const total = parseFloat(actual.total);
    return {
        ventaId,
        fecha,
        empresa: getNombreEmpresaActiva(),
        usuario: getUsuarioActivoLabel(),
        tipoPago: getTipoPagoLabel(tipoPago),
        tipoPagoValor: tipoPago,
        cliente: actual.cliente
            ? {
                nombre: actual.cliente.nombre,
                cedula: actual.cliente.cedula,
                apodo: actual.cliente.apodo,
            }
            : null,
        productos: actual.acumulado.map((p) => ({
            descripcion: p.descripcion,
            cantidad: p.cantidad,
            total: parseFloat(p.total),
            capital: parseFloat(p.capital || 0),
        })),
        total,
        capital: parseFloat(actual.capital || 0),
        ganancia: total - parseFloat(actual.capital || 0),
        montoRecibido: recibido,
        devuelta: recibido != null ? Math.max(0, recibido - total) : null,
    };
}

function aplicarEncfEnResumen(resumen) {
    resumen.encf = datosEncfReserva(resumen);
    return resumen;
}

function urlReciboVenta(resumen) {
    const q = new URLSearchParams({
        venta: String(resumen.ventaId),
        fecha: resumen.fecha,
        empresa: resumen.empresa,
        tipo: String(resumen.tipoPagoValor),
        tipo_label: resumen.tipoPago,
    });
    if (resumen.cliente?.nombre) {
        q.set('cliente_nombre', resumen.cliente.nombre);
    }
    if (resumen.usuario) {
        q.set('usuario', resumen.usuario);
    }
    if (resumen.encf) {
        q.set('encf_tipo', resumen.encf.tipo);
        q.set('encf_numero', resumen.encf.numero);
        q.set('encf_estado', resumen.encf.estado);
        q.set('encf_nota', resumen.encf.nota);
    }
    if (resumen.montoRecibido != null) {
        q.set('recibido', String(resumen.montoRecibido));
    }
    if (resumen.devuelta != null) {
        q.set('devuelta', String(resumen.devuelta));
    }
    return `/cajero/recibo?${q.toString()}`;
}

function mostrarReciboVenta(resumen) {
    ultimoResumenVenta = resumen;
    const elModal = document.getElementById('modalReciboVenta');
    if (!elModal) {
        return;
    }

    document.getElementById('recibo-modal-empresa').textContent = resumen.empresa;
    document.getElementById('recibo-modal-numero').textContent = resumen.ventaId;
    document.getElementById('recibo-modal-fecha').textContent = resumen.fecha;
    document.getElementById('recibo-modal-tipo').textContent = resumen.tipoPago;
    document.getElementById('recibo-modal-usuario').textContent = resumen.usuario || '—';

    if (resumen.encf) {
        document.getElementById('recibo-modal-encf-tipo').textContent = resumen.encf.tipo;
        document.getElementById('recibo-modal-encf-numero').textContent = resumen.encf.numero;
        document.getElementById('recibo-modal-encf-estado').textContent = resumen.encf.estado;
        document.getElementById('recibo-modal-encf-nota').textContent = resumen.encf.nota;
    }

    const elCliente = document.getElementById('recibo-modal-cliente');
    if (resumen.cliente) {
        elCliente.classList.remove('d-none');
        elCliente.textContent = `Cliente: ${resumen.cliente.nombre}${resumen.cliente.cedula ? ` · ${resumen.cliente.cedula}` : ''}`;
    } else {
        elCliente.classList.add('d-none');
        elCliente.textContent = '';
    }

    const tbody = document.getElementById('recibo-modal-tbody');
    while (tbody.firstChild) {
        tbody.firstChild.remove();
    }
    resumen.productos.forEach((p) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${p.descripcion}</td>
            <td class="text-end">${p.cantidad}</td>
            <td class="text-end">${formato_precio(parseFloat(p.total).toFixed(2))}</td>
        `;
        tbody.appendChild(tr);
    });

    document.getElementById('recibo-modal-total').textContent = formato_precio(resumen.total.toFixed(2));
    document.getElementById('recibo-modal-capital').textContent = formato_precio(resumen.capital.toFixed(2));

    const elRecibido = document.getElementById('recibo-modal-recibido');
    const elDevuelta = document.getElementById('recibo-modal-devuelta');
    if (resumen.montoRecibido != null) {
        elRecibido.textContent = formato_precio(resumen.montoRecibido.toFixed(2));
        elDevuelta.textContent = formato_precio((resumen.devuelta ?? 0).toFixed(2));
    } else {
        elRecibido.textContent = '—';
        elDevuelta.textContent = '—';
    }

    if (!reciboModalBs && typeof bootstrap !== 'undefined') {
        reciboModalBs = new bootstrap.Modal(elModal, { backdrop: 'static' });
    }
    if (reciboModalBs) {
        reciboModalBs.show();
    } else {
        elModal.style.display = 'block';
    }
}

function initModalReciboVenta() {
    document.getElementById('recibo-modal-nueva-ventana')?.addEventListener('click', () => {
        if (!ultimoResumenVenta) {
            return;
        }
        window.open(urlReciboVenta(ultimoResumenVenta), '_blank', 'width=720,height=720,resizable=yes,scrollbars=yes');
    });
    document.getElementById('recibo-modal-imprimir')?.addEventListener('click', () => {
        if (!ultimoResumenVenta) {
            return;
        }
        const w = window.open(urlReciboVenta(ultimoResumenVenta), '_blank', 'width=720,height=720');
        if (w) {
            w.addEventListener('load', () => {
                setTimeout(() => w.print(), 400);
            });
        }
    });
}

async function inicio(){
    const [producto,cliente,tipo_pago] = await Promise.all([
        cargar('producto/venta','Productos de venta'),cargar('cliente', 'Clientes'),cargar('venta/tipo_pago', 'tipo_venta')
    ]);
    
    Object.keys(tipo_pago).forEach(item=>{
        if(tipo_pago[item] === 4) return;
        const opt = document.createElement('option');
        opt.value = tipo_pago[item];
        opt.textContent = item;
        _tipo.appendChild(opt);
    });
    _tipo.addEventListener('change', actualizarCampoComprobante);
    inputComprobante?.addEventListener('change', () => {
        const error = validarComprobanteCliente(inputComprobante.files?.[0] || null);
        if (error) {
            inputComprobante.value = '';
            Swal.fire({ title: 'Archivo invalido', text: error, icon: 'warning' });
        }
    });
    actualizarCampoComprobante();
    lista = producto;
    clientes = cliente;
    reconstruirDisponible();

    ident.value = '';
    modal =  new Modal(`#cuenta${actual.numero}`)
    initModalReciboVenta();
    pago.value = '';
    const numeroInicial = actual?.numero || 1;
    for (let n = 0; n < cuentas.length; n++) {
        cuentas[n].numero = n+1;
        actual = cuentas[n];
        actual.total = 0;
        actual.capital = 0;
        if(n>0){
            newTab(cuentas[n].numero);
        }else{
            addEvento(cuentas[n].numero);
        }
        if(cuentas[n].cliente)document.querySelector(`#cuenta${cuentas[n].numero}-tab`).innerText = cuentas[n].cliente.nombre.toUpperCase();
        const tabla = document.querySelector(`#cuenta${cuentas[n].numero} .tbody`)
        cuentas[n].acumulado.forEach(op=>{
            let idx = disponible.findIndex(item => item.id == op.id);
            if(idx < 0) idx = confirmaDisponibilidad(op, -1);
            addEventoTabla(op,tabla,idx);
        })
    }
    actual = cuentas.find(c => c.numero === numeroInicial) || cuentas[0];
    actualizar();
    
    addCuenta.addEventListener('click',function(){
        cuenta_conteo++;
        cuenta = {
            numero:cuenta_conteo,
            cliente: null,
            acumulado: [],
            total: 0.00,
            capital: 0.00
        }
        cuentas.push(cuenta);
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
    //                 find_cliente(op.id);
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
            actual.total = parseFloat(actual.total.toFixed(2))
            if(parseInt(pago.value) >= actual.total){
                const fecha = fecha_hora();
                const tipoPago = parseInt(_tipo.value, 10);
                const montoRecibido = parseFloat(pago.value);
                if (tipoPago === TIPO_TRANSFERENCIA) {
                    const archivo = inputComprobante?.files?.[0] || null;
                    const errorArchivo = validarComprobanteCliente(archivo);
                    if (errorArchivo) {
                        Swal.fire({ title: 'Comprobante', text: errorArchivo, icon: 'warning' });
                        return;
                    }
                    const phpCheck = await validarComprobantePhp(archivo);
                    if (!phpCheck.ok) {
                        Swal.fire({ title: 'Comprobante', text: phpCheck.error, icon: 'warning' });
                        return;
                    }
                }
                Swal.showLoading();
                const result = await guardar_venta(fecha, tipoPago);
                Swal.close();
                if (result?.ok) {
                    modal.modal.style.display = 'none';
                    const resumen = aplicarEncfEnResumen(
                        capturarResumenVenta(result.id, fecha, tipoPago, montoRecibido)
                    );

                    limpiar(true);
                    mostrarReciboVenta(resumen);
                    if (tipoPago === 1) cargarCuadre(false);
                } else {
                    Swal.fire({
                        title:'Error',
                        text: result?.error || 'No se pudo registrar la venta',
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
    cargarCuadre(true);
}

function setActivePosTab(numero) {
    document.querySelectorAll('.pos-tab-link').forEach((el) => {
        el.classList.remove('active');
    });
    document.querySelector(`#cuenta${numero}-tab`)?.classList.add('active');
}

function posTabPaneHtml(conteo) {
    return `
        <div class="pos-tab-body">
            <div class="row g-3 pos-tab-row">
                <div class="col-lg-10 pos-table-col">
                    <div class="table-wrap pos-cart-wrap">
                        <div class="lista table-scroll-y">
                            <table class="table table-bodega table-hover align-middle mb-0">
                                <thead>
                                    <tr>
                                        <th scope="col">Cantidad</th>
                                        <th scope="col">Descripcion</th>
                                        <th scope="col">Precio</th>
                                        <th scope="col">Total</th>
                                        <th scope="col">Eliminar</th>
                                    </tr>
                                </thead>
                                <tbody class="tbody"></tbody>
                            </table>
                        </div>
                    </div>
                </div>
                <div class="col-lg-2 pos-controls-col">
                    <div class="pos-side-panel">
                        <div class="pos-action-stack">
                            <button type="button" class="btn btn-success agregar w-100">Pagar</button>
                            <button type="button" class="btn btn-outline-danger abortar w-100">Cancelar cuenta</button>
                            <button type="button" class="btn btn-info abonar aborta-cierra w-100" style="display: none;">Abonar</button>
                        </div>
                        <div class="busqueda_opciones pos-search-panel">
                            <label class="form-label small text-muted mb-1">Buscar producto</label>
                            <input class="busqueda form-control" type="text" placeholder="Codigo o nombre..." autocomplete="off">
                            <menu class="opciones" type="context"></menu>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function newTab(conteo){
    const newLink = document.createElement('li');
    newLink.classList.add('nav-item');
    newLink.role ="presentation";
    newLink.innerHTML = `
        <div class="btn-group pos-tab-group" role="group">
            <button
                class="nav-link pos-tab-link"
                id="cuenta${conteo}-tab"
                data-bs-toggle="tab"
                data-bs-target="#cuenta${conteo}"
                type="button"
                role="tab"
                aria-controls="cuenta${conteo}"
                aria-selected="false"
            >
                Cuenta ${conteo}
            </button>
            <button type="button" class="btn btn-sm btn-outline-danger" id="cuenta${conteo}-del">×</button>
        </div>
    `;
    document.getElementById('myTab').appendChild(newLink);
    const tab = document.querySelector('.tab-content');
    const newTabPanel = document.createElement('div');
    newTabPanel.classList.add('tab-pane', 'fade');
    newTabPanel.id = `cuenta${conteo}`;
    newTabPanel.role = 'tabpanel';
    newTabPanel['aria-labelledby'] = `cuenta${conteo}-tab`;
    newTabPanel.innerHTML = posTabPaneHtml(conteo);
    
    tab.appendChild(newTabPanel);
    addEvento(conteo);
}

function addEvento(conteo){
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
            actual = cuentas.find(c => c.numero === parseInt(e.target.getAttribute('data-bs-target').replace('#cuenta','')));
            setActivePosTab(actual.numero);
            modal =  new Modal(`#cuenta${actual.numero}`);
            pago.value = '';
            actualizar();
    });

    if(borrar){
        borrar.addEventListener('click',e=>{ 
            const tabBorrado = cuentas.find(c => c.numero === parseInt(e.target.getAttribute('id').split('-')[0].replace('cuenta','')));
            if(!tabBorrado) return;

            if(tabBorrado.acumulado.length>0){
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
                        const lineas = (tabBorrado.acumulado || []).slice();
                        cuentas = cuentas.filter(c=>c.numero !== tabBorrado.numero);
                        if(actual.numero == tabBorrado.numero){
                            actual = cuentas.find(c=>c.numero == (cuentas[cuentas.length-1].numero));
                        }
                        link.parentElement.parentElement.remove();
                        tab.remove();
                        lineas.forEach(op => confirmaDisponibilidad(op, disponible.findIndex(d => d.id == op.id)));
                        setActivePosTab(actual.numero);
                        document.getElementById(`cuenta${actual.numero}-tab`)?.setAttribute('aria-selected','true');
                        const pane = document.getElementById(`cuenta${actual.numero}`);
                        if (pane) {
                            pane.classList.add('show', 'active');
                        }
                        actualizar()
        }
        });
    }

    busqueda.addEventListener('input',(e)=>{
        borrarOpciones(opciones);
        filtrado = lista.filter(op => ((op.descripcion.toLowerCase().includes(e.target.value)|| op.codigo == e.target.value) && quedaProducto(op) > 0));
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
        const resultado = await guardar_venta(fecha, 4, true);
        Swal.close();
        if (resultado?.ok) {
            const resumen = aplicarEncfEnResumen(capturarResumenVenta(resultado.id, fecha, 4, null));
            ident.value = '';
            if (actual.cliente) {
                actual.cliente.deuda = parseFloat(actual.cliente.deuda) + actual.total;
            }
            limpiar(true);
            mostrarReciboVenta(resumen);
        } else {
            Swal.fire("Ha ocurrido un error", "", "error");
        }
        Swal.hideLoading();
    });
    actualizar();
}

function num(valor) {
    const n = parseFloat(valor);
    return Number.isFinite(n) ? n : 0;
}

function redondear(valor) {
    return Math.round(num(valor) * 100) / 100;
}

function productoVivo(op) {
    if (!op) return op;
    return lista.find(p => p.id == op.id) || agotado.find(p => p.id == op.id) || op;
}

function cantidadEnCuentas(id) {
    return redondear(cuentas.reduce((sum, c) => {
        const linea = (c.acumulado || []).find(a => a.id == id);
        return sum + (linea ? num(linea.cantidad) : 0);
    }, 0));
}

function quedaProducto(op) {
    const entrada = disponible.find(d => d.id == op.id);
    if (!entrada) return num(op.cantidad_disponible);
    return num(entrada.cantidad);
}

function avisarSinExistencia(op) {
    const nombre = op?.descripcion || 'Este producto';
    Swal.fire({
        toast: true,
        position: 'top-end',
        timer: 1800,
        showConfirmButton: false,
        icon: 'warning',
        title: `${nombre} no tiene más existencia`
    });
}

function refrescarTopeInputs(id) {
    const entrada = disponible.find(d => d.id == id);
    const queda = entrada ? num(entrada.cantidad) : 0;
    document.querySelectorAll(`[data-producto="${id}"]`).forEach(fila => {
        const input = fila.querySelector('input');
        if (!input) return;
        input.max = redondear(num(input.value) + queda).toFixed(2);
    });
}

function moverEntreListas(op, i) {
    if (!op || op.id == null || !disponible[i]) return;
    const queda = num(disponible[i].cantidad);
    const enAgotado = agotado.findIndex(item => item.id == op.id);
    if (queda <= 0) {
        if (enAgotado >= 0) return;
        const enLista = lista.findIndex(item => item.id == op.id);
        if (enLista < 0) return;
        agotado.push(lista[enLista]);
        lista.splice(enLista, 1);
        return;
    }
    if (enAgotado < 0) return;
    lista.push(agotado[enAgotado]);
    agotado.splice(enAgotado, 1);
}

function recortarExceso(id, exceso) {
    for (let t = cuentas.length - 1; t >= 0 && exceso > 0; t--) {
        const linea = (cuentas[t].acumulado || []).find(a => a.id == id);
        if (!linea) continue;
        const cant = num(linea.cantidad);
        if (cant <= exceso) {
            exceso = redondear(exceso - cant);
            cuentas[t].acumulado = cuentas[t].acumulado.filter(a => a.id != id);
        } else {
            linea.cantidad = redondear(cant - exceso);
            linea.total = redondear(num(linea.cantidad) * num(linea.precio));
            linea.capital = redondear(num(linea.precio_compra) * num(linea.cantidad));
            exceso = 0;
        }
    }
}

function reconstruirDisponible() {
    const vistos = [];
    cuentas.forEach(c => {
        (c.acumulado || []).forEach(a => {
            if (!vistos.some(id => id == a.id)) vistos.push(a.id);
        });
    });
    disponible = vistos.map(id => {
        const prod = lista.find(p => p.id == id) || agotado.find(p => p.id == id);
        const tope = num(prod ? prod.cantidad_disponible : 0);
        let usado = cantidadEnCuentas(id);
        if (usado > tope) {
            recortarExceso(id, redondear(usado - tope));
            usado = cantidadEnCuentas(id);
        }
        return {
            id: prod ? prod.id : id,
            cantidad: redondear(Math.max(0, tope - usado))
        };
    });
    disponible.forEach((d, i) => {
        const prod = productoVivo(d);
        if (prod && prod.descripcion) moverEntreListas(prod, i);
    });
}

function addEventoTabla(op = producto, tabla,i) {
    const quedaLinea = i >= 0 && disponible[i] ? num(disponible[i].cantidad) : 0;
    // Creacion de div que se agregara a la tabla
    const nuevo = document.createElement('tr');
    nuevo.dataset.producto = op.id;
    // Creacion de boton eliminar
    const td_nuevo_count = document.createElement('td');
    td_nuevo_count.scope = "row";
    const nuevo_count = document.createElement('INPUT');
    nuevo_count.type = 'number';
    nuevo_count.step = 'any';
    nuevo_count.value = op.cantidad;
    nuevo_count.min = 0;
    nuevo_count.max = redondear(num(op.cantidad) + quedaLinea).toFixed(2);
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
    nuevo_count.addEventListener('focus', () => {
        const entrada = disponible.find(d => d.id == op.id);
        const queda = entrada ? num(entrada.cantidad) : 0;
        nuevo_count.max = redondear(num(nuevo_count.value) + queda).toFixed(2);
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
            for(let k = 0;k<actual.acumulado.length;k++) { 
                const a = actual.acumulado[k];
                if(a.id == op.id){
                    const anterior = num(a.cantidad);
                    const tope = num(productoVivo(op).cantidad_disponible);
                    const otros = redondear(Math.max(0, cantidadEnCuentas(op.id) - anterior));
                    const maxLinea = redondear(Math.max(0, tope - otros));
                    let nuevo = num(e.target.value);
                    if (nuevo > maxLinea) nuevo = maxLinea;
                    if (nuevo < 0) nuevo = 0;
                    e.target.value = nuevo;
                    a.cantidad = nuevo;
                    a.total = num(a.cantidad)*num(a.precio);
                    a.capital = isNaN(op.precio_compra*a.cantidad)? 0:(num(op.precio_compra)*num(a.cantidad));
                    if( a.condicion != null){
                        a.total = (a.cantidad*a.precio)-(parseInt(a.cantidad / a.condicion)*num(a.descontar));
                    }
                    total_P.textContent = formato_precio(a.total);
                }
                actual.total += num(a.total);
                actual.capital += num(a.capital);
            };
            confirmaDisponibilidad(op, disponible.findIndex(d => d.id == op.id));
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
    actual.total += parseFloat(op.precio*op.cantidad);
    op.total = parseFloat(op.precio * op.cantidad);        
    actual.capital += parseFloat(op.capital);
    nuevo_eliminar.addEventListener('click',(t)=>{
        const fila = t.target.parentElement.parentElement;
        const cantidadFila = num(fila.children[0].firstElementChild.value);
        actual.acumulado = actual.acumulado.filter(c=> c.id != op.id)
        actual.total-=(op.precio*cantidadFila);
        actual.capital -= op.capital;
        fila.remove();
        confirmaDisponibilidad(op, disponible.findIndex(d => d.id == op.id));
        actualizar();
    });
    op.total = parseFloat(op.total).toFixed(2)
    total_P.textContent = formato_precio(op.total);
    
    //console.log(nuevo_count);
    nuevo.id = 'p'+op.id; // op.codigo
    td_nuevo_count.appendChild(nuevo_count);
    nuevo.appendChild(td_nuevo_count);
    nuevo.appendChild(descripcion);
    nuevo.appendChild(precio)
    td_nuevo_eliminar.appendChild(nuevo_eliminar);
    nuevo.appendChild(total_P);
    nuevo.appendChild(td_nuevo_eliminar);
    tabla.appendChild(nuevo);
}


function Actualizar_precios() {
    for(let i = 0;i<lista.length;i++ ){
        lista[i].precio = (parseFloat(lista[i].precio)+(parseFloat(lista[i].precio) *lista[i].porciento )).toFixed(2);
    }
}
function agregar(op = producto,tabla){
    if(!op || op.id == null) return;
    const tope = num(productoVivo(op).cantidad_disponible);
    const queda = redondear(tope - cantidadEnCuentas(op.id));
    if(queda <= 0){
        avisarSinExistencia(op);
        return;
    }

    const confirma = document.querySelector(`#cuenta${actual.numero} #p${op.id}`);
    if(confirma ){
        const input = confirma.firstChild.firstChild;
        const paso = Math.min(1, queda);
        input.value = redondear(num(input.value) + paso);
        actual.total = 0;
        actual.capital = 0;
        for(let k = 0;k<actual.acumulado.length;k++){
            const c = actual.acumulado[k];
            if(c.id == op.id){
                c.cantidad = num(input.value);
                c.total = num(c.cantidad)*num(op.precio);
                c.capital = num(c.precio_compra)*num(c.cantidad);
                if( c.condicion != null){
                    c.total = (c.cantidad*op.precio)-((c.cantidad / c.condicion)*num(c.descontar));
                }
                confirma.children[confirma.children.length-2].textContent = formato_precio(c.total);
            }
            actual.capital += num(c.capital);
            actual.total += num(c.total);
        }
        const idx = confirmaDisponibilidad(op, disponible.findIndex(d => d.id == op.id));
        input.max = redondear(num(input.value) + num(disponible[idx].cantidad)).toFixed(2);
    }else{
        const paso = Math.min(num(op.cantidad) || 1, queda);
        const obj = {
            cantidad: paso,
            id: op.id,
            descripcion: op.descripcion,
            precio:op.precio,
            total:0,
            capital:redondear(num(op.precio_compra) * paso),
            precio_compra:op.precio_compra??0,
            descuento: op.descuento,
            condicion:op.condicion,
            descontar:op.descontar,
            cantidad_disponible:tope
        }
        actual.acumulado = [...actual.acumulado, obj];
        const idx = confirmaDisponibilidad(obj, -1);
        addEventoTabla(obj,tabla, idx);
    }
    actualizar();
}

function confirmaDisponibilidad(op, i){
    const prod = productoVivo(op);
    const id = prod?.id ?? op.id;
    if (i == null || i < 0 || !disponible[i] || disponible[i].id != id) {
        i = disponible.findIndex(d => d.id == id);
    }
    const tope = num(prod?.cantidad_disponible);
    const usado = cantidadEnCuentas(id);
    const queda = redondear(Math.max(0, tope - usado));
    if (i < 0) {
        disponible.push({ id, cantidad: queda });
        i = disponible.length - 1;
    } else {
        disponible[i].id = id;
        disponible[i].cantidad = queda;
    }
    moverEntreListas(prod, i);
    refrescarTopeInputs(id);
    return i;
}

function borrarOpciones(opciones){
    //borra todos los elementos de la busqueda
    while(opciones.firstChild){
        opciones.firstChild.remove()
    }
}
function actualizar(){
    localStorage.removeItem('cuentas');
    localStorage.removeItem('disponible');
    const abonar = document.querySelector(`#cuenta${actual.numero} .abonar`);
    if(actual.acumulado.length == 0){
        modal.btn.disabled = true;
        abonar.disabled = true;
    }else{
        modal.btn.disabled = false;
        abonar.disabled = false;
    }
    
    const tab = document.querySelector(`#cuenta${actual.numero}-tab`);
    if(isNaN(actual.total) || actual.total == 0){ 
        precio_t.innerText = "$0.00"; 
    }else { 
        precio_t.innerText =  formato_precio((actual.total).toFixed(2));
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
    localStorage.setItem('disponible',JSON.stringify(disponible));
}
function limpiar(vendido = false) { 
    const tabla = document.querySelector(`#cuenta${actual.numero} .tbody`)
    while(tabla.firstChild){
        tabla.firstChild.remove();
    }
    const lineas = actual.acumulado.slice();
    actual.cliente = null;
    actual.acumulado = [];
    actual.total=0;
    actual.capital = 0;
    pago.value = '';
    if (inputComprobante) {
        inputComprobante.value = '';
    }
    actualizarCampoComprobante();
    lineas.forEach(ap=>{
        const prod = productoVivo(ap);
        if(vendido && prod){
            prod.cantidad_disponible = redondear(Math.max(0, num(prod.cantidad_disponible) - num(ap.cantidad)));
        }
        confirmaDisponibilidad(ap, disponible.findIndex(d => d.id == ap.id));
    });
    actualizar();
}

async function guardar_venta(fecha, tipo,deuda=false){
    try {     
        let newAcumulado = {
            venta :{
                total: actual.total,
                capital: actual.capital,
                fecha: fecha,
                tipo_pago:tipo
            },
            productos: []
        };
        if(actual.cliente){
            newAcumulado.cliente = {
                id: actual.cliente.id,
                deuda: deuda
            }
        }
        actual.acumulado.forEach(info=>{
            newAcumulado['productos'].push( {
                producto_id:info.id,
                cantidad: info.cantidad,
                total: info.total,
                capital: info.capital 
                }
            );
        });
        const esTransferencia = parseInt(tipo, 10) === TIPO_TRANSFERENCIA;
        const archivo = inputComprobante?.files?.[0] || null;
        let insert;
        if (esTransferencia) {
            const form = new FormData();
            form.append('payload', JSON.stringify(newAcumulado));
            form.append('comprobante', archivo);
            insert = await apiFetch(`venta`, {
                method: "POST",
                body: form
            });
        } else {
            insert = await apiFetch(`venta`, {
                headers: {
                    'Content-Type':'application/json'
                },
                method: "POST",
                body: JSON.stringify(newAcumulado)
            });
        }
        const body = await insert.json();
        if (insert.ok && body.id) {
            Swal.hideLoading();
            return { ok: true, id: body.id };
        }
        const mensajeError = formatearErrorApi(body?.error) || 'No se pudo registrar la venta';
        if (body?.error) {
            console.warn(body.error);
        }
        return { ok: false, error: mensajeError };
    } catch (error) {
        console.log(error);
    }
    return { ok: false };
}

function actualizarCampoComprobante() {
    const esTransferencia = parseInt(_tipo?.value, 10) === TIPO_TRANSFERENCIA;
    wrapComprobante?.classList.toggle('d-none', !esTransferencia);
    if (!esTransferencia && inputComprobante) {
        inputComprobante.value = '';
    }
}

function validarComprobanteCliente(file) {
    if (!file) {
        return 'Debes adjuntar el comprobante de la transferencia';
    }
    if (file.size <= 0) {
        return 'El archivo esta vacio';
    }
    if (file.size > COMPROBANTE_MAX_BYTES) {
        return 'La imagen no puede superar 5 MB';
    }
    const tipo = String(file.type || '').toLowerCase();
    if (!COMPROBANTE_TIPOS.includes(tipo)) {
        return 'Solo se permiten imagenes JPG, PNG, WEBP o GIF';
    }
    return '';
}

async function validarComprobantePhp(file) {
    try {
        const form = new FormData();
        form.append('comprobante', file);
        const resp = await fetch('/validar-transferencia.php', {
            method: 'POST',
            credentials: 'same-origin',
            body: form
        });
        const body = await resp.json();
        if (body?.ok) {
            return { ok: true };
        }
        return { ok: false, error: body?.error || 'El comprobante no es valido' };
    } catch (error) {
        console.log(error);
        return { ok: false, error: 'No se pudo validar el comprobante' };
    }
}

function formatearErrorApi(error) {
    if (!error) {
        return '';
    }
    if (typeof error === 'string') {
        return error;
    }
    if (Array.isArray(error)) {
        return error.filter(Boolean).join('. ');
    }
    return '';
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
                <h3 style="font-size:large;" >Identificación: ${cliente.cedula}</h3>`,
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

const DENOMINACIONES = [2000, 1000, 500, 200, 100, 50, 25, 10, 5, 1];
let cuadreEstado = null;
let cuadreModo = null;
let cuadreListo = false;
let cuadreBloqueado = false;

function prepararCuadre() {
    if (cuadreListo) return;
    cuadreListo = true;
    const modal = document.getElementById('modalCuadre');
    document.getElementById('cerrar-cuadre')?.addEventListener('click', cerrarModalCuadre);
    document.getElementById('btn-cuadre')?.addEventListener('click', async () => {
        const modal = document.getElementById('modalCuadre');
        if (modal?.style.display === 'block' && cuadreBloqueado) return;
        if (!document.querySelector('#modalCuadre [data-den]')) {
            await cargarCuadre(false);
        }
        abrirModalCuadre(!cuadreEstado?.apertura || Boolean(cuadreEstado?.cierre));
    });
    modal?.addEventListener('click', (e) => {
        if (e.target === modal) cerrarModalCuadre();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal?.style.display === 'block') {
            if (cuadreBloqueado) e.preventDefault();
            else cerrarModalCuadre();
        }
    });
}

function abrirModalCuadre(bloqueado) {
    const modal = document.getElementById('modalCuadre');
    const cerrar = document.getElementById('cerrar-cuadre');
    if (!modal) return;
    cuadreBloqueado = Boolean(bloqueado);
    if (cerrar) cerrar.style.display = cuadreBloqueado ? 'none' : '';
    modal.style.display = 'block';
}

function cerrarModalCuadre() {
    if (cuadreBloqueado) return;
    const modal = document.getElementById('modalCuadre');
    if (modal) modal.style.display = 'none';
    if (cuadreModo) {
        cuadreModo = null;
        pintarCuadre();
    }
}

async function cargarCuadre(abrirSiFalta) {
    prepararCuadre();
    const data = await cargar('cuadre/hoy', 'cuadre');
    if (!data || Array.isArray(data) || data.error) return;
    cuadreEstado = data;
    pintarCuadre();
    if ((abrirSiFalta && !data.apertura) || data.cierre) {
        abrirModalCuadre(true);
    }
}

function marcarEstadoCuadre(estado) {
    const badge = document.getElementById('cuadre-estado');
    if (!badge) return;
    badge.className = 'badge ms-1';
    if (!estado?.apertura) {
        badge.classList.add('text-bg-warning');
        badge.textContent = 'Pendiente';
        return;
    }
    if (!estado.cierre) {
        badge.classList.add('text-bg-info');
        badge.textContent = 'Abierto';
        return;
    }
    badge.classList.add(estado.diferencia === 0 ? 'text-bg-success' : 'text-bg-danger');
    badge.textContent = estado.diferencia === 0 ? 'Cuadra' : 'Cerrado';
}

function htmlResumenCuadre(estado) {
    if (!estado?.apertura) return '';
    const cierre = estado.cierre
        ? `<div class="col-6 col-md-3"><div class="card border-0 bg-light h-100"><div class="card-body py-2"><div class="small text-muted">Contado al cierre</div><div class="fw-semibold">${formato_precio(num(estado.cierre.monto).toFixed(2))}</div></div></div></div>`
        : '';
    const diferencia = estado.diferencia === null ? '' : `
        <p class="mb-3 ${estado.diferencia === 0 ? 'text-success' : 'text-danger'}">
            ${estado.diferencia === 0
                ? 'Cuadra. El efectivo contado es el que debía haber.'
                : estado.diferencia > 0
                    ? `Sobra ${formato_precio(num(estado.diferencia).toFixed(2))}.`
                    : `Falta ${formato_precio(Math.abs(num(estado.diferencia)).toFixed(2))}.`}
        </p>`;
    return `
        <div class="row g-2 mb-3">
            <div class="col-6 col-md-3"><div class="card border-0 bg-light h-100"><div class="card-body py-2"><div class="small text-muted">Apertura</div><div class="fw-semibold">${formato_precio(num(estado.apertura.monto).toFixed(2))}</div></div></div></div>
            <div class="col-6 col-md-3"><div class="card border-0 bg-light h-100"><div class="card-body py-2"><div class="small text-muted">Efectivo vendido</div><div class="fw-semibold">${formato_precio(num(estado.efectivo).toFixed(2))}</div></div></div></div>
            <div class="col-6 col-md-3"><div class="card border-0 bg-light h-100"><div class="card-body py-2"><div class="small text-muted">Debe haber</div><div class="fw-semibold">${formato_precio(num(estado.esperado).toFixed(2))}</div></div></div></div>
            ${cierre}
        </div>
        ${diferencia}
    `;
}

function htmlDenominaciones() {
    const filas = DENOMINACIONES.map((valor) => `
        <tr>
            <td>${formato_precio(valor)}</td>
            <td style="max-width: 8rem;"><input type="number" min="0" step="1" class="form-control form-control-sm" data-den="${valor}" value="0"></td>
            <td class="text-end" data-sub="${valor}">${formato_precio('0')}</td>
        </tr>
    `).join('');
    return `
        <div class="table-responsive" style="max-width: 28rem;">
            <table class="table table-sm align-middle mb-2">
                <thead><tr><th>Billete / moneda</th><th>Cantidad</th><th class="text-end">Subtotal</th></tr></thead>
                <tbody>${filas}</tbody>
            </table>
        </div>
        <p class="fs-5 fw-semibold mb-3">Contado: <span id="cuadre-contado">${formato_precio('0')}</span></p>
    `;
}

function actualizarTotalConteo() {
    let total = 0;
    DENOMINACIONES.forEach((valor) => {
        const cantidad = num(document.querySelector(`#cuadre-panel [data-den="${valor}"]`)?.value);
        const sub = redondear(valor * cantidad);
        total += sub;
        const celda = document.querySelector(`#cuadre-panel [data-sub="${valor}"]`);
        if (celda) celda.textContent = formato_precio(sub.toFixed(2));
    });
    total = redondear(total);
    const contado = document.getElementById('cuadre-contado');
    if (contado) contado.textContent = formato_precio(total.toFixed(2));
    return total;
}

function pintarCuadre() {
    const panel = document.getElementById('cuadre-panel');
    if (!panel || !cuadreEstado) return;
    marcarEstadoCuadre(cuadreEstado);
    const estado = cuadreEstado;
    let cuerpo = htmlResumenCuadre(estado);
    if (!estado.apertura || cuadreModo === 'cierre') {
        const esCierre = Boolean(estado.apertura);
        cuerpo += `
            <h2 class="h5">${esCierre ? 'Cuadre de cierre' : 'Cuadre de apertura'}</h2>
            <p class="text-muted">${esCierre
                ? `Cuenta el efectivo que hay en la caja. Con lo vendido en efectivo, debe haber ${formato_precio(num(estado.esperado).toFixed(2))}.`
                : 'Primer inicio del día. Cuenta el efectivo que hay en la caja antes de vender.'}</p>
            ${htmlDenominaciones()}
            <button type="button" class="btn btn-success" id="guardar-cuadre">${esCierre ? 'Guardar cierre' : 'Guardar apertura'}</button>
        `;
    } else if (!estado.cierre) {
        cuerpo += `<button type="button" class="btn btn-outline-primary" id="iniciar-cierre">Hacer cuadre de cierre</button>`;
    } else {
        cuerpo += `<p class="text-muted">La caja de hoy ya cerró. No se pueden registrar más ventas.</p>
            <button type="button" class="btn btn-danger" id="salir-caja">Salir</button>`;
    }
    panel.innerHTML = cuerpo;
    panel.querySelectorAll('[data-den]').forEach((input) => {
        input.addEventListener('input', actualizarTotalConteo);
    });
    document.getElementById('guardar-cuadre')?.addEventListener('click', async (e) => {
        e.currentTarget.disabled = true;
        const monto = actualizarTotalConteo();
        const ruta = estado.apertura ? 'cuadre/cierre' : 'cuadre/apertura';
        await guardarCuadre(ruta, monto);
        if (document.body.contains(e.currentTarget)) e.currentTarget.disabled = false;
    });
    document.getElementById('iniciar-cierre')?.addEventListener('click', () => {
        cuadreModo = 'cierre';
        pintarCuadre();
    });
    document.getElementById('salir-caja')?.addEventListener('click', () => {
        cerrarSesionCaja();
    });
}

async function guardarCuadre(ruta, monto) {
    const res = await apiFetch(ruta, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ monto })
    });
    const body = await res.json();
    if (!res.ok || body?.error) {
        const texto = Array.isArray(body?.error) ? body.error.join(' ') : (body?.error || 'No se pudo guardar');
        Swal.fire({ title: 'Cuadre', text: texto, icon: 'error' });
        return;
    }
    const cerroApertura = ruta.endsWith('apertura');
    cuadreEstado = body;
    cuadreModo = null;
    cuadreBloqueado = false;
    pintarCuadre();
    if (cerroApertura) {
        cerrarModalCuadre();
        return;
    }
    await Swal.fire({
        title: 'Caja cerrada',
        text: 'La sesión se cerrará para que no se registren más ventas.',
        icon: 'success',
        timer: 1600,
        showConfirmButton: false
    });
    await cerrarSesionCaja();
}

async function cerrarSesionCaja() {
    try {
        const consulta = await apiFetch('usuario/logout', { method: 'POST' });
        const result = await consulta.json();
        if (typeof clearUiSession === 'function') {
            await clearUiSession();
        }
        window.location.href = result?.ruta || '/auth/login';
    } catch (error) {
        window.location.href = '/auth/login';
    }
}

async function abonar_compra(ventaId) {
    try {
        let newAcumulado = {
            cliente_id: actual.cliente.id,
            venta: ventaId
        };

        const insert = await apiFetch('compra_cliente', {
            method: "POST",
            body: JSON.stringify(newAcumulado)
        });
        const resultado = await insert.json();
        
    } catch (error) {
        console.log(error); 
    }
}