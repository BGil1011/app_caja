<?php
    
?>

<!doctype html>
<html lang="en">
    <head>
        <title>Title</title>
        <!-- Required meta tags -->
        <meta charset="utf-8" />
        <meta
            name="viewport"
            content="width=device-width, initial-scale=1, shrink-to-fit=no"
        />

        <!-- Bootstrap CSS v5.2.1 -->
        <link
            href="/bootstrap5.0.2-dist/css/bootstrap.min.css"
        />
    </head>

    <body>
        <header>
            <!-- place navbar here -->
        </header>
        <main>
            <a
                name=""
                id=""
                class="btn btn-primary"
                href="/src/admin/ventas.php"
                role="button"
                >Volver</a
            >
            <div class="card text-center">
                <img class="card-img-top" src="holder.js/100px180/" alt="Title" />
                <div class="card-body">
                    <h4 class="card-title">No.: <?php  ?></h4>
                    <p class="card-text">Fecha: <?php  ?></span> </p> 
                </div>
            </div>
            
            <div class="table-responsive"
            >
                <table
                    class="table table-primary"
                >
                    <thead>
                        <tr>
                            <th scope="col">Descripcion</th>
                            <th scope="col">Cantidad</th>
                            <th scope="col">Total</th>
                            <th scope="col">Capital</th>
                            <th scope="col">Ganancia</th>
                        </tr>
                    </thead>
                    <tbody id="tbody">

                    </tbody>
                </table>
            </div>
            
        </main>
        

        <script
            src="/bootstrap5.0.2-dist/js/bootstrap.min.js"
        ></script>

    </body>
</html>
