<?php


switch($method){
    case 'POST':
        echo json_encode(Historial_deuda::guardar($_POST));
        break;
    default:
    header('HTTP/1.1 405 Unsupported Method');
}