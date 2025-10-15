document.addEventListener('DOMContentLoaded',()=>{
    inicio();    
});

const input_Id = document.getElementById('Id');
const input_codigo = document.getElementById("codigo");;
const input_descripcion = document.getElementById("descripcion");;
const input_precio = document.getElementById("precio");
const input_tipo = document.getElementById('tipos');
const input_desc = document.getElementById('descuento');
const input_descontar = document.getElementById('descontar');
const input_cond = document.getElementById('condicion'); 
const compra = document.getElementById('compra');
const input_capital = document.getElementById('capital');
const tbody = document.querySelector("#tbody");
const desc =document.querySelector('.desc');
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
let modal;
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
    input_desc.addEventListener('change',e=>{
        if(e.target.checked){
            desc.style.display = "block";
        }else{
            desc.style.display = "none";
        }    
    })
    modal.btn.addEventListener("click",()=>{
        document.getElementById("guardar").textContent = "Guardar";
        mostrar_tipos();
    });
    document.getElementById("filtro").value ="";
    document.getElementById("filtro").addEventListener('keypress',(e)=>{
        if(e.key === 'Enter'){
            console.log('entro');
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
    modal.btn_guardar.addEventListener("click",()=>{
        
        productos.find(e=>e.codigo == input_codigo.value &&  e.Id != input_Id.value )? error(input_codigo,"Ya existe un registro con este codigo"):'';
        productos.find(e=>e.descripcion.toLowerCase() == input_descripcion.value.toLowerCase() && e.Id != input_Id.value)? error(input_descripcion,"Ya existe un registro con esta descripcion"):"";
        
        const errores = document.querySelector('p.error');
        if(errores){
            return;
        }
        Swal.showLoading();
        const obj = {
            Id: input_Id.value,
            codigo:input_codigo.value,
            descripcion:input_descripcion.value.toLowerCase(),
            precio: input_precio.value?? 0,
            decuento: input_desc.checked,
            condicion: input_cond.value??0,
            descontar: input_descontar.value??0,
            tipo: input_tipo.value,
            precio_compra: input_capital.value??0
        }
        guardar_producto(obj) 
    });
    Swal.close();
}
function mostrar_tipos(){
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
                opcion.value = tipo.Id;
                opcion.textContent = tipo.descripcion;
                select.appendChild(opcion);
            });
        }
        
}


function mostrar_productos() {
    while(tbody.firstChild){
        tbody.firstChild.remove();
    }
    for(let i = 0;i<filtro.length;i++){
        const op = filtro[i];
        const nuevo = document.createElement('TR');
        nuevo.id = `p${op.Id}`;
        const codigo = document.createElement("td");
        codigo.textContent = op.codigo ?? '-'; //op.descripcion
        const descripcion = document.createElement("td");
        descripcion.textContent = op.descripcion //op.descripcion
        const precio = document.createElement("td");
        precio.textContent = op.precio?? '-' // op.precio
        const precio_sugerido = document.createElement("td");
        precio_sugerido.textContent = op.precio_sugerido?? '-' // op.precio
        const descuento = document.createElement("td");
        descuento.textContent = op.descontar?? 'NO' // op.precio
        const tipo = document.createElement("td");
        tipo.textContent = op.tipo;
        const precio_compra = document.createElement("td");
        precio_compra.textContent = (isNaN(parseFloat(op.precio_compra))? '-':parseFloat(op.precio_compra).toFixed(2));
        const editar = document.createElement("td");
        const editar_btn = document.createElement("button");
        editar_btn.textContent = 'editar';
        editar_btn.classList.add('edit','btn','btn-warning');
        editar_btn.addEventListener("click",e=>{
            // Get the modal
            const modal = document.getElementById("myModal");
            mostrar_tipos();
            document.getElementById("guardar").textContent = "Actualizar";
            modal.style.display = "block";
            input_Id.value = op.Id;
            input_codigo.value = op.codigo;
            input_descripcion.value = op.descripcion;
            input_precio.value = op.precio;
            input_tipo.value = op.tipoId;
            input_desc.checked = (parseInt(op.condicion) >1)??false;
            compra.style.display = 'none';
            if(parseInt(op.condicion) >1){
                desc.style = "display:block";
                input_descontar.value = op.descontar;
                input_cond.value = op.condicion;
            }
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
    const ac_prod = document.getElementById(`p${obj.Id}`);
    ac_prod.children[0].textContent = obj.codigo;
    ac_prod.children[1].textContent = obj.descripcion;
    ac_prod.children[2].textContent = obj.precio;
    ac_prod.children[3].textContent = obj.precio_sugerido;
    ac_prod.children[4].textContent = obj.condicion??"NO";
    ac_prod.children[5].textContent =  obj.tipo?? '-';
    ac_prod.children[6].textContent = obj.precio_compra;
}

async function guardar_producto(obj){
    try { 
        let formData = new FormData();
        if(obj.Id>0){
            formData.append("Id",obj.Id);
        }
        formData.append("codigo", obj.codigo);
        formData.append("descripcion", obj.descripcion);
        formData.append("tipo", obj.tipo);
        formData.append("precio", obj.precio);
        if(obj.precio_compra > 0){
            formData.append("precio_compra", obj.precio_compra);
        }

        const consulta = await fetch(`http://${window.location.host}/database.php/producto`, {
            method: "POST",
            body: formData
        });
        const resultado = await consulta.json();
        if(obj.decuento ){
            const formData1 = new FormData();
            formData1.append('producto_id',resultado.Id??obj.Id);
            formData1.append("condicion", obj.condicion);
            formData1.append("descontar", obj.descontar);
            const request = await fetch(`http://${window.location.host}/database.php/descuento_producto`, {
                method: "POST",
                body: formData1
            }); 
        }else if(!obj.decuento && obj.condicion>1){
            const formData1 = new FormData();
            formData1.append('producto_id',resultado.Id??obj.Id);
            const request = await fetch(`http://${window.location.host}/database.php/descuento_producto/borrar`, {
                method: "POST",
                body: formData1
            });
        }
        
        
        if(resultado.resultado == true){
            modal.modal.style.display = "none";
            Swal.close();
            if(resultado.Id){
                Swal.fire({title:"Producto agregado",icon:'success'});
                obj.Id = resultado.Id;
                obj.tipoId = obj.tipo;
                obj.tipo = tipos.find(t=>t.Id == obj.tipoId).descripcion
                productos.unshift(obj);
                filtro = productos;
                mostrar_productos()
            }else{
                const i = productos.findIndex(e=>e.Id == obj.Id);
                productos[i].codigo = obj.codigo
                productos[i].descripcion = obj.descripcion
                productos[i].tipo = obj.tipo
                productos[i].precio = parseFloat( obj.precio).toFixed(2);
                productos[i].descuento = obj.descuento;
                filtro = productos;
                Swal.fire({title:"Producto Actualizado",icon:'success'});
                actualizar_producto(productos[i]);
            }
        }
    } catch (error) {
        console.log(error);
    }
}