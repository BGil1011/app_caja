<?php

if($_SESSION['rol'] !== 'admin'){
    header('HTTP/1.1 401');
    return;
}
switch($method){
    case 'GET':
        if(is_int($id)&& $id>0){
            $resp = Historial_inventario::where('Id',$id)[0];
            $resp['lista'] = Historial_inventario_prod::where('inventario_id',$id);
            echo json_encode($resp);
        }else{
            echo json_encode(Historial_inventario::traer_todo());
        }
        break;
    case 'POST':
        echo json_encode(Historial_inventario::guardar($_POST));
        break;
    default:
    header('HTTP/1.1 405 Unsupported Method');
}