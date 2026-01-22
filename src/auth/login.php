<h1 class="nombre-pagina">Login</h1>
<p class="descripcion-pagina">Inicia sesión con tus datos</p>


<form class="formulario" method="POST">
    <div class="campo">
        <label for="email">Email</label>
        <input
            type="text"
            id="email"
            placeholder="Tu Email"
            name="user"
        />
    </div>

    <div class="campo">
        <label for="password">Password</label>
        <input 
            type="password"
            id="password"
            placeholder="Tu Password"
            name="password"
        />
    </div>

    <input type="submit" class="boton" value="Iniciar Sesión">
</form>

<div class="acciones">
    <a href="/auth/crear-cuenta">¿Aún no tienes una cuenta? Crear una</a>
    <a href="/auth/olvide">¿Olvidaste tu password?</a>
</div>
<script>
    
</script>