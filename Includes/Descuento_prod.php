<?php

class Descuento_prod extends MasterClass{
    public static function insertar($arg =[]): array|null{
        $conn = Database::getConnection();
        
        $query = "insert into ";
        $query .= self::class . " (";
        $query.= implode(',', array_keys($arg));
        $query .= ') values ("';
        foreach($arg as $key=>$value){
            if($value == '') throw new Exception("Error Processing Request", 1);   
        }
        $query.= implode('", "', array_values($arg));
        $query .= '")';
        $query = str_replace(['"false"','"true"','"null"','""',"'"], [0,1,'null','null',' '], $query);
        $stmt = $conn->prepare($query);
        try {
            $resp= [];
            $stmt->execute();
            $resp['resultado']=true;
            header('HTTP/1.1 201 Creado Correctamente');
            return $resp;            
        } catch (Exception $th) {
            header("HTTP/1.1 500 No se pudo crear el Registro"); 
            return ['error'=>$th,'resultado'=>false];   
        } 
    }
    public static function actualizar($arg=[]):array|null{
        $conn = Database::getConnection();
        $query = "update ";
        $query .= self::class . " set ";
        foreach($arg as $key=>$value){
            if($key=='producto_id')continue;
            $query.= intval($value)>0 ? "$key = $value,":"$key = '$value',";
               
        }
        $query .= " where producto_id = $arg[producto_id]";
        $query = str_replace(["'false'","'true'","'null'","''",', where',], [0,1,'null','null',' where'], $query);
        try {
            $resp= [];
            $conn->query($query);
            $resp['resultado'] = true; 
            header('HTTP/1.1 200 Registro actualizado');   
            return $resp;
                    
        } catch (Exception $th) {
            header('HTTP/1.1 500 No se ha podido Actualizar el Registro');   
            return null;
        }
    }
    public static function eliminar($arg=[]):void{
        $conn = Database::getConnection();
        $query = "DELETE from ";
        $query .= self::class;
        $query .= " where producto_id = $arg[producto_id]";
        try {
            $resp= [];
            $conn->query($query);
            $resp['resultado'] = true; 
            header('HTTP/1.1 200 Eliminado');   
                    
        } catch (Exception $th) {
            header('HTTP/1.1 500 No se ha podido Eliminar');   
        }
    }
}