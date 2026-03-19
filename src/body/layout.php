<?php
 session_start();
    static $pages = [];
    if(isset($_SESSION['rol'])){
        $pages = [];
        foreach ( scandir( __DIR__."/../{$_SESSION['rol']}") as $file) {
            $pages[] = '/'.$_SESSION['rol'].'/'.$file;
        }
    }else if($pages==[]){
        foreach ( scandir( __DIR__."/../auth") as $file) {
            $pages[] = '/auth/'.$file;
        }
    }
    $ruta = $_SERVER['PATH_INFO'];
    //var_dump($pages);
    //echo '<br>';
    //var_dump($_SESSION);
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
    
    <body>
        <header >
        <div style="width: 90%;margin-left:400px">

        </div>
        <?php
            $name= isset($_SERVER['PATH_INFO'])? explode('/',$_SERVER['PATH_INFO'])[2]: ''; 
        ?>

        
        <?php

            if(isset($_SESSION['rol'])){
            ?>

        <nav class="navbar navbar-expand-xl navbar-light bg-light"  >
            <div class="container-fluid ">
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navegacion" aria-controls="navegacion" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
            <div class="collapse navbar-collapse" id="navegacion">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        

            <?php
                foreach($pages as $page){
                    $route = str_replace('.php','',$page);
                    if(!str_contains($route,'_') && !str_contains($route,'.')){
            ?>
                    <li class="nav-item">
                        <a class="nav-link" href="<?php echo $route ?>" aria-current="page"><?php echo explode('/',$route)[2] ?></a>
                    </li>
            <?php
                    }    
                }
            ?>
                <li class="nav-item">
                    <button class="btn btn-danger" id="c_session" >Cerrar Session</button>
                </li> 
            <?php
                }
            ?>
            
                </ul>
            </div>
        </div> 
        </nav>
        </header>
               
        <div class="container-xxl" >
            <?php
    
            
            if(isset($_SERVER['PATH_INFO'])){
            $resul = array_search($_SERVER['PATH_INFO'].'.php',$pages);
                if($resul){
                    include_once '..'.$_SERVER['PATH_INFO'].'.php';
                }else{
                    include_once '../../error-404.php';   
                } 
            }else{
                header("Location: /auth/login");
                //include_once '../auth/login.php';
            }
            
            ?>
        </div>

<footer>
     <div class="container" id="alertas" style="position: fixed;">

                </div>
            <!-- place footer here -->
        </footer>
        <!-- Bootstrap JavaScript Libraries -->
        
        <script
            src="/bootstrap-5.0.2-dist/js/bootstrap.min.js"
        ></script>
        <script src="/app.js"></script>
        <script src="/src/build/js/<?php echo $name; ?>.js"></script>
       
    </body>
</html>

