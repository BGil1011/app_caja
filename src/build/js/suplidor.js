// document.addEventListener('DOMContentLoaded',()=>{
//     inicio();
// });

const input_Id = document.getElementById('Id')
const input_nombre = document.getElementById('nombre');
btn_guardar = document.getElementById('guardar');
const input_rnc = document.getElementById('rnc');
let suplidores = [];
let filtro = []; 
let modal;
async function inicio(){
    Swal.showLoading();
    modal = new Modal();
    suplidores = await cargar('suplidor','suplidores');
    filtro = suplidores;
    mostrar_suplidores();
    modal.btn.addEventListener('click',()=>{
        btn_guardar.textContent = 'Guardar';
        input_nombre.value = '';
        input_Id.value = '';
        input_rnc.value = '';
    });
    modal.btn_guardar.addEventListener('click',async ()=>{
        const errores = document.querySelector('p.error');
        if(errores){
            return;
        }
        Swal.showLoading();
        const obj ={
            Id: input_Id.value,
            nombre: input_nombre.value.toLowerCase(),
            rnc: input_rnc.value        
        };
        const bool = await guardar(obj)
        if(bool){
            modal.modal.style.display = "none"
            mostrar_suplidores();
        }
        else{
            Swal.fire({title:"Ocurrio un error",icon: 'error'});
        }

    })

}


function mostrar_suplidores(){
    const tabla = document.querySelector("#tbody");
    while(tabla.firstChild){
        tabla.firstChild.remove();
    }

    for(let i = 0;i<filtro.length;i++) {
        const op = filtro[i];
        const nuevo = document.createElement('TR');
        
        nuevo.id = op.Id;
        const nombre = document.createElement('TD');
        nombre.textContent = op.nombre??'-';
        const rnc = document.createElement('TD');
        rnc.textContent = op.rnc ?? '-';
        const editar = document.createElement('TD');
        const editarBtn = document.createElement('BUTTON');
        editarBtn.textContent = 'editar';
        editarBtn.classList.add('edit','btn','btn-warning');
        editarBtn.addEventListener('click',()=>{
            // Get the modal
            modal = new Modal();
            btn_guardar.textContent = "Actualizar";
            modal.mostrar_modal();
            input_Id.value = op.Id;
            input_nombre.value = op.nombre;
            input_rnc.value = op.rnc;
        });
        editar.appendChild(editarBtn);
        const mas = document.createElement('TD');
        const suplidorId = op.id ?? op.Id;
        mas.innerHTML = `
            <a
            class="btn btn-primary btn-sm"
            href="/admin/ver_mas?id=${encodeURIComponent(suplidorId)}"
            role="button"
            >Ver</a>
        `;
        nuevo.appendChild(nombre);
        nuevo.appendChild(rnc);
        nuevo.appendChild(editar);
        nuevo.appendChild(mas);
        tabla.appendChild(nuevo);
    };
    Swal.close()
}

async function guardar(obj) {
    try {        
        let formData = new FormData();
        if(parseInt(obj.Id)>0){
            formData.append('Id',obj.Id);
        }
        formData.append('nombre',obj.nombre);
        formData.append('rnc',obj.rnc);
        const consulta = await apiFetch('suplidor',{
            method: 'POST',
            body: formData
        });
        const resultado = await consulta.json();
        if(resultado.Id){
            obj.Id = resultado.Id;
            suplidores.unshift(obj);
            Swal.fire({title:"Suplidor agregado",icon:'success'});
        }else{
            const index = suplidores.findIndex(s=>s.Id == obj.Id);
            suplidores[index] = obj;
            Swal.fire({title:"Suplidor actualizado",icon:'success'});
        }
        return true;    
    } catch (error) {
        console.log(error);
        return false;
    }    
}
