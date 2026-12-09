<?php

// تولید کد شش رقمی
$code = random_int(100000, 999999);

// تبدیل کد به هش
$codeHash = password_hash((string)$code, PASSWORD_DEFAULT);

// زمان انقضا: پنج دقیقه بعد
$expiresAt = gmdate("Y-m-d H:i:s", time() + 300);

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