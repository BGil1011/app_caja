<div class="cajero-page">
<?php include __DIR__.'/../partials/page_header.php'; ?>

<div class="d-flex flex-wrap gap-2 mb-3">
    <input type="text" id="filtro" class="form-control form-control-sm table-filter" placeholder="Filtrar" style="max-width: 320px;">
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

<div class="card border-0 shadow-sm cajero-panel mb-3">
    <div class="card-body">
        <div class="row justify-content-center align-items-center g-3 text-center">
            <div class="col"><h4 class="h6 text-muted">mercancia</h4><p class="capital_inv mb-0 fw-semibold">$0</p></div>
            <div class="col"><h4 class="h6 text-muted">ventas</h4><p class="ventas_inv mb-0 fw-semibold">$0</p></div>
            <div class="col"><h4 class="h6 text-muted">ganancia</h4><p class="ganancia_inv mb-0 fw-semibold">$0</p></div>
            <div class="col"><h4 class="h6 text-muted">fiado</h4><p class="fiado_inv mb-0 fw-semibold">$0</p></div>
            <div class="col"><h4 class="h6 text-muted">Re-Inversion</h4><p class="re_inversion mb-0 fw-semibold">$0</p></div>
            <div class="col"><h4 class="h6 text-muted">dinero</h4><p class="dinero mb-0 fw-semibold">$0</p></div>
            <div class="col"><h4 class="h6 text-muted">otros ingresos</h4><p class="otros_ingresos mb-0 fw-semibold">$0</p></div>
            <div class="col"><h4 class="h6 text-muted">perdidas</h4><p class="perdidas mb-0 fw-semibold">$0</p></div>
            <div class="col"><h4 class="h6 text-muted">pagado</h4><p class="pagado mb-0 fw-semibold">$0</p></div>
            <div class="col"><h4 class="h6 text-muted">gastos externos</h4><p class="gastos_externo mb-0 fw-semibold">$0</p></div>
            <div class="col"><h4 class="h6 text-muted">Deudas</h4><p class="deudas_inv mb-0 fw-semibold">$0</p></div>
        </div>
    </div>
    <div class="card-footer text-end">
        <a class="actualizar btn btn-warning btn-sm" href="/admin/actualizar_inventario">Actualizar inventario</a>
    </div>
</div>
</div>
