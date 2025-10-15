<?php include_once '../src/body/header.php' ?>
<h2 class="mx-auto" style="width: 400px;text-transform:uppercase;"> 
        <span class="badge bg-dark"><?php echo $name?></span>
    </h2>
<main>
    <a
        name=""
        id=""
        class="btn btn-primary"
        href="/src/clientes.php"
        role="button"
        > < Atras</a
    >
    
    <div>
        <h1>Nombre: <strong class="nombre" ></strong></h1>
        <h2>Identificación: <strong class="ident" ></strong> </h2>
        <h3>Deuda Actual: <strong class="deuda"></strong> </h3>
    </div>
    <div class="informacion" >
        <div class="lista" id="pagos" >
            <table class="table table-striped">
                <thead class="thead">
                    <tr>
                        <th>
                            pagado
                        </th> 
                        <th>
                            resta
                        </th>
                        <th>
                            fecha
                        </th>
                    </tr>        
                </thead>
                <tbody class="tbody pagos">
              
                </tbody>
            </table>
        </div>
        <div class="lista" id="deudas" >
            <table class="table table-striped">
                <thead class="thead">
                    <tr>
                        <th>
                            producto
                        </th> 
                        <th>
                            cantidad
                        </th>
                        <th>
                            precio
                        </th>
                        <th>
                            precio de unidad
                        </th>
                        <th>
                            fecha
                        </th>
                    </tr>        
                </thead>
                <tbody class="tbody deudas">
              
                </tbody>
            </table>
        </div>
    </div>
</main>
<script src="/src/build/js/historial_cliente.js"></script>

<?php include_once '../src/body/footer.php' ?>