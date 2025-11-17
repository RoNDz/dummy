<?php
$baseUrl = 'http://localhost:9000';
?>

<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>Dummy</title>

    <meta name="base-url" content="<?= htmlspecialchars($baseUrl, ENT_QUOTES, 'UTF-8') ?>">
</head>
<body>
<div id="app"></div>

<script>
    window.__BASE_URL_FROM_WINDOW__ = <?= json_encode($baseUrl, JSON_UNESCAPED_SLASHES) ?>;
</script>

<script src="/dist/app.js"></script>
</body>
</html>
