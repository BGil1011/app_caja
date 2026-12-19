<div class="cajero-page">
    <header class="cajero-page-header d-flex flex-wrap justify-content-between align-items-start gap-3">
        <div>
            <h1 class="cajero-page-title">Clientes</h1>
            <p class="cajero-page-subtitle">Consulta deudas, abonos e historial de compras</p>
        </div>
        <div class="pos-stat-card pos-stat-deuda compact">
            <span class="pos-stat-label">Deuda total</span>
            <div class="total pos-stat-value">$0.00</div>
        </div>
    </header>

    <section class="card border-0 shadow-sm cajero-panel">
        <div class="card-header cajero-panel-header d-flex justify-content-between align-items-center">
            <span>Listado de clientes</span>
            <button id="add_client" class="btn btn-success btn-sm" type="button">+ Agregar cliente</button>
        </div>
        <div class="card-body p-0">
            <div class="table-wrap">
                <div class="lista cajero-table-scroll">
                    <table class="table table-bodega table-hover align-middle mb-0">
                        <thead>
                            <tr>
                                <th scope="col">Nombre</th>
                                <th scope="col">Identificacion</th>
                                <th scope="col">Apodo</th>
                                <th scope="col">Deuda</th>
                                <th scope="col">Historial</th>
                                <th scope="col">Abonar</th>
                            </tr>
                        </thead>
                        <tbody class="tbody"></tbody>
                    </table>
                </div>
            </div>
        </div>
    </section>
</div>

<div id="myModal" class="modal cajero-modal">
    <div class="modal-content modal-content-sm">
        <span class="close" aria-label="Cerrar">&times;</span>
        <h3 class="cajero-modal-title">Abonar deuda</h3>
        <div class="cajero-modal-summary">
            <p class="mb-1"><span class="text-muted">Nombre:</span> <strong class="nombre"></strong></p>
            <p class="mb-1"><span class="text-muted">Identificacion:</span> <strong class="ident"></strong></p>
            <p class="mb-0"><span class="text-muted">Deuda:</span> <strong class="deuda text-danger"></strong></p>
        </div>
        <label for="abonar" class="form-label mt-3">Monto a abonar</label>
        <input type="number" class="form-control form-control-lg" id="abonar" min="0" step="0.01">
        <div class="modal-actions mt-3">
            <button id="guardar" type="button" class="btn btn-success">Guardar</button>
            <button class="btn btn-danger" id="cancelar" type="button">Cancelar</button>
        </div>
    </div>
</div>
