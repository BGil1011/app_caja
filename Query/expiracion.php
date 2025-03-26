<?php


switch($method){
    case 'POST':
        Expiracion::guardar($_POST);
        break;
    default:
    header('HTTP/1.1 405 Unsupported Method');
}