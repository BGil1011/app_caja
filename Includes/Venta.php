<?php 

class Venta extends MasterClass{
    static $columnasdb = ['Id','total','capital','ganancia','fecha'];

    public static function venta_inventario($inv,$fecha){
        $conn = Database::getConnection();
        try{
            $stmt = $conn->query("SELECT sum(total) as total,sum(capital) as capital from venta where fecha BETWEEN '$inv' AND '$fecha';" );
            return $stmt->fetch(PDO::FETCH_ASSOC);
        }catch(Exception $error){
            header('HTTP/1.1 500 Error with consult');
            die();
        }
    }

    public static function sum_venta(){
        $conn = Database::getConnection();
        try{
            $stmt = $conn->query("SELECT sum(total) as total,sum(capital) as capital from venta;" );
            return $stmt->fetch(PDO::FETCH_ASSOC);
        }catch(Exception $error){
            header('HTTP/1.1 500 Error with consult');
            die();
        }
    }
    
}


