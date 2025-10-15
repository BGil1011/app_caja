<?php

include_once '../body/header.php';
?>
<h2 class="mx-auto" style="width: 400px;text-transform:uppercase;"> 
        <span class="badge bg-dark"><?php echo $name?></span>
    </h2>
<input type="text" id="filtro" placeholder="Filtrar">
<main class="principal">
    <div class="lista responsive" style="height: 36rem;">
        <table class="table table-striped">
            <thead class="thead">
                <tr>
                        <th>
                           Codigo
                        </th> 
                        <th class="col-2">
                            Descripcion
                        </th>
                        <th>
                            Precio
                        </th>
                        <th>
                            Precio Sugerido
                        </th>  
                        <th>
                            descuento
                        </th>  
                        <th>
                            Tipo
                        </th>
                        <th>
                            Precio de compra
                        </th>
                        <th>
                            Acciones
                        </th>
                </tr>
            </thead>
            <tbody id="tbody">
                
            </tbody>
        </table>        
    </div>
    <div class="card text-end" style="border:none;">
                
        <div class="card-body">
            <button class="agregar btn btn-success">Agregar</button>
        </div>
                
                    
    </div>    
</main>
<div id="myModal" class="modal">
    <div class="modal-content">
        <span class="close">&times;</span>
            
            <input type="number" hidden id="Id">
            <label for="codigo">Codigo</label>
            <input type="text" id="codigo" >
            <label for="descripcion">Descripcion</label>
            <input type="text" id="descripcion">
            <label for="precio">Precio</label>
            <input type="number" id="precio" min="0">
            <label for="descuento">descuento</label>
            <input type="checkbox" id="descuento">
            <div style="display:none" class="desc">
                <div style="display: flex; justify-content:space-between;" >
                    <div style="display: flex; flex-direction:column;" ><label for="condicion" >condicion</label>
                    <input type="number" id="condicion" min="0" placeholder="Cantidad de productos seleccionados" ></div>
                    <div style="display: flex; flex-direction:column;" ><label for="descontar">descontar</label>
                    <input type="number" id="descontar" min="0"></div>
                </div>
            </div>
            <label for="tipos">Tipo</label>
            <select id="tipos" >
                <option value="0" selected disabled>Seleccionar</option>
            </select>
            <div id="compra">
                <label for="precio_compra">Capital</label>
                <input type="number" id="capital" min="0">
            </div>
        <div>
                
        <button id="guardar" >Guardar</button>
        <button id="cancelar" class="btn btn-danger" >Cancelar</button>
        </div>
  </div>
</div>
<script src="/src/build/js/productos.js"></script>
<?php

include_once '../body/footer.php';
    
