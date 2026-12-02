<?php

// Carrega as configurações do arquivo .env
$arquivoEnv = dirname(__DIR__, 2) . '/.env';

if (!file_exists($arquivoEnv)) {
    die("Arquivo .env não encontrado.");
}

$variaveis = parse_ini_file($arquivoEnv);

if ($variaveis === false) {
    die("Não foi possível ler o arquivo .env.");
}

// Dados de conexão
$host = $variaveis['DB_HOST'];
$porta = $variaveis['DB_PORT'];
$banco = $variaveis['DB_NAME'];
$usuario = $variaveis['DB_USER'];
$senha = $variaveis['DB_PASSWORD'];

// Conexão com PostgreSQL
try {
    $pdo = new PDO(
        "pgsql:host=$host;port=$porta;dbname=$banco;sslmode=require",
        $usuario,
        $senha
    );

    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

} catch (PDOException $erro) {
    die("Erro na conexão: " . $erro->getMessage());
}
