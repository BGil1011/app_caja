<div class="auth-wrapper">
    <div class="auth-card card shadow-sm">
        <div class="card-body p-4">
            <div class="text-center mb-4">
                <h1 class="h3 mb-1">Mi cuenta</h1>
                <p class="text-muted mb-0">Cambia tu contrasena de acceso</p>
            </div>

            <form id="cambiarPasswordForm" novalidate>
                <div class="mb-3">
                    <label for="password_actual" class="form-label">Contrasena actual</label>
                    <input type="password" class="form-control" id="password_actual" minlength="6" maxlength="72" required autocomplete="current-password">
                </div>
                <div class="mb-3">
                    <label for="password_nueva" class="form-label">Nueva contrasena</label>
                    <input type="password" class="form-control" id="password_nueva" minlength="6" maxlength="72" required autocomplete="new-password">
                </div>
                <div class="mb-3">
                    <label for="password_confirmar" class="form-label">Confirmar nueva contrasena</label>
                    <input type="password" class="form-control" id="password_confirmar" minlength="6" maxlength="72" required autocomplete="new-password">
                </div>
                <button type="submit" class="btn btn-success w-100" id="btnGuardarPassword">Guardar Contraseña</button>
            </form>
        </div>
    </div>
</div>
