<div class="cajero-page">
<?php include __DIR__.'/../partials/page_header.php'; ?>

<input type="text" id="filtro" class="form-control form-control-sm table-filter mb-3" placeholder="Filtrar productos">

<section class="card border-0 shadow-sm cajero-panel">
    <div class="card-body p-0">
        <div class="table-wrap">
            <div class="lista responsive cajero-table-scroll">
                <table class="table table-bodega table-hover align-middle mb-0">
                    <thead class="thead">
                        <tr>
                            <th>Codigo</th>
                            <th class="col-2">Descripcion</th>
                            <th>Precio</th>
                            <th>Precio Sugerido</th>
                            <th>descuento</th>
                            <th>Tipo</th>
                            <th>Precio de compra</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody id="tbody"></tbody>
                </table>
            </div>
        </div>
    </div>
    <div class="card-footer text-end">
        <button class="agregar btn btn-success" type="button">Agregar</button>
    </div>
</section>
</div>

<div id="myModal" class="modal cajero-modal">
    <div class="modal-content modal-content-sm">
        <span class="close" aria-label="Cerrar">&times;</span>
        <h3 class="cajero-modal-title">Producto</h3>
        <p id="producto-edicion-aviso" class="form-text text-warning mb-3 d-none">
            Modo edicion: solo puede cambiar el precio y el descuento.
        </p>

        <input type="number" hidden id="Id">
        <input type="number" hidden id="producto_id">

        <div id="bloque-buscar-catalogo" class="mb-3 producto-solo-agregar">
            <label for="buscar_catalogo" class="form-label">Buscar en catalogo</label>
            <input type="search" id="buscar_catalogo" class="form-control" placeholder="Codigo o descripcion..." autocomplete="off">
            <div id="catalogo_resultados" class="list-group catalogo-resultados mt-1 d-none" role="listbox"></div>
            <p class="form-text text-muted mb-2">Seleccione un producto del catalogo. Si no existe, creelo: se guarda en productos y despues se relaciona con su empresa.</p>
            <button type="button" id="crear-producto-nuevo" class="btn btn-outline-success btn-sm">No esta en el catalogo. Crear producto</button>
            <p id="aviso-producto-nuevo" class="form-text text-info mt-2 mb-0 d-none">Complete codigo, descripcion y tipo. Al guardar se crea el producto y luego el vinculo con la empresa.</p>
        </div>

        <div class="mb-2 producto-solo-lectura-edicion">
            <label for="codigo" class="form-label">Codigo</label>
            <input type="text" id="codigo" class="form-control" readonly tabindex="-1">
        </div>
        <div class="mb-2 producto-solo-lectura-edicion">
            <label for="descripcion" class="form-label">Descripcion</label>
            <input type="text" id="descripcion" class="form-control" readonly tabindex="-1">
        </div>

        <div class="mb-2">
            <label for="precio" class="form-label">Precio</label>
            <input type="number" id="precio" class="form-control producto-editable-edicion" min="0" step="0.01">
        </div>

        <div class="mb-2">
            <label for="descuento" class="form-label">Descuento</label>
            <input type="checkbox" id="descuento" class="form-check-input producto-editable-edicion" role="switch">
        </div>
        <div style="display:none" class="desc mb-2">
            <div class="row g-2">
                <div class="col-6">
                    <label for="condicion" class="form-label">Condicion</label>
                    <input type="number" id="condicion" class="form-control producto-editable-edicion" min="0" placeholder="Cantidad minima">
                </div>
                <div class="col-6">
                    <label for="descontar" class="form-label">Descontar</label>
                    <input type="number" id="descontar" class="form-control producto-editable-edicion" min="0" step="0.01">
                </div>
            </div>
        </div>

        <div class="mb-2 producto-solo-lectura-edicion" id="bloque-tipo-catalogo">
            <label for="tipo_catalogo" class="form-label">Tipo</label>
            <input type="text" id="tipo_catalogo" class="form-control" readonly tabindex="-1">
        </div>
        <div class="mb-2 producto-solo-lectura-edicion d-none" id="bloque-tipo-select">
            <label for="tipos" class="form-label">Tipo</label>
            <select id="tipos" class="form-select" disabled aria-hidden="true" tabindex="-1">
                <option value="0" selected disabled>Seleccionar</option>
            </select>
        </div>

        <div id="compra" class="producto-solo-agregar mb-2">
            <label for="capital" class="form-label">Capital</label>
            <input type="number" id="capital" class="form-control" min="0" step="0.01">
        </div>

        <div class="modal-actions acciones">
            <button id="guardar" type="button">Guardar</button>
            <button id="cancelar" type="button">Cancelar</button>
        </div>
    </div>
</div>