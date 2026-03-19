
<main >
        <h2 class="mx-auto" style="width: 400px;text-transform:uppercase;"> 
        <span class="badge bg-dark"><?php echo $name?></span>
    </h2>
        <div class="lista responsive" style="height: 550px;">
        <table class="table table-striped">
        <thead>
        <tr>
                <th scope="col">
                        producto
                </th> 
                <th scope="col">
                        suplidor
                </th>
                <th scope="col">
                        cantidad
                </th>
                <th scope="col">
                        entrada
                </th>
                <th scope="col">
                        expiracion
                </th>
                <th scope="col">
                        precio
                </th>
                <th scope="col">
                        precio Unidad
                </th>
                <th scope="col">
                        impuesto
                </th>
                <th scope="col">
                        descuento
                </th>
        </tr>
        </thead>
        <tbody id="tbody">
            
        </tbody>
        </table>
        </div>
        

</main>

<div
        class="row justify-content-end align-items-center g-2 responsive"
>
        <div class="col">
                <div>
                        <h4>Filtro</h4>
                        <select id="year"  >
                                <option value="0" select   >Año</option>
                        </select>
                        <select id="month">
                        <option value="0" select  >Mes</option>
                        </select>
                        <select id="day">
                                <option value="0" select  >Día</option>
                        </select>
                </div>
        </div>
        <div class="col">
                <div style="display: flex;" >
                        <h4>total compras:</h4>
                        <p id="total_comprado">$0</p>
                </div> 
        </div>
        <div class="col">
                <button id="agregar">Agregar</button>
        </div>
</div>


<div id="myModal" class="modal">
    <div class="modal-content container-md">
        <span class="close container">&times;</span>
        <label for="suplidor">Suplidor</label>
        <div>
                <input id="suplidor" class="busqueda" type="text" placeholder="buscar">
                <menu id="opciones" class="opciones" type="context"></menu>
        </div>

        <div style="text-align: center; display: flex;flex-direction: column;">
                <Label>Impuesto/Descuento Individual</Label>
                <input type="checkbox" value="impuesto individual" id="select_tipo_impuesto">
        </div>

        <div class="productos">
                <div class="producto_1 container" style="border-bottom:  black 1px solid;">
                        <div>
                                <label >Producto</label>
                                <div>
                                        <input class="busqueda producto" type="text" placeholder="buscar">
                                        <menu class="producto opciones" type="context"></menu>
                                </div>
                        </div>
                        
                        <div>
                                <div>
                                       <label >Fecha de expiracion</label>
                                        <input class="fecha" type="date" placeholder="AAAA-MM-DD">
                                </div>
                        </div>

                        <div class="config_imp" style="display: flex; flex-direction:row;" >
                                <div>
                                        <label >Precio</label>
                                        <input type="number" class="precio"  min="0" placeholder="precio" >
                                </div>
                                <div class="individual row" style="flex-direction:row">
                                        <div>
                                                <label >Impuesto</label>
                                                <input type="number" class="impuesto"  min="0" placeholder="Impuesto" value="0">
                                        </div>
                                        <div>
                                                <label >Descuento</label>
                                                <input type="number" class="descuento"  min="0" placeholder="Descuento" value="0">
                                        </div>    
                                </div>
                        </div>

                        <div>
                                <label>Tipo de conteo</label>
                                <select class="conteo" title="conteo" >
                                        <option value="0" selected disabled>Seleccionar</option>
                                        <option value="1">Unidades</option>
                                        <option value="2">Paquetes</option>
                                </select>
                        </div>
                        
                </div>

        </div>
        <div id="impuesto_global" style="border-bottom:  black 1px solid;">
                <label>impuesto</label>
                <input type="number" id="impuesto"  min="0" value="0" placeholder="impuesto" >
        </div>
        <div id="descuento_global" style="border-bottom:  black 1px solid;">
                <label>descuento</label>
                <input type="number" id="descuento"  min="0" value="0" placeholder="descuento" >        
        </div>
        <div id="otros_gastos" style="border-bottom:  black 1px solid;">
                <label>Otros</label>
                <input type="number" id="descuento"  min="0" value="0" placeholder="descuento" >        
        </div>

        <div class="add" id="add">
                <a href="#add" style="padding:5px; color:white; background-color:green;">+</a>
        </div>
        <p id="total" style="color:black" >$0</p>
        <div>
                <button id="guardar">Guardar</button>
                <button id="cancelar">Cancelar</button>
        </div>
  </div>
</div>
<!-- <script src="/src/build/js/compras.js" ></script> -->


