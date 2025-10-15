<?php 


switch($method){
    case 'GET':
        echo json_encode(Venta_prod::traer_venta($id));
        break;
    case 'POST':
        $results = [];
        $inserts = json_decode(file_get_contents('php://input'),true);
        foreach($inserts as $product){
            $results[] = Venta_prod::guardar($product);
        }
        echo json_encode($results);
        break;
    default:
    header('HTTP/1.1 405 Unsupported Method');
}