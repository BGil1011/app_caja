<div class="cajero-page">
<?php include __DIR__ . '/../partials/page_header.php'; ?>

<div class="mb-3">
    <a href="/admin/suplidor" class="btn btn-outline-secondary btn-sm">&larr; Volver a suplidores</a>
</div>

<section class="card border-0 shadow-sm cajero-panel mb-3">
    <div class="card-header cajero-panel-header">Datos del suplidor</div>
    <div class="card-body">
        <div class="row g-3">
            <div class="col-md-6">
                <span class="text-muted small d-block">Nombre</span>
                <p id="suplidor-nombre" class="mb-0 fs-5 fw-semibold">—</p>
            </div>
            <div class="col-md-6">
                <span class="text-muted small d-block">RNC</span>
                <p id="suplidor-rnc" class="mb-0 fs-5 fw-semibold">—</p>
            </div>
        </div>
    </div>
</section>

<section class="card border-0 shadow-sm cajero-panel mb-3">
    <div class="card-header cajero-panel-header d-flex justify-content-between align-items-center">
        <span>Contactos</span>
        <span class="badge bg-secondary" id="contactos-count">0</span>
    </div>
    <div class="card-body p-0">
        <div class="table-wrap">
            <div class="lista responsive cajero-table-scroll">
                <table class="table table-bodega table-hover align-middle mb-0">
                    <thead>
                        <tr>
                            <th>Tipo</th>
                            <th>Informacion</th>
                        </tr>
                    </thead>
                    <tbody id="tbody-contactos"></tbody>
                </table>
            </div>
        </div>
        <p id="sin-contactos" class="text-muted small p-3 mb-0 d-none">Este suplidor no tiene contactos registrados.</p>
    </div>
</section>

<section class="card border-0 shadow-sm cajero-panel">
    <div class="card-header cajero-panel-header">Agregar contacto</div>
    <div class="card-body">
        <p class="form-text text-muted">Telefono, correo, WhatsApp u otra forma de comunicarse con el suplidor.</p>
        <form id="form-contacto" class="row g-2 align-items-end">
            <input type="hidden" id="suplidor_id" value="">
            <div class="col-md-4">
                <label for="tipo_contacto" class="form-label">Tipo</label>
                <select id="tipo_contacto" class="form-select" required>
                    <option value="" disabled selected>Seleccionar</option>
                    <option value="1">Telefono</option>
                    <option value="2">Correo electronico</option>
                    <option value="3">WhatsApp</option>
                    <option value="4">Direccion</option>
                    <option value="5">Otro</option>
                </select>
            </div>
            <div class="col-md-6">
                <label for="informacion_contacto" class="form-label">Informacion</label>
                <input type="text" id="informacion_contacto" class="form-control" placeholder="Ej: 809-555-0100 o ventas@empresa.com" required autocomplete="off">
            </div>
            <div class="col-md-2">
                <button type="submit" id="btn-agregar-contacto" class="btn btn-success w-100">Agregar</button>
            </div>
        </form>
    </div>
</section>
</div>