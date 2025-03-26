<?php
 
//header("Location: /src/admin/index.php");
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
            href="/bootstrap-5.0.2-dist/css/bootstrap.min.css"
            rel="stylesheet"
            
        />
        <link href="/style.css" rel="stylesheet"/>
        <link rel="stylesheet" href="/sweetalert2/sweetalert2.min.css">
        <script src="/sweetalert2/sweetalert2.min.js"></script>

    </head>

    <body>
        <header >
        <?php 
            if(!str_contains($_SERVER['REQUEST_URI'],'_cliente.php')){
        ?>
            <nav class="nav justify-content-end">
        <?php        
                if(!str_contains($_SERVER['REQUEST_URI'],'src/admin')){
        ?>
            <a class="nav-link active" href="/src/index.php" aria-current="page">Index</a>
            <a class="nav-link" href="/src/clientes.php">Clientes</a>
            <a class="nav-link" href="/src/admin/productos.php">Admin</a>
        <?php
            }
            else{
         ?>
            <a class="nav-link active" href="/src/index.php" >Index</a>
            <a class="nav-link" href="/src/admin/productos.php">Productos</a>
            <a class="nav-link" href="/src/admin/compras.php">Compras</a>
            <a class="nav-link" href="/src/admin/suplidor.php">Suplidor</a>
            <a class="nav-link" href="/src/admin/ventas.php">Ventas</a>
            <a class="nav-link" href="/src/admin/inventario.php">Inventario</a>
            <a class="nav-link" href="/src/admin/Otros.php">otros</a>
         <?php 
                }
            }
         ?>

    </nav>
        </header>