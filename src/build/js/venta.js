document.addEventListener("DOMContentLoaded",()=>{
    inicio()
})
let url_parametros = new URLSearchParams(window.location.search)
const id = url_parametros.get('venta');
let venta_productos = [
    {
        descripcion:String,
        cantidad:Number,
        total:Number,
        capital:Number
    }
];

const tbody = document.getElementById('tbody');
const total = document.getElementById('totalv');
const capital = document.getElementById('totalc');
const ganancia = document.getElementById('totalg');
const info = {
    total:0,
    capital:0,
    ganancia:0
}
async function inicio(){
    venta_productos = await cargar(`venta_producto/${id}`, 'Venta Producto');
    info.capital = 0;
    info.ganancia = 0;
    info.total = 0;
    console.table(venta_productos);
    venta_productos.forEach(venta => {
        const tr = document.createElement('tr');
        const descripcion = document.createElement('td');
        const cantidad = document.createElement('td');
        const total = document.createElement('td');
        const capital= document.createElement('td');
        const ganancia = document.createElement('td');
        descripcion.textContent = venta.descripcion;
        cantidad.textContent = venta.cantidad;
        total.textContent = venta.total;
        capital.textContent = venta.capital;
        ganancia.textContent = parseFloat(venta.total-venta.capital).toFixed(2);
        tr.appendChild(descripcion);
        tr.appendChild(cantidad);
        tr.appendChild(total);
        tr.appendChild(capital);
        tr.appendChild(ganancia);
        tbody.appendChild(tr);
        info.capital+=venta.capital;
        info.total+=venta.total
        info.ganancia+= (venta.total-venta.capital);
    });
    total.textContent = parseFloat(info.total).toFixed(2);
    capital.textContent = parseFloat( info.capital).toFixed(2);
    ganancia.textContent = parseFloat(info.ganancia).toFixed(2);
}