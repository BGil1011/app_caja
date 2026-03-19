<?php

class Compra extends MasterClass {
    public static function traer_todo(): ?array{
        $query = "SELECT * FROM compra_completa order by Id desc";
        //$query = "SELECT * FROM compras_t  where fecha like '%$fecha%' order by Id desc;";
        $conn = Database::getConnection();
        try {
            //return ['resultado'=>$query];
            $stmt = $conn->query($query);
            return ['resultado'=>$stmt->fetchAll(PDO::FETCH_ASSOC)];;            
        } catch (Exception $th) {
            return ["resultado"=>$query,"error"=>$th->getMessage()];    
        }
      }
    public static function traer_compras($fecha = ''):array{
        $query = "SELECT * FROM compra_completa  where fecha like '%$fecha%' order by Id desc";
        //$query = "SELECT * FROM compras_t  where fecha like '%$fecha%' order by Id desc;";
        $conn = Database::getConnection();
        try {
            //return ['resultado'=>$query];
            $stmt = $conn->query($query);
            return ['resultado'=>$stmt->fetchAll(PDO::FETCH_ASSOC)];            
        } catch (Exception $th) {
            return ["resultado"=>$query,"error"=>$th->getMessage()];    
        }
      }
}
