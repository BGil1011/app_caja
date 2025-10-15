<?php
include_once '../body/header.php';
?>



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
                            nombre
                        </th>
                        <th scope="col">
                            rnc
                        </th>
                        <th scope="col">
                            Accion
                        </th>
                        <th scope="col">
                            ver Mas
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
            <label for="rnc">RNC</label>
            <input type="text" id="rnc" min="0">
        
            <div>
                <button id="guardar">Guardar</button>
                <button id="cancelar">Cancelar</button>
            </div>
  </div>
</div>
<script src="/src/build/js/suplidor.js"></script>
<?php
include_once '../body/footer.php';
    
