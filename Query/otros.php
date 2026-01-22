<?php
if($_SESSION['rol'] !== 'admin'){
    header('HTTP/1.1 401');
    return;
}
if(is_string($id)){
    switch($method){
        case 'GET':
            switch($id){
                case 'gasto':
                    echo json_encode(Gasto_externo::traer_todo());
                break;
                case 'ingreso':
                    echo json_encode(Otros_ingresos::traer_todo());
                break;
                case 'deuda':
                    echo json_encode(Pago::traer_todo());
                break;
                case 'perdida':
                    echo json_encode(Perdida::traer_todo());
                    break;
                case 'razon':
                    echo json_encode(Razon::traer_todo());
                    break;
                default:
                header('HTTP/1.1 405 NOT allowed');
            }
            break;
        case 'POST':
            switch($id){
                case 'gasto':
                    echo json_encode(Gasto_externo::guardar($_POST));
                break;
                case 'ingreso':
                    echo json_encode(Otros_ingresos::guardar($_POST));
                break;
                case 'deuda':
                    echo json_encode(Pago::guardar($_POST));
                break;
                case 'perdida':
                    echo json_encode(Perdida::guardar($_POST));
                    break;
                default:
                header('HTTP/1.1 405 NOT allowed');
            }
            break;
        default:
        header('HTTP/1.1 405 Unsupported Method');
    }
}else{
    header('HTTP/1.1 405 NOT allowed');
}