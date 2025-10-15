<?php

include_once '../body/header.php';
?>

<main class="principal">
    <div class="d-flex flex-row bd-highlight mb-3">
        <input type="text" id="filtro" placeholder="Filtrar">
    <h2 class="mx-auto" style="width: 400px;text-transform:uppercase;"> 
        <span class="badge bg-dark"><?php echo $name?></span>
    </h2>
    </div>
    <div class="lista">
        <table class="table table-striped">
            <thead class="thead">
                <tr>
                        <th>
                           Producto
                        </th> 
                        <th>
                            cantidad comprada
                        </th>
                        <th>
                            cantidad vendida
                        </th> 
                        <th>
                            Cantidad fiada
                        </th>   
                        <th>
                            cantidad disponible
                        </th>
                        <th>
                            última compra
                        </th>
                        <th>
                            última Venta
                        </th>
                </tr>
            </thead>
            <tbody id="tbody">
                
            </tbody>
        </table>        
    </div>
    
</main>

<div class="card">
    <div class="card-body">
        <div class="row justify-content-center align-items-center">
            <div class="col">
                <h4>mercancia</h4>
                <p class="capital_inv">$0</p>
            </div>
            <div class="col">
                <h4>ventas</h4>
                <p class="ventas_inv">$0</p>
            </div>
            <div class="col">
                <h4>ganancia</h4>
                <p class="ganancia_inv">$0</p>
            </div>
            <div class="col">
                <h4>fiado</h4>
                <p class="fiado_inv">$0</p>
            </div>
            <div class="col">
                <h4>Re-Inversion</h4>
                <p class="re_inversion">$0</p>
            </div>
        </div>
        <div class="row justify-content-center align-items-center">
            <div class="col">
                <h4>dinero</h4>
                <p class="dinero">$0</p>
            </div>
            <div class="col">
                <h4>otros ingresos</h4>
                <p class="otros_ingresos">$0</p>
            </div>
            <div class="col">
                <h4>perdidas</h4>
                <p class="perdidas">$0</p>
            </div>
            <div class="col">
                <h4>pagado</h4>
                <p class="pagado">$0</p>
            </div>
            <div class="col">
                <h4>gastos externos</h4>
                <p class="gastos_externo">$0</p>
            </div>
            <div class="col">
                <h4>Deudas</h4>
                <p class="deudas_inv">$0</p>
            </div>    
        </div>
    </div>
</div>


<div class="card text-end">
    <div class="card-body">
        <a class="actualizar btn btn-warning" href="/src/admin/actualizar_inventario.php">Actualizar inventario</a>
    </div>
</div>

<script src="/src/build/js/Inventario.js"></script>
<?php
include_once '../body/footer.php';