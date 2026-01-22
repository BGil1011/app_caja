<?php
 session_start();
    $pages = [];
    if($pages !== [] && isset($_SESSION['rol'])){
        foreach ( scandir( __DIR__."/../{$_SESSION['rol']}") as $file) {
            $pages[] = '/'.$_SESSION['rol'].'/'.$file;
        }
    }else{
        foreach ( scandir( __DIR__."/../auth") as $file) {
            $pages[] = '/auth/'.$file;
        }
    }
    var_dump($pages);
    echo '<br>';
    var_dump($_SESSION);
?>

<!doctype html>
<html lang="en">
    <head>
        <link rel="icon" type="image/png" href="/web/icons8-cashier-fill-32.png"/>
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
    
    <body class="container-xxl">
        <header >

        <?php
            $name= isset($_SERVER['PATH_INFO'])? explode('/',$_SERVER['PATH_INFO'])[2]: ''; 
            switch($_SESSION['rol']?? ''){
            case 'user':
            
        ?>
        <nav class="nav justify-content-end">
            <a class="nav-link active" href="/user/index" aria-current="page">Vender</a>
            <a class="nav-link" href="/user/clientes">Clientes</a>
            <a class="nav-link" href="/admin/productos">Admin</a>
        <?php
            break;
            case 'admin':
        ?>
         <nav class="nav justify-content-end">
            <a class="nav-link active" href="/user/index" >Index</a>
            <a class="nav-link" href="/admin/productos">Productos</a>
            <a class="nav-link" href="/admin/compras">Compras</a>
            <a class="nav-link" href="/admin/suplidor">Suplidor</a>
            <a class="nav-link" href="/admin/ventas">Ventas</a>
            <a class="nav-link" href="/admin/inventario">Inventario</a>
            <a class="nav-link" href="/admin/Otros">otros</a>
         <?php
         break; 
            }
         ?>

    </nav> 
        </header>

        <?php
    
    if($_SESSION == []){
        include_once "../auth/login.php";    
    }else{
        $resul = array_search($_SERVER['PATH_INFO'].'.php',$pages);
        if($resul){
            include_once '..'.$_SERVER['PATH_INFO'].'.php';
        }else{
            include_once '../../error-404.php';   
        }
    }
    ?>

<footer>
            <!-- place footer here -->
        </footer>
        <!-- Bootstrap JavaScript Libraries -->
        
        <script
            src="/bootstrap-5.0.2-dist/js/bootstrap.min.js"
        ></script>
        <script src="/app.js"></script>
       
    </body>
</html>

