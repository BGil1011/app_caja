<?php


switch($method){
    case 'POST':
        Descuento_compra::guardar($_POST);
        break;
    default:
    header('HTTP/1.1 405 Unsupported Method');
} 