<div class="cajero-page">
<?php include __DIR__.'/../partials/page_header.php'; ?>

<div class="row g-3 align-items-start admin-table-with-filter">
    <div class="col-lg-7" style="width: 75%;">
        <section class="card border-0 shadow-sm cajero-panel">
            <div class="card-body p-0">
                <div class="table-wrap">
                    <div class="lista responsive cajero-table-scroll">
                        <table class="table table-bodega table-hover align-middle mb-0">
                            <thead>
                                <tr>
                                    <th>Fecha</th>
                                    <th>Suplidor</th>
                                    <th>Total</th>
                                    <th>Ver mas</th>
                                </tr>
                            </thead>
                            <tbody id="tbody"></tbody>
                        </table>
                    </div>
                </div>
            </div>
        </section>
    </div>
    <aside class="col-lg-3 page-filter-aside" style="width: 25%;">
        <?php include __DIR__.'/../partials/admin_filtro_fecha.php'; ?>
        <div class="card border-0 shadow-sm cajero-panel p-3 mb-3 mt-0">
            <h2 class="h6 text-muted mb-1">Total compras</h2>
            <p id="total_comprado" class="mb-0 fs-5 fw-semibold">$0.00</p>
        </div>
        <button id="agregar" class="btn btn-success w-100" type="button">Agregar</button>
    </aside>
</div>
</div>

<div id="myModal" class="modal cajero-modal">
    <div class="modal-content modal-content-sm modal-content-wide container-md">
        <span class="close" aria-label="Cerrar">&times;</span>
        <h3 class="cajero-modal-title">Registrar compra</h3>

        <label for="suplidor">Suplidor</label>
        <div>
            <input id="suplidor" class="busqueda" type="text" placeholder="buscar">
            <menu id="opciones" class="opciones" type="context"></menu>
        </div>

        <div class="my-2">
            <label for="select_tipo_impuesto">Impuesto/Descuento individual</label>
            <input type="checkbox" value="impuesto individual" id="select_tipo_impuesto">
        </div>

        <div class="productos">
            <div class="producto_1">
                <div style="display:flex; flex-direction:row;justify-content: space-between;">
                    <h2 class="conteo_prod">1</h2>
                </div>
                <label>Producto</label>
                <div>
                    <input class="busqueda producto" type="text" placeholder="buscar">
                    <menu class="producto opciones" type="context"></menu>
                </div>
                <div>
                    <label>Fecha de expiracion</label>
                    <input class="fecha" type="date">
                </div>
                <div class="config_imp" style="display: flex; flex-direction:row;">
                    <div>
                        <label>Precio</label>
                        <input type="number" class="precio" min="0" placeholder="precio">
                    </div>
                    <div class="individual" style="flex-direction:row; display:none;">
                        <div>
                            <label>Impuesto</label>
                            <input type="number" class="impuesto" min="0" placeholder="Impuesto" value="0">
                        </div>
                        <div>
                            <label>Descuento</label>
                            <input type="number" class="descuento" min="0" placeholder="Descuento" value="0">
                        </div>
                    </div>
                </div>
                <div>
                    <label>Tipo de conteo</label>
                    <select class="conteo">
                        <option value="0" selected disabled>Seleccionar</option>
                        <option value="1">Unidades</option>
                        <option value="2">Paquetes</option>
                    </select>
                </div>
            </div>
        </div>

        <div class="add my-2">
            <a href="#" class="btn btn-sm btn-outline-primary">+ Agregar producto</a>
        </div>

        <div id="impuesto_global">
            <label for="impuesto">Impuesto global</label>
            <input type="number" id="impuesto" min="0" value="0">
        </div>
        <div id="descuento_global">
            <label for="descuento">Descuento global</label>
            <input type="number" id="descuento" min="0" value="0">
        </div>

        <p class="fs-5 fw-semibold">Total: <span id="total">$0</span></p>

        <div class="modal-actions acciones">
            <button id="guardar" type="button">Guardar</button>
            <button id="cancelar" type="button">Cancelar</button>
        </div>
    </div>
</div>
