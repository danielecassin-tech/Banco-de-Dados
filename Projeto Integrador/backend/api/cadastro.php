
<?php

require_once __DIR__ . "/../config/conexao.php";

// CONFIGURAÇÕES
header("Access-Control-Allow-Origin: http://127.0.0.1:5501");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// REQUISIÇÕES OPTIONS
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

// ACEITAR SOMENTE POST
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);

    echo json_encode([
        "erro" => "Método não permitido."
    ]);

    exit;
}

try {

    // RECEBER DADOS
    $dados = json_decode(file_get_contents("php://input"), true);

    if (!is_array($dados)) {
        http_response_code(400);

        echo json_encode([
            "erro" => "Dados inválidos."
        ]);

        exit;
    }

    // RECEBER CAMPOS
    $nome = trim($dados["nome"] ?? "");
    $email = trim($dados["email"] ?? "");
    $telefone = trim($dados["telefone"] ?? "");
    $senha = $dados["senha"] ?? "";

    // VALIDAR CAMPOS
    if (
        $nome === "" ||
        $email === "" ||
        $telefone === "" ||
        $senha === ""
    ) {
        http_response_code(400);

        echo json_encode([
            "erro" => "Preencha todos os campos obrigatórios."
        ]);

        exit;
    }

    // VALIDAR E-MAIL
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);

        echo json_encode([
            "erro" => "Informe um e-mail válido."
        ]);

        exit;
    }

    // VALIDAR SENHA
    if (strlen($senha) < 8) {
        http_response_code(400);

        echo json_encode([
            "erro" => "A senha deve ter pelo menos 8 caracteres."
        ]);

        exit;
    }

    // CRIPTOGRAFAR SENHA
    $senhaHash = password_hash($senha, PASSWORD_DEFAULT);

    // CADASTRAR COMO CLIENTE
    $sql = "INSERT INTO usuarios
        (nome, email, telefone, senha, tipo)
        VALUES
        (:nome, :email, :telefone, :senha, 'cliente')
        RETURNING id";

    $consulta = $pdo->prepare($sql);

    $consulta->execute([
        ":nome" => $nome,
        ":email" => $email,
        ":telefone" => $telefone,
        ":senha" => $senhaHash
    ]);

    $id = $consulta->fetchColumn();

    // RESPOSTA DE SUCESSO
    http_response_code(201);

    echo json_encode([
        "mensagem" => "Cadastro realizado com sucesso!",
        "id" => $id
    ]);

} catch (PDOException $e) {

    // E-MAIL JÁ CADASTRADO
    if ($e->getCode() === "23505") {
        http_response_code(409);

        echo json_encode([
            "erro" => "Este e-mail já está cadastrado."
        ]);

        exit;
    }

    // ERRO NO BANCO DE DADOS
    error_log("Erro no cadastro: " . $e->getMessage());

    http_response_code(500);

    echo json_encode([
        "erro" => "Erro ao realizar cadastro."
    ]);

}

