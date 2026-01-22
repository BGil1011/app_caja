
<h2 class="mx-auto" style="width: 400px;text-transform:uppercase;"> 
        <span class="badge bg-dark"><?php echo $name?></span>
    </h2>
<main class="principal">
        <div class="lista responsive">
        <table class="table table-striped">
        <thead>
        <tr>
                <th>
                        fecha
                </th> 
                <th>
                        capital
                </th>
                <th>
                        Ganancia
                </th>
                <th>
                        total
                </th>
                <th>
                        Ver mas
                </th>
        </tr>
        </thead>
        <tbody id="tbody" >
            
        </tbody>
        </table>
        </div>
        <aside class="botones">
                
                <div>
                        <h2>Ventas por fecha</h2>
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

</main>
<section>  
    <div>
        <h4>Venta</h4>
        <p id="totalv">$0.00</p>
    </div>
    <div>
        <h4>Capital</h4>
        <p id="totalc">$0.00</p>
    </div>
    <div>
        <h4>Ganancia</h4>
        <p id="totalg">$0.00</p>
    </div>
    
</section>
<div id="myModal" class="modal" tabindex="-1">
    <div class="modal-dialog">
        <div class="modal-content">
        <div class="modal_header">
                <span class="close">&times;</span>
        <div class="card text-center">
                <div class="card-body">
                    <h4 id="No_venta" class="card-title"></h4>
                    <p id="fecha_venta" class="card-text"> </p> 
                </div>
            </div>
        </div>

                
                    <div class="table container-md">
                        <table
                            class="table table-primary"
                        >
                            <thead>
                                <tr>
                                    <th scope="col">Descripcion</th>
                                    <th scope="col">Cantidad</th>
                                    <th scope="col">Total</th>
                                    <th scope="col">Capital</th>
                                    <th scope="col">Ganancia</th>
                                </tr>
                            </thead>
                            <tbody id="detalle_tbody">

                            </tbody>
                        </table>
                </div>
        
<section>
                <div>
                <h4>Venta</h4>
                <p id="detalle_totalv">$0.00</p>
        </div>
        <div>
                <h4>Capital</h4>
                <p id="detalle_totalc">$0.00</p>
        </div>
        <div>
                <h4>Ganancia</h4>
                <p id="detalle_totalg">$0.00</p>
        </div>
</section>
    
    

  </div>
    </div>
</div>
<script src="/src/build/js/ventas.js"></script>
    
