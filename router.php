<?php
// router.php - Configured to serve /dist and /admin

$uri = urldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));

// 1. Permitir acceso directo al admin
if (strpos($uri, '/admin') === 0) {
    return false; // Let PHP serve standard files in /admin (e.g. login.php)
}

// 2. Servir archivos reales de data y assets públicos (para que el admin actualice en vivo)
// (This was missing in user snippet but crucial for the logic of the previous tasks)
$publicPath = __DIR__ . '/public' . $uri;
if (file_exists($publicPath) && !is_dir($publicPath)) {
    // Simple mime type detection
    $ext = pathinfo($publicPath, PATHINFO_EXTENSION);
    $mimes = [
        'css' => 'text/css', 'js' => 'application/javascript', 'json' => 'application/json',
        'png' => 'image/png', 'jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'gif' => 'image/gif', 
        'svg' => 'image/svg+xml', 'webp' => 'image/webp'
    ];
    header('Content-Type: ' . ($mimes[$ext] ?? 'application/octet-stream'));
    readfile($publicPath);
    return true;
}

// 3. Servir archivos del build de React (dist)
$distPath = __DIR__ . '/dist' . $uri;
if ($uri !== '/' && file_exists($distPath) && !is_dir($distPath)) {
    // Fix: 'return false' would look in root, so we must readfile from /dist
    $ext = pathinfo($distPath, PATHINFO_EXTENSION);
    $mimes = [
        'css' => 'text/css', 'js' => 'application/javascript', 'json' => 'application/json',
        'png' => 'image/png', 'jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 
        'svg' => 'image/svg+xml', 'webp' => 'image/webp'
    ];
    header('Content-Type: ' . ($mimes[$ext] ?? 'application/octet-stream'));
    readfile($distPath);
    return true;
}

// 4. Fallback a React (index.html)
// Sirve el index.html para cualquier ruta no encontrada (SPA)
if (file_exists(__DIR__ . '/dist/index.html')) {
    include __DIR__ . '/dist/index.html';
} else {
    echo "Error: dist/index.html no encontrado. Ejecuta 'npm run build'.";
}
?>
