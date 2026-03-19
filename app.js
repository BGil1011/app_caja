'Use strict'
//const { default: Swal } = require("sweetalert2");
document.addEventListener('DOMContentLoaded',()=>{
    inicio();
});
const c_sesion = document.getElementById('c_session');
var inventario = false;
const tr = document.querySelector('.table thead tr');
tr? tr.classList.add('sticky-top', 'bg-light'): null;
async function cargar(opcion,tabla){
  try {
    
      //obtiene los productos de la DB
      const consulta = await fetch(`http://${window.location.host}/database.php/${opcion}` );
      const datos = await consulta.json();
      
      if(datos['resultado'] != []) return datos.resultado;
  } catch ( error) {
      Swal.fire({
        title:"Error",
        text: "Hubo un error al hacer la consulta de "+tabla,
        icon:"error"
      });
      return [];
  }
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
    tr.classList.remove('sticky-top');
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
      tr.classList.add('sticky-top');
    }
  }
  // When the user clicks on the button, open the modal
  if(this.modal){
    // When the user clicks on <span> (x), close the modal
    this.span.onclick = ()=> {
      this.modal.style.display = "none";
      tr.classList.add('sticky-top');
    }
    
  }
}
if(c_sesion){
  c_sesion.addEventListener('click',async ()=>{
    const consulta = await fetch(`http://${window.location.host}/database.php/usuario/logout`,{
      method:'POST'
    } );
    const result = await consulta.json();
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
        if(elm.value.length <4 && elm.id !== 'rnc' && elm.id !== 'ident' && elm.parentElement.style.display !== 'none'){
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
        if ((elm.value == '0' ||elm.value == '0') && elm.parentElement.style.display !== 'none') {
          error(elm,'seleccione uno diferente')
        }
      });
    }
  }
}

function error(elm, mensaje){
  let tipo;
  const error = document.createElement('div');
  elm.classList.add('error');
  error.classList.add("alert", "alert-danger",'row');
  error.role= 'alert';
  const alertas = document.getElementById('alertas');
  if(elm.id){
    tipo =elm.id;
  }else{
    tipo = elm.classList[0];
  }
  error.classList.add(tipo);
  error.textContent = mensaje
  alertas.appendChild(error);
  setTimeout(() => {
    const err = document.querySelector(`div.alert.${tipo}`);
    elm.classList.remove('error')
    err.remove();
  }, 3000);
}

