<div class="cajero-page pos-page">

    <header class="cajero-page-header d-flex justify-content-between align-items-start gap-3">

        <div>

            <h1 class="cajero-page-title">Punto de venta</h1>

            <p class="cajero-page-subtitle">Agrega productos, asigna cliente y cobra la cuenta activa</p>

        </div>

        <button type="button" id="btn-cuadre" class="btn btn-warning">

            Cuadre <span id="cuadre-estado" class="badge text-bg-light ms-1">Pendiente</span>

        </button>

    </header>



    <div class="row g-3 pos-layout align-items-stretch">

        <div class="col pos-workspace-col">

            <section class="pos-shell card shadow-sm border-0 h-100">

                <div class="pos-tabs-bar">

                    <ul class="nav nav-tabs pos-tabs" id="myTab" role="tablist">

                        <li class="nav-item" role="presentation">

                            <button

                                class="nav-link pos-tab-link active"

                                id="cuenta1-tab"

                                data-bs-toggle="tab"

                                data-bs-target="#cuenta1"

                                type="button"

                                role="tab"

                                aria-controls="cuenta1"

                                aria-selected="true"

                            >

                                Cuenta 1

                            </button>

                        </li>

                    </ul>

                    <button id="addCuenta" class="btn btn-sm btn-outline-primary pos-add-tab" type="button" title="Nueva cuenta">+</button>

                </div>



                <div class="tab-content pos-tab-content">

                    <div class="tab-pane fade show active" id="cuenta1" role="tabpanel" aria-labelledby="cuenta1-tab">

                        <div class="pos-tab-body">

                            <div class="row g-3 pos-tab-row">

                                <div class="col-lg-10 pos-table-col">

                                    <div class="table-wrap pos-cart-wrap">

                                        <div class="lista table-scroll-y">

                                            <table class="table table-bodega table-hover align-middle mb-0">

                                                <thead>

                                                    <tr>

                                                        <th scope="col">Cantidad</th>

                                                        <th scope="col">Descripcion</th>

                                                        <th scope="col">Precio</th>

                                                        <th scope="col">Total</th>

                                                        <th scope="col">Eliminar</th>

                                                    </tr>

                                                </thead>

                                                <tbody class="tbody"></tbody>

                                            </table>

                                        </div>

                                    </div>

                                </div>

                                <div class="col-lg-2 pos-controls-col">

                                    <div class="pos-side-panel">

                                        <div class="pos-action-stack">

                                            <button type="button" class="btn btn-success agregar w-100">Pagar</button>

                                            <button type="button" class="btn btn-outline-danger abortar w-100">Cancelar cuenta</button>

                                            <button type="button" class="btn btn-info abonar w-100" style="display: none;">Abonar</button>

                                        </div>

                                        <div class="busqueda_opciones pos-search-panel">

                                            <label class="form-label small text-muted mb-1">Buscar producto</label>

                                            <input class="busqueda form-control" type="text" placeholder="Codigo o nombre..." autocomplete="off">

                                            <menu class="opciones" type="context"></menu>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

        </div>



        <aside class="col-12 col-xl-2 pos-sidebar-col">

            <section class="pos-summary-stack h-100">

                <div class="pos-stat-card pos-stat-cash">

                    <span class="pos-stat-label">Total efectivo</span>

                    <div class="total pos-stat-value">$0.00</div>

                </div>

                <div class="card pos-client-card border-0 shadow-sm">

                    <div class="card-header pos-client-header d-flex justify-content-between align-items-center">

                        <span>Cliente</span>

                        <button id="b_cliente" class="btn btn-sm btn-warning" type="button">Buscar</button>

                    </div>

                    <div class="card-body">

                        <p class="mb-1 text-muted small">Nombre</p>

                        <h4 class="card-title mb-3" id="nombre">—</h4>

                        <p class="mb-1 text-muted small">Identificacion</p>

                        <h4 class="card-title mb-0" id="identificacion">—</h4>

                    </div>

                </div>

            </section>

        </aside>

    </div>

</div>



<div id="modalCuadre" class="modal cajero-modal">

    <div class="modal-content modal-content-sm">

        <span id="cerrar-cuadre" aria-label="Cerrar" style="align-self: flex-end; cursor: pointer; font-size: 1.5rem; line-height: 1;">&times;</span>

        <h3 class="cajero-modal-title">Cuadre de caja</h3>

        <div id="cuadre-panel"></div>

    </div>

</div>



<div id="myModal" class="modal cajero-modal">

    <div class="modal-content modal-content-sm pago">

        <span class="close" aria-label="Cerrar">&times;</span>

        <h3 class="cajero-modal-title">Registrar pago</h3>

        <label for="pagar" class="form-label">Monto recibido</label>

        <input type="number" class="form-control form-control-lg" id="pagar" min="0" step="0.01">
        <label for="tipo_pago" class="form-label">Tipo Pago</label>

        <select  class="form-control form-control-lg" id="tipo_pago">
            
        </select>

        <div id="wrap-comprobante" class="mt-3 d-none">
            <label for="comprobante_transferencia" class="form-label">Comprobante de transferencia</label>
            <input type="file" class="form-control" id="comprobante_transferencia" accept="image/jpeg,image/png,image/webp,image/gif">
            <p class="form-text mb-0">JPG, PNG, WEBP o GIF. Maximo 5 MB.</p>
        </div>

        <div class="acciones modal-actions">

            <button id="guardar" type="button">Guardar</button>

            <button id="cancelar" type="button">Cancelar</button>

        </div>

    </div>

    <div class="modal-content modal-content-sm cliente" style="display: none;">

        <span class="close" aria-label="Cerrar">&times;</span>

        <h3 class="cajero-modal-title">Asignar cliente</h3>

        <label for="ident" class="form-label">Cedula (Enter para confirmar)</label>

        <input id="ident" class="busqueda form-control" type="text" placeholder="Buscar por cedula..." autocomplete="off">

    </div>

</div>

<div id="modalReciboVenta" class="modal fade cajero-modal" tabindex="-1" aria-labelledby="modalReciboVentaLabel" aria-hidden="true">
    <div class="modal-dialog modal-lg modal-dialog-scrollable">
        <div class="modal-content border-0 shadow">
            <div class="modal-header cajero-panel-header">
                <div>
                    <h5 class="modal-title mb-0" id="modalReciboVentaLabel">Venta registrada</h5>
                    <p class="small text-muted mb-0" id="recibo-modal-empresa"></p>
                </div>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
            </div>
            <div class="modal-body">
                <div class="row g-2 mb-3">
                    <div class="col-sm-3">
                        <span class="text-muted small">No. venta</span>
                        <p class="fw-semibold mb-0" id="recibo-modal-numero">—</p>
                    </div>
                    <div class="col-sm-3">
                        <span class="text-muted small">Fecha</span>
                        <p class="fw-semibold mb-0" id="recibo-modal-fecha">—</p>
                    </div>
                    <div class="col-sm-3">
                        <span class="text-muted small">Tipo de pago</span>
                        <p class="fw-semibold mb-0" id="recibo-modal-tipo">—</p>
                    </div>
                    <div class="col-sm-3">
                        <span class="text-muted small">Atendido por</span>
                        <p class="fw-semibold mb-0" id="recibo-modal-usuario">—</p>
                    </div>
                </div>
                <p class="mb-2 d-none" id="recibo-modal-cliente"></p>
                <div class="card border bg-light mb-3" id="recibo-modal-encf-block">
                    <div class="card-body py-2">
                        <h6 class="card-title mb-2">Comprobante fiscal electronico (e-NCF)</h6>
                        <div class="row g-2 small">
                            <div class="col-md-4">
                                <span class="text-muted">Tipo</span>
                                <p class="mb-0 fw-semibold" id="recibo-modal-encf-tipo">—</p>
                            </div>
                            <div class="col-md-4">
                                <span class="text-muted">e-NCF</span>
                                <p class="mb-0 fw-semibold" id="recibo-modal-encf-numero">—</p>
                            </div>
                            <div class="col-md-4">
                                <span class="text-muted">Estado</span>
                                <p class="mb-0 fw-semibold" id="recibo-modal-encf-estado">—</p>
                            </div>
                        </div>
                        <p class="form-text mb-0 mt-1" id="recibo-modal-encf-nota">Se emitira al integrar facturacion electronica (DGII).</p>
                    </div>
                </div>
                <div class="table-wrap mb-3">
                    <table class="table table-sm table-bodega align-middle mb-0">
                        <thead>
                            <tr>
                                <th>Descripcion</th>
                                <th class="text-end">Cant.</th>
                                <th class="text-end">Total</th>
                            </tr>
                        </thead>
                        <tbody id="recibo-modal-tbody"></tbody>
                    </table>
                </div>
                <div class="row g-2 cajero-modal-summary p-2 rounded">
                    <div class="col-3">
                        <span class="small text-muted">Total</span>
                        <p class="fw-bold mb-0" id="recibo-modal-total">$0.00</p>
                    </div>
                    <div class="col-3">
                        <span class="small text-muted">Capital</span>
                        <p class="fw-bold mb-0" id="recibo-modal-capital">$0.00</p>
                    </div>
                    <div class="col-3">
                        <span class="small text-muted">Recibido</span>
                        <p class="fw-bold mb-0" id="recibo-modal-recibido">—</p>
                    </div>
                    <div class="col-3">
                        <span class="small text-muted">Devuelta</span>
                        <p class="fw-bold mb-0 text-success" id="recibo-modal-devuelta">—</p>
                    </div>
                </div>
            </div>
            <div class="modal-footer flex-wrap gap-2">
                <button type="button" class="btn btn-outline-secondary btn-sm" data-bs-dismiss="modal">Cerrar</button>
                <button type="button" class="btn btn-outline-primary btn-sm" id="recibo-modal-nueva-ventana">Abrir en ventana</button>
                <button type="button" class="btn btn-primary btn-sm" id="recibo-modal-imprimir">Imprimir</button>
            </div>
        </div>
    </div>
</div>


