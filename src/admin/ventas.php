<?php

include_once '../body/header.php';
?>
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
<script src="/src/build/js/ventas.js"></script>
<?php
include_once '../body/footer.php';
    
