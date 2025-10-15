<?php include_once '../src/body/header.php' ?>

<h2 class="mx-auto" style="width: 400px;text-transform:uppercase;"> 
        <span class="badge bg-dark">Vender</span>
    </h2>
<main>
    
    
    <!-- Nav tabs -->
    <ul class="nav nav-tabs" id="myTab" role="tablist">
                    <li class="nav-item" role="presentation">
                        <button
                            class="nav-link active bg-secondary"
                            id="cuenta1-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#cuenta1"
                            type="button"
                            role="tab"
                            aria-controls="cuenta1"
                            aria-selected="true"
                        >
                            Cuenta1
                        </button>
                    </li>
                    <li class="nav-item" role="presentation">
                        <button id="addCuenta" class="btn btn-outline-primary" style="font-size:larger">+</button>
                    </li>
                    
                </ul>
                
                <!-- Tab panes -->
                <div class="tab-content">
                    <div class="tab-pane active" id="cuenta1" role="tabpanel" aria-labelledby="home-tab"> 
                        <div class="card">
                        <br>
                            <div class="card-body">
                            <div class="row">
                                        <div class="col-9">
                                            <div class="lista">
                                                <table class="table table-striped table-hover">
                                                    <thead>
                                                        <tr>
                                                            <th scope="col">Cantidad</th>
                                                            <th scope="col">Descripción</th>
                                                            <th scope="col">Precio</th>
                                                            <th scope="col">total</th>
                                                            <th scope="col">Eliminar</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody class="tbody">
                                                    
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                        <div class="col">
                                            <div class='col' style='justify-content:space-between'>
                                                
                                                <button type="button"  class="btn btn-success agregar">Pagar</button>
                                                <button type="button"  class="btn btn-danger abortar">Cancelar</button>
                                                <button type="button"  class="btn btn-info abonar" style="display: none;">Abonar</button>
                                            </div>
                                            <br>
                                            <div class="busqueda_opciones">
                                                    <input class="busqueda" type="text" placeholder="buscar">
                                                    <menu  class="opciones" type="context"></menu>
                                            </div>
                                        </div>
                                    </div>
                            </div>
                        </div>
                        
                    </div>
                    
                </div>
                    <div class="row" style="max-width:100%">
                        <div class="col">
                            <h2>Efectivo</h2>
                            <div class="total">
                                $0.00
                            </div> 
                        </div>
                        <div class="col">
                            <h2>Tarjeta</h2>
                            <div class="total_tarj" >
                                $0.00
                            </div> 
                        </div>
                        <div class="col-6">
                            <div class="card">
                                <div class="card-header">Cliente:
                                 <button id="b_cliente" class="btn" >Buscar</button>
                                </div>

                                <div class="card-body">
                                    <h4 class="card-title" style="color: black;" id='nombre'>Nombre:</h4>
                                    <h4 class="card-title" style="color: black;" id='identificacion'>Identificación</h4>
                                </div>
                            </div>
                            
                        </div>
                    </div>
                
        
        
        
                
        </main>
        <div id="myModal" class="modal">
    <div class="modal-content pago">
        <span class="close">&times;</span>
            <label for="pagar">Pago</label>
            <input type="number" id="pagar" min="0">
        <div class="acciones">
                <button id="guardar" >Guardar</button>
                <button id="cancelar" >Cancelar</button>  
        </div>
    </div>
    <div class="modal-content cliente" style="display: none;">
        <span class="close">&times;</span>
            <div>
                <label for="ident">Cedula</label>
                <!-- <input type="text" id="ident" > -->
                <div>
                    <input id="ident" class="busqueda" type="text" placeholder="buscar">
                </div>
            </div>
            <!-- <button id="cedula" class="buscar" >Buscar</button> -->
    </div>
</div>


<script src="/src/build/js/index.js"></script>    

<?php include_once '../src/body/footer.php' ?>