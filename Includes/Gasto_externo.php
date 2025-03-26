<?php 

class Gasto_externo extends MasterClass{
    public static function traer_externos($inv,$fecha): ?array{
        $conn = Database::getConnection();
        try{
            $stmt = $conn->query("select sum(dinero) as total from ".static::class." where fecha BETWEEN '$inv' AND '$fecha';" );
            return $stmt->fetch(PDO::FETCH_ASSOC);
        }catch(Exception $error){
            header('HTTP/1.1 500 Error with consult');
            die();
        }
    }
    public static function traer_sum(): ?array{
        $conn = Database::getConnection();
        try{
            $stmt = $conn->query("select sum(dinero) as total from ".static::class.";" );
            return $stmt->fetch(PDO::FETCH_ASSOC);
        }catch(Exception $error){
            header('HTTP/1.1 500 Error with consult');
            die();
        }
    }
}