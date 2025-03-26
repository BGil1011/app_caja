<?php

class Historial_deuda extends MasterClass{
    static $columnasdb = ['producto','cantidad','precio_total','capital_total','fecha'];
    
    public static function where($columna,$id):array|null{
        $conn = Database::getConnection();
        try{
            $stmt = $conn->query("SELECT * FROM historial_fiado where $columna = $id order by fecha desc" );
            return $stmt->fetchAll(PDO::FETCH_ASSOC);
        }catch(Exception $error){
            header('HTTP/1.1 500 Error with consult');
            die();
        }
    }
    
}

?>