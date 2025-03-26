<?php

class Cliente extends MasterClass{
    public static function total(){
        $conn = Database::getConnection();
        try{
            $stmt = $conn->query("SELECT sum(deuda) as deudas FROM ".static::class);
            return $stmt->fetch(PDO::FETCH_ASSOC) ;
        }catch(mysqli_sql_exception $th){
            return false;
        }
        
    }

}