document.addEventListener('DOMContentLoaded',()=>{
    inicio();

});
const year = document.getElementById('year');
const month = document.getElementById('month');
const day = document.getElementById('day');
const tabla = document.querySelector('#tbody');
const totalv = document.getElementById('totalv');
const totalg = document.getElementById('totalg');
const totalc = document.getElementById('totalc');
let ventas = [
    {
        Id:Number,
        total:Number,
        capital:Number,
        fecha:Date 
    }
];
let t_ganancia = 0;
let t_capital = 0;
let t_venta = 0;

async function inicio(){
    Swal.showLoading();
    let bisiesto = false;    
   await cargar_ventas(fecha_hora().split(' ')[0]);
    for (let i = 1; i <= 12; i++) {
        const mes = document.createElement('option');
        mes.textContent = (i<10)? '0'+i: i;
        mes.value = (i<10)? '0'+i: i;
        month.appendChild(mes);
        month.firstElementChild.disabled = true;
    }
    let fecha = new Date();
    for(let i= fecha.getFullYear();i>=1950;i--){
        const y = document.createElement('option');
        y.textContent = i;
        y.value = i;
        year.appendChild(y);
        year.firstElementChild.disabled = true;
    }
    year.onchange = (e) => {
        if(e.target.value == '') return;
        Swal.showLoading();
        limpiar_dias();
        month.value = '';
        cargar_ventas(`${e.target.value}-`)
        if(parseInt(e.target.value)%400 == 0 || (parseInt(e.target.value)%4 == 0 && parseInt(e.target.value)%100 != 0)){
            bisiesto = true;
            return;
        }
        bisiesto = false;
    };
    month.onchange = (e)=>{
        if(e.target.value == '') return;
        Swal.showLoading();
        cargar_ventas(`${year.value}-${e.target.value}-`)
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
                for (let i = 1; i <= 31; i++) {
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
}
function actualizar_dias() {
    day.onchange = (e)=>{
        if(e.target.value == '') return;
        Swal.showLoading();
        cargar_ventas(`${year.value}-${month.value}-${e.target.value}`)
    }
}
function limpiar_dias(){
    while (day.children.length>1) {
        day.lastChild.remove();
    }
}
async function cargar_ventas(fecha) {
    Swal.showLoading();
    ventas = await cargar(`venta/${fecha}`,'ventas');
    mostrar_ventas();
}
function mostrar_ventas(){
    t_ganancia = 0;
    t_capital = 0;
    t_venta = 0;
    while(tabla.firstElementChild){
        tabla.firstElementChild.remove();
    }
    ventas.forEach( venta=>{
        t_venta += parseFloat(venta.total);
        t_capital += parseFloat(venta.capital);
        const tr = document.createElement('tr');
        const fecha = document.createElement('td');
        const capital = document.createElement('td');
        const ganancia = document.createElement('td');
        const total = document.createElement('td');
        const td = document.createElement('td');
        const link_btn = document.createElement('a');
        link_btn.classList.add('btn','btn-info');
        link_btn.href = `/src/admin/venta.php?venta=${venta.Id}&fecha=${venta.fecha}`;
        link_btn.textContent = 'Detalles';
        fecha.textContent = venta.fecha;
        capital.textContent = venta.capital.toFixed(2);
        ganancia.textContent = (venta.total-venta.capital).toFixed(2);
        total.textContent = venta.total.toFixed(2);
        td.appendChild(link_btn);
        tr.appendChild(fecha);
        tr.appendChild(capital);
        tr.appendChild(ganancia);
        tr.appendChild(total);
        tr.appendChild(td);
        tabla.appendChild(tr);
    });
    t_ganancia = parseFloat(t_venta - t_capital);
    totalv.textContent = formato_precio(t_venta.toFixed(2));
    totalc.textContent = formato_precio(t_capital.toFixed(2));
    totalg.textContent = formato_precio(t_ganancia.toFixed(2));
    setTimeout(()=>{
        Swal.close();
    },1000);
}