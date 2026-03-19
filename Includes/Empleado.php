<?php
include_once('./Includes/Usuario.php');
class Empleado extends Usuario{
    public function __construct($arg = [])
    {
        return parent::__construct($arg);
    }
    public function generatePassword(){
        $this->usuario['password'] = uniqid();
    }
    public static function crearUsuario($objeto):array|null{
        $NewUsuario = new Usuario($objeto);
        unset($NewUsuario->usuario['id']);
        $NewUsuario->hashPassword();
        $NewUsuario->usuario['entrada'] = new DateTime();
        return  self::guardar($NewUsuario->usuario);
    }
}