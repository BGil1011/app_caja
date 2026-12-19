'Use strict'
document.addEventListener('DOMContentLoaded',async()=>{
    aplicarEstilosTablas();
    aplicarEstilosModales();
    const path = window.location.pathname || '';
    if (!path.includes('/admin/empleados')) {
        refrescarBadgeSolicitudesAdmin();
    }
    await inicio();
});
const c_sesion = document.getElementById('c_session');
var inventario = false;

function aplicarEstilosTablas() {
    document.querySelectorAll('main.principal, main.container-lg, main:not(.auth-main)').forEach(main => {
        if (!main.closest('.cajero-page') && !main.classList.contains('pos-tab-body')) {
            main.classList.add('cajero-page-inner');
        }
    });

    document.querySelectorAll('.table-responsive').forEach(el => {
        el.classList.add('table-scroll-y');
    });

    document.querySelectorAll('.lista').forEach(el => {
        el.classList.add('table-scroll-y', 'cajero-table-scroll');
        el.classList.remove('table-wrap');

        const parent = el.parentElement;
        if (parent && !parent.classList.contains('table-wrap') && !parent.classList.contains('pos-cart-wrap')) {
            const wrap = document.createElement('div');
            wrap.className = 'table-wrap';
            parent.insertBefore(wrap, el);
            wrap.appendChild(el);
        }
    });

    document.querySelectorAll('.table-wrap').forEach(el => {
        el.classList.add('table-scroll-y');
    });

    document.querySelectorAll('.table').forEach(t => {
        t.classList.add('table-bodega', 'table-hover', 'align-middle', 'mb-0');
        t.classList.remove('table-striped', 'table-primary');
        const thead = t.querySelector('thead tr');
        if (thead) {
            thead.classList.add('sticky-top');
        }
    });

    document.querySelectorAll('#filtro[placeholder]').forEach(input => {
        input.classList.add('form-control', 'form-control-sm', 'table-filter', 'mb-3');
    });
}

function aplicarEstilosModales() {
    const modalRoot = document.getElementById('myModal');
    if (!modalRoot) {
        return;
    }

    modalRoot.classList.add('cajero-modal');

    modalRoot.querySelectorAll('.modal-content').forEach(content => {
        content.classList.add('modal-content-sm');
        if (content.classList.contains('container-md') || content.querySelector('.compra')) {
            content.classList.add('modal-content-wide');
        }
    });

    modalRoot.querySelectorAll('label').forEach(label => {
        if (!label.classList.contains('form-label')) {
            label.classList.add('form-label');
        }
    });

    modalRoot.querySelectorAll('input:not([type="checkbox"]):not([type="hidden"]):not([type="radio"]), select, textarea').forEach(field => {
        if (field.classList.contains('busqueda')) {
            field.classList.add('form-control');
            return;
        }
        if (field.tagName === 'SELECT' && !field.classList.contains('form-select')) {
            field.classList.add('form-select');
            return;
        }
        if (!field.classList.contains('form-control')) {
            field.classList.add('form-control');
        }
    });

    const guardar = modalRoot.querySelector('#guardar');
    if (guardar) {
        guardar.classList.add('btn', 'btn-success');
    }

    const cancelar = modalRoot.querySelector('#cancelar');
    if (cancelar) {
        cancelar.classList.add('btn', 'btn-danger');
    }

    modalRoot.querySelectorAll('.acciones, .modal-actions').forEach(actions => {
        actions.classList.add('modal-actions');
    });
}

async function refrescarBadgeSolicitudesAdmin() {
    const badge = document.getElementById('nav-solicitudes-badge');
    if (!badge) {
        return;
    }
    try {
        const consulta = await apiFetch('usuario/solicitudes_count');
        if(consulta.status === 401) await clearUiSession();
        const datos = await consulta.json();
        const count = Array.isArray(datos)
            ? datos.filter((s) => (s.estado || s.Estado || 'pendiente') === 'pendiente').length
            : parseInt(datos?.resultado?.[0]?.conteo ?? 0, 10);
        if (count > 0) {
            badge.textContent = String(count);
            badge.classList.remove('d-none');
        } else {
            badge.classList.add('d-none');
        }
    } catch (e) {
        badge.classList.add('d-none');
    }
}

window.refrescarBadgeSolicitudesAdmin = refrescarBadgeSolicitudesAdmin;
async function cargar(opcion,tabla){
  try {
      const consulta = await apiFetch(opcion);
      if(consulta.status == 401 ){
        await clearUiSession()
        window.location.reload();
      } 
      const datos = await consulta.json();
      if (Array.isArray(datos)) {
          return datos;
      }
      if (datos != null && datos.resultado !== undefined) {
          return datos.resultado;
      }
      if (datos != null && !datos.error) {
          return datos;
      }
      
  } catch ( error) {
      Swal.fire({
        title:"Error",
        text: "Hubo un error al hacer la consulta de "+tabla,
        icon:"error"
      });
      return [];
  }
  return [];
}

  function formato_precio(params) {
    return '$'+ new Intl.NumberFormat('es-DO').format(params)
}
function fecha_hora() {
  let fecha = new Date();
  let fecha_in = {
    year:fecha.getFullYear(),
    month: parseInt(fecha.getUTCMonth())+1,
    day: fecha.getDate(),
    hour: fecha.getHours(),
    minute: fecha.getMinutes(),
    second: fecha.getSeconds()
  }
  return `${fecha_in.year}-${(fecha_in.month>9)?fecha_in.month:'0'+fecha_in.month}-${(fecha_in.day>9)?fecha_in.day:'0'+fecha_in.day} ${(fecha_in.hour>9)?fecha_in.hour:'0'+fecha_in.hour}:${(fecha_in.minute>9)?fecha_in.minute:'0'+fecha_in.minute}:${(fecha_in.second>9)?fecha_in.second:'0'+fecha_in.second}`;
}

function Modal(button= '') {
  // Get the modal
  this.modal = document.getElementById("myModal");
  // Get the button that opens the modal
  const query = `${button} .agregar`;
  this.btn = document.querySelector(query);
  this.mostrar_modal= () =>{
    this.modal.style.display = "block";
    document.querySelector('.table thead tr')?.classList.remove('sticky-top');
  }
  if(!this.btn){
    this.btn = document.getElementById('agregar');
  }
  if(this.btn){
    this.btn.classList.add('btn', 'btn-success');
    this.btn.onclick = ()=> {
      this.mostrar_modal();
    } 
  }
    // Get the <span> element that closes the modal
  this.span = document.getElementsByClassName("close")[0];
  this.cancelar = document.getElementById("cancelar");
  this.btn_guardar = document.querySelector('#guardar');
  if(this.btn_guardar){
    this.btn_guardar.classList.add('btn' ,'btn-success')
    this.btn_guardar.onclick = ()=> {
      confirmar();
    }
    this.cancelar.classList.add('btn','btn-danger')
    this.cancelar.onclick = ()=> {
      this.modal.style.display = "none";
      document.querySelector('.table thead tr')?.classList.add('sticky-top');
    }
  }
  // When the user clicks on the button, open the modal
  if(this.modal){
    // When the user clicks on <span> (x), close the modal
    this.span.onclick = ()=> {
      this.modal.style.display = "none";
      document.querySelector('.table thead tr')?.classList.add('sticky-top');
    }
    
  }
}
if(c_sesion){
  c_sesion.addEventListener('click',async (e)=>{
    e.target.disabled = true;
    const consulta = await apiFetch('usuario/logout',{
      method:'POST'
    } );
    const result = await consulta.json();
    await clearUiSession();
    if(result.resultado){
      window.location.href = result.ruta;
    }
  })
}
function confirmar() {
  const inputs_number = document.querySelectorAll('input[type="number"]');
  const modal_inputs_text = document.querySelectorAll('.modal-content input[type="text"]');
  const modal_inputs_number = document.querySelectorAll('.modal-content input[type="number"]'); 
  const inputs_email = document.querySelectorAll('.modal-content input[type="email"]');
  const inputs_tel = document.querySelectorAll('.modal-content input[type="tel"]');
  const selects = document.querySelectorAll('.modal-content select');
  const checkbox = document.querySelector('.modal-content input[type="checkbox"]');
  const errores = document.querySelector('p.error');
  if(!errores){
    if(inputs_number.length >0){
      inputs_number.forEach(elm=>{
        if(elm.value == '' && (!elm.classList.contains('impuesto') || !elm.classList.contains('descuento'))&& elm.id !== 'Id' && elm.style.display == 'none' && elm.parentElement.style.display !== 'none'){
          error(elm,'Este espacio no puede estar vacio');
        }
      })
    }
    if(modal_inputs_text.length > 0){
      modal_inputs_text.forEach(elm=>{
        // if(elm.id == 'rnc' && elm.value.length < 9){
        //   error(elm,'rnc no valido')
        // } else
        if(elm.value.length <3 && elm.id !== 'rnc' && elm.id !== 'ident' && elm.parentElement.style.display !== 'none'){
          error(elm,'no puede estar vacio ni menor a 4 letras')
        }
      });
    }if( modal_inputs_number.length > 0){
      modal_inputs_number.forEach(elm=>{
        switch(elm.id){
          
          case 'precio':
            if(elm.value == '' || parseFloat(elm.value) < 1 && !elm.disabled && elm.parentElement.style.display !== 'none'){
              error(elm,'precio no valido');
            }
            break;
          case 'pagar':
              if(elm.value === '' && elm.parentElement.style.display !== 'none'){
                error(elm,'Este espacio no puede estar vacio');
              }
            break;
            case 'descontar':
            case 'condicion':
              if(checkbox.checked === true && elm.parentElement.style.display !== 'none'){
                if((elm.value === '' || parseFloat(elm.value) < 0)&& elm.parentElement.style.display !== 'none'){
                  error(elm,'cantidad no valida');
                }    
              }
              break;
          default:
            // if((elm.value == '' || parseFloat(elm.value) < 0)&& !elm.hidden){
            //   error(elm,'cantidad no valida');
            // }
            break;

        }
      });
    }/*if(inputs_email.length > 0){
      const pattern = /^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/;
      inputs_email.forEach(elm=>{
        if(!elm.value.match(pattern)){
          error(elm,'correo no valido')
        }
      });
    }if(inputs_tel.length > 0){
      inputs_tel.forEach(elm=>{
        
        if(elm.id != 'numero2'){
          if(elm.value.length <10){
            error(elm,'numero no valido')
          }
        }
        
      });
    }*/if(selects.length>0){
      selects.forEach(elm =>{
        if ((elm.value == '0' ||elm.value == '0') && elm.parentElement.style.display !== 'none' && elm.disabled === false) {
          error(elm,'seleccione uno diferente')
        }
      });
    }
  }
}

function error(elm, mensaje){
  let tipo;
  const errorDiv = document.createElement('div');
  elm.classList.add('error');
  errorDiv.classList.add("alert", "alert-danger", 'row', 'alert-dismissible', 'fade', 'show');
  errorDiv.role = 'alert';
  const alertas = document.getElementById('alertas');

  if(elm.id){
    tipo = elm.id;
  }else if(elm.classList.length > 0){
    tipo = elm.classList[0];
  }else{
    tipo = 'general';
  }
  errorDiv.classList.add(tipo);
  errorDiv.textContent = mensaje;
  if(alertas){
    alertas.appendChild(errorDiv);
  }
  setTimeout(() => {
    const err = document.querySelector(`#alertas div.alert.${tipo}`);
    elm.classList.remove('error');
    if(err) err.remove();
  }, 4000);
}

