<?php

switch($method){
    case 'POST':
        switch(strtolower($id??'')){
            case 'login':
                $_SESSION['rol'] = 'admin';
                $logUser = new Usuario($_POST['user'],$_POST['password']);
                $logUser->validarLogin();
                if(count($logUser::$alertas)>0){
                    echo json_encode($logUser::$alertas);
                    $logUser::$alertas = [];
                    return; 
                }
                $user = Usuario::traeUsuario($_POST['user']);
                if($user->comprobarPassword($logUser->password)){
                    $_SESSION['nombre'] = $user->nombre;
                    $_SESSION['apellido'] = $user->apellido;
                    $_SESSION['alias'] = $user->alias;
                    $_SESSION['rol'] = $user->id == 1? 'admin': 'cajero';

                    echo json_encode(['resultado'=>true]);
                    return;
                }
                echo json_encode($logUser::$alertas);
                break;
            case 'logout':
                $_SESSION =[];
                break;
            case 'crear':
                
                break;
        }

        break;
        case 'GET':
            echo json_encode(Usuario::traer_todo());
            break;
        
    default:
    header('HTTP/1.1 405 Unsupported Method');
} 