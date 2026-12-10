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


    // تولید کد شش رقمی
$code = random_int(1000, 9999);

// تبدیل کد به هش
$codeHash = password_hash((string)$code, PASSWORD_DEFAULT);

// زمان انقضا: دو دقیقه بعد
$expiresAt = gmdate("Y-m-d H:i:s", time() + 120);

// حذف کد قبلی این ادمین
$deleteStmt = $pdo->prepare(
    "DELETE FROM admin_verification_codes
     WHERE user_id = :user_id"
);

$deleteStmt->execute([
    "user_id" => $user["id"]
]);

// ذخیره کد جدید
$insertStmt = $pdo->prepare(
    "INSERT INTO admin_verification_codes
     (user_id, code_hash, expires_at)
     VALUES (:user_id, :code_hash, :expires_at)"
);

$insertStmt->execute([
    "user_id" => $user["id"],
    "code_hash" => $codeHash,
    "expires_at" => $expiresAt
]);

// پاسخ آزمایشی به فرانت
echo json_encode([
    "success" => true,
    "message" => "Verification code generated",
    "code" => $code
], JSON_UNESCAPED_UNICODE);

exit;
 
} catch (PDOException $error) {
    error_log($error->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "OoOoPSsSs error connection"
    ]);
}