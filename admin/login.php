<?php
// Debug block
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Ensure session starts only once
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

$authFile = __DIR__ . '/auth.php';
if (!file_exists($authFile)) {
    die("Error: auth.php not found at $authFile");
}

require_once $authFile;

if (isLoggedIn()) {
    header('Location: /admin/dashboard.php');
    exit;
}

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = $_POST['username'] ?? '';
    $password = $_POST['password'] ?? '';

    if (checkLogin($username, $password)) {
        $_SESSION['user_id'] = $username;
        header('Location: /admin/dashboard.php');
        exit;
    } else {
        $error = 'Credenciales inválidas';
    }
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Senshin Admin Login</title>
    <style>
        body { font-family: sans-serif; display: flex; justify-content: center; align-items: center; height: 100vh; background-color: #1a1a1a; color: white; }
        .login-box { background: #333; padding: 2rem; border-radius: 8px; width: 300px; }
        input { width: 100%; padding: 0.5rem; margin-bottom: 1rem; box-sizing: border-box; }
        button { width: 100%; padding: 0.5rem; background: #c5a059; border: none; color: white; cursor: pointer; }
        .error { color: #ff6b6b; margin-bottom: 1rem; font-size: 0.9rem; }
    </style>
</head>
<body>
    <div class="login-box">
        <h2 style="text-align: center; margin-top: 0;">Admin Login</h2>
        <?php if ($error): ?>
            <div class="error"><?php echo $error; ?></div>
        <?php endif; ?>
        <form method="POST">
            <div>
                <label>Usuario</label>
                <input type="text" name="username" required>
            </div>
            <div>
                <label>Contraseña</label>
                <input type="password" name="password" required>
            </div>
            <button type="submit">Entrar</button>
        </form>
    </div>
</body>
</html>
