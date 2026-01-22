<?php

if($_SESSION['rol'] !== 'admin'){
    header('HTTP/1.1 401');
    return;
}
switch($method){
    case 'POST':
        $results = [];
        $inserts = json_decode(file_get_contents('php://input'),true);
        foreach($inserts as $HI_producto){
            $results[] = Historial_inventario_prod::guardar($HI_producto);
        }
        echo json_encode($results);
        break;
    default:
    header('HTTP/1.1 405 Unsupported Method');
}