// document.addEventListener('DOMContentLoaded',()=>{
//     inicio();    
// });

const input_Id = document.getElementById('Id');
const input_producto_id = document.getElementById('producto_id');
const input_codigo = document.getElementById("codigo");
const input_descripcion = document.getElementById("descripcion");
const input_precio = document.getElementById("precio");
const input_tipo = document.getElementById('tipos');
const input_tipo_catalogo = document.getElementById('tipo_catalogo');
const input_buscar_catalogo = document.getElementById('buscar_catalogo');
const catalogo_resultados = document.getElementById('catalogo_resultados');
const bloque_buscar_catalogo = document.getElementById('bloque-buscar-catalogo');
const btn_crear_producto = document.getElementById('crear-producto-nuevo');
const aviso_producto_nuevo = document.getElementById('aviso-producto-nuevo');
const input_desc = document.getElementById('descuento');
const input_descontar = document.getElementById('descontar');
const input_cond = document.getElementById('condicion'); 
const compra = document.getElementById('compra');
const input_capital = document.getElementById('capital');
const tbody = document.getElementById("tbody");
const desc =document.querySelector('.desc');
const avisoEdicion = document.getElementById('producto-edicion-aviso');
const bloqueTipoCatalogo = document.getElementById('bloque-tipo-catalogo');
const bloqueTipoSelect = document.getElementById('bloque-tipo-select');
let tipos = [];
let productos = [
    {
        Id:Number,
        codigo:String,
        descripcion:String,
        precio:Number,
        precio_sugerido:Number,
        tipoId:Number,
        tipo:String,
        precio_compra:Number,
        condicion:Number,
        descontar:Boolean
    }
];
let filtro = [];
let catalogo_filtro = [];
let modal;
let catalogoBusquedaTimer = null;
let esModoAgregar = true;
let esProductoNuevo = false;

async function inicio(){
    Swal.showLoading();
    const [tipo_producto,producto] = await Promise.all([
        cargar("tipo_producto",'tipo producto'),cargar('producto',"productos")
    ]);
    tipos = tipo_producto; 
    productos = producto; 
    filtro = productos;
    mostrar_productos();
    modal = new Modal();
    input_cond.min = '2';
    input_desc.addEventListener('change', (e) => {
        if (e.target.checked) {
            desc.style.display = 'block';
        } else {
            desc.style.display = 'none';
        }
        sincronizarCamposDescuentoEnEdicion();
    });
    modal.btn.addEventListener("click",()=>{
        document.getElementById("guardar").textContent = "Guardar";
        mostrar_tipos();
    });
    if (input_buscar_catalogo) {
        input_buscar_catalogo.addEventListener('input', (e) => {
            programarBusquedaCatalogo(e.target.value);
        });
        input_buscar_catalogo.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                ocultarResultadosCatalogo();
            }
            if(e.key === 'Enter'){
                const primero = catalogo_resultados.firstElementChild;
                if (!primero) {
                    return;
                }
                if (primero.dataset.crear === '1') {
                    e.preventDefault();
                    activarModoProductoNuevo();
                    return;
                }
                const item = catalogo_filtro.find(op => String(idCatalogo(op)) === String(primero.id));
                if (item) {
                    seleccionarProductoCatalogo(item);
                }
            }
        });
    }
    document.getElementById("filtro").value ="";
    document.getElementById("filtro").addEventListener('keypress',(e)=>{
        if(e.key === 'Enter'){
            productos_filtro = productos.filter(op=> op.descripcion.toLowerCase().includes(e.target.value.toLowerCase()) || op.codigo == e.target.value.toLowerCase())
            if(e.target.value == "") productos_filtro = productos;
            mostrar_productos();
            e.target.value = ''
        }
    });
    document.getElementById("filtro").addEventListener("input",(e)=>{
        filtro = productos.filter(op=> op.descripcion.toLowerCase().includes(e.target.value.toLowerCase()) || op.codigo == e.target.value.toLowerCase())
        if(e.target.value == "") filtro = productos;
        mostrar_productos(); 
    });
    if (btn_crear_producto) {
        btn_crear_producto.addEventListener('click', () => activarModoProductoNuevo());
    }
    modal.btn_guardar.addEventListener("click",()=>{
        const editando = parseInt(input_Id.value, 10) > 0;
        const productoSeleccionado = parseInt(input_producto_id && input_producto_id.value, 10) > 0;

        if (!editando && !productoSeleccionado) {
            if (!esProductoNuevo) {
                error(input_buscar_catalogo || input_codigo, 'Busque un producto o creelo si no esta en el catalogo');
            } else if (input_codigo.value.trim().length < 4) {
                error(input_codigo, 'El codigo debe tener al menos 4 caracteres');
            } else if (input_descripcion.value.trim().length < 3) {
                error(input_descripcion, 'La descripcion debe tener al menos 3 caracteres');
            } else if (!(parseInt(input_tipo.value, 10) > 0)) {
                error(input_tipo, 'Seleccione un tipo');
            }
        }

        if (document.querySelector('.modal-content .error') || document.querySelector('p.error')) {
            return;
        }
        Swal.showLoading();
        const obj = {
            id: input_Id.value,
            producto_id: productoSeleccionado ? input_producto_id.value : '',
            codigo: input_codigo.value.trim(),
            descripcion: input_descripcion.value.trim(),
            precio: parseFloat(input_precio.value)?? 0,
            decuento: input_desc.checked,
            condicion: input_cond.value == ""?null:input_cond.value,
            descontar: input_descontar.value==""?null:input_descontar.value,
            tipo: input_tipo.value,
            precio_compra: input_capital.value??0
        }

        guardar_producto(obj)
    });
    Swal.close();
}

function sincronizarCamposDescuentoEnEdicion() {
    if (esModoAgregar) {
        if (input_cond) {
            input_cond.disabled = false;
        }
        if (input_descontar) {
            input_descontar.disabled = false;
        }
        return;
    }
    const activo = input_desc && input_desc.checked;
    if (input_cond) {
        input_cond.disabled = !activo;
    }
    if (input_descontar) {
        input_descontar.disabled = !activo;
    }
}

function aplicarCamposSoloAgregar(habilitar) {
    document.querySelectorAll('.producto-solo-agregar').forEach((el) => {
        el.classList.toggle('d-none', !habilitar);
    });
    if (compra) {
        compra.style.display = habilitar ? '' : 'none';
    }
    if (input_capital) {
        input_capital.disabled = !habilitar;
    }
    if (input_buscar_catalogo) {
        input_buscar_catalogo.disabled = !habilitar;
    }
}

function aplicarCamposSoloLecturaEdicion(bloquear) {
    const campos = [input_codigo, input_descripcion, input_tipo_catalogo, input_tipo];
    campos.forEach((el) => {
        if (!el) {
            return;
        }
        el.disabled = bloquear;
        if (bloquear) {
            el.setAttribute('aria-disabled', 'true');
        } else {
            el.removeAttribute('aria-disabled');
        }
    });
    if (bloqueTipoSelect) {
        bloqueTipoSelect.classList.add('d-none');
    }
    if (bloqueTipoCatalogo) {
        bloqueTipoCatalogo.classList.toggle('d-none', false);
        if (input_tipo_catalogo) {
            input_tipo_catalogo.disabled = bloquear;
        }
    }
}

function idCatalogo(item) {
    return item && (item.id ?? item.Id) ? (item.id ?? item.Id) : '';
}

function aplicarCamposProductoNuevo(editable) {
    esProductoNuevo = editable;
    [input_codigo, input_descripcion].forEach((el) => {
        if (!el) {
            return;
        }
        el.readOnly = !editable;
        el.disabled = false;
        if (editable) {
            el.removeAttribute('tabindex');
        } else {
            el.setAttribute('tabindex', '-1');
        }
    });
    if (bloqueTipoSelect) {
        bloqueTipoSelect.classList.toggle('d-none', !editable);
        bloqueTipoSelect.style.display = editable ? '' : 'none';
    }
    if (input_tipo) {
        input_tipo.disabled = !editable;
        if (editable) {
            input_tipo.removeAttribute('tabindex');
            input_tipo.setAttribute('aria-hidden', 'false');
        } else {
            input_tipo.setAttribute('tabindex', '-1');
            input_tipo.setAttribute('aria-hidden', 'true');
        }
    }
    if (bloqueTipoCatalogo) {
        bloqueTipoCatalogo.classList.toggle('d-none', editable);
        bloqueTipoCatalogo.style.display = editable ? 'none' : '';
    }
    if (aviso_producto_nuevo) {
        aviso_producto_nuevo.classList.toggle('d-none', !editable);
    }
    if (btn_crear_producto) {
        btn_crear_producto.classList.toggle('d-none', editable);
    }
}

function activarModoProductoNuevo() {
    if (!esModoAgregar) {
        return;
    }
    const texto = input_buscar_catalogo ? input_buscar_catalogo.value.trim() : '';
    aplicarCamposProductoNuevo(true);
    if (input_producto_id) {
        input_producto_id.value = '';
    }
    if (texto && !input_codigo.value.trim() && !/\s/.test(texto)) {
        input_codigo.value = texto;
    } else if (texto && !input_descripcion.value.trim()) {
        input_descripcion.value = texto;
    }
    ocultarResultadosCatalogo();
    if (input_codigo) {
        input_codigo.focus();
    }
}

function setModoAgregarProducto() {
    esModoAgregar = true;
    esProductoNuevo = false;
    if (avisoEdicion) {
        avisoEdicion.classList.add('d-none');
    }
    aplicarCamposSoloAgregar(true);
    aplicarCamposSoloLecturaEdicion(false);
    if (input_codigo) {
        input_codigo.readOnly = true;
    }
    if (input_descripcion) {
        input_descripcion.readOnly = true;
    }
    if (input_tipo_catalogo) {
        input_tipo_catalogo.readOnly = true;
    }
    aplicarCamposProductoNuevo(false);
    if (input_precio) {
        input_precio.disabled = false;
    }
    if (input_desc) {
        input_desc.disabled = false;
    }
    sincronizarCamposDescuentoEnEdicion();
    limpiarSeleccionCatalogo();
}

function setModoEditarProducto() {
    esModoAgregar = false;
    aplicarCamposProductoNuevo(false);
    if (avisoEdicion) {
        avisoEdicion.classList.remove('d-none');
    }
    if (bloque_buscar_catalogo) {
        bloque_buscar_catalogo.classList.add('d-none');
    }
    aplicarCamposSoloAgregar(false);
    aplicarCamposSoloLecturaEdicion(true);
    if (input_codigo) {
        input_codigo.readOnly = true;
    }
    if (input_descripcion) {
        input_descripcion.readOnly = true;
    }
    if (input_precio) {
        input_precio.disabled = false;
    }
    if (input_desc) {
        input_desc.disabled = false;
    }
    if (aviso_producto_nuevo) {
        aviso_producto_nuevo.classList.add('d-none');
    }
    if (btn_crear_producto) {
        btn_crear_producto.classList.add('d-none');
    }
    sincronizarCamposDescuentoEnEdicion();
    ocultarResultadosCatalogo();
}

function limpiarSeleccionCatalogo() {
    if (input_producto_id) {
        input_producto_id.value = '';
    }
    if (input_buscar_catalogo) {
        input_buscar_catalogo.value = '';
    }
    if (input_tipo_catalogo) {
        input_tipo_catalogo.value = '';
    }
    ocultarResultadosCatalogo();
}

function ocultarResultadosCatalogo() {
    if (!catalogo_resultados) {
        return;
    }
    catalogo_resultados.innerHTML = '';
    catalogo_resultados.classList.add('d-none');
}

function programarBusquedaCatalogo(term) {
    if (!esModoAgregar) {
        return;
    }
    clearTimeout(catalogoBusquedaTimer);
    const q = String(term || '').trim();
    if (q.length < 2) {
        ocultarResultadosCatalogo();
        return;
    }
    catalogoBusquedaTimer = setTimeout(() => buscarEnCatalogo(q), 280);
}

async function buscarEnCatalogo(q) {
    if (!catalogo_resultados) {
        return;
    }
    try {
        const consulta = await apiFetch('producto/catalogo?q=' + encodeURIComponent(q));
        const items = await consulta.json();
        if (!Array.isArray(items) || items.length === 0) {
            catalogo_filtro = [];
            catalogo_resultados.innerHTML = '';
            const crear = document.createElement('button');
            crear.type = 'button';
            crear.dataset.crear = '1';
            crear.className = 'list-group-item list-group-item-action text-success';
            crear.textContent = 'No esta en el catalogo. Crear producto';
            crear.addEventListener('click', () => activarModoProductoNuevo());
            catalogo_resultados.appendChild(crear);
            catalogo_resultados.classList.remove('d-none');
            return;
        }
        catalogo_resultados.innerHTML = '';
        catalogo_filtro = items;
        items.forEach((item) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'list-group-item list-group-item-action';
            btn.id = idCatalogo(item);
            const vinculado = parseInt(item.vinculado, 10) === 1;
            btn.textContent = `${item.codigo} — ${item.descripcion} (${item.tipo || ''})`;
            if (vinculado) {
                btn.classList.add('disabled');
                btn.textContent += ' — ya en su empresa';
            } else {
                btn.addEventListener('click', () => seleccionarProductoCatalogo(item));
            }
            catalogo_resultados.appendChild(btn);
        });
        catalogo_resultados.classList.remove('d-none');
    } catch (e) {
        console.error(e);
    }
}

function seleccionarProductoCatalogo(item) {
    if (!item) {
        return;
    }
    if (parseInt(item.vinculado, 10) === 1) {
        error(input_buscar_catalogo, 'Este producto ya esta vinculado a su empresa');
        return;
    }
    aplicarCamposProductoNuevo(false);
    if (input_producto_id) {
        input_producto_id.value = idCatalogo(item);
    }
    input_codigo.value = item.codigo || '';
    input_descripcion.value = item.descripcion || '';
    if (input_tipo_catalogo) {
        input_tipo_catalogo.value = item.tipo || '';
    }
    input_tipo.value = item.tipoId || 0;
    if (input_buscar_catalogo) {
        input_buscar_catalogo.value = `${item.codigo} — ${item.descripcion}`;
    }
    ocultarResultadosCatalogo();
}

function mostrar_tipos(){
    setModoAgregarProducto();
    input_Id.value = 0;
    input_codigo.value = '';
    input_descripcion.value = '';
    input_precio.value = 0;
    input_tipo.value = 0;
    input_desc.checked =false;
    input_descontar.value = 0;
    input_cond.value = 0;
    input_capital.value = 0;
    compra.style.display = '';
    desc.style="display:none";

    const select = document.getElementById("tipos");
        if(select.children.length<=1){
            tipos.forEach(tipo => {
                const opcion = document.createElement("option");
                opcion.value = tipo.id;
                opcion.textContent = tipo.descripcion;
                select.appendChild(opcion);
            });
        }
        
}


function mostrar_productos() {
    while(tbody.firstElementChild){
        tbody.firstElementChild.remove();
    }
    for(let i = 0;i<filtro.length;i++){
        const op = filtro[i];
        const nuevo = document.createElement('TR');
        nuevo.id = `p${op.id}`;
        const codigo = document.createElement("td");
        codigo.textContent = op.codigo ?? '-';
        const descripcion = document.createElement("td");
        descripcion.textContent = op.descripcion
        const precio = document.createElement("td");
        precio.textContent = op.precio?? '-'
        const precio_sugerido = document.createElement("td");
        precio_sugerido.textContent = op.precio_sugerido?? '-'
        const descuento = document.createElement("td");
        descuento.textContent = op.descontar?? 'NO'
        const tipo = document.createElement("td");
        tipo.textContent = op.tipo_string;
        const precio_compra = document.createElement("td");
        precio_compra.textContent = (isNaN(parseFloat(op.precio_compra))? '-':parseFloat(op.precio_compra).toFixed(2));
        const editar = document.createElement("td");
        const editar_btn = document.createElement("button");
        editar_btn.textContent = 'editar';
        editar_btn.classList.add('edit','btn','btn-warning');
        editar_btn.addEventListener("click", async () => {
            setModoEditarProducto();
            document.getElementById("guardar").textContent = "Actualizar";
            input_Id.value = op.id;
            if (input_producto_id) {
                input_producto_id.value = '';
            }
            input_codigo.value = op.codigo;
            input_descripcion.value = op.descripcion;
            input_precio.value = op.precio;
            if (input_tipo_catalogo) {
                input_tipo_catalogo.value = op.tipo_string || op.tipo || '';
            }
            input_desc.checked = (parseInt(op.condicion, 10) > 1) ?? false;
            if (parseInt(op.condicion, 10) > 1) {
                desc.style = "display:block";
                input_descontar.value = op.descontar;
                input_cond.value = op.condicion;
            } else {
                desc.style.display = 'none';
            }
            if (op.id) {
                try {
                    const descRow = await obtener_descuento_producto(op.id);
                    if (descRow && parseInt(descRow.condicion, 10) > 1) {
                        input_desc.checked = true;
                        desc.style = "display:block";
                        input_descontar.value = descRow.descontar;
                        input_cond.value = descRow.condicion;
                    }
                } catch (e) {
                    /* usar datos de la lista */
                }
            }
            sincronizarCamposDescuentoEnEdicion();
            modal.mostrar_modal();
      })
        nuevo.appendChild(codigo);
        nuevo.appendChild(descripcion);
        nuevo.appendChild(precio);
        nuevo.appendChild(precio_sugerido);
        nuevo.appendChild(descuento);
        nuevo.appendChild(tipo);
        nuevo.appendChild(precio_compra);
        editar.appendChild(editar_btn);
        nuevo.appendChild(editar)
        tbody.appendChild(nuevo);
    };
    Swal.hideLoading();
}
function actualizar_producto (obj){
    const ac_prod = document.getElementById(`p${obj.id}`);
    //ac_prod.children[0].textContent = obj.codigo;
    //ac_prod.children[1].textContent = obj.descripcion;
    ac_prod.children[2].textContent = obj.precio;
    //ac_prod.children[3].textContent = obj.precio_sugerido;
    ac_prod.children[4].textContent = obj.condicion??"NO";
    //ac_prod.children[5].textContent =  obj.tipo?? '-';
    //ac_prod.children[6].textContent = obj.precio_compra;
}

function getEmpresaIdActiva() {
    if (typeof getEmpresaActivaId === 'function') {
        const id = getEmpresaActivaId();
        if (id) {
            return String(id);
        }
    }
    if (window.__SESSION && window.__SESSION.empresa_id) {
        return String(window.__SESSION.empresa_id);
    }
    return '';
}

async function obtener_descuento_producto(empresaProductoId) {
    const res = await apiFetch(
        'descuentos/producto?empresa_producto_id=' + encodeURIComponent(empresaProductoId)
    );
    if (res.status === 404) {
        return null;
    }
    return res.json();
}

async function vincularProductoEmpresa(obj, empresaId) {
    
    if (!empresaId) {
        Swal.fire({ title: 'Empresa no seleccionada', icon: 'warning' });
        return null;
    }
    const consulta = await apiFetch(`empresa_productos/vincular`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            producto_id: parseInt(obj.producto_id, 10),
            precio: obj.precio,
            precio_compra: obj.precio_compra,
            empresa_id: empresaId,
            descuento:obj.decuento,
            condicion:obj.condicion,
            descontar:obj.descontar
        }),
    });
    return consulta.json();
}

async function crearProductoEnTabla(obj) {
    const consulta = await apiFetch('producto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            codigo: obj.codigo,
            descripcion: obj.descripcion,
            tipo: parseInt(obj.tipo, 10)
        }),
    });
    const creado = await consulta.json();
    const nuevoId = parseInt(creado.id ?? creado.Id ?? 0, 10);
    if (consulta.status === 409 && nuevoId > 0) {
        return { id: nuevoId, yaExistia: true };
    }
    if (!consulta.ok || creado.error || !(nuevoId > 0)) {
        return { error: creado.error || 'No se pudo crear el producto' };
    }
    return { id: nuevoId, yaExistia: false };
}

function textoError(errorValor, fallback) {
    if (Array.isArray(errorValor)) {
        return errorValor.join('\n');
    }
    if (errorValor && typeof errorValor === 'object') {
        return Object.values(errorValor).join('\n');
    }
    return errorValor || fallback;
}

async function guardar_producto(obj){
    try {
        const empresaId = getEmpresaIdActiva();
        const editando = parseInt(obj.id, 10) > 0;
        let resultado;
        let productoCreado = false;

        if (!editando) {
            let productoId = parseInt(obj.producto_id, 10);
            if (!(productoId > 0)) {
                const creado = await crearProductoEnTabla(obj);
                if (!creado || creado.error || !(parseInt(creado.id, 10) > 0)) {
                    Swal.fire({
                        title: 'No se pudo crear el producto',
                        text: textoError(creado && creado.error, 'Error al guardar en productos'),
                        icon: 'error',
                    });
                    return;
                }
                productoId = parseInt(creado.id, 10);
                obj.producto_id = productoId;
                productoCreado = !creado.yaExistia;
            }
            resultado = await vincularProductoEmpresa(obj, empresaId);
            if (!resultado || resultado.error) {
                Swal.fire({
                    title: productoCreado ? 'El producto se creo, pero no se vinculo' : 'No se pudo agregar',
                    text: textoError(resultado && resultado.error, 'Error al vincular'),
                    icon: 'error',
                });
                return;
            }
        } else {
            const consulta = await apiFetch(`empresa_productos/${parseInt(obj.id, 10)}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ precio: obj.precio,
                    descuento: obj.descuento,
                    condicion:obj.condicion,
                    descontar:obj.descontar
                 }),
            });
            resultado = await consulta.json();
            if (!resultado.error) {
                resultado = { resultado: true, id: obj.id };
            }
        }
        
        const ok = !resultado.error && (
            resultado.resultado === true
            || resultado.Message === 'Linked'
            || (editando && String(resultado.message || '').toLowerCase().includes('updated'))
        );
        if (ok) {
            modal.modal.style.display = "none";
            Swal.close();
            if (!editando) {
                Swal.fire({
                    title: productoCreado ? 'Producto creado y agregado a la empresa' : 'Producto agregado a la empresa',
                    icon: 'success'
                });
                productos = await cargar('producto', 'productos');
                filtro = productos;
                mostrar_productos();
            } else if (resultado.id || obj.id) {
                const i = productos.findIndex(e => e.id == obj.id);
                if (i >= 0) {
                    productos[i].precio = parseFloat(obj.precio).toFixed(2);
                    filtro = productos;
                    Swal.fire({ title: "Producto Actualizado", icon: 'success' });
                    actualizar_producto(productos[i]);
                }
            }
        }
    } catch (error) {
        console.log(error);
        Swal.fire({ title: 'Error', icon: 'error' });
    }
}
