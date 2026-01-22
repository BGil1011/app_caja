<?php

class Inventario extends MasterClass{
    static $columnasdb = ['producto_id','codigo','descripcion','precio_compra','precio','cantidad_comprada','cantidad_vendida','cantidad_disponible','ultima_compra','ultima_venta','comprado','fiado'];

    public static function traer_todo(): ?array{
        $conn = Database::getConnection();
        try{
            $stmt = $conn->query("SELECT * FROM  inventario_comp order by descripcion asc" );
            return ['resultado'=>$stmt->fetchAll(PDO::FETCH_ASSOC)];
        }catch(Exception $error){
            header('HTTP/1.1 500 Error with consult');
            die();
        }
    }
    public static function traer_dinero(): ?array{
        $conn = Database::getConnection();
        try{
            $stmt = $conn->query("SELECT cantidad FROM  dinero" );
            return $stmt->fetch(PDO::FETCH_ASSOC);
        }catch(Exception $error){
            header('HTTP/1.1 500 Error with consult');
            die();
        }
    }
    
    
}