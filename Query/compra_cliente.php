<?php
if($_SESSION['rol'] !== 'admin'){
    header('HTTP/1.1 401');
    return;
}


switch($method){
    case 'POST':
        echo json_encode(Historial_compra::guardar($_POST));         
        break;
        default:
        header('HTTP/1.1 405 Unsupported Method');
    
}