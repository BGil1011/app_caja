<div class="cajero-page">
<?php include __DIR__.'/../partials/page_header.php'; ?>

<input type="text" id="filtro" class="form-control form-control-sm table-filter mb-3" placeholder="Filtrar suplidores">

<section class="card border-0 shadow-sm cajero-panel">
    <div class="card-body p-0">
        <div class="table-wrap">
            <div class="lista responsive cajero-table-scroll">
                <table class="table table-bodega table-hover align-middle mb-0">
                    <thead>
                        <tr>
                            <th scope="col">nombre</th>
                            <th scope="col">rnc</th>
                            <th scope="col">Accion</th>
                            <th scope="col">ver Mas</th>
                        </tr>
                    </thead>
                    <tbody id="tbody"></tbody>
                </table>
            </div>
        </div>
    </div>
    <div class="card-footer text-end">
        <button id="agregar" class="btn btn-success btn-sm">Agregar</button>
    </div>
</section>
</div>

<div id="myModal" class="modal cajero-modal">
    <div class="modal-content modal-content-sm">
        <span class="close" aria-label="Cerrar">&times;</span>
        <h3 class="cajero-modal-title">Suplidor</h3>
        <input type="number" hidden id="Id">
        <label for="nombre">Nombre</label>
        <input type="text" id="nombre">
        <label for="rnc">RNC</label>
        <input type="text" id="rnc" min="0">
        <div class="modal-actions acciones">
            <button id="guardar" type="button">Guardar</button>
            <button id="cancelar" type="button">Cancelar</button>
        </div>
    </div>
</div>
