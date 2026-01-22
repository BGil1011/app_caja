<?php

class Producto extends MasterClass 
{
    //static $columnasdb = ['Id','codigo','descripcion','precio', 'precio_sugerido','tipo','precio_compra','descuento','condicion','descontar'];
    public static function Ventas_prod(){
       
        $conn = Database::getConnection();
        $query = "SELECT * FROM producto_venta WHERE precio_compra >0 AND cantidad_disponible >0";
        $stmt = $conn->query($query);
        return  $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    
    public static function Compra_prod(){
       
        $conn = Database::getConnection();
        $query = "select Id,codigo, descripcion from producto";
        $stmt = $conn->query($query);
        return  $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    public static function Perdida_prod(){
       
        $conn = Database::getConnection();
        $query = "select Id, descripcion, codigo, precio_compra from ".self::class;
        $stmt = $conn->query($query);
        return  $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    public static function traer_todo(): ?array
    {
       
        $conn = Database::getConnection();
        $query = "select * from producto_completo order by descripcion asc";
        $stmt = $conn->query($query);
        return  ['resultado'=>$stmt->fetchAll(PDO::FETCH_ASSOC)];
    }
}
