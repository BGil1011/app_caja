<article class="factura">
    <header class="factura-head">
        <p class="factura-empresa" id="recibo-empresa">Empresa</p>
        <h1>Comprobante de venta</h1>
        <p><strong>No.</strong> <span id="recibo-numero">—</span></p>
        <p id="recibo-fecha">—</p>
        <p id="recibo-tipo-pago"></p>
        <p id="recibo-usuario"></p>
        <p class="d-none" id="recibo-cliente"></p>
    </header>

    <section class="factura-encf" id="recibo-encf-block">
        <h2>Comprobante fiscal electronico (e-NCF)</h2>
        <p class="linea"><span>Tipo</span><strong id="recibo-encf-tipo">—</strong></p>
        <p class="linea"><span>e-NCF</span><strong id="recibo-encf-numero">—</strong></p>
        <p class="linea"><span>Estado</span><strong id="recibo-encf-estado">—</strong></p>
        <p class="factura-nota" id="recibo-encf-nota"></p>
    </section>

    <table class="factura-lineas">
        <thead>
            <tr>
                <th>Producto</th>
                <th class="col-cant">Cant.</th>
                <th class="col-total">Total</th>
            </tr>
        </thead>
        <tbody id="recibo-tbody"></tbody>
    </table>

    <section class="factura-totales">
        <p class="linea"><span>Total</span><strong id="recibo-total">$0.00</strong></p>
        <p class="linea"><span>Recibido</span><strong id="recibo-recibido">—</strong></p>
        <p class="linea"><span>Devuelta</span><strong id="recibo-devuelta">—</strong></p>
    </section>

    <div class="factura-acciones no-print">
        <button type="button" class="btn btn-outline-secondary btn-sm" id="recibo-cerrar">Cerrar</button>
        <button type="button" class="btn btn-primary btn-sm" id="recibo-imprimir">Imprimir</button>
    </div>
</article>
