<?php

class Venta_prod extends MasterClass
{
   static $columnasdb = ['prodcuto_id','cantidad','descripcion','total','capital','ganancia','venta_id'];
   
  public static function traer_venta($Id){       
    $query = "SELECT * FROM venta_producto WHERE venta_id = $Id";
    $conn = Database::getConnection();
    try {
        //return ['resultado'=>$query];
        $stmt = $conn->query($query);
        return $stmt->fetchAll(PDO::FETCH_CLASS);            
    } catch (Exception $th) {
        header('HTTP/1.1 404');
        return ["resultado"=>$query,"error"=>$th->getMessage()];    
    }
  }
  
}
