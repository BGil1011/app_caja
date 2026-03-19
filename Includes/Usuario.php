<?php
class Usuario extends MasterClass{
    public $alertas=[];
    public $usuario = ['id'=>0,'nombre'=>'','apellido'=>'','alias'=>'','password'=>'','eliminado'=>0, 'rol'=> 0];
  
public function __construct($arg=[])//$alias=null,  $password=null,$nombre=null, $apellido=null,  $eliminado=null)
{
    foreach($arg as $key=>$value){    
        //arreglar esto
        if(isset($this->usuario["$key"])){
            $this->usuario["$key"] = $value;
        }
    }
}

  public static function trae_usuario($alias): Usuario|null{
        $conn = Database::getConnection();
        try{
            $stmt = $conn->query("SELECT * FROM ".self::class." where alias = '$alias' and eliminado = 0 limit 1");
            $user =  $stmt->fetchAll(PDO::FETCH_ASSOC)[0]; 
            $Nuser = new Usuario($user);
            return $Nuser;
            
        }catch(Exception $th) {
            header('HTTP/1.1 500 Error with consult Usuario Traer');
            die();
        }
    }

    public static function trae_admins_count():array|null{
        $conn = Database::getConnection();
        try{
            $stmt = $conn->query('SELECT count(id) as conteo FROM '.static::class. ' WHERE rol =1' );
            return ['resultado'=>$stmt->fetchAll(PDO::FETCH_ASSOC)];
        }catch(Exception $error){
            header('HTTP/1.1 500 Error with consult');
            die();
        }
    }
    public static function trae_usuarios():array|null{
        $conn = Database::getConnection();
        try{
            $stmt = $conn->query('SELECT * FROM '.static::class. " WHERE rol != 1" );
            return ['resultado'=>$stmt->fetchAll(PDO::FETCH_ASSOC)];
        }catch(Exception $error){
            header('HTTP/1.1 500 Error with consult');
            die();
        }
    }
    public static function trae_admins():array|null{
        $conn = Database::getConnection();
        try{
            $stmt = $conn->query('SELECT * FROM '.static::class. " WHERE rol = 1 AND id >1" );
            return ['resultado'=>$stmt->fetchAll(PDO::FETCH_ASSOC)];
        }catch(Exception $error){
            header('HTTP/1.1 500 Error with consult');
            die();
        }
    }
    // Mensajes de validación para la creación de una cuenta
    
    public  function validarLogin() {
        if(!$this->usuario['alias']) {
            $this->alertas['alias'] = 'El alias es Obligatorio';
        }else if(!$this->usuario['password']) {
            $this->alertas['password'] = 'El Password es Obligatorio';
        }else if(strlen($this->usuario['password']) < 6) {
            $this->alertas['password'] = 'El Password debe tener al menos 6 caracteres';
        }
    }

    public static function crearUsuario($objeto):array|null{
        $NewUsuario = new Usuario($objeto);
        unset($NewUsuario->usuario['id']);
        $NewUsuario->hashPassword();
        $NewUsuario->usuario['entrada'] = new DateTime();
        $NewUsuario->usuario['rol'] = 1;
        return  self::guardar($NewUsuario->usuario);
    }
    
    protected function hashPassword() {
        $this->usuario['password'] = password_hash($this->usuario['password'], PASSWORD_BCRYPT);
    }

    public function obtener_rol():string{
        return match(intval($this->usuario['rol'])){
            1=> 'admin',
            2=>'cajero',
            default=> 'generico'
        };
    }
    public function comprobarPassword($password) {
        $resultado = password_verify($password, $this->usuario['password']) && !$this->usuario['eliminado'];
        
        if(!$resultado) {
            $this->alertas['confirmacion'] = 'Credenciales no validas';
        }
        return $resultado;
    }

}
?>