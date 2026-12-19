<?php
$pageTitle = ucfirst(str_replace('_', ' ', $name ?? 'Pagina'));
?>
<header class="cajero-page-header">
    <h1 class="cajero-page-title"><?php echo htmlspecialchars($pageTitle); ?></h1>
</header>
