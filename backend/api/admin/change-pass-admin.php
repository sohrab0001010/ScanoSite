<?php

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: OPTIONS,POST");
header("Access-Control-Allow-Headers: Content-Type");


if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "method not allowed"
    ]);
    exit;
}


$data = json_decode(file_get_contents("php://input"),true);

$password = trim(
    is_array($data) && is_string($data["password"] ?? null)
    ?$data["password"]
    :""
);

$confirmPass = trim(
    is_array($data) && is_string($data["confirmPass"] ?? null)
    ?$data["confirmPass"]
    :""
);

$code = trim(
    is_array($data) && is_string($data["code"] ?? null)
    ?$data["code"]
    :""
);

$phone = trim(
    is_array($data) && is_string($data["phone"] ?? null)
    ?$data["phone"]
    :""
);


if (!preg_match("/^09\d{9}$/",$phone)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "data is not valid"
    ]);
    exit;
}

if (strlen($password) < 8) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "the password must be at least 8 characters long"
    ]);
    exit;
}

if (preg_match("/\s/",$password)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "password must not contain whitespace"
    ]);
    exit;
}

if ($password !== $confirmPass) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "passwords do not match"
    ]);
    exit;
}


require_once "../../config/database.php";


try {

    $stmt = $pdo->prepare(
        "SELECT
        admin_verification_codes.id,
        admin_verification_codes.code_hash
        FROM users
        INNER JOIN admin_verification_codes
        ON users.id = admin_verification_codes.user_id
        WHERE users.phone = :phone
        AND admin_verification_codes.expires_at > UTC_TIMESTUMP
        ORDER BY admin_verification_codes.created_at DESC
        LIMIT 1
        "
    );

    $stmt->execute([
        "phone" => $phone
    ]);

    $verification = $stmt->fetch();

    

}