<?php

$stmt = $pdo->prepare(
    "SELECT 
        admin_verification_codes.id,
        admin_verification_codes.code_hash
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