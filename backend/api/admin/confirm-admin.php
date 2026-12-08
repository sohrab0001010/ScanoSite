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
    http_response_code(405);
    echo json_encode([
        "success" => false,
        "message" => "method not allowed"
    ]);
    exit;
}


$data = json_decode(file_get_contents('php://input'),true);

$phone = trim(
    is_array($data) && is_string($data["phone"] ?? null)
    ?$data["phone"]
    :""
);

if (!preg_match("/^09\d{9}$/",$phone)) {
    http_response_code(409);
    echo json_encode([
        "success" => false,
        "message" => "phone number is not valid"
    ]);
    exit;
}

require_once "../../config/database.php";

try {

    $stmt = $pdo->prepare(
        "SELECT id,role
         FROM users
         WHERE phone = :phone
         LIMIT 1"
    );

    $stmt->execute([
        "phone" => $phone
    ]);

    $user = $stmt->fetch();

    if (!$user || $user["role"] !== "ADMIN") {
        http_response_code(403);
        echo json_encode([
            "success" => false,
            "message" => "Access denied"
        ]);
        exit;
    }

    $code = random_int(10000,99999);

    echo json_encode([
        "success" => true,
        "message" => "Verification code generated",
        "code" => $code
    ],JSON_UNESCAPED_UNICODE);
 
} catch (PDOException $error) {
    error_log($error->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "OoOoPSsSs error connection"
    ]);
}