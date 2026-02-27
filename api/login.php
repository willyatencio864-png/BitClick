<?php


header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');

require_once __DIR__ . '/../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit(json_encode(['error' => 'Método no permitido.']));
}

$data     = json_decode(file_get_contents('php://input'), true) ?? $_POST;
$email    = strtolower(trim($data['email']    ?? ''));
$password = $data['password'] ?? '';

if (!$email || !$password) {
    http_response_code(400);
    exit(json_encode(['error' => 'Correo y contraseña son requeridos.']));
}

$pdo = getDB();

// Buscar usuario activo
$stmt = $pdo->prepare('
    SELECT id, nombre_completo, password_hash
    FROM   usuarios
    WHERE  email = ? AND activo = 1
');
$stmt->execute([$email]);
$usuario = $stmt->fetch();

// Respuesta genérica para no revelar si el email existe
if (!$usuario || !password_verify($password, $usuario['password_hash'])) {
    http_response_code(401);
    exit(json_encode(['error' => 'Credenciales incorrectas.']));
}

// Crear token de sesión
$token    = bin2hex(random_bytes(32));          // 64 chars hex
$expira   = date('Y-m-d H:i:s', strtotime('+7 days'));
$ip       = $_SERVER['REMOTE_ADDR']     ?? null;
$ua       = $_SERVER['HTTP_USER_AGENT'] ?? null;

$stmt = $pdo->prepare('
    INSERT INTO sesiones (usuario_id, token, ip, user_agent, expira_en)
    VALUES (?, ?, ?, ?, ?)
');
$stmt->execute([$usuario['id'], $token, $ip, $ua, $expira]);

// (Opcional) re-hashear si el factor de coste cambió
if (password_needs_rehash($usuario['password_hash'], PASSWORD_BCRYPT, ['cost' => 12])) {
    $nuevoHash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);
    $pdo->prepare('UPDATE usuarios SET password_hash = ? WHERE id = ?')
        ->execute([$nuevoHash, $usuario['id']]);
}

http_response_code(200);
echo json_encode([
    'mensaje'        => 'Sesión iniciada.',
    'token'          => $token,
    'nombre'         => $usuario['nombre_completo'],
    'expira_en'      => $expira,
]);