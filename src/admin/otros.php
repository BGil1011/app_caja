<div class="cajero-page">
<?php include __DIR__.'/../partials/page_header.php'; ?>

<ul class="nav nav-tabs pos-tabs mb-3" id="myTab" role="tablist">
    <li class="nav-item" role="presentation">
        <button class="nav-link active" id="ingreso-tab" data-bs-toggle="tab" data-bs-target="#ingreso" type="button" role="tab" aria-controls="ingreso" aria-selected="true">Otros Ingresos</button>
    </li>
    <li class="nav-item" role="presentation">
        <button class="nav-link" id="externo-tab" data-bs-toggle="tab" data-bs-target="#externo" type="button" role="tab" aria-controls="externo" aria-selected="false">Gastos externo</button>
    </li>
    <li class="nav-item" role="presentation">
        <button class="nav-link" id="debido-tab" data-bs-toggle="tab" data-bs-target="#debido" type="button" role="tab" aria-controls="debido" aria-selected="false">Deudas</button>
    </li>
    <li class="nav-item" role="presentation">
        <button class="nav-link" id="perdida-tab" data-bs-toggle="tab" data-bs-target="#perdida" type="button" role="tab" aria-controls="perdida" aria-selected="false">Perdidas</button>
    </li>
</ul>

<div class="row g-3 align-items-start admin-table-with-filter">
    <div class="col-lg-9" style="width: 75%;">
        <div class="tab-content pos-tab-content">
            <div class="tab-pane fade show active" id="ingreso" role="tabpanel" aria-labelledby="ingreso-tab">
                <section style="width: 100%;" class="card border-0 shadow-sm cajero-panel">
                    <div class="card-body p-0">
                        <div class="table-wrap">
                            <div class="lista responsive cajero-table-scroll">
                                <table class="table table-bodega table-hover align-middle mb-0">
                                    <thead>
                                        <tr>
                                            <th scope="col">Concepto</th>
                                            <th scope="col">Total</th>
                                            <th scope="col">fecha</th>
                                        </tr>
                                    </thead>
                                    <tbody class="tbody"></tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    <div class="card-footer text-end">
                        <button type="button" class="btn btn-success btn-sm agregar">Agregar</button>
                    </div>
                </section>
            </div>
            <div class="tab-pane fade" id="externo" role="tabpanel" aria-labelledby="externo-tab">
                <section style="width: 100%;" class="card border-0 shadow-sm cajero-panel">
                    <div class="card-body p-0">
                        <div class="table-wrap">
                            <div class="lista responsive cajero-table-scroll">
                                <table class="table table-bodega table-hover align-middle mb-0">
                                    <thead>
                                        <tr>
                                            <th scope="col">Concepto</th>
                                            <th scope="col">Dinero</th>
                                            <th scope="col">fecha</th>
                                        </tr>
                                    </thead>
                                    <tbody class="tbody"></tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    <div class="card-footer text-end">
                        <button type="button" class="btn btn-success btn-sm agregar">Agregar</button>
                    </div>
                </section>
            </div>
            <div class="tab-pane fade" id="debido" role="tabpanel" aria-labelledby="debido-tab">
                <section style="width: 100%;" class="card border-0 shadow-sm cajero-panel">
                    <div class="card-body p-0">
                        <div class="table-wrap">
                            <div class="lista responsive cajero-table-scroll">
                                <table class="table table-bodega table-hover align-middle mb-0">
                                    <thead>
                                        <tr>
                                            <th scope="col">Concepto</th>
                                            <th scope="col">Dinero</th>
                                            <th scope="col">fecha</th>
                                        </tr>
                                    </thead>
                                    <tbody class="tbody"></tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    <div class="card-footer text-end">
                        <button type="button" class="btn btn-success btn-sm agregar">Agregar</button>
                    </div>
                </section>
            </div>
            <div class="tab-pane fade" id="perdida" role="tabpanel" aria-labelledby="perdida-tab">
                <section style="width: 100%;" class="card border-0 shadow-sm cajero-panel">
                    <div class="card-body p-0">
                        <div class="table-wrap">
                            <div class="lista responsive cajero-table-scroll">
                                <table class="table table-bodega table-hover align-middle mb-0">
                                    <thead>
                                        <tr>
                                            <th scope="col">Producto</th>
                                            <th scope="col">cantidad</th>
                                            <th scope="col">razón</th>
                                            <th scope="col">Total</th>
                                            <th scope="col">fecha</th>
                                        </tr>
                                    </thead>
                                    <tbody class="tbody"></tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    <div class="card-footer text-end">
                        <button type="button" class="btn btn-success btn-sm agregar">Agregar</button>
                    </div>
                </section>
            </div>
        </div>
    </div>
    <aside class="col-lg-3 page-filter-aside" style="width: 25%;">
        <?php include __DIR__.'/../partials/admin_filtro_fecha.php'; ?>
    </aside>
</div>

<div id="myModal" class="modal cajero-modal">
    <div class="modal-content modal-content-sm pago">
        <span class="close" aria-label="Cerrar">&times;</span>
        <h3 class="cajero-modal-title" id="titulo-movimiento">Movimiento</h3>
        <p id="ayuda-deuda" class="small text-muted mb-2" hidden>Guardar suma el dinero que te prestaron. Abonar resta lo que devolviste de ese préstamo.</p>
        <div id="simple">
            <div class="mb-3">
                <label for="pagar" class="form-label">Dinero</label>
                <input type="number" id="pagar" min="0" class="form-control">
            </div>
            <div class="mb-3">
                <label for="concepto" class="form-label">Concepto</label>
                <input type="text" class="form-control" id="concepto" min="0">
            </div>
        </div>
        <div id="compuesto">
            <div class="busqueda_opciones mb-3">
                <input class="busqueda" type="text" class="form-control" placeholder="buscar">
                <menu class="opciones" type="context"></menu>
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
        <div class="acciones modal-actions">
            <button id="guardar" class="btn btn-success" type="button">Guardar</button>
            <button id="cancelar" class="btn btn-danger" type="button">Cancelar</button>
            <button id="abonar" hidden class="btn btn-warning" type="button" title="Resta el dinero que devolviste del préstamo">Abonar pago</button>
        </div>
    </div>
</div>
</div>
