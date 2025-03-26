<?php

class Historial_pago extends MasterClass{
    public static function traer_pagos(){
        $conn = Database::getConnection();
        
        try {
            $stmt = $conn->query("SELECT sum(pagado) as total from ".self::class);
            return $stmt->fetch(PDO::FETCH_ASSOC);             
        } catch (Exception $th) {
            header('HTTP/1.1 500 Error with consult');
            die();
        }

    }

    public static function pagos_inventario($inv,$fecha){
        $conn = Database::getConnection();
        try{
            $stmt = $conn->query("SELECT sum(pagado) as total from ".self::class . " where fecha BETWEEN '$inv' AND '$fecha';" );
            return $stmt->fetch(PDO::FETCH_ASSOC);
        }catch(Exception $error){
            header('HTTP/1.1 500 Error with consult');
            die();
        }
    }
       
}

?>