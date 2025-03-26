<?php

class Historial_inventario extends MasterClass{
    static $columnasdb = ['Id','total_dentro','total_fuera','ganancia','cuentas_por_pagar','cuentas_por_cobrar','dinero_efectivo','comprado','fecha'];

    public static function ultimo_inventario(){
        $conn = Database::getConnection();
        try{
            $stmt = $conn->query("SELECT fecha from historial_inventario ORDER BY Id DESC LIMIT 1" );
            return $stmt->fetch(PDO::FETCH_ASSOC);
        }catch(Exception $error){
            header('HTTP/1.1 500 Error with consult');
            die();
        }
    }

}

?>