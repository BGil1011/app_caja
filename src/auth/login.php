<div class="auth-wrapper">
    <div class="auth-card card shadow-sm">
        <div class="card-body p-4">
            <div class="text-center mb-4">
                <h1 class="h3 mb-1">Bodega POS</h1>
                <p class="text-muted mb-0">Inicia sesion con tus datos</p>
            </div>

            <form id="loginForm" novalidate>
                <div class="mb-3">
                    <label for="alias" class="form-label">Alias o correo</label>
                    <input
                        type="text"
                        class="form-control form-control-lg"
                        id="alias"
                        placeholder="Tu alias"
                        autocomplete="username"
                        minlength="3"
                        maxlength="50"
                        required
                    />
                    <div class="invalid-feedback">El usuario debe tener al menos 3 caracteres.</div>
                </div>

                <div class="mb-3" id="passwordBlock">
                    <label for="password" class="form-label">Contrasena</label>
                    <input
                        type="password"
                        class="form-control form-control-lg"
                        id="password"
                        placeholder="Tu contrasena"
                        autocomplete="current-password"
                        minlength="6"
                        maxlength="72"
                        required
                    />
                    <div class="invalid-feedback">La contrasena debe tener al menos 6 caracteres.</div>
                </div>

                <button id="log" type="submit" class="btn btn-success btn-lg w-100">
                    Iniciar Sesion
                </button>

                <a href="/auth/olvide" class="btn btn-outline-warning btn-lg w-100 mt-2">
                    Olvide mi contrasena
                </a>
                <p class="small text-muted text-center mt-2 mb-0">
                    Recibiras un codigo por correo para restablecer tu contrasena.
                </p>
            </form>

            <div class="acciones text-center mt-3">
                <a href="/auth/crear_cuenta">¿Aun no tienes una cuenta? Crear una</a>
            </div>
        </div>
    </div>
</div>
