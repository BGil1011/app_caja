<div class="auth-wrapper">
    <div class="auth-card card shadow-sm">
        <div class="card-body p-4">
            <div class="text-center mb-4">
                <h1 class="h3 mb-1">Confirmar cuenta</h1>
                <p class="text-muted mb-0" id="confirmarSubtitle">
                    Ingresa el codigo de 6 digitos que enviamos a tu correo (valido 10 minutos)
                </p>
            </div>

            <form id="confirmarCuentaForm" novalidate>
                <div class="mb-3">
                    <label for="email" class="form-label">Correo</label>
                    <input
                        type="email"
                        class="form-control form-control-lg"
                        id="email"
                        readonly
                        required
                        autocomplete="email"
                    />
                </div>

                <div class="mb-3">
                    <label for="codigo" class="form-label">Codigo</label>
                    <input
                        type="text"
                        class="form-control form-control-lg text-center"
                        id="codigo"
                        placeholder="000000"
                        inputmode="numeric"
                        pattern="[0-9]{6}"
                        maxlength="6"
                        minlength="6"
                        required
                        autocomplete="one-time-code"
                    />
                    <div class="invalid-feedback">Ingresa los 6 digitos del correo.</div>
                </div>

                <button id="confirmarBtn" type="submit" class="btn btn-success btn-lg w-100">
                    Confirmar cuenta
                </button>
            </form>

            <div class="text-center mt-3">
                <button type="button" class="btn btn-link p-0" id="reenviarCodigo">
                    Reenviar codigo
                </button>
            </div>

            <div class="acciones text-center mt-3">
                <a href="/auth/login">Volver al login</a>
            </div>
        </div>
    </div>
</div>
