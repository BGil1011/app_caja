<?php
if($_SESSION['rol'] !== 'admin'){
    header('HTTP/1.1 401');
    return;
}

switch($method){
    case 'GET':
            $resp = [];
            $fecha = Historial_inventario::ultimo_inventario();
            $fecha?$resp['ventas'] = Venta::venta_inventario($fecha['fecha'],$id):$resp['ventas'] = Venta::sum_venta();
            $fecha?$resp['otros ingresos'] = Otros_ingresos::traer_ingresos($fecha['fecha'],$id)['total']:$resp['otros ingresos']= Otros_ingresos::traer_sum()['total'];
            $fecha?$resp['gastos externos'] = Gasto_externo::traer_externos($fecha['fecha'],$id)['total']:$resp['gastos externos']= Gasto_externo::traer_sum()['total'];
            $fecha?$resp['perdidas'] = Perdida::traer_perdidas($fecha['fecha'],$id)['total']:$resp['perdidas']= Perdida::traer_sum()['total'];
            $fecha?$resp['pagos'] = Historial_pago::pagos_inventario($fecha['fecha'],$id)['total']:$resp['pagos'] = Historial_pago::traer_pagos()['total'];
            $resp['dinero'] = Inventario::traer_dinero()['cantidad'];
            $resp['fiado'] = Cliente::total()['deudas'];
            $resp['deudas'] = Pago::traer_pagos()['total'];
            $resp['lista'] = Inventario::traer_todo();
            echo json_encode(['resultado'=>$resp]);
        break;

    default:
    header('HTTP/1.1 405 Unsupported Method');
}