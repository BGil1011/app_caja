<?php 

switch($method){
    case 'GET': 
            echo json_encode(Tipo_producto::traer_todo());
        
        break;
    default:
    header('HTTP/1.1 405 Unsupported Method');
}