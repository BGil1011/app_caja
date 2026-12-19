<div class="cajero-page">
    <header class="cajero-page-header">
        <a href="/cajero/clientes" class="btn btn-sm btn-outline-secondary cajero-back-btn">&larr; Volver a clientes</a>
        <h1 class="cajero-page-title mt-3">Nuevo cliente</h1>
        <p class="cajero-page-subtitle">Registra nombre, cedula y apodo para usarlo en ventas y creditos</p>
    </header>

    <section class="card border-0 shadow-sm cajero-form-card">
        <div class="card-body p-4">
            <form id="agregarClienteForm" method="post" novalidate>
                <div class="row g-3">
                    <div class="col-md-6">
                        <label for="nombre" class="form-label">Nombre</label>
                        <input type="text" name="nombre" id="nombre" class="form-control" placeholder="Ej: Geraldo Santana" required minlength="3" />
                    </div>
                    <div class="col-md-6">
                        <label for="cedula" class="form-label">Cedula</label>
                        <input type="text" name="cedula" id="cedula" class="form-control" placeholder="Ej: 001-0000000-0" required />
                        <div class="form-text">Presiona Enter para validar la cedula antes de guardar.</div>
                    </div>
                    <div class="col-md-6">
                        <label for="apodo" class="form-label">Apodo</label>
                        <input type="text" name="apodo" id="apodo" class="form-control" placeholder="Ej: El pai" required minlength="2" />
                    </div>
                </div>
                <div class="d-flex gap-2 mt-4">
                    <button type="button" class="btn btn-success" id="Agregar">Guardar cliente</button>
                    <a href="/cajero/clientes" class="btn btn-outline-secondary">Cancelar</a>
                </div>
            </form>
        </div>
    </section>
</div>
