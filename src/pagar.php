



<script>
    ident.value = '';
    pago.value = '';
    b_cliente.addEventListener('click',()=>{
        document.querySelector('.cliente').style = '';
    });
    //clientes = await cargar('clientes', 'Clientes');
    const ident =document.querySelector('#ident');
    const pago = document.querySelector('#pagar');
    // const datos = localStorage.getItem('datos');
    // document.write(datos);
    ident.addEventListener('keypress',(e)=>{
        if(e.key === 'Enter'){
            if (e.target.nextElementSibling.firstElementChild) {
                const filtro = clientes_filtrado.find(op=>op.nombre.toLowerCase() === ident_cliente.firstElementChild.textContent.toLowerCase() ) 
                if(!filtro) return;
                ident.value = filtro.nombre;
                console.log(filtro);
                find_cliente(filtro.Id);
                while(ident_cliente.firstElementChild){
                    ident_cliente.firstElementChild.remove();
                }   
            }
        }
    });
    ident.addEventListener('input',function(){
        while(ident_cliente.firstElementChild){
            ident_cliente.firstElementChild.remove();
        }
        clientes_filtrado = clientes.filter(op => op.nombre.toLowerCase().includes(this.value)); 
        if (this.value.length > 0) {
            for(let i = 0;i<clientes_filtrado.length;i++){
                const op= clientes_filtrado[i];
                const opcion = document.createElement('MENUITEM');
                opcion.textContent = op.nombre
                ident_cliente.appendChild(opcion);
                opcion.addEventListener("click",(e)=>{ 
                    ident.value = this.textContent;
                    //this.parentElement.parentElement.style = 'display:none'
                    find_cliente(op.Id);
                });
            }; 
        }     
    });
    // buscar_cliente.addEventListener('click',async function (){
        
    //     await find_cliente()
    // });
    modal.btn_guardar.addEventListener('click',async ()=>{
        const error = document.querySelector('.error');
        if(carrito.length == 0) return;
        if(!error){
            Swal.showLoading();
            venta.total = parseFloat(venta.total.toFixed(2))
            //venta.total = Math.ceil(total);
            if(parseInt(pago.value) >= venta.total){
                const fecha =fecha_hora();
                const result = await guardar_venta(fecha);
                if(result.resultado == true){
                    for(let i = 0;i<carrito.length;i++){
                        await guardar_venta_prod(carrito[i],fecha,result.Id);
                   };
                   modal.modal.style.display = "none";
                   Swal.fire({
                       title:'Pago Completado',
                       html:`<h2 style="font-size:30px;" >Devuelta de: ${(parseInt(pago.value) - venta.total).toFixed(2)}</h2>`,
                       icon: 'success',
                       confirmButtonText: "Aceptar",
                    }).then((result) => {
                        /* Read more about isConfirmed, isDenied below */
                        if(result.isConfirmed) {
                            busqueda.focus();
                        }
                    });
                   pago.value = '';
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
            }
        }
    });

    async function guardar_venta(fecha,fiado=false){
    try {
        let formData = new FormData();
        formData.append("Id",'');
        formData.append("total",venta.total)
        formData.append("ganancia", venta.ganancia)
        formData.append("fecha", fecha)
        formData.append("fiado", fiado)

        const insert = await fetch(`http://${window.location.host}/database.php?opcion=venta`, {
            method: "POST",
            body: formData
        });
        const resultado = await insert.json();
        return resultado
    } catch (error) {
        console.log(error);
    }
}

async function guardar_venta_prod(obj, fecha,ventaId){
    try {
        let formData = new FormData();
        formData.append("cantidad", obj.cantidad)
        formData.append("fecha", fecha)
        formData.append("producto_id", obj.producto_id)
        formData.append("total",obj.total)
        formData.append("capital", obj.capital)
        formData.append("ganancia", obj.ganancia)
        formData.append("ganancia", ventaId)

        const insert = await fetch(`http://${window.location.host}/database.php?opcion=venta_prod`, {
            method: "POST",
            body: formData
        });
        const resultado = await insert.json();
        if(resultado.resultado){
            Swal.hideLoading();
        }
    } catch (error) {
        console.log(error);
    }
}
    async function find_cliente(id) {
    try {
        while(ident_cliente.firstElementChild){
            ident_cliente.firstElementChild.remove();
        }
        ident_cliente.parentElement.parentElement.parentElement.style.display = "none"
        //obtiene los productos de la DB
        const Id = clientes.findIndex(cl=>cl.Id === id);
        const cliente = clientes[Id];
        if(cliente){
           modal.modal.style.display = "none";
            Swal.fire({
                title:'La deuda se registra a:',
                html:`
                <h3 style="font-size:large;" >Nombre: ${cliente.nombre}</h3>
                <h3 style="font-size:large;" >Apodo: ${cliente.apodo}</h3>
                <h3 style="font-size:large;" >Identificación: ${cliente.cedula}</h3>
                <h3 style="font-size:large;" >El nuevo monto será: ${parseFloat(cliente.deuda)+venta.total}</h3>`,
                icon: 'info',
                showDenyButton: true,
                confirmButtonText: "Aceptar",
                cancelButtonText: `Cancelar`
            }).then(async (result) => {
                /* Read more about isConfirmed, isDenied below */
                if(result.isConfirmed) {
                    //console.log("Acepto");
                    Swal.showLoading();
                    venta.total = parseFloat(venta.total.toFixed(2))
                    const fecha =fecha_hora();
                    const resultado = await guardar_venta(fecha,true);
                    for( let i = 0;i<carrito.length;i++ ){
                        abonar_deuda(cliente.Id,carrito[i],fecha,resultado.Id);
                    };
                    Swal.fire("Registrado Correctamente", "", "success");
                    pago.value = '';
                    ident.value = '';
                    cliente.deuda = parseFloat(cliente.deuda)+venta.total;
                    limpiar();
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
        console.log(error);
    }
}

async function abonar_deuda(Id,obj,fecha,ventaId) {
    try {
        let formData = new FormData();
        formData.append("cliente", Id)
        formData.append("producto", obj.producto_id)
        formData.append("cantidad", obj.cantidad)
        formData.append("precio",obj.total)
        formData.append('capital',obj.capital)
        formData.append("ganancia",obj.ganancia)
        formData.append("fecha", fecha)
        formData.append("venta",ventaId)

        const insert = await fetch(`http://${window.location.host}/database.php?opcion=new_deuda`, {
            method: "POST",
            body: formData
        });
        const resultado = await insert.json();
        if(resultado.resultado){
            Swal.hideLoading();
        }
    } catch (error) {
        console.log(error); 
    }
}

</script>