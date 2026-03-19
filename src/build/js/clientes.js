'Use strict'
// document.addEventListener('DOMContentLoaded', ()=>{
//     inicio();
// });

let clientes = [];
let client = 0;
let btn_actualizar = document.getElementById('guardar');
let input_abono = document.getElementById('abonar');
const total = document.querySelector('.total');
const add_cliente = document.querySelector('#add_client');
let total_deuda = 0;
let modal;
async function inicio() {
    input_abono.value = '';
    clientes = await cargar('cliente', 'Clientes');
    add_cliente.addEventListener('click',()=>{
        return window.location = '/src/agregar_cliente.php';
    });
    modal = new Modal();
    mostrar_clientes();
    btn_actualizar.addEventListener('click', async()=>{
        const error = document.querySelector('p.error');
        Swal.showLoading();
        if(!error){
            const mayor = {
                mensaje: '',
                input_abono: 0
            }
            
            if(parseFloat(input_abono.value)>parseFloat(client.deuda)){
                mayor.input_abono = parseFloat(input_abono.value).toFixed(2);
                mayor.mensaje = `<h3 style="font-size:large;" >Devuelta de: ${(parseFloat(mayor.input_abono)-parseFloat(client.deuda)).toFixed(2)}</h3>`;
                input_abono.value = client.deuda;
            }
            const result = await actualizar_deuda();
            if(result.resultado == true){
                modal.cancelar.click();
                
                Swal.fire({
                    title:'Dinero abonado a:',
                    html:`
                    <h3 style="font-size:large;" >Nombre: ${client.nombre}</h3>
                    <h3 style="font-size:large;" >Identificación: ${client.cedula.substring(1,client.cedula.length-1)}</h3>
                    <h3 style="font-size:large;" >El nuevo monto es: ${(parseFloat(client.deuda)-parseFloat(input_abono.value)).toFixed(2)}</h3>
                    ${mayor.mensaje}`,
                    icon: 'success',
                });
                client.deuda = (parseFloat(client.deuda)-parseFloat(input_abono.value)).toFixed(2);
                input_abono.value = '';
                mostrar_clientes() ;
            }
        }
    });
}

function mostrar_clientes(){
    const tabla = document.querySelector('.tbody');
    total_deuda = 0;
    while(tabla.firstElementChild){
        tabla.firstElementChild.remove();
    }
    for (let i = 0; i < clientes.length; i++) {
        const cliente = clientes[i];
        const fila = document.createElement('tr');
        const nombre = document.createElement('td');
        nombre.textContent = cliente.nombre;
        const identificacion = document.createElement('td');
        identificacion.textContent = cliente.cedula.substring(1,cliente.cedula.length-1);
        const apodo = document.createElement('td');
        apodo.textContent = cliente.apodo;
        const deuda = document.createElement('td');
        deuda.textContent = formato_precio(cliente.deuda);
        deuda.style.fontSize = '32px';
        if(cliente.deuda != '0.00'){
            deuda.style.color = '#c3062c';
        }
        total_deuda += parseFloat(cliente.deuda); 
        const historial = document.createElement('td');
        const h_enlace = document.createElement('a');
        h_enlace.classList.add('btn','btn-info')
        h_enlace.href = '/src/historial_cliente.php?Id='+cliente.Id;
        h_enlace.textContent ='Historial';
        historial.appendChild(h_enlace);
        const abonar = document.createElement('td');
        const abono = document.createElement('button');
        abono.classList.add('btn','btn-success','agregar');
        abono.value = cliente.Id;
        abono.textContent = 'Abonar';
        //abono.id = 'c'+cliente.Id;
        if(parseFloat(cliente.deuda)<=0.00){
            abono.disabled = true;
        }
        modal = new Modal();
        abono.addEventListener('click',function () {
            modal.btn.click();
            client = clientes.find(c=>c.Id == this.value);
            document.querySelector('.nombre').textContent = cliente.nombre;
            document.querySelector('.ident').textContent = cliente.cedula.substring(1,cliente.cedula.length-1);
            document.querySelector('.deuda').textContent = cliente.deuda; 
        }); 
        abonar.appendChild(abono);
        fila.appendChild(nombre);
        fila.appendChild(identificacion);
        fila.appendChild(apodo);
        fila.appendChild(deuda)
        fila.appendChild(historial);
        fila.appendChild(abonar);
        tabla.appendChild(fila);
    }
    total.innerText = formato_precio(total_deuda.toFixed(2));
}

async function actualizar_deuda() {
    try{
        const form = new FormData();
        form.append('cliente_id',client.Id);
        form.append('pagado',input_abono.value);
        form.append('resta', (parseFloat(client.deuda) - parseFloat(input_abono.value)).toFixed(2))
        form.append('fecha',fecha_hora());
        const consulta = await fetch(`http://${window.location.host}/database.php/pago`,{
            method: 'POST',
            body: form
        });
        const resultado = await consulta.json();
        return resultado;
    } catch(error){
        console.log(error);
    }
}