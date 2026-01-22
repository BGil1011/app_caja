<?php 

if($_SESSION['rol'] !== 'admin'){
    header('HTTP/1.1 401');
    return;
}
switch($method){
    case 'GET':
        echo json_encode(Suplidor::traer_todo());
        break;
    case 'POST':
        echo json_encode(Suplidor::guardar($_POST));
        break;
    default:
    header('HTTP/1.1 405 Unsupported Method');
}