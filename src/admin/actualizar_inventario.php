
<!doctype html>
<html lang="en">
    <head>
        <title>Title</title>
        <!-- Required meta tags -->
        <meta charset="utf-8" />
        <meta
            name="viewport"
            content="width=device-width, initial-scale=1, shrink-to-fit=no"
        />
        <!-- Bootstrap CSS v5.2.1 -->
        <link
            href="/bootstrap-5.0.2-dist/css/bootstrap.min.css"
            rel="stylesheet"
            
        />
        <link href="/style.css" rel="stylesheet"/>
        <link rel="stylesheet" href="/sweetalert2/sweetalert2.min.css">
        <script src="/sweetalert2/sweetalert2.min.js"></script>

    </head>

    <body>
    <div class="card text-start">
        <div class="card-body">
            <a class=" btn btn-primary" href="/src/admin/inventario.php"> < Atras</a>
        </div>
</div>

<main class="principal">
    <input type="text" id="filtro" placeholder="Filtrar">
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
                <div class="mb-3">
                    <input
                        type="number"
                        class="form-control"
                        name=""
                        id="dinero"
                        aria-describedby="helpId"
                    />
                </div>
                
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
                <h4>gastos externos</h4>
                <p class="gastos_externo">$0</p>
            </div>    
        </div>
    </div>
</div>


<div class="card text-end">
    <div class="card-body">
        <button class="btn btn-primary" id="actualizar" >Actualizar</button>        
    </div>
</div>


<script src="/src/build/js/act_inventario.js"></script>
<?php
include_once '../body/footer.php';