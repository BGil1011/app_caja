<?php include_once '../body/header.php' ?>

<h2 class="mx-auto" style="width: 400px;text-transform:uppercase;"> 
        <span class="badge bg-dark"><?php echo $name?></span>
    </h2>
<!-- Nav tabs -->
<ul class="nav nav-tabs" id="myTab" role="tablist">
                    <li class="nav-item" role="presentation">
                        <button
                            class="nav-link active"
                            id="ingreso-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#ingreso"
                            type="button"
                            role="tab"
                            aria-controls="ingreso"
                            aria-selected="true"
                        >
                            Otros Ingresos
                        </button>
                    </li>
                    <li class="nav-item" role="presentation">
                        <button
                            class="nav-link"
                            id="externo-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#externo"
                            type="button"
                            role="tab"
                            aria-controls="externo"
                            aria-selected="false"
                        >
                            Gastos externo
                        </button>
                    </li>
                    <li class="nav-item" role="presentation">
                        <button
                            class="nav-link"
                            id="debido-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#debido"
                            type="button"
                            role="tab"
                            aria-controls="debido"
                            aria-selected="false"
                        >
                            Deudas
                        </button>
                    </li>
                    <li class="nav-item" role="presentation">
                        <button
                            class="nav-link"
                            id="perdida-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#perdida"
                            type="button"
                            role="tab"
                            aria-controls="perdida"
                            aria-selected="false"
                        >
                            Perdidas
                        </button>
                    </li>
                    
                </ul>
                
                <!-- Tab panes -->
                <div class="tab-content">
                    <div class="tab-pane active" id="ingreso" role="tabpanel" aria-labelledby="ingreso-tab"> 
                        <div class="card">
                        <br>
                            <div class="card-body">
                            <div class="row">
                                        <div class="col-9">
                                            <div class="lista">
                                                <table class="table table-striped table-hover">
                                                    <thead>
                                                        <tr>
                                                            <th scope="col">Concepto</th>
                                                            <th scope="col">Total</th>
                                                            <th scope="col">fecha</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody class="tbody">
                                                    
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                        <div class="col">
                                            <div class='col' style='justify-content:space-between'>
                                                
                                                <button type="button"  class="btn btn-success agregar">Agregar</button>
                                            </div>
                                        </div>
                                    </div>
                            </div>
                        </div>
                        
                    </div>
                    <div class="tab-pane" id="externo" role="tabpanel" aria-labelledby="externo-tab"> 
                        <div class="card">
                        <br>
                            <div class="card-body">
                            <div class="row">
                                        <div class="col-9">
                                            <div class="lista">
                                                <table class="table table-striped table-hover">
                                                    <thead>
                                                        <tr>
                                                            <th scope="col">Concepto</th>
                                                            <th scope="col">Dinero</th>
                                                            <th scope="col">fecha</th>             
                                                        </tr>
                                                    </thead>
                                                    <tbody class="tbody">
                                                    
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                        <div class="col">
                                            <div class='col' style='justify-content:space-between'>
                                                <button type="button"  class="btn btn-success agregar">Agregar</button>
                                            </div>
                                        </div>
                                    </div>
                            </div>
                        </div>
                        
                    </div>
                    <div class="tab-pane" id="debido" role="tabpanel" aria-labelledby="debido-tab"> 
                         <div class="card">
                        <br>
                            <div class="card-body">
                            <div class="row">
                                        <div class="col-9">
                                            <div class="lista">
                                                <table class="table table-striped table-hover">
                                                    <thead>
                                                        <tr>
                                                            <th scope="col">Concepto</th>
                                                            <th scope="col">Dinero</th>
                                                            <th scope="col">fecha</th>             
                                                        </tr>
                                                    </thead>
                                                    <tbody class="tbody">
                                                    
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                        <div class="col">
                                            <div class='col' style='justify-content:space-between'>
                                                <button type="button"  class="btn btn-success agregar">Agregar</button>
                                            </div>
                                        </div>
                                    </div>
                            </div>
                        </div>
                    </div>
                    <div class="tab-pane" id="perdida" role="tabpanel" aria-labelledby="perdida-tab"> 
                        <div class="card">
                        <br>
                            <div class="card-body">
                            <div class="row">
                                        <div class="col-9">
                                            <div class="lista">
                                                <table class="table table-striped table-hover">
                                                    <thead>
                                                        <tr> 
                                                            <th scope="col">Producto</th>
                                                            <th scope="col">cantidad</th>
                                                            <th scope="col">razón</th>
                                                            <th scope="col">Total</th>
                                                            <th scope="col">fecha</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody class="tbody">
                                                    
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                        <div class="col">
                                            <div class='col' style='justify-content:space-between'>
                                                
                                                <button type="button"  class="btn btn-success agregar">Agregar</button>
                                            </div>
                                        </div>
                                    </div>
                            </div>
                        </div>
                        
                    </div>
                </div>
        </main>


        <aside class="botones">
                
            <div>
                    <h2>Fecha</h2>
            </div>
            <div>
                    <select id="year">
                            <option value="" select >Año</option>
                    </select>
                    <select id="month">
                    <option value="" select>Mes</option>
                    </select>
                    <select id="day">
                            <option value="" select>Día</option>
                    </select>
            </div>
                        
        </aside>
            
        <div id="myModal" class="modal">
    <div class="modal-content pago">
        <span class="close">&times;</span>
            <div id="simple" >
                <div class="mb-3">
                    <label for="pagar" class="form-label"  >Dinero</label>
                    <input type="number" id="pagar" min="0" class="form-control">
                </div>
                <div class="mb-3">
                    <label for="concepto" class="form-label"    >Concepto</label>
                    <input type="text" class="form-control" id="concepto" min="0">
                </div>
                
            </div>
            <div id="compuesto">
                <div class="busqueda_opciones mb-3">
                    <input class="busqueda" type="text" class="form-control" placeholder="buscar">
                    <menu  class="opciones" type="context"></menu>
                </div>
                <div class="mb3">
                    <select id="razon" class="form-select">
                        <option value="" select>Seleccionar</option>
                    </select>
                </div>
                <div class="mb3">
                    <label for="cantidad" class="form-label">Cantidad</label>
                    <input type="number" id="cantidad" min="0" class="form-control">
                </div>
                
            </div>

        <div class="acciones">
                <button id="guardar" class="btn btn-success" >Sumar</button>
                <button id="cancelar" class="btn btn-danger" >Cancelar</button>
                <button id="abonar" style="display: none;" class="btn btn-warning">Restar</button>  
        </div>
    </div>
    
</div>


<script src="/src/build/js/otros.js"></script>
        

<?php include_once '../body/footer.php' ?>