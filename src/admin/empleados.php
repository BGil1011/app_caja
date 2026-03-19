
<h2 class="mx-auto" style="width: 400px;text-transform:uppercase;"> 
        <span class="badge bg-dark"><?php echo $name?></span>
    </h2>
<input type="text" id="filtro" placeholder="Filtrar">
<main class="principal">
    <div class="lista responsive">
        <table class="table table-striped">
            <thead>
                <tr>
                        <th scope="col">
                            Nombre Completo
                        </th>
                        <th scope="col">
                            alias
                        </th>
                        <th scope="col">
                            Inicio
                        </th>
                        <th scope="col">
                            Tiempo
                        </th>
                        <th scope="col">
                            Eliminado
                        </th>
                </tr>
            </thead>
            <tbody id="tbody">
                
            </tbody>
        </table>        
    </div>
    
    
        <button id="agregar">Agregar</button>
                    
        
</main>
<div id="myModal" class="modal">
    <div class="modal-content">
        <span class="close">&times;</span>
            
            <input type="number" hidden id="Id">
            <label for="nombre">Nombre</label>
            <input type="text" id="nombre" >
            <label for="apellido">Apellido</label>
            <input type="text" id="apellido" min="0">
            <input type="number" hidden id="Id">
            <label for="alias">Alias</label>
            <input type="text" id="alias" >
            <div>
                <button id="guardar">Guardar</button>
                <button id="cancelar">Cancelar</button>
            </div>
  </div>
</div>
