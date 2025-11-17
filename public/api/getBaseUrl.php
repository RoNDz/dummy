<?php

header('Content-Type: application/json; charset=utf-8');

$baseUrl = 'http://localhost:9000';

echo json_encode(['base_url' => $baseUrl], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
