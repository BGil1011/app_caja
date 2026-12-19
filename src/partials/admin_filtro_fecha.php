<?php
/** @var string|null $filtroTitulo */
$titulo = $filtroTitulo ?? 'Filtro por fecha';
?>
<div class="card border-0 shadow-sm cajero-panel page-filter-card mb-3">
    <div class="card-header cajero-panel-header py-2"><?php echo htmlspecialchars($titulo, ENT_QUOTES, 'UTF-8'); ?></div>
    <div class="card-body">
        <label class="form-label small text-muted mb-1" for="year">Año</label>
        <select id="year" class="form-select form-select-sm mb-2" aria-label="Año">
            <option value="">Año</option>
        </select>
        <label class="form-label small text-muted mb-1" for="month">Mes</label>
        <select id="month" class="form-select form-select-sm mb-2" aria-label="Mes">
            <option value="">Mes</option>
        </select>
        <label class="form-label small text-muted mb-1" for="day">Día</label>
        <select id="day" class="form-select form-select-sm" aria-label="Día">
            <option value="">Día</option>
        </select>
    </div>
</div>
