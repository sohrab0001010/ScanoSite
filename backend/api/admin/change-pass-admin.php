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
    is_array($data) && is_string($data["phone"] ?? null)
    ? $data["phone"]
    : ""
);

$password = trim(
    is_array($data) && is_string($data["password"] ?? null)
    ? $data["password"]
    : ""
);


$confirmPass = trim(
    is_array($data) && is_string($data["confirmPass"] ?? null)
    ? $data["confirmPass"]
    : ""
);

$code = trim(
    is_array($data) && is_string($data["code"] ?? null)
    ? $data["code"]
    : ""
);


if (!preg_match('/^09\d{09}$/',$phone)) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "phone number invalid"
    ]);
    exit;
}

if (strlen($password) < 8  ) {
    http_response_code(400);
    echo json_encode([
        "suceess" => false,
        "message" => "password must be at least 8 character long"
    ]);
    exit;
}

if (preg_match("/\s/",$password)) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "password must not contain witespace"
    ]);
    exit;
}

if ($password !== $confirmPass) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "password and password confirmation do not match"
    ]);
    exit;
}

if (!preg_match("/^[0-9]{4}$/", $code)) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "invalid code format"
    ]);

    exit;
}


require_once "../../config/database.php";


try {

    $pdo->beginTransaction();

    $stmt = $pdo->prepare(
        "SELECT
         users.id AS user_id,
         admin_verification_codes.id AS verification_id,
         admin_verification_codes.code_hash
         FROM users
         INNER JOIN admin_verification_codes
         ON users.id = admin_verification_codes.user_id  
         WHERE users.phone = :phone
         AND users.role IN ('BOSS', 'SUPER_ADMIN', 'ADMIN')
         AND admin_verification_codes.expires_at > UTC_TIMESTAMP()
         ORDER BY admin_verification_codes.created_at DESC
         LIMIT 1
         FOR UPDATE"
    );

    $stmt->execute([
        "phone" => $phone
    ]);

    $verification = $stmt->fetch(PDO::FETCH_ASSOC);

    if (
        !$verification || 
        !password_verify($code,$verification["code_hash"])
        )  {
            $pdo->rollBack();
            http_response_code(400);

            echo json_encode([
                "success" => false,
                "message" => "verification code is incorrect or expired"
            ]);
            exit;
        }

    $newPasswordHash = password_hash(
        $password,
        PASSWORD_DEFAULT
        );

    $stmt = $pdo->prepare(
        "UPDATE users
         SET password_hash = :password
         WHERE id = :user_id"
    );

    $stmt->execute([
        "user_id" => $verification["user_id"],
        "password" => $newPasswordHash
    ]);

    $stmt = $pdo->prepare(
        "DELETE FROM admin_verification_codes
         WHERE id = :id"
    );

    $stmt->execute([
        "id" => $verification["verification_id"]
    ]);

    $pdo->commit();


    echo json_encode([
        "success" => true,
        "message" => "password changed successfully"
    ]);
    exit;

} catch (PDOException $error) {
    error_log($error->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "oopps errro connection"
    ]);
}
