<div class="auth-wrapper">
    <div class="auth-card card shadow-sm">
        <div class="card-body p-4">
            <div class="text-center mb-4">
                <h1 class="h3 mb-1">Registro inicial</h1>
                <p class="text-muted mb-0">Propietario y datos de la empresa (solo una vez)</p>
            </div>

            <form id="crearCuentaForm" novalidate>
                <p class="small text-muted fw-semibold mb-2">Propietario</p>
                <div class="mb-3">
                    <label for="nombre" class="form-label">Nombre</label>
                    <input type="text" class="form-control" id="nombre" placeholder="Nombre" minlength="3" maxlength="50" required />
                    <div class="invalid-feedback">El nombre debe tener al menos 3 caracteres.</div>
                </div>

                <div class="mb-3">
                    <label for="apellido" class="form-label">Apellido</label>
                    <input type="text" class="form-control" id="apellido" placeholder="Apellido" minlength="3" maxlength="50" required />
                    <div class="invalid-feedback">El apellido debe tener al menos 3 caracteres.</div>
                </div>

                <div class="mb-3">
                    <label for="alias" class="form-label">Alias (usuario)</label>
                    <input type="text" class="form-control" id="alias" placeholder="Tu usuario unico" minlength="3" maxlength="50" required autocomplete="username" />
                    <div class="invalid-feedback">El alias debe tener al menos 3 caracteres.</div>
                </div>

                <div class="mb-3">
                    <label for="email" class="form-label">Correo</label>
                    <input type="email" class="form-control" id="email" placeholder="tu@correo.com" required />
                    <div class="invalid-feedback">Ingresa un correo valido.</div>
                </div>

                <div class="mb-3">
                    <label for="password" class="form-label">Contrasena</label>
                    <input type="password" class="form-control" id="password" placeholder="Contrasena" minlength="6" maxlength="72" required />
                    <div class="invalid-feedback">La contrasena debe tener al menos 6 caracteres.</div>
                </div>

                <div class="mb-3">
                    <label for="confirma_password" class="form-label">Confirmar contrasena</label>
                    <input type="password" class="form-control" id="confirma_password" placeholder="Repite la contrasena" minlength="6" maxlength="72" required />
                    <div class="invalid-feedback">Las contrasenas no coinciden.</div>
                </div>

                <hr class="my-3">
                <p class="small text-muted fw-semibold mb-2">Empresa</p>

                <div class="mb-3">
                    <label for="empresa_nombre" class="form-label">Nombre de la empresa</label>
                    <input type="text" class="form-control" id="empresa_nombre" placeholder="Ej. Bodega Central" minlength="2" maxlength="120" required />
                    <div class="invalid-feedback">Indica el nombre de la empresa.</div>
                </div>

                <div class="mb-3">
                    <label for="empresa_direccion" class="form-label">Direccion</label>
                    <input type="text" class="form-control" id="empresa_direccion" placeholder="Calle, ciudad" minlength="3" maxlength="200" required />
                    <div class="invalid-feedback">La direccion es obligatoria.</div>
                </div>

                <div class="mb-3">
                    <label for="empresa_rnc" class="form-label">RNC <span class="text-muted">(opcional)</span></label>
                    <input type="text" class="form-control" id="empresa_rnc" placeholder="000000000" maxlength="20" inputmode="numeric" />
                </div>

                <button id="crear" type="submit" class="btn btn-success btn-lg w-100">Registrar propietario y empresa</button>
            </form>

            <div class="acciones text-center mt-3">
                <a href="/auth/login">¿Ya tienes una cuenta? Inicia sesion</a>
            </div>
        </div>
    </div>
</div>
