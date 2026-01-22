<?php

if($_SESSION['rol'] !== 'admin'){
    header('HTTP/1.1 401');
    return;
}
switch($method){
    case 'POST':
        switch($id){
            case 'borrar':
                Descuento_prod::eliminar($_POST);                
                break;
            default:
            $existe = Descuento_prod::where('producto_id',$_POST['producto_id']);
            (count($existe)==0)? Descuento_prod::insertar($_POST): Descuento_prod::actualizar($_POST);
        }
        break;
    default:
    header('HTTP/1.1 405 Unsupported Method');
}