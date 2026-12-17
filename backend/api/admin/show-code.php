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


$data = json_decode(file_get_contents("php://input"),true);

$phone = trim(
    is_array($data) && is_string($data["phone"])
    ? $data["phone"]
    : ""
);

if (!preg_match("/^09\d{9}$/",$phone)) {
    http_response_code(409);

    echo json_encode([
        "success" => false,
        "message" => 'phone number invalid"'
    ]);
}


require_once "../../config/database.php";


try {

    $stmt = $pdo->prepare(
        "SELECT 
            admin_verification_codes.dev_code,
            admin_verification_codes.expires_at

        FROM users

        INNER JOIN admin_verification_codes
        ON users.id = admin_verification_codes.user_id

        WHERE users.phone = :phone

        AND admin_verification_codes.expires_at > UTC_TIMESTAMP()

        ORDER BY admin_verification_codes.created_at DESC

        LIMIT 1"
    );

    $stmt->execute([
        "phone" => $phone
    ]);

    $verification = $stmt->fetch();

    if (!$verification || !$verification["dev_code"]) {

        http_response_code(404);

        echo json_encode([
            "success" => false,
            "message" => "verification code not found"
        ]);

        exit;
    }

    echo json_encode([
        "success" => true,
        "code" => $verification["dev_code"]
    ], JSON_UNESCAPED_UNICODE);

} catch (PDOException $error) {

    error_log($error->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "server error"
    ]);
}