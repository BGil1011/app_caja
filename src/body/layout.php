<?php

session_start();
date_default_timezone_set('America/Santo_domingo');
    $uriPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
    $uriPath = trim((string) $uriPath, '/');
    $uriPath = preg_replace('/\.php$/i', '', $uriPath) ?? '';
    $uriParts = $uriPath === '' ? [] : explode('/', $uriPath);
    if (($uriParts[0] ?? '') === 'src') {
        array_shift($uriParts);
    }
    if (($uriParts[0] ?? '') === 'body' && ($uriParts[1] ?? '') === 'layout') {
        $uriParts = [];
    }
    $areaActual = $uriParts[0] ?? '';
    $name = $uriParts[1] ?? '';
    $currentRoute = ($areaActual !== '' && $name !== '')
        ? '/' . $areaActual . '/' . $name
        : ($areaActual !== '' ? '/' . $areaActual : '');

    static $pages = [];
    $rolesSesion = array_values(array_filter((array) ($_SESSION['rol'] ?? []), 'is_string'));
    $rolesNavScan = $rolesSesion !== [] ? $rolesSesion : [];
    if ($rolesNavScan !== []) {
        foreach ($rolesNavScan as $rol) {
            if (isset($pages[$rol])) {
                continue;
            }
            $dirRol = __DIR__ . '/../' . $rol . '/';
            if (!is_dir($dirRol)) {
                continue;
            }
            foreach (scandir($dirRol) as $file) {
                if (strlen($file) < 3 || str_contains($file, 'recibo')) {
                    continue;
                }
                $pages[$rol][] = '/' . $rol . '/' . $file;
            }
        }
    }
    if (!isset($pages['auth'])) {
        foreach (scandir(__DIR__ . '/../auth') as $file) {
            if (strlen($file) < 3 || str_contains($file, 'confirmar')) {
                continue;
            }
            $pages['auth'][] = '/auth/' . $file;
        }
    }

    $ruta ="";

    $authPublicas = ['login', 'crear_cuenta', 'olvide', 'confirmar-cuenta'];
    $enAuthPublica = $areaActual === 'auth' && in_array($name, $authPublicas, true);

    if (!empty($_SESSION['id']) && $enAuthPublica && ($rolesSesion !== [] || !empty($_SESSION['es_propietario']))) {
        if (!empty($_SESSION['es_propietario']) || in_array('admin', $rolesSesion, true)) {
            header('Location: /admin/ventas');
            exit;
        }
        if (in_array('cajero', $rolesSesion, true)) {
            header('Location: /cajero/index');
            exit;
        }
    }

    if (!empty($_SESSION['id']) && empty($_SESSION['es_propietario']) && !$enAuthPublica) {
        if ($areaActual === 'admin' && !in_array('admin', $rolesSesion, true)) {
            header('Location: ' . (in_array('cajero', $rolesSesion, true) ? '/cajero/index' : '/auth/login'));
            exit;
        }
        if ($areaActual === 'cajero' && !in_array('cajero', $rolesSesion, true)) {
            header('Location: ' . (in_array('admin', $rolesSesion, true) ? '/admin/ventas' : '/auth/login'));
            exit;
        }
    }

    $navGrupos = [];
    foreach ($pages as $key => $value) {
        if ($key === 'auth') {
            continue;
        }
        foreach ($value as $page) {
            $route = str_replace('.php', '', $page);
            if (str_contains($route, '_') || str_contains($route, '.')) {
                continue;
            }
            $nombre = explode('/', $route)[2] ?? '';
            $navGrupos[$key][] = [
                'route' => $route,
                'label' => $nombre === 'index' ? 'Caja' : ucfirst($nombre),
                'badge' => str_contains($route, 'empleados')
                    ? ' <span id="nav-solicitudes-badge" class="badge rounded-pill bg-danger ms-1 d-none">0</span>'
                    : '',
                'active' => $route === $currentRoute,
            ];
        }
    }
    $rolesNav = array_values(array_keys($navGrupos));
    $navMultiRol = count($rolesNav) > 1;
    $rolTitulos = ['admin' => 'Supervisor', 'cajero' => 'Cajero'];
    $rolNavAbierto = false;
    foreach ($rolesNav as $rolNav) {
        if (str_starts_with($currentRoute, '/' . $rolNav . '/')) {
            $rolNavAbierto = true;
        }
    }

?>



<!doctype html>

<html lang="es">

    <head>

        <link rel="icon" type="image/png" href="/web/icons8-cashier-fill-32.png"/>

        <meta charset="utf-8" />

        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />

        <link href="/bootstrap-5.0.2-dist/css/bootstrap.min.css" rel="stylesheet" />

        <link href="/style.css" rel="stylesheet"/>

        <link rel="stylesheet" href="/sweetalert2/sweetalert2.min.css">

        <script src="/sweetalert2/sweetalert2.min.js"></script>

    </head>



    <body class="app-body">

        <header class="app-header">
        <?php if(isset($_SESSION['rol'])): ?>
        <script>window.__SESSION=<?php echo json_encode([
            'es_propietario' => !empty($_SESSION['es_propietario']),
            'nivel' => intval($_SESSION['nivel'] ?? 2),
            'empresa_id' => intval($_SESSION['empresa_id'] ?? 0),
            'empresa_nombre' => (string) ($_SESSION['empresa_nombre'] ?? ''),
            'nombre' => (string) ($_SESSION['nombre'] ?? ''),
            'apellido' => (string) ($_SESSION['apellido'] ?? ''),
            'alias' => (string) ($_SESSION['alias'] ?? ''),
        ], JSON_UNESCAPED_UNICODE); ?>;</script>
        <?php endif; ?>



        <nav class="navbar navbar-expand-xl navbar-dark app-navbar shadow-sm<?php echo $navMultiRol ? ' app-navbar--roles' : ''; ?>">

            <div class="container-fluid">

                <a class="navbar-brand app-brand" href="<?php echo htmlspecialchars(!empty($_SESSION['es_propietario']) || in_array('admin', $rolesSesion, true) ? '/admin/ventas' : (in_array('cajero', $rolesSesion, true) ? '/cajero/index' : '/auth/login')); ?>">

                    Bodega POS

                </a>

                <?php if(isset($_SESSION['nombre'])): ?>

                    <span class="navbar-text app-user d-none d-md-inline">

                        <?php echo htmlspecialchars($_SESSION['nombre'].' '.$_SESSION['apellido']); ?>

                    </span>

                    <span class="navbar-text d-none d-lg-inline ms-2">
                        <select id="empresaActivaSelect" class="form-select form-select-sm" aria-label="Empresa activa" style="min-width: 180px;">
                            <?php if (!empty($_SESSION['empresa_nombre'])): ?>
                            <option value="<?php echo intval($_SESSION['empresa_id'] ?? 0); ?>" selected>
                                <?php echo htmlspecialchars($_SESSION['empresa_nombre']); ?>
                            </option>
                            <?php endif; ?>
                        </select>
                    </span>

                <?php endif; ?>

                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navegacion" aria-controls="navegacion" aria-expanded="false" aria-label="Abrir menu">

                    <span class="navbar-toggler-icon"></span>

                </button>

                <div class="collapse navbar-collapse" id="navegacion">

                    <ul class="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center gap-lg-1">

            <?php if ($navMultiRol): ?>
                        <li class="nav-item role-accordion-wrap">
                            <div class="role-accordion" id="navRoles">
                                <?php foreach ($rolesNav as $indice => $key):
                                    $links = $navGrupos[$key] ?? [];
                                    $titulo = $rolTitulos[$key] ?? ucfirst((string) $key);
                                    $abierto = str_starts_with($currentRoute, '/' . $key . '/') || (!$rolNavAbierto && $indice === 0);
                                ?>
                                <div class="role-accordion-item">
                                    <button type="button" class="role-accordion-btn<?php echo $abierto ? ' open' : ''; ?>" aria-expanded="<?php echo $abierto ? 'true' : 'false'; ?>">
                                        <?php echo htmlspecialchars($titulo); ?>
                                    </button>
                                    <div class="role-accordion-panel<?php echo $abierto ? ' show' : ''; ?>">
                                        <?php foreach ($links as $link): ?>
                                        <a class="nav-link app-nav-link<?php echo $link['active'] ? ' active' : ''; ?>" href="<?php echo htmlspecialchars($link['route']); ?>"><?php echo $link['label'] . $link['badge']; ?></a>
                                        <?php endforeach; ?>
                                    </div>
                                </div>
                                <?php endforeach; ?>
                            </div>
                        </li>
            <?php else: ?>
                        <?php foreach ($navGrupos as $links): ?>
                            <?php foreach ($links as $link): ?>
                        <li class="nav-item">
                            <a class="nav-link app-nav-link<?php echo $link['active'] ? ' active' : ''; ?>" href="<?php echo htmlspecialchars($link['route']); ?>"><?php echo $link['label'] . $link['badge']; ?></a>
                        </li>
                            <?php endforeach; ?>
                        <?php endforeach; ?>
            <?php endif; ?>
                <?php if(isset($_SESSION['rol'])): ?>

                        <li class="nav-item">

                            <a class="nav-link app-nav-link<?php echo ($currentRoute === '/auth/mi_cuenta') ? ' active' : ''; ?>" href="/auth/mi_cuenta">Mi cuenta</a>

                        </li>

                        <li class="nav-item ms-lg-2">

                            <button class="btn btn-sm btn-outline-light app-logout" id="c_session">Cerrar sesion</button>

                        </li>

                    </ul>

                </div>

            </div>

        </nav>

        <?php endif; ?>

        </header>



        <main class="app-main container-xxl">

            <?php

            if(isset($_SERVER['PHP_SELF'])){
                $area = $areaActual;
                $pageFile = $name;
                $allowedAuth = ($area === 'auth' && $pageFile === 'mi_cuenta' && !empty($_SESSION['id']));
                $resul = ($area !== '' && $pageFile !== '' && (isset($pages[$area]) || $allowedAuth || $area === 'auth'));

                if($resul){

                    include_once "../$area/$pageFile".'.php';

                }else if(!empty($_SESSION['id'])){

                    include_once '../../error-404.php';
                }else{
                    if ($enAuthPublica) {
                        include_once '../auth/' . ($pageFile !== '' ? $pageFile : 'login') . '.php';
                    } else {
                        header("Location: /auth/login");
                        exit;
                    }
                }

            }

            ?>

        </main>



        <footer>

            <div class="container" id="alertas"></div>

        </footer>


        <script src="/src/dist/api-config.min.js"></script>
        <script>
        document.addEventListener('DOMContentLoaded', async function () {
            const select = document.getElementById('empresaActivaSelect');
            if (!select || typeof apiFetch !== 'function') {
                return;
            }
            try {
                const res = await apiFetch('empresa/mis');
                const empresas = await res.json();
                if (!Array.isArray(empresas) || empresas.length === 0) {
                    return;
                }
                const activa = (typeof getEmpresaActivaId === 'function' && getEmpresaActivaId())
                    || String(window.__SESSION?.empresa_id || empresas[0].id);
                select.innerHTML = '';
                empresas.forEach(function (emp) {
                    const opt = document.createElement('option');
                    opt.value = emp.id;
                    opt.textContent = emp.nombre || ('Empresa ' + emp.id);
                    if (String(emp.id) === String(activa)) {
                        opt.selected = true;
                    }
                    select.appendChild(opt);
                });
                if (typeof setEmpresaActivaId === 'function') {
                    const selected = empresas.find(function (e) { return String(e.id) === String(select.value); });
                    setEmpresaActivaId(select.value, selected ? selected.nombre : '');
                }
                select.addEventListener('change', async function () {
                    const nombre = select.options[select.selectedIndex].textContent;
                    if (typeof seleccionarEmpresa === 'function') {
                        await seleccionarEmpresa(select.value, nombre);
                    }
                    window.location.reload();
                });
            } catch (e) {
                console.warn('No se pudieron cargar empresas', e);
            }
        });
        </script>
        <script src="/bootstrap-5.0.2-dist/js/bootstrap.bundle.min.js"></script>
        <script>
        document.querySelectorAll('.role-accordion-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var item = btn.closest('.role-accordion-item');
                var panel = item.querySelector('.role-accordion-panel');
                var willOpen = !btn.classList.contains('open');
                document.querySelectorAll('.role-accordion-item').forEach(function (other) {
                    var otherBtn = other.querySelector('.role-accordion-btn');
                    var otherPanel = other.querySelector('.role-accordion-panel');
                    otherBtn.classList.remove('open');
                    otherBtn.setAttribute('aria-expanded', 'false');
                    otherPanel.classList.remove('show');
                });
                if (willOpen) {
                    btn.classList.add('open');
                    btn.setAttribute('aria-expanded', 'true');
                    panel.classList.add('show');
                }
            });
        });
        </script>

        <script src="/src/dist/app.min.js"></script>

        <?php if($name !== '' && $name !== 'layout'): ?>

        <script src="/src/dist/js/<?php echo $name; ?>.min.js"></script>

        <?php endif; ?>

    </body>

</html>


