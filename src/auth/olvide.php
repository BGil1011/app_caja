<div class="auth-wrapper">
    <div class="auth-card card shadow-sm">
        <div class="card-body p-4">
            <div class="text-center mb-4">
                <h1 class="h3 mb-1">Recuperar contrasena</h1>
                <p class="text-muted mb-0" id="olvideSubtitle">Te enviaremos un codigo de 6 digitos a tu correo (10 minutos)</p>
            </div>

            <form id="olvideForm" novalidate>
                <div class="mb-3" id="pasoAlias">
                    <label for="alias" class="form-label">Alias</label>
                    <input
                        type="text"
                        class="form-control form-control-lg"
                        id="alias"
                        placeholder="Tu alias de usuario"
                        minlength="3"
                        maxlength="50"
                        required
                        autocomplete="username"
                    />
                    <div class="invalid-feedback">El alias debe tener al menos 3 caracteres.</div>
                </div>

                <div class="mb-3 d-none" id="pasoCodigo">
                    <label for="codigo" class="form-label">Codigo recibido por correo</label>
                    <input
                        type="text"
                        class="form-control form-control-lg"
                        id="codigo"
                        placeholder="6 digitos"
                        inputmode="numeric"
                        maxlength="6"
                        autocomplete="one-time-code"
                    />
                </div>

                <div class="mb-3 d-none" id="pasoPassword">
                    <label for="password_nueva" class="form-label">Nueva contrasena</label>
                    <input type="password" class="form-control" id="password_nueva" minlength="6" maxlength="72" autocomplete="new-password" />
                </div>

                <div class="mb-3 d-none" id="pasoConfirmar">
                    <label for="password_confirmar" class="form-label">Confirmar contrasena</label>
                    <input type="password" class="form-control" id="password_confirmar" minlength="6" maxlength="72" autocomplete="new-password" />
                </div>

                <button id="enviar" type="submit" class="btn btn-warning btn-lg w-100">
                    Enviar codigo
                </button>
            </form>

            <div class="acciones text-center mt-3">
                <a href="/auth/login">Volver al login</a>
            </div>
        </div>
    </div>
</div>
