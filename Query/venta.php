<?php 

switch($method){
    case 'GET':
        if($id >0 && is_int($id)){
            $resp = Venta::where('Id',$id)[0];
            $resp['Productos'] = Venta_prod::where('ventaId',$id);
            echo json_encode($resp);
        }else{
            echo json_encode(Venta::like('fecha',$id));
        }
        break;
    case 'POST':
        echo json_encode(Venta::guardar($_POST));
        break;
    default:
    header('HTTP/1.1 405 Unsupported Method');
}