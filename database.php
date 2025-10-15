<?php
foreach(glob(__DIR__.'/Includes/*.php') as $file) {
  include_once $file;
}
 session_start();
    //$_SESSION['Id'] = 0;
  //  $_SESSION['nombre'] = 'bryan';
  
// header('Access-Control-Allow-Origin: *');
// header("Referrer-Policy: no-referrer");
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');
if(!isset($_SERVER['PATH_INFO'])) return http_response_code(404);
$path = explode('/', strtolower(trim($_SERVER['PATH_INFO'] ,'/')));
//if(count($path)>3) return http_response_code(501);
$method = $_SERVER['REQUEST_METHOD'];
$routes = [];;

foreach ( scandir( __DIR__.'/Query') as $file) {
    if ($file !== '.' && $file !== '..') {
        $routes[] = str_replace('.php','',$file) ;
    }
}
//$notautorized = [''];
//if(!isset($_SESSION['ID']))  return http_response_code(401);
$route=$path[0];
$id = null;


if(count($path)>1){
  $id = intval($id)==0? $path[1]:intval($id);   
}

if(in_array($route,$routes)){
  include_once __DIR__."/Query/$route.php";
}else{
  header('HTTP/1.1 404');
}