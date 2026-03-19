
async function inicio(){
    Swal.showLoading();
    modal = new Modal();
    const usuarios_query = await fetch(`http://${window.location.host}/database.php/usuario/empleados`);
     const usuarios = await usuarios_query.json();
     console.table(usuario.resultado);
    //suplidores = await cargar('suplidor','suplidores');
    //filtro = suplidores;
    modal.btn.addEventListener('click',()=>{
        btn_guardar.textContent = 'Guardar';
      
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
        }
        else{
            Swal.fire({title:"Ocurrio un error",icon: 'error'});
        }

    })
}