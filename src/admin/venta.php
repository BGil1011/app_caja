<?php

include_once '../body/header.php';
?>   
        <main class="container-lg">
            
            <div class="card text-center">
                <div class="card-body">
                    <h4 class="card-title">No.: <?php echo $_GET['venta']  ?></h4>
                    <p class="card-text">Fecha: <?php echo $_GET['fecha'] ?></span> </p> 
                </div>
            </div>
                <div class="lista responsive">
                    <div class="table-responsive">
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
                            <tbody id="tbody">

                            </tbody>
                        </table>
                    </div>
                </div>
            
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
    <script src="/src/build/js/venta.js"></script>
        </body>


<?php

include_once '../body/footer.php';
?>