<div class="cajero-page">
<?php include __DIR__.'/../partials/page_header.php'; ?>

<div id="solicitudes-password" class="card solicitudes-card d-none mb-4" role="region" aria-label="Solicitudes de contrasena">
    <div class="card-header solicitudes-card-header d-flex justify-content-between align-items-center">
        <div>
            <strong>Solicitudes de contrasena</strong>
            <p class="mb-0 small text-muted">Usuarios que pidieron restablecer su acceso</p>
        </div>
        <span id="solicitudes-badge" class="badge bg-danger rounded-pill">0</span>
    </div>
    <div class="card-body p-0">
        <div class="table-wrap">
            <table class="table table-bodega table-hover align-middle mb-0">
                <thead>
                    <tr>
                        <th>Usuario</th>
                        <th>Nombre</th>
                        <th>Fecha</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody id="solicitudes-tbody"></tbody>
            </table>
        </div>
    </div>
</div>

<input type="text" id="filtro" class="form-control form-control-sm table-filter mb-3" placeholder="Filtrar empleados...">
<section class="card border-0 shadow-sm cajero-panel">
    <div class="card-body p-0">
        <div class="table-wrap">
            <div class="lista responsive cajero-table-scroll">
        <table class="table table-bodega table-hover align-middle mb-0">
            <thead>
                <tr>
                        <th scope="col">
                            Nombre Completo
                        </th>
                        <th scope="col">
                            alias
                        </th>
                        <th scope="col">
                            Inicio
                        </th>
                        <th scope="col">
                            Tiempo
                        </th>
                        <th scope="col">
                            Estatus
                        </th>
                        <th scope="col">
                            Roles
                        </th>
                        <th scope="col"></th>
                </tr>
            </thead>
            <tbody id="tbody">
                
            </tbody>
        </table>
            </div>
        </div>
    </div>
    <div class="card-footer d-flex gap-2 align-items-center">
        <button id="agregar" class="btn btn-success btn-sm">Agregar</button>
        <select name="roles" id="roles_id" class="form-select form-select-sm" style="max-width: 180px;">
            <option value="1" id="roles_opt_admins">Supervisores</option>
            <option value="2">Empleados</option>
        </select>
    </div>
</section>
</div>
<div id="myModal" class="modal cajero-modal">
    <div class="modal-content modal-content-sm">
        <span class="close" aria-label="Cerrar">&times;</span>
        <h3 class="cajero-modal-title">Empleado</h3>
            <div class="row">
                            <input type="number" hidden id="Id">
            <label for="nombre">Nombre</label>
            <input type="text" id="nombre" >
            <label for="apellido">Apellido</label>
            <input type="text" id="apellido" min="0">
            <input type="number" hidden id="Id">
            <label for="alias">Alias</label>
            <input type="text" id="alias" >
            <label for="email">Correo</label>
            <input type="email" id="email" placeholder="Para enviar credenciales">
            <fieldset id="roles-empleado">
                <legend>Roles</legend>
                <p class="small text-muted mb-1">Puedes marcar supervisor y cajero a la vez.</p>
                <div class="form-check" id="rol_opt_admin">
                    <input class="form-check-input" type="checkbox" name="roles_empleado" value="1" id="rol_supervisor">
                    <label class="form-check-label" for="rol_supervisor">Supervisor</label>
                </div>
                <div class="form-check" id="rol_opt_cajero">
                    <input class="form-check-input" type="checkbox" name="roles_empleado" value="2" id="rol_cajero" checked>
                    <label class="form-check-label" for="rol_cajero">Cajero</label>
                </div>
            </fieldset>
            </div>
            <div class="modal-actions acciones">
                    <button id="guardar" type="button">Guardar</button>
                    <button id="cancelar" type="button">Cancelar</button>
            </div>
  </div>
</div>
