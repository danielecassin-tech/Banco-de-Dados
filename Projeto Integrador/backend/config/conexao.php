<?php

$host = "192.168.10.90";
$usuario = "postgres";
$banco = "world_explorer";
$senha = "123dani";

try {
    $pdo = new PDO(
        "pgsql:host=$host;port=5432;dbname=$banco",
        $usuario,
        $senha
    );

    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

} catch (PDOException $e) {
    http_response_code(500);
    die("Erro ao conectar ao banco de dados.");
}