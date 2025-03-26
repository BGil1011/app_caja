<?php

class Pago extends MasterClass{
    public static function traer_pagos(){
        $conn = Database::getConnection();
        
        try {
            $stmt = $conn->query("SELECT sum(dinero) as total from ".self::class);
            return $stmt->fetch(PDO::FETCH_ASSOC);             
        } catch (Exception $th) {
            header('HTTP/1.1 500 Error with consult');
            die();
        }

    }   
}