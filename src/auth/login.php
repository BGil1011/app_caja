<h1 class="nombre-pagina">Login</h1>
<p class="descripcion-pagina">Inicia sesión con tus datos</p>


<div class="container">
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
    <input id="log" type="submit" class="btn btn-success" value="Iniciar Sesión">
    
    <div class="acciones">
        <a href="/auth/crear_cuenta">¿Aún no tienes una cuenta? Crear una</a>
        <!-- <a href="/auth/olvide">¿Olvidaste tu password?</a> -->
    </div>
</div>