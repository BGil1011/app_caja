<?php

class Perdida extends MasterClass{
    public static function traer_perdidas($inv,$fecha): ?array{
        $conn = Database::getConnection();
        try{
            $stmt = $conn->query("select sum(total) as total from ".static::class." where fecha BETWEEN '$inv' AND '$fecha';" );
            return $stmt->fetch(PDO::FETCH_ASSOC);
        }catch(Exception $error){
            header('HTTP/1.1 500 Error with consult');
            die();
        }
    }
    public static function traer_sum(): ?array{
        $conn = Database::getConnection();
        try{
            $stmt = $conn->query("select sum(total) as total from ".static::class.";" );
            return $stmt->fetch(PDO::FETCH_ASSOC);
        }catch(Exception $error){
            header('HTTP/1.1 500 Error with consult');
            die();
        }
    }
    public static function traer_todo(): ?array
    {
        $conn = Database::getConnection();
        try{
            $stmt = $conn->query("SELECT * FROM Perdida_completa ORDER BY fecha DESC;" );
            return ['resultado'=>$stmt->fetchAll(PDO::FETCH_ASSOC)];
        }catch(Exception $error){
            header('HTTP/1.1 500 Error with consult');
            die();
        }
    }
}