// document.addEventListener('DOMContentLoaded',()=>{
//     inicio();
// });

const year = document.querySelector('#year');
const month = document.querySelector('#month');
const day = document.querySelector('#day');
const abonar =document.querySelector('#abonar');
const simple = document.querySelector('#simple');
const compuesto = document.querySelector('#compuesto');
const razones = document.querySelector('#razon');
const opciones = document.querySelector('.opciones')
const cantidad = document.querySelector('#cantidad')
const busqueda = document.querySelector('.busqueda');
const concepto = document.querySelector('#concepto');
const pagar = document.querySelector('#pagar');
let bisiesto = false;
let ingresos = [];
let externos = [];
let tabs = document.querySelectorAll('.nav-item'); 
const datos = [
    {
        numero:1,
        lista: [],
        nombre: 'ingreso',
        lista_filtro:[],
        dinero: 0,
        year:'',
        month:'',
        day: ''
    },
    {
        numero:2,
        lista: [],
        nombre: 'externo',
        lista_filtro:[],
        dinero: 0,
        year:'',
        month:'',
        day: ''
    },
    {
        numero:3,
        lista: [],
        nombre: 'debido',
        lista_filtro:[],
        dinero: 0,
        year:'',
        month:'',
        day: ''
    },
    {
        numero:4,
        lista: [],
        nombre: 'perdida',
        lista_filtro:[],
        year:'',
        month:'',
        day: ''
    }
];

let actual = datos[0];
let modal;
async function inicio(){
    Swal.showLoading();
    modal = new Modal(`#${actual.nombre}`);
    const ingreso = await cargar('otros/ingreso','ingresos');
    for(let i = 0;i<compuesto.children.length;i++){
        const ch = compuesto.children[i];
        ch.style.display = 'none'
    }

    datos[0].lista = ingreso;    
    month.value ='';
    year.value = '';
    day.value = '';
    addEvento()
    Swal.close();
    const [externo,deuda,perdida,producto,razon] = await Promise.all([
        cargar('otros/gasto','gastos'),cargar('otros/deuda','deudas'),cargar('otros/perdida','perdidas'),cargar('otros/producto','perdidas'),cargar('otros/razon','perdidas')
    ]);
    datos[1].lista = externo;
    datos[2].lista = deuda;
    datos[3].lista = perdida;
    datos[3].productos = producto;
    datos[3].filtrado = producto;
    datos[3].razones = razon;
    razon.forEach(r=>{
        const option = document.createElement('option');
        option.value = r.id;
        option.textContent = r.concepto;
        razones.appendChild(option);
    });
    concepto.addEventListener('input',e=>{
        actual.concepto = e.target.value;
    })
    pagar.addEventListener('change',e=>{
        actual.dinero = e.target.value;
    });
    datos[0].lista_filtro = ingreso;
    datos[1].lista_filtro = externo;
    datos[2].lista_filtro = deuda;
    datos[3].lista_filtro = perdida;
    mostrar_tabla();
}

function mostrar_tabla() {
  const tabla = document.querySelector(`#${actual.nombre} .tbody`);
  if(actual.lista_filtro.length !== tabla.children.length){
        while (tabla.firstElementChild) {
            tabla.firstElementChild.remove();
        }
        
        actual.lista_filtro.forEach(l=>{
            const tr = document.createElement('tr');
            const concepto = document.createElement('td');
            const dinero = document.createElement('td');
            const fecha = document.createElement('td');
            
            concepto.textContent = l.concepto??l.razon;
            dinero.textContent = '$'+ (l.dinero != undefined? l.dinero : l.total);
            fecha.textContent = l.fecha;
            if(actual.numero == 4){
                const descripcion = document.createElement('td');
                const cantidad = document.createElement('td');
                descripcion.textContent = l.descripcion;
                cantidad.textContent = l.cantidad;
                tr.appendChild(descripcion);
                tr.appendChild(cantidad);
            }
            tr.appendChild(concepto);
            tr.appendChild(dinero);
            tr.appendChild(fecha);
            tabla.appendChild(tr);
        });        
    }
}

function addEvento() {
        
    tabs.forEach(tab=>{
        tab.addEventListener('click',e=>{
            actual = datos.find(d=>d.nombre=== e.target.id.split('-')[0]);
            year.value = actual.year;
            month.value = actual.month;
            limpiar_dias();
            month.click();
            day.value = actual.day;
            modal = new Modal('#'+actual.nombre);
            switch(actual.numero){
                case 1:
                case 2:
                case 3:
                    for(let i = 0;i<simple.children.length;i++){
                        const ch = simple.children[i];
                        ch.style.display = ''
                    }
                    for(let i = 0;i<compuesto.children.length;i++){
                        const ch = compuesto.children[i];
                        ch.style.display = 'none'
                    }
                    break;
                default:
                    for(let i = 0;i<simple.children.length;i++){
                        const ch = simple.children[i];
                        ch.style.display = 'none'
                    }
                    for(let i = 0;i<compuesto.children.length;i++){
                        const ch = compuesto.children[i];
                        ch.style.display = ''
                    }
            }
            mostrar_tabla();
            const ayuda = document.getElementById('ayuda-deuda');
            const titulo = document.getElementById('titulo-movimiento');
            const guardar = document.getElementById('guardar');
            if(actual.numero === 3){
                abonar.hidden = false;
                ayuda.hidden = false;
                titulo.textContent = 'Deuda';
                guardar.textContent = 'Guardar préstamo';
                guardar.title = 'Suma el dinero que te prestaron';
            }else{
                abonar.hidden = true;
                ayuda.hidden = true;
                titulo.textContent = 'Movimiento';
                guardar.textContent = 'Guardar';
                guardar.title = '';
            }
        });
    });
    busqueda.addEventListener('input',(e)=>{
        borrarOpciones();
        actual.filtrado = actual.productos.filter(op => ((op.descripcion.toLowerCase().includes(e.target.value)|| op.codigo == e.target.value) )); // op.descripcion  || op.codigo
        
        if (e.target.value.length > 0) {
        for(let i = 0;i<actual.filtrado.length;i++)
        {
            const op = actual.filtrado[i];
            const opcion = document.createElement('MENUITEM');
            opcion.textContent = op.descripcion.toLowerCase() //op.descripcion
            opciones.appendChild(opcion);
            opcion.addEventListener("click",()=> {
                actual.producto = op.empresa_producto_id
                busqueda.value = op.descripcion;
                borrarOpciones();
            });
        }; 
    }     
    });

    busqueda.addEventListener('keypress',(e)=>{
        if(e.key === 'Enter'){
            if (opciones.firstChild) {
                const filtro = datos[3].filtrado.find(op=>opciones.firstChild.textContent || op.codigo == e.target.value )//&& parseFloat(op.cantidad_disponible)>0) // op.descripcion  || op.codigo
                actual.producto = filtro.empresa_producto_id
                busqueda.value = filtro.descripcion;
                borrarOpciones();   
            }
        }
    });
    razones.addEventListener('click',e=>{
        actual.razon = parseInt(e.target.value);
    });
    cantidad.addEventListener('input',e=>{
        actual.cantidad = parseFloat(e.target.value).toFixed(2);
        actual.total = parseFloat(e.target.value)*actual.productos.find(p=>p.empresa_producto_id == actual.producto).precio_compra??1
    });

    for (let i = 1; i <= 12; i++) {
        const mes = document.createElement('option');
        mes.textContent = (i<10)? '0'+i: i;
        mes.value = (i<10)? '0'+i: i;
        month.appendChild(mes);
        //month.firstElementChild.disabled = true;
    }
    let fecha = new Date();
    for(let i= fecha.getFullYear();i>=1950;i--){
        const y = document.createElement('option');
        y.textContent = i;
        y.value = i;
        year.appendChild(y);
        //year.firstElementChild.disabled = true;
    }
    year.onchange = (e) => {
        if(e.target.value == '') return;
        Swal.showLoading();
        limpiar_dias();
        actual.year = e.target.value;
        month.value = '';
        cargar_otros(`${e.target.value}-`)
        if(parseInt(e.target.value)%400 == 0 || (parseInt(e.target.value)%4 == 0 && parseInt(e.target.value)%100 != 0)){
            bisiesto = true;
            return;
        }
        bisiesto = false;
    };
    month.onchange = e=>{
        if(e.target.value == '') return;
        Swal.showLoading();
        actual.month = e.target.value;
        cargar_otros(`${year.value}-${e.target.value}-`)
        limpiar_dias();
        switch (e.target.value) {
            case '01':
            case '03':
            case '05':
            case '07':
            case '08':
            case '10':
            case '12':
                for (let i = 1; i <= 31; i++) {
                    const dia = document.createElement('option');
                    dia.textContent = (i<10)? '0'+i: i;
                    dia.value = (i<9)? '0'+i: i;
                    day.appendChild(dia);
                }
                break;
            case '02':
                if(bisiesto){
                    for (let i = 1; i <= 29; i++) {
                        const dia = document.createElement('option');
                        dia.textContent = (i<10)? '0'+i: i;
                        dia.value = (i<9)? '0'+i: i;
                        day.appendChild(dia);
                    }
                    return;
                }
                for (let i = 1; i <= 28; i++) {
                    const dia = document.createElement('option');
                    dia.textContent = (i<10)? '0'+i: i;
                    dia.value = (i<9)? '0'+i: i;
                    day.appendChild(dia);
                }
                break;
        
            default:
                for (let i = 1; i <= 30; i++) {
                    const dia = document.createElement('option');
                    dia.textContent = (i<10)? '0'+i: i;
                    dia.value = (i<9)? '0'+i: i;
                    day.appendChild(dia);
                }
                break;
        }
        actualizar_dias();
    }

    month.addEventListener('click',e=>{
        if(e.target.value == '') return;
        limpiar_dias();
        switch (e.target.value) {
            case '01':
            case '03':
            case '05':
            case '07':
            case '08':
            case '10':
            case '12':
                for (let i = 1; i <= 31; i++) {
                    const dia = document.createElement('option');
                    dia.textContent = (i<10)? '0'+i: i;
                    dia.value = (i<9)? '0'+i: i;
                    day.appendChild(dia);
                }
                break;
            case '02':
                if(bisiesto){
                    for (let i = 1; i <= 29; i++) {
                        const dia = document.createElement('option');
                        dia.textContent = (i<10)? '0'+i: i;
                        dia.value = (i<9)? '0'+i: i;
                        day.appendChild(dia);
                    }
                    return;
                }
                for (let i = 1; i <= 28; i++) {
                    const dia = document.createElement('option');
                    dia.textContent = (i<10)? '0'+i: i;
                    dia.value = (i<9)? '0'+i: i;
                    day.appendChild(dia);
                }
                break;
        
            default:
                for (let i = 1; i <= 30; i++) {
                    const dia = document.createElement('option');
                    dia.textContent = (i<10)? '0'+i: i;
                    dia.value = (i<9)? '0'+i: i;
                    day.appendChild(dia);
                }
                break;
        }
        actualizar_dias();
    });

    modal.btn_guardar.addEventListener('click',async ()=>{
        const error = document.querySelector('.error');
        
        if(!error){
            const fecha = fecha_hora();
            Swal.showLoading();
            switch(actual.nombre){
                case 'ingreso':
                    await guarda_ingreso(fecha);
                    break;
                case 'externo':
                    await guarda_externo(fecha);
                    break;
                case 'debido':
                    actual.dinero = Math.abs(parseFloat(actual.dinero) || 0);
                    await guarda_debido(fecha);
                    break;
                case 'perdida':
                    await guarda_perdida(fecha)
                    break;
            }
        }
    });

    abonar.addEventListener('click', async ()=>{
        const fecha = fecha_hora();
        const monto = Math.abs(parseFloat(actual.dinero) || 0);
        actual.dinero = -monto;
        await guarda_debido(fecha);
        actual.dinero = monto;
    });
}
function borrarOpciones(){
    //borra todos los elementos de la busqueda
    while(opciones.firstChild){
        opciones.firstChild.remove()
    }
}
function limpiar_dias(){
    while (day.children.length>1) {
        day.lastChild.remove();
    }
}
function actualizar_dias() {
    day.onchange = (e)=>{
        Swal.showLoading();
        actual.day = e.target.value;
        if(e.target.value > 0 && month.value >0 && year.value > 0) cargar_otros(`${year.value}-${month.value}-${e.target.value}`);
        else if (month.value >0 && year.value > 0)cargar_otros(`${year.value}-${month.value}-`);
        else if(year.value > 0) cargar_otros(`${year.value}-`);
        else if(e.target.value > 0 && month.value >0) cargar_otros(`-${month.value}-${e.target.value}`);
        else cargar_otros();
    }
}

function cargar_otros(fecha){
    if(fecha){
        actual.lista_filtro = actual.lista.filter(e=>e.fecha.includes(fecha));
        mostrar_tabla();
    }else {
        actual.lista_filtro = actual.lista;
    }
    Swal.close();
}

async function guarda_ingreso(fecha){
    try {
        const form = new FormData();
        form.append('concepto',actual.concepto);
        form.append('total',actual.dinero);
        form.append('fecha',fecha);

        const consulta = await apiFetch('otros/ingreso',{
            method:'POST',
            body:form
        });

        const resultado = await consulta.json();

        if (resultado.resultado == true) {
            actual.lista.unshift({
                concepto: actual.concepto,
                total: actual.dinero,
                fecha:fecha
            })
            actual.lista_filtro = actual.lista;
            mostrar_tabla();
            completado()
            limpiar()
        }
        
    } catch (error) {
        no_completado()
    }
}

async function guarda_externo(fecha){
    try {
        const form = new FormData();
        form.append('concepto',actual.concepto);
        form.append('dinero',actual.dinero);
        form.append('fecha',fecha);

        const consulta = await apiFetch('otros/gasto',{
            method:'POST',
            body:form
        });

        const resultado = await consulta.json();

        if (resultado.resultado == true) {
            actual.lista.unshift({
                concepto: actual.concepto,
                total: actual.dinero,
                fecha:fecha
            });
            actual.lista_filtro = actual.lista
            mostrar_tabla();
            completado()
            limpiar()
        }
        
    } catch (error) {
        no_completado()
    }
}

async function guarda_perdida(fecha){
    try {
        console.log(actual);
        const body = {
            empresa_producto_id:actual.producto,
            cantidad:actual.cantidad,
            total:actual.total,
            razon:actual.razon,
            fecha:fecha
        };
        const consulta = await apiFetch('otros/perdida',{
            method:'POST',
            body: JSON.stringify(body)
        });

        const resultado = await consulta.json();

        if (resultado.resultado == true) {
           actual.producto = resultado.id;
            actual.lista.unshift({
                descripcion: actual.productos.find(p=>p.empresa_producto_id == actual.producto).descripcion??'-',
                cantidad: actual.cantidad,
                total: actual.total,
                concepto: actual.razones.find(r=>r.id==actual.razon).concepto,
                fecha:fecha
            });
            actual.lista_filtro = actual.lista
            mostrar_tabla();
            completado()
            limpiar()
            actual.producto = 0;
        }
        
    } catch (error) {
        no_completado()
    }
}

async function guarda_debido(fecha){
    try {
        const form = new FormData();
        form.append('concepto',actual.concepto);
        form.append('dinero',actual.dinero);
        form.append('fecha',fecha);

        const consulta = await apiFetch('otros/deuda',{
            method:'POST',
            body:form
        });

        const resultado = await consulta.json();

        if (resultado.resultado == true) {
            actual.lista.unshift({
                concepto: actual.concepto,
                dinero: actual.dinero,
                fecha:fecha
            });
            actual.lista_filtro = actual.lista
            mostrar_tabla();
            completado();
            limpiar();
        }
        
    } catch (error) {
        no_completado()
    }
}

function no_completado(){
    Swal.fire({
        title:'Problema al guardar',
        text: 'No se pudo guardar: '+actual.nombre,
        icon: 'error'
    });
}
function completado(){
    Swal.fire({
        title:'Problema al guardar',
        text: actual.nombre + ' guardada',
        icon: 'success'
    });
}
function limpiar(){
    concepto.value = '';
    pagar.value = '';
    razones.value = '';
    cantidad.value = '';
    busqueda.value = '';
    modal.cancelar.click();
}