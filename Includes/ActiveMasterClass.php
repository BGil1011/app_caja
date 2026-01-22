<?php 
include_once './conexion.php';

class MasterClass{
    static $columnasdb =[];
    static $alertas = [];
    /**
     * Esta función se encarga de insertar o actualizar un registro en la base de datos.
     * @param array $arg Arreglo asociativo con la informacion de la tabla y las columnas a donde será insertada la información.
     * @return array Si inserta retorna un array y un http en caso contrario retorna solo una respuesta http.
     * 
     */
    public static function guardar(array $arg =[]):array|null{
        if (isset($arg['Id']) && intval($arg['Id'])>0) {
            return static::actualizar($arg);
        }else{
            return static::insertar($arg);
        }        
    }
    private static function insertar($arg =[]): array|null{
        $conn = Database::getConnection();
        
        $query = "insert into ";
        $query .= static::class . " (";
        $query.= implode(',', array_keys($arg));
        $query .= ') values ("';
        try {
            foreach($arg as $key=>$value){
                if($value == ''&& $key != 'rnc') throw new Exception("$key can't be null", 1);   
            }
            $query.= implode('", "', array_values($arg));
            $query .= '")';
            $query = str_replace(['"false"','"true"','"null"','""',"'"], [0,1,'null','null',' '], $query);
            $stmt = $conn->prepare($query);        
            // return [$query];
            $resp= [];
            $stmt->execute();
            $resp['resultado']=true;
            $resp['Id'] = $conn->lastInsertId();
            header('HTTP/1.1 201 Creado Correctamente');
            return $resp;            
        } catch (Exception $th) {
            header("HTTP/1.1 500 No se pudo crear el Registro"); 
            die();   
        } 
    }
    private static function actualizar($arg=[]):array|null{
        $conn = Database::getConnection();
        $query = "update ";
        $query .= static::class . " set ";
        foreach($arg as $key=>$value){
            if($key=='Id')continue;
            $query.= "$key = '$value',";
               
        }
        $query .= " where Id = $arg[Id]";
        $query = str_replace(["'false'","'true'","'null'","''",', where',], [0,1,'null','null',' where'], $query);
        try {
            $resp= [];
            $conn->query($query);
            $resp['resultado'] = true; 
            header('HTTP/1.1 200 Registro actualizado');   
            return $resp;
                    
        } catch (Exception $th) {
            header('HTTP/1.1 500 No se ha podido Actualizar el Registro');   
            die();
        }
    }
    /**
     * Función para borrar un registro de la base de datos.
     * @param $id Es la llave primaria del registro que se quiere "eliminar".
     * @return void
     */
    public static function eliminar(int $id):void{
        $conn = Database::getConnection();
        $query = "update ". static::class . " set Delete = 1 where id = $id";
        if($conn->query($query)){
            header('HTTP/1.1 200 Registro Borrado');   
        }else{
            header('HTTP/1.1 500 No se ha podido Borrar');
        }
    }
    /**
     * Función que se encarga de traer todos los registros de una tabla
     * @return array arreglo con todos los registros.
     */
    public static function traer_todo():array|null{
        $conn = Database::getConnection();
        try{
            $stmt = $conn->query("SELECT * FROM ".static::class. " order by Id desc" );
            return ['resultado'=>$stmt->fetchAll(PDO::FETCH_ASSOC)];
        }catch(Exception $error){
            header('HTTP/1.1 500 Error with consult');
            die();
        }
    }
    // funcion para onbtener los registros con cierta condicion
    public static function where($columna, $valor):array|null{
        $conn = Database::getConnection();
        
        try{
            $stmt = $conn->query("SELECT * FROM ".static::class." where $columna = $valor");
            return  ['resultado'=>$stmt->fetchAll(PDO::FETCH_ASSOC)];
        }catch(Exception $th) {
            header('HTTP/1.1 500 Error with consult');
            die();
        }
    }
    
    // funcion para onbtener los registros con cierta condicion 
    public static function like($columna, $valor):array |null{
        $conn = Database::getConnection();
        $stmt = $conn->query("SELECT * FROM ".static::class." where $columna like '%$valor%'");
        return ['resultado'=>$stmt->fetchAll(PDO::FETCH_ASSOC)];;
    }
    
    
}


