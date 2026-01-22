<?php

class Usuario extends MasterClass{
    public static $alertas=[];
    public $id;
    public $nombre;
    public $apellido;
    public  $alias;
    public  $password;
    public $palabra;
    public  $delete;
  
public function __construct($alias,  $password,$nombre=null, $apellido=null,   $palabra=null,  $delete=null)
{
    $this->nombre = $nombre;
    $this->apellido = $apellido;
    $this->alias = $alias;
    $this->password = $password;
    $this->palabra = $palabra;
    $this->delete = $delete;

}
  public static function traeUsuario($alias): Usuario{
        $conn = Database::getConnection();
        try{
            $stmt = $conn->query("SELECT * FROM ".self::class." where alias = $alias and delete = 0 LIMIT 1");
            $user =  $stmt->fetchAll(PDO::FETCH_ASSOC);
            $Nuser = new Usuario($user['alias'],$user['password'],$user['nombre'],$user['apelliudo'],$user['palabra'], $user['delete']);
            $Nuser->id = $user['id'];
            return $Nuser;
        }catch(Exception $th) {
            header('HTTP/1.1 500 Error with consult');
            die();
        }
    }

    public static function traer_todo():array|null{
        $conn = Database::getConnection();
        try{
            $stmt = $conn->query("SELECT * FROM ".static::class. " order by Id desc WHERE id > 1" );
            return ['resultado'=>$stmt->fetchAll(PDO::FETCH_ASSOC)];
        }catch(Exception $error){
            header('HTTP/1.1 500 Error with consult');
            die();
        }
    }
    // Mensajes de validación para la creación de una cuenta
    
    public  function validarLogin() {
        if(!$this->alias) {
            self::$alertas['error'][] = 'El email es Obligatorio';
        }
        if(!$this->password) {
            self::$alertas['error'][] = 'El Password es Obligatorio';
        }
        if(!$this->alias) {
            self::$alertas['error'][] = 'El alias es Obligatorio';
        }
        if(!$this->password) {
            self::$alertas['error'][] = 'El Password es obligatorio';
        }
        if(strlen($this->password) < 6) {
            self::$alertas['error'][] = 'El Password debe tener al menos 6 caracteres';
        }
    }

    
    public function hashPassword() {
        $this->password = password_hash($this->password, PASSWORD_BCRYPT);
    }


    public function comprobarPassword($password) {
        $resultado = password_verify($password, $this->password) && !$this->delete;
        
        if(!$resultado) {
            self::$alertas['error'][] = 'Password Incorrecto o tu cuenta ha sido eliminada';
        }
        return $resultado;
    }

}
?>