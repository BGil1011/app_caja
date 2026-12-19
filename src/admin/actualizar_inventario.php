<div class="cajero-page">
<?php include __DIR__.'/../partials/page_header.php'; ?>

<style>
    .inv-opciones {
        display: flex;
        flex-direction: column;
        max-height: 220px;
        overflow-y: auto;
        margin: 0.35rem 0 0;
        padding: 0;
        width: 100%;
        background: #f7faf8;
        border: 1px solid #dce8e0;
        border-radius: 0.65rem;
    }
    .inv-opciones:empty {
        display: none;
    }
    .inv-opciones menuitem {
        padding: 0.45rem 0.75rem;
        cursor: pointer;
    }
    .inv-opciones menuitem:hover {
        background: #e7f5ee;
    }
    #conteo-campos .d-flex {
        gap: 1rem;
    }
</style>

<div class="mb-3">
    <label for="filtro" class="form-label small text-muted mb-1">Buscar producto del inventario</label>
    <input type="text" id="filtro" class="form-control" placeholder="Codigo o nombre..." autocomplete="off">
    <menu id="opciones" class="inv-opciones" type="context"></menu>
</div>

<section class="card border-0 shadow-sm cajero-panel mb-3">
    <div class="card-body p-0">
        <div class="table-wrap">
            <div class="lista cajero-table-scroll">
                <table class="table table-bodega table-hover align-middle mb-0">
                    <thead class="thead">
                        <tr>
                            <th>Producto</th>
                            <th>cantidad comprada</th>
                            <th>cantidad vendida</th>
                            <th>Cantidad fiada</th>
                            <th>cantidad disponible</th>
                            <th>última compra</th>
                            <th>última Venta</th>
                        </tr>
                    </thead>
                    <tbody id="tbody"></tbody>
                </table>
            </div>
        </div>
    </div>
</section>

<div class="card border-0 shadow-sm cajero-panel">
    <div class="card-body">
        <div class="row justify-content-center align-items-center g-3 text-center">
            <div class="col"><h4 class="h6 text-muted">mercancia</h4><p class="capital_inv mb-0 fw-semibold">$0</p></div>
            <div class="col"><h4 class="h6 text-muted">ventas</h4><p class="ventas_inv mb-0 fw-semibold">$0</p></div>
            <div class="col"><h4 class="h6 text-muted">ganancia</h4><p class="ganancia_inv mb-0 fw-semibold">$0</p></div>
            <div class="col"><h4 class="h6 text-muted">fiado</h4><p class="fiado_inv mb-0 fw-semibold">$0</p></div>
            <div class="col"><h4 class="h6 text-muted">Re-Inversion</h4><p class="re_inversion mb-0 fw-semibold">$0</p></div>
            <div class="col">
                <h4 class="h6 text-muted">dinero</h4>
                <p class="dinero-actual mb-1 small text-muted">Actual: $0</p>
                <input type="number" min="0" step="0.01" id="dinero" class="form-control form-control-sm text-center" placeholder="Contado fisico">
            </div>
            <div class="col"><h4 class="h6 text-muted">otros ingresos</h4><p class="otros_ingresos mb-0 fw-semibold">$0</p></div>
            <div class="col"><h4 class="h6 text-muted">perdidas</h4><p class="perdidas mb-0 fw-semibold">$0</p></div>
            <div class="col"><h4 class="h6 text-muted">pagado</h4><p class="pagado mb-0 fw-semibold">$0</p></div>
            <div class="col"><h4 class="h6 text-muted">gastos externos</h4><p class="gastos_externo mb-0 fw-semibold">$0</p></div>
            <div class="col"><h4 class="h6 text-muted">Deudas</h4><p class="deudas_inv mb-0 fw-semibold">$0</p></div>
        </div>
    </div>
    <div class="card-footer text-end">
        <button class="btn btn-primary btn-sm" id="actualizar">Actualizar</button>
    </div>
</div>
</div>

<div id="myModal" class="modal cajero-modal">
    <div class="modal-content modal-content-sm">
        <span class="close" id="cerrar-conteo" aria-label="Cerrar">&times;</span>
        <h3 class="cajero-modal-title">Contar producto</h3>
        <p id="conteo-nombre" class="fs-5 fw-semibold mb-1"></p>
        <p id="conteo-aviso" class="small text-muted"></p>
        <div>
            <label for="tipo-conteo">Tipo de conteo</label>
            <select id="tipo-conteo" class="form-select">
                <option value="" selected disabled>Seleccionar</option>
                <option value="1">Unidades</option>
                <option value="2">Paquetes</option>
            </select>
        </div>
        <div id="conteo-campos" class="mt-2"></div>
        <div class="modal-actions">
            <button id="guardar-conteo" type="button" class="btn btn-success">Agregar</button>
            <button id="cancelar-conteo" type="button" class="btn btn-danger">Cancelar</button>
        </div>
    </div>
</div>

<div id="modalProductos" class="modal cajero-modal">
    <div class="modal-content modal-content-sm">
        <span class="close" id="cerrar-productos" aria-label="Cerrar">&times;</span>
        <h3 class="cajero-modal-title">Buscar en productos</h3>
        <p class="small text-muted">Este producto no está en el inventario. Búscalo en la tabla de productos.</p>
        <label for="buscar-producto">Producto</label>
        <input id="buscar-producto" class="form-control" type="text" placeholder="Codigo o nombre" autocomplete="off">
        <menu id="opciones-productos" class="inv-opciones" type="context"></menu>
        <div class="modal-actions">
            <button id="cancelar-productos" type="button" class="btn btn-danger">Cancelar</button>
        </div>
    </div>
</div>
