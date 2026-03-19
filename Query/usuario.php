<?php

switch($method){
    case 'POST':
        switch(strtolower($id??'')){
            case 'login':
                $logUser = new Usuario($_POST);
                $user = Usuario::trae_usuario($_POST['alias']);
                $user->validarLogin();
                if( !is_null($user->usuario['id'])){
                    if($user->comprobarPassword($logUser->usuario['password'])){
                        $_SESSION['nombre'] = $user->usuario['nombre'];
                        $_SESSION['apellido'] = $user->usuario['apellido'];
                        $_SESSION['alias'] = $user->usuario['alias'];
                        $_SESSION['rol'] = $user->obtener_rol();

                        echo json_encode(['resultado'=>true,'ruta'=>$_SESSION['rol']=='admin'?'/admin/ventas':'/user/index']);
                        return;
                    }
                }
                echo json_encode(['resultado'=>false,'error'=>$user->alertas]);
                break;
            case 'logout':
                $_SESSION =[];
                echo json_encode(['resultado'=>true, 'ruta'=>'/auth/login']);
                break;
            case 'crear':
                echo json_encode(Usuario::crearUsuario($_POST));
                break;
        }

        break;
        case 'GET':
            echo json_encode(match($id){
                'count'=>Usuario::trae_admins_count(),
                'empleados'=> Usuario::trae_usuarios(),
                'admins'=> Usuario::trae_admins()
            });
            break;
        
    default:
    header('HTTP/1.1 405 Unsupported Method');
} 