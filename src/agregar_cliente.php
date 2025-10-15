<?php include_once './body/header.php' ?>

<main>
    <a href="/src/clientes.php"
        class="btn btn-primary"
    >
        < Atras
    </a>
    <h2 class="mx-auto" style="width: 400px;text-transform:uppercase;"> 
        <span class="badge bg-dark"><?php echo $name?></span>
    </h2>    
    

    <form  method="post">
        <div class="container">
            <label for="nombre" class="form-label">Nombre</label>
            <input
                type="text"
                name="nombre"
                id="nombre"
                class="form-control"
                placeholder="Ej: Geraldo Santana"
                required
            />
            <label for="cedula" class="form-label">Cedula</label>
            <input
                type="text"
                name="cedula"
                id="cedula"
                class="form-control"
                placeholder="Ej: 001-0000000-0"
                required
            />
            <label for="apodo" class="form-label">Apodo</label>
            <input
                type="text"
                name="apodo"
                id="apodo"
                class="form-control"
                placeholder="Ej: El pai"
                required
            />
        </div>
        <button type="button" class="btn btn-success" id="Agregar">Agregar</button>    
    
    </form>
</main>
<script>
    let clientes = [];
    document.addEventListener('DOMContentLoaded',async ()=>{
        clientes = await cargar('cliente', 'Clientes');
        const agregar = document.querySelector("#Agregar") 
        agregar.addEventListener("click", async(s)=>{
            if(cedula.disabled == true){
                await nuevo_cliente();
            }
        });
        cedula.addEventListener('keypress',e=>{
            if(e.key === 'Enter'){
                cedula_total = e.target.value;
                e.target.value =cedula_total.substring(1,cedula_total.length-1);
                if(!clientes.find(c=> c.cedula == cedula_total)) {
                    if(cedula_total.length >11){
                        e.target.disabled =true;
                    }else error(e.target,'Identificación no válida');
                    
                }
                else error(e.target,'Existe un usuario con esta identificación');
                
            }
        });
    });
    const nombre =document.getElementById('nombre');
    const cedula =document.getElementById('cedula');
    const apodo =document.getElementById('apodo');
    let cedula_total = '';

    async function nuevo_cliente() {
        const form = new FormData();
        form.append('nombre',nombre.value.toLowerCase());
        form.append('cedula',cedula_total);
        form.append('apodo',apodo.value??'n/a');
        const request =await fetch(`http://${window.location.host}/database.php/cliente`,{
            method:"POST",
            body:form
        });
        const response = await request.json();
        if(response.resultado){
            Swal.fire({
                title:'Respuesta',
                html:'<h3 style="font-size:large;" >Cliente agregado</h3>',
                icon: 'success',
                confirmButtonText: "Ok",
            }).then(async (result) => {
                window.location='/src/clientes.php ';
            });
        }else{
            Swal.fire({
                title:'Respuesta',
                html:`<h3 style="font-size:large;" >${response.mensaje}</h3>`,
                icon: 'error'
            })
        }
    }

</script>

<?php include_once './body/footer.php' ?>