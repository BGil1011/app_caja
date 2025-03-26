<?php


switch($method){
    case 'GET':
        if(is_string($id)){
            echo json_encode(Compra::traer_compras($id));
        }else{
            echo json_encode(Compra::traer_todo());
        }
        break;
    case 'POST':
        echo json_encode(Compra::guardar($_POST));
        break;
    default:
    header('HTTP/1.1 405 Unsupported Method');
}