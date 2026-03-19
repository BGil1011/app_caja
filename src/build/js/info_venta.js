// document.addEventListener("DOMContentLoaded",()=>{
//     inicio()
// })


const detalle_tbody = document.getElementById('detalle_tbody');
const detalle_total = document.getElementById('detalle_totalv');
const detalle_capital = document.getElementById('detalle_totalc');
const detalle_ganancia = document.getElementById('detalle_totalg');
let venta_productos = [
    {
        descripcion:String,
        cantidad:Number,
        total:Number,
        capital:Number
    }
];
const info = {
    total:0,
    capital:0,
    ganancia:0
}
async function mostrar_info(){
    venta_productos = await cargar(`venta_producto/${id}`, 'Venta Producto');
    info.capital = 0;
    info.ganancia = 0;
    info.total = 0;
    venta_productos.forEach(venta => {
        const tr = document.createElement('tr');
        const descripcion = document.createElement('td');
        const cantidad = document.createElement('td');
        const total = document.createElement('td');
        const capital= document.createElement('td');
        const ganancia = document.createElement('td');
        descripcion.textContent = venta.descripcion;
        cantidad.textContent = venta.cantidad;
        total.textContent = parseFloat(venta.total).toFixed(2);
        capital.textContent = parseFloat(venta.capital).toFixed(2);
        ganancia.textContent = parseFloat(venta.total-venta.capital).toFixed(2);
        tr.appendChild(descripcion);
        tr.appendChild(cantidad);
        tr.appendChild(total);
        tr.appendChild(capital);
        tr.appendChild(ganancia);
        detalle_tbody.appendChild(tr);
        info.capital+=parseFloat(venta.capital);
        info.total+=parseFloat(venta.total);
        info.ganancia+= (venta.total-venta.capital);
    });
    detalle_total.textContent = (info.total).toFixed(2);
    detalle_capital.textContent = ( info.capital).toFixed(2);
    detalle_ganancia.textContent = parseFloat(info.ganancia).toFixed(2);
}