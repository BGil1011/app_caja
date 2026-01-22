<?php
if($_SESSION['rol'] !== 'admin'){
    header('HTTP/1.1 401');
    return;
}

switch($method){
    case 'GET':
        if(is_string($id)){
            echo json_encode(Compra::traer_compras($id));
        }else{
            echo json_encode(Compra::traer_todo());
        }
        break;
    case 'POST':
        $results = [];
        $inserts = json_decode(file_get_contents('php://input'),true);

        foreach($inserts as $compra){
            $results[] = Compra::guardar($compra);
        }
        echo json_encode($results);
        break;
    default:
    header('HTTP/1.1 405 Unsupported Method');
}