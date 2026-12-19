(function () {

    'use strict';



    const API_BASE = 'http://localhost:3020';

    const EMPRESA_STORAGE_KEY = 'empresa_activa_id';
    const API_TOKEN_KEY = 'api_bodega_token';



    const SEGMENT_MAP = {

        producto: 'productos',

        venta: 'ventas',

        cuadre: 'cuadres',

        cliente: 'clientes',

        compra: 'compras',

        suplidor: 'suplidores',

        contacto_suplidor: 'contacto_suplidores',

        impuesto: 'impuestos',

        expiracion: 'expiraciones',

        inventario: 'inventarios',

        pago: 'historial_pagos',

        descuento_producto: 'descuento_prods',

        descuento_compra: 'descuento_compras',

        historial_inventario: 'historial_inventarios',

        historial_inventario_prod: 'historial_inventario_prods',

        tipo_producto: 'tipo_productos',

        venta_producto: 'venta_prods',

        venta_img: 'venta_imgs',

        compra_prod: 'compra_prods',

        global: 'inventarios/resumen',

        compra_cliente: 'clientes',

        empresa: 'empresas',

    };



    const LEGACY_ALIASES = {

        'usuario/count': 'logins/count',

        'usuario/login': 'logins',

        'usuario/logout': 'logins/logout',

        'usuario/crear': 'logins/registrar',

        'usuario/cambiar_password': 'logins/cambiar-password',

        'usuario/olvide': 'logins/olvide',

        'usuario/restablecer_password': 'logins/restablecer-password',

        'usuario/confirmar_cuenta': 'registros/confirmar',

        'usuario/reenviar_confirmacion': 'registros/reenviar',

        'usuario/solicitudes_password': 'solicitudes_password',

        'usuario/solicitudes_count': 'solicitudes_password',

        'usuario/empleado/crear': 'empleados',

        'usuario/empleado/actualizar': 'empleados',

        'usuario/admins': 'empleados',

        'usuario/empleados': 'empleados',

        'usuario/permisos': 'logins/count',

        'usuario/aprobar_password': 'solicitudes_password',

        'usuario/rechazar_password': 'solicitudes_password',

        'empresa/seleccionar': 'empresas/seleccionar',

        'empresa/mis': 'empresas',

        'empresa/activa': 'empresas/activa',

        'descuento/producto': 'descuentos/producto',

        'descuento/compra': 'descuentos/compra',

        'descuento_compra': 'descuentos/compra',

    };



    function getApiToken() {
        try {
            return sessionStorage.getItem(API_TOKEN_KEY) || '';
        } catch {
            return '';
        }
    }

    function setApiToken(token) {
        try {
            if (token) {
                sessionStorage.setItem(API_TOKEN_KEY, String(token));
            }
        } catch {
            /* ignore */
        }
    }

    function clearApiToken() {
        try {
            sessionStorage.removeItem(API_TOKEN_KEY);
        } catch {
            /* ignore */
        }
    }

    function getEmpresaActivaId() {

        try {

            const fromSession = sessionStorage.getItem(EMPRESA_STORAGE_KEY);

            if (fromSession && String(fromSession).trim() !== '') {

                return String(fromSession).trim();

            }

        } catch {

            /* ignore */

        }

        return '';

    }



    function setEmpresaActivaId(empresaId, empresaNombre) {

        try {

            if (empresaId) {

                sessionStorage.setItem(EMPRESA_STORAGE_KEY, String(empresaId));

            }

            if (empresaNombre) {

                sessionStorage.setItem('empresa_activa_nombre', String(empresaNombre));

            }

        } catch {

            /* ignore */

        }

    }



    function mapLegacyPath(legacyPath) {

        const clean = String(legacyPath || '').replace(/^\/+/, '').replace(/\/+$/, '');

        if (LEGACY_ALIASES[clean]) {

            return LEGACY_ALIASES[clean];

        }



        const parts = clean.split('/').filter(Boolean);

        if (parts.length === 0) {

            return '';

        }



        const head = SEGMENT_MAP[parts[0]] || parts[0];

        if (head.includes('/')) {

            return head;

        }



        const tail = parts.slice(1);

        return tail.length ? `${head}/${tail.join('/')}` : head;

    }



    function apiUrl(legacyPath) {

        const raw = String(legacyPath || '');
        const qIndex = raw.indexOf('?');
        const pathOnly = qIndex >= 0 ? raw.slice(0, qIndex) : raw;
        const query = qIndex >= 0 ? raw.slice(qIndex) : '';
        const mapped = mapLegacyPath(pathOnly);

        return mapped ? `${API_BASE}/${mapped}${query}` : API_BASE + query;

    }



    function apiFetch(legacyPath, options) {

        const url = legacyPath.startsWith('http') ? legacyPath : apiUrl(legacyPath);

        const opts = Object.assign({ credentials: 'include' }, options || {});

        const headers = Object.assign({}, opts.headers || {});

        const empresaId = getEmpresaActivaId();
        const apiToken = getApiToken();

        if (empresaId !== '' && !headers['X-Empresa-Id']) {
            headers['X-Empresa-Id'] = empresaId;
        }
        if (apiToken !== '' && !headers.Authorization && !headers.authorization) {
            headers.Authorization = 'Bearer ' + apiToken;
            headers['X-Api-Token'] = apiToken;
        }

        const hasContentType = headers['Content-Type'] || headers['content-type'];
        if (!hasContentType && typeof opts.body === 'string') {
            const trimmed = opts.body.trim();
            if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
                headers['Content-Type'] = 'application/json';
            }
        }

        opts.headers = headers;

        return fetch(url, opts);

    }



    async function syncUiSession(payload) {

        return fetch('/sync-session.php', {

            method: 'POST',

            credentials: 'same-origin',

            headers: { 'Content-Type': 'application/json' },

            body: JSON.stringify(payload),

        });

    }



    async function clearUiSession() {

        try {

            sessionStorage.removeItem(EMPRESA_STORAGE_KEY);

            sessionStorage.removeItem('empresa_activa_nombre');
            clearApiToken();

        } catch {

            /* ignore */

        }

        return syncUiSession({ clear: true });

    }



    function nivelFromLogin(resultado) {

        if (resultado && resultado.es_propietario) {

            return 0;

        }

        const roles = (resultado && resultado.rol) || [];

        if (Array.isArray(roles) && roles.indexOf('admin') !== -1) {

            return 1;

        }

        const pos = resultado && resultado.empleado_position;

        if (pos === 1) {

            return 1;

        }

        return 2;

    }



    async function seleccionarEmpresa(empresaId, empresaNombre) {

        setEmpresaActivaId(empresaId, empresaNombre);

        await syncUiSession({

            empresa_id: Number(empresaId),

            empresa_nombre: empresaNombre || '',

        });

        const res = await apiFetch('empresa/seleccionar', {

            method: 'POST',

            headers: { 'Content-Type': 'application/json' },

            body: JSON.stringify({ empresa_id: Number(empresaId) }),

        });

        return res.json();

    }



    async function syncSessionFromLogin(resultado, form) {

        const alias = (form && form.alias) || '';

        const nombre = (form && form.nombre) || alias;

        const empresaId = resultado.empresa_id || (resultado.empresas && resultado.empresas[0] && resultado.empresas[0].id);

        const empresaNombre = resultado.empresa_nombre

            || (resultado.empresas && resultado.empresas[0] && resultado.empresas[0].nombre)

            || '';

        if (empresaId) {

            setEmpresaActivaId(empresaId, empresaNombre);

        }

        if (resultado.token) {
            setApiToken(resultado.token);
        }

        await syncUiSession({

            id: resultado.id || 0,

            nombre,

            apellido: (form && form.apellido) || '',

            alias,

            rol: (Array.isArray(resultado.rol) && resultado.rol.length) ? resultado.rol : ['cajero'],

            nivel: nivelFromLogin(resultado),

            es_propietario: !!resultado.es_propietario,

            empleado_position: resultado.empleado_position ?? null,

            empresa_id: empresaId ? Number(empresaId) : 0,

            empresa_nombre: empresaNombre,

            empresas: resultado.empresas || [],

        });

    }



    window.API_BASE = API_BASE;

    window.apiUrl = apiUrl;

    window.apiFetch = apiFetch;

    window.syncUiSession = syncUiSession;

    window.clearUiSession = clearUiSession;

    window.syncSessionFromLogin = syncSessionFromLogin;

    window.nivelFromLogin = nivelFromLogin;

    window.getEmpresaActivaId = getEmpresaActivaId;

    window.setEmpresaActivaId = setEmpresaActivaId;

    window.seleccionarEmpresa = seleccionarEmpresa;
    window.getApiToken = getApiToken;
    window.setApiToken = setApiToken;
    window.clearApiToken = clearApiToken;

})();

