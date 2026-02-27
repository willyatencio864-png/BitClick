<?php


define('DB_HOST', 'localhost');
define('DB_PORT', '3306');
define('DB_NAME', 'bitclick');
define('DB_USER', 'root');        // ← cambia en producción
define('DB_PASS', '');            // ← cambia en producción
define('DB_CHARSET', 'utf8mb4');

/**
 * Devuelve una conexión PDO lista para usarse.
 * Se crea una sola instancia (patrón Singleton).
 */
function getDB(): PDO {
    static $pdo = null;

    if ($pdo === null) {
        $dsn = sprintf(
            'mysql:host=%s;port=%s;dbname=%s;charset=%s',
            DB_HOST, DB_PORT, DB_NAME, DB_CHARSET
        );

        $opciones = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ];

        try {
            $pdo = new PDO($dsn, DB_USER, DB_PASS, $opciones);
        } catch (PDOException $e) {
            // En producción loguea el error, nunca lo muestres al usuario
            error_log('DB Error: ' . $e->getMessage());
            http_response_code(500);
            die(json_encode(['error' => 'Error interno del servidor.']));
        }
    }

    return $pdo;
}