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
        "message" => "this method not allowed"
    ]);
    exit;
}

$data = json_decode(file_get_contents("php://input"),true);

$phone = trim(
    is_array($data) && is_string($data["phone"] ?? null)
    ? $data["phone"]
    : ""
);


if (!preg_match('/^09\d{9}$/' , $phone)) {
    http_response_code(409);

    echo json_encode([
        "success" => false,
        "message" => "data is not valid"
    ]);

    exit;
}


require_once "../../config/database.php";


try {

    $stmt = $pdo->prepare(
        'SELECT id,role
         FROM users
         WHERE phone = :phone
         LIMIT 1'
    );

    $stmt->execute([
        "phone" => $phone
    ]);

    $user = $stmt->fetch();

    $allowedRoles = ["ADMIN","SUPER_ADMIN","BOSS"];

    if (!$user || !in_array($user["role"],$allowedRoles,true)) {
        http_response_code(403);

        echo json_encode([
            "success" => false,
            "message" => "user not found or user is not admin"
        ]);
        exit;
    }

    $code = random_int(1000,9999);

    $codeHash = password_hash((string)$code,PASSWORD_DEFAULT);

    $expiresAt = gmdate("Y-m-d H:i:s",time() + 120);

    $deleteStmt = $pdo->prepare(
        "DELETE FROM admin_verification_codes
         WHERE user_id = :user_id"
    );

    $deleteStmt->execute([
        "user_id" => $user["id"]
    ]);

    $insertStmt = $pdo->prepare(
        'INSERT INTO admin_verification_codes
         (user_id,code_hash,dev_code,expires_at)
         VALUES (:user_id,:code_hash,:dev_code,:expires_at)'
    );

    $insertStmt->execute([
        "user_id" => $user["id"],
        "code_hash" => $codeHash,
        "dev_code" => (string)$code,
        "expires_at" => $expiresAt
    ]);

    echo json_encode([
        "success" => true,
        "message" => "verification code generated",
        "code" => $code
    ],JSON_UNESCAPED_UNICODE);
    exit;

} catch (PDOException $error) {
    error_log($error->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "OOPS ERROR CONNECTION"
    ]);
}