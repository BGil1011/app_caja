<div class="cajero-page">
<?php include __DIR__.'/../partials/page_header.php'; ?>

<div class="row g-3 align-items-start admin-table-with-filter">
    <div class="col-lg-8">
        <section class="card border-0 shadow-sm cajero-panel" style="width: 95%;">
            <div class="card-body p-0">
                <div class="table-wrap">
                    <div class="lista responsive cajero-table-scroll">
                        <table class="table table-bodega table-hover align-middle mb-0">
                            <thead>
                                <tr>
                                    <th>fecha</th>
                                    <th>capital</th>
                                    <th>Ganancia</th>
                                    <th>total</th>
                                    <th >Tipo Pago</th>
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
    <div class="col-lg-2 page-filter-aside botones" style="width: 25%;">
        <div class="card border-0 shadow-sm cajero-panel page-filter-card p-3">
            <h2 class="h6 text-muted mb-3">Filtro por fecha</h2>
            <label class="form-label small mb-1" for="fecha_desde">Desde</label>
            <input type="date" id="fecha_desde" class="form-control form-control-sm mb-2">
            <label class="form-label small mb-1" for="fecha_hasta">Hasta</label>
            <input type="date" id="fecha_hasta" class="form-control form-control-sm mb-2">
            <button type="button" id="btn_filtrar_rango" class="btn btn-sm btn-primary w-100 mb-3">Aplicar rango</button>
            <button type="button" id="btn_hoy" class="btn btn-sm btn-outline-secondary w-100 mb-3">Hoy</button>
            <hr class="my-2">
            <p class="small text-muted mb-2">O por año / mes / día</p>
            <select id="year" class="form-select form-select-sm mb-2" aria-label="Año"><option value="">Año</option></select>
            <select id="month" class="form-select form-select-sm mb-2" aria-label="Mes"><option value="">Mes</option></select>
            <select id="day" class="form-select form-select-sm" aria-label="Día"><option value="">Día</option></select>
        </div>
</div>
</div>

<section class="row g-3 mt-1">
    <div class="col-md-4"><div class="pos-stat-card"><span class="pos-stat-label">Venta</span><p id="totalv" class="pos-stat-value mb-0">$0.00</p></div></div>
    <div class="col-md-4"><div class="pos-stat-card"><span class="pos-stat-label">Capital</span><p id="totalc" class="pos-stat-value mb-0">$0.00</p></div></div>
    <div class="col-md-4"><div class="pos-stat-card"><span class="pos-stat-label">Ganancia</span><p id="totalg" class="pos-stat-value mb-0">$0.00</p></div></div>
</section>
</div>

<div id="myModal" class="modal cajero-modal" tabindex="-1">
    <div class="modal-dialog">
        <div class="modal-content modal-content-sm modal-content-wide">
            <div class="modal_header p-3 border-bottom">
                <span class="close" aria-label="Cerrar">&times;</span>
                <div class="card text-center border-0">
                    <div class="card-body py-2">
                        <h4 id="No_venta" class="card-title mb-1"></h4>
                        <p id="fecha_venta" class="card-text mb-0 text-muted"></p>
                    </div>
                </div>
            </div>
            <div class="p-3">
                <div class="table-wrap">
                    <div class="lista cajero-table-scroll">
                        <table class="table table-bodega table-hover align-middle mb-0">
                            <thead>
                                <tr>
                                    <th scope="col">Descripcion</th>
                                    <th scope="col">Cantidad</th>
                                    <th scope="col">Total</th>
                                    <th scope="col">Capital</th>
                                    <th scope="col">Ganancia</th>
                                </tr>
                            </thead>
                            <tbody id="detalle_tbody"></tbody>
                        </table>
                    </div>
                </div>
                <section class="row g-2 mt-3">
                    <div class="col"><span class="text-muted small">Venta</span><p id="detalle_totalv" class="mb-0 fw-semibold">$0.00</p></div>
                    <div class="col"><span class="text-muted small">Capital</span><p id="detalle_totalc" class="mb-0 fw-semibold">$0.00</p></div>
                    <div class="col"><span class="text-muted small">Ganancia</span><p id="detalle_totalg" class="mb-0 fw-semibold">$0.00</p></div>
                </section>
                <div id="detalle_comprobante" class="mt-3 d-none">
                    <p class="small text-muted mb-2">Comprobante de transferencia</p>
                    <img id="detalle_comprobante_img" class="img-fluid rounded border" alt="Comprobante">
                </div>
            </div>
        </div>
    </div>
</div>
