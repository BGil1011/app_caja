<?php include_once './body/header.php' ?>

<h2 class="mx-auto" style="width: 400px;text-transform:uppercase;"> 
        <span class="badge bg-dark"><?php echo $name?></span>
    </h2>
<main >
    
        <div class="card">
            <div class="card-body">
                <div class="lista" style="height: 500px;">
                    <table class="table table-striped">
                        <thead>
                            <tr>
                                <th scope="col">
                                    Nombre
                                </th> 
                                <th scope="col">
                                    identificacíon
                                </th>
                                <th scope="col">
                                    apodo
                                </th>
                                <th scope="col">
                                    deuda
                                </th>
                                <th scope="col">
                                    historial
                                </th>
                                <th scope="col">
                                    abonar
                                </th>
                            </tr>        
                        </thead>
                        <tbody class="tbody">
                        
                        </tbody>
                    </table>
                </div>
        
            </div>
        </div>
</main>

<div class="row" style="max-width:100%">
    <div class="col total">$0.00</div>
    <div class="col">
        <div class="card text-end" style="border: none">
            <div class="card-body" >
                <button id="add_client" class="btn btn-primary">Agregar Cliente</button>
            </div>
        </div>
    </div>
</div>
<div id="myModal" class="modal">
    <div class="modal-content">
        <span class="close">&times;</span>
        <div>
            <h3>Nombre: <strong class="nombre" ></strong></h3>
            <h3>identificacíon: <strong class="ident"> </strong></h3>
            <h3>Deuda: <strong class="deuda" ></strong></h3>
        </div>
        <div>
            <label for="abonar">Abonar</label>
            <input type="number" id="abonar" min="0">
        </div>
        <div>
            <button id="guardar" >Guardar</button>
            <button class="btn btn-danger" id="cancelar">Cancelar</button>
        </div>
    </div>
</div>
<script src="/src/build/js/clientes.js"></script>
<?php include_once './body/footer.php' ?>