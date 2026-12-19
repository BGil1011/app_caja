<div class="cajero-page">
    <header class="cajero-page-header">
        <a href="/cajero/clientes" class="btn btn-sm btn-outline-secondary cajero-back-btn">&larr; Volver a clientes</a>
        <h1 class="cajero-page-title mt-3">Historial del cliente</h1>
        <p class="cajero-page-subtitle">Pagos realizados y productos pendientes en deuda</p>
    </header>

    <section class="card border-0 shadow-sm cajero-client-summary mb-4">
        <div class="card-body">
            <div class="row g-3">
                <div class="col-md-4">
                    <p class="text-muted small mb-1">Nombre</p>
                    <h2 class="h5 mb-0 nombre"></h2>
                </div>
                <div class="col-md-4">
                    <p class="text-muted small mb-1">Identificacion</p>
                    <h2 class="h5 mb-0 ident"></h2>
                </div>
                <div class="col-md-4">
                    <p class="text-muted small mb-1">Deuda actual</p>
                    <h2 class="h5 mb-0 deuda text-danger"></h2>
                </div>
            </div>
        </div>
    </section>

    <div class="informacion row g-3">
        <div class="col-lg-5">
            <section class="card border-0 shadow-sm h-100 cajero-panel">
                <div class="card-header cajero-panel-header">Pagos</div>
                <div class="card-body p-0">
                    <div class="table-wrap">
                        <div class="lista cajero-table-scroll" id="pagos">
                            <table class="table table-bodega table-hover align-middle mb-0">
                                <thead class="thead">
                                    <tr>
                                        <th>Pagado</th>
                                        <th>Resta</th>
                                        <th>Fecha</th>
                                    </tr>
                                </thead>
                                <tbody class="tbody pagos"></tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>
        </div>
        <div class="col-lg-7">
            <section class="card border-0 shadow-sm h-100 cajero-panel">
                <div class="card-header cajero-panel-header">Productos en deuda</div>
                <div class="card-body p-0">
                    <div class="table-wrap">
                        <div class="lista cajero-table-scroll" id="deudas">
                            <table class="table table-bodega table-hover align-middle mb-0">
                                <thead class="thead">
                                    <tr>
                                        <th>Venta</th>
                                        <th>Total</th>
                                        <th>Fecha</th>
                                        <th>Ver mas</th>
                                    </tr>
                                </thead>
                                <tbody class="tbody deudas"></tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </div>
</div>

