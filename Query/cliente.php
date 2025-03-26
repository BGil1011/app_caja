<?php



switch($method){
    case 'GET':
        if($id >0 ){
            $resp = Cliente::where('Id',$id)[0];
            $resp['deudas'] = Historial_deuda::where('cliente_id',$id);
            $resp['pagos'] = Historial_pago::where('cliente_id',$id);
            echo json_encode($resp);
        }else if($id == 'cobrar'){
            echo json_encode(Cliente::total());
        }else{
            echo json_encode(Cliente::traer_todo());
        }
        break;
    case 'POST':
        echo json_encode(Cliente::guardar($_POST));         
        break;
    
        default:
        header('HTTP/1.1 405 Unsupported Method');
    
}


