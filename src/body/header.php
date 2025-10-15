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
            $uri = explode('/',$_SERVER['REQUEST_URI']);
            $namePhp = explode('?',$uri[count($uri)-1])[0];
            $name = str_replace(['.php','_'],['',' '],$namePhp); 
            switch($name){
            case 'agregar cliente':
            case 'historial cliente':
                break;
            case "actualizar inventario":
        ?>
            <div class="card text-start">
                <div class="card-body">
                    <a class=" btn btn-primary btn-back" href="/src/admin/inventario.php"> < Atras</a>
                </div>
            </div>
        <?php        
            break;
            case 'index':
            case 'clientes':    
                
        ?>
        <nav class="nav justify-content-end">
            <a class="nav-link active" href="/src/index.php" aria-current="page">Vender</a>
            <a class="nav-link" href="/src/clientes.php">Clientes</a>
            <a class="nav-link" href="/src/admin/productos.php">Admin</a>
        <?php
            break;
            case 'venta':
        ?>
        <nav class="nav ">
            <a
                name=""
                id=""
                class="btn btn-primary"
                href="/src/admin/ventas.php"
                role="button"
                >Volver</a
            >
        <?php
            break;   
            case 'ver mas':
        ?>
            <nav class="nav justify-content-end"></nav>
            <div class="card text-start">
                <div class="card-body">
                    <a class=" btn btn-primary btn-back" href="/src/admin/suplidor.php"> < Atras</a>
                </div>
            </div>
        <?php
            break;     
            default:
         ?>
         <nav class="nav justify-content-end">
            <a class="nav-link active" href="/src/index.php" >Index</a>
            <a class="nav-link" href="/src/admin/productos.php">Productos</a>
            <a class="nav-link" href="/src/admin/compras.php">Compras</a>
            <a class="nav-link" href="/src/admin/suplidor.php">Suplidor</a>
            <a class="nav-link" href="/src/admin/ventas.php">Ventas</a>
            <a class="nav-link" href="/src/admin/inventario.php">Inventario</a>
            <a class="nav-link" href="/src/admin/Otros.php">otros</a>
         <?php 
            }
         ?>

    </nav>
        </header>