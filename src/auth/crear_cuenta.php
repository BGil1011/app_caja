<h1 class="nombre-pagina">Crear Cuenta</h1>
<p class="descripcion-pagina">Llena el siguiente el formulario para crear una cuenta</p>

<div class="container-md">
    <div class="row row-cols-1 justify-content-md-center">
        <div class="col-lg-4">
            <label for="nombre">Nombre</label>
            <input
                type="text"
                id="nombre"
                placeholder="Tu Usuario"
            />
        </div>    
    </div>
    <div class="row row-cols-1 justify-content-md-center">
        <div class="col-lg-4">
            <label for="apellido">Apellido</label>
            <input
                type="text"
                id="apellido"
                placeholder="Tu Usuario"
            />
        </div>    
    </div>
    <div class="row row-cols-1 justify-content-md-center">
        <div class="col-lg-4">
            <label for="alias">Alias</label>
            <input
                type="text"
                id="alias"
                placeholder="Tu Usuario"
            />
        </div>    
    </div>

    <div class="row row-cols-1 justify-content-md-center">
        <div class="col-lg-4">
            <label for="password">Password</label>
            <input 
                type="password"
                id="password"
                placeholder="Tu Password"
            />
        </div>
    </div>
    <div class="row row-cols-1 justify-content-md-center">
        <div class="col-lg-4">
            <label for="confirma_password">Confirmar Password</label>
            <input 
                type="password"
                id="confirma_password"
            />
        </div>
    </div>
    <input id="crear" type="submit" class="buttom" value="Iniciar Sesión">

<div class="acciones">
    <a href="/auth/login">¿Ya tienes una cuenta? Inicia Sesión</a>
    <a href="/auth/olvide">¿Olvidaste tu password?</a>
</div>
</div>

