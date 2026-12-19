<div class="cajero-page">
<?php include __DIR__.'/../partials/page_header.php'; ?>

<main class="container-lg px-0">
    <div class="card border-0 shadow-sm text-center mb-3">
        <div class="card-body">
            <h4 class="card-title mb-1">No.: <?php echo htmlspecialchars($_GET['venta'] ?? ''); ?></h4>
            <p class="card-text text-muted mb-0">Fecha: <?php echo htmlspecialchars($_GET['fecha'] ?? ''); ?></p>
        </div>
    </div>

    <section class="card border-0 shadow-sm cajero-panel mb-3">
        <div class="card-body p-0">
            <div class="table-wrap">
                <div class="lista responsive cajero-table-scroll">
                    <div class="table-responsive">
                        <table class="table table-bodega table-hover align-middle mb-0">
                            <thead>
                                <tr>
                                    <th scope="col">Descripcion</th>
                                    <th scope="col">Cantidad</th>
                                    <th scope="col">Total</th>
                                    <th scope="col">Capital</th>
                                    <th scope="col">Ganancia</th>
                                </tr>
                            </thead>
                            <tbody id="tbody"></tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </section>
</main>

<section class="row g-3">
    <div class="col-md-4"><div class="pos-stat-card"><span class="pos-stat-label">Venta</span><p id="totalv" class="pos-stat-value mb-0">$0.00</p></div></div>
    <div class="col-md-4"><div class="pos-stat-card"><span class="pos-stat-label">Capital</span><p id="totalc" class="pos-stat-value mb-0">$0.00</p></div></div>
    <div class="col-md-4"><div class="pos-stat-card"><span class="pos-stat-label">Ganancia</span><p id="totalg" class="pos-stat-value mb-0">$0.00</p></div></div>
</section>
</div>
