<?php


switch($method){
    case 'GET':
        switch($id){
            case 'venta':
                echo json_encode(Producto::Ventas_prod());
                break;
            case 'compra':
                echo json_encode(Producto::Compra_prod());
                break;
            case 'perdida':
                echo json_encode(Producto::Perdida_prod());
                break;
            case 0:
                echo json_encode(Producto::traer_todo());
                break;
            default :         
                echo json_encode(Producto::where('Id',$id));
                break;
        }
    
        break;
    case 'POST':
        if($_SESSION['rol'] !== 'admin'){
            header('HTTP/1.1 401');
            return;
        }
        echo json_encode(Producto::guardar($_POST));
    break;
    default:
    header('HTTP/1.1 405 Unsupported Method');
    break;
        
}
