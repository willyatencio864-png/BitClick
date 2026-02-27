<?php


header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');          // ajusta el origen en producción
header('Access-Control-Allow-Methods: POST');

require_once __DIR__ . '/../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit(json_encode(['error' => 'Método no permitido.']));
}

// ── Leer y sanear entrada ───────────────────────────────────────────────────
$data = json_decode(file_get_contents('php://input'), true)
      ?? $_POST;   // soporta tanto JSON como form-data

$nombre          = trim($data['nombre']           ?? '');
$tipoDocCodigo   = strtoupper(trim($data['tipo_documento'] ?? ''));
$numDoc          = trim($data['numero_documento'] ?? '');
$email           = strtolower(trim($data['email'] ?? ''));
$prefijo         = trim($data['prefijo_telefono'] ?? '+57');
$telefono        = trim($data['telefono']         ?? '');
$password        = $data['password']              ?? '';

// ── Validaciones básicas ────────────────────────────────────────────────────
$errores = [];

if (strlen($nombre) < 3)
    $errores[] = 'El nombre debe tener al menos 3 caracteres.';

if (!filter_var($email, FILTER_VALIDATE_EMAIL))
    $errores[] = 'Correo electrónico inválido.';

if (!preg_match('/^[0-9]{6,10}$/', $numDoc))
    $errores[] = 'Número de documento inválido.';

if (!preg_match('/^[0-9]{7,10}$/', $telefono))
    $errores[] = 'Número de celular inválido.';

// Password: mínimo 8 caracteres, al menos 1 mayúscula y 1 número
if (!preg_match('/^(?=.*[A-Z])(?=.*[0-9]).{8,}$/', $password))
    $errores[] = 'La contraseña debe tener mínimo 8 caracteres, una mayúscula y un número.';

if (!empty($errores)) {
    http_response_code(422);
    exit(json_encode(['errores' => $errores]));
}

// ── Operaciones en BD ───────────────────────────────────────────────────────
$pdo = getDB();

// Obtener id del tipo de documento
$stmt = $pdo->prepare('SELECT id FROM tipo_documento WHERE codigo = ?');
$stmt->execute([$tipoDocCodigo]);
$tipoDoc = $stmt->fetch();

if (!$tipoDoc) {
    http_response_code(422);
    exit(json_encode(['error' => 'Tipo de documento no válido.']));
}

// Verificar email duplicado
$stmt = $pdo->prepare('SELECT id FROM usuarios WHERE email = ?');
$stmt->execute([$email]);
if ($stmt->fetch()) {
    http_response_code(409);
    exit(json_encode(['error' => 'El correo ya está registrado.']));
}

// Verificar documento duplicado
$stmt = $pdo->prepare(
    'SELECT id FROM usuarios WHERE tipo_documento_id = ? AND numero_documento = ?'
);
$stmt->execute([$tipoDoc['id'], $numDoc]);
if ($stmt->fetch()) {
    http_response_code(409);
    exit(json_encode(['error' => 'El documento ya está registrado.']));
}

// Insertar usuario
$hash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);

$stmt = $pdo->prepare('
    INSERT INTO usuarios
        (nombre_completo, tipo_documento_id, numero_documento,
        email, prefijo_telefono, telefono, password_hash)
    VALUES (?, ?, ?, ?, ?, ?, ?)
');
$stmt->execute([
    $nombre,
    $tipoDoc['id'],
    $numDoc,
    $email,
    $prefijo,
    $telefono,
    $hash,
]);

http_response_code(201);
echo json_encode(['mensaje' => 'Cuenta creada exitosamente.']);