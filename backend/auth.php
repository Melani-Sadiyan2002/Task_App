<?php
header('Content-Type: application/json');
include "db.php";

$headers = getallheaders();
if (!isset($headers['Authorization'])) {
    echo json_encode(["status" => "error", "message" => "Your session is invalid or expired. Please log in again."]);
    exit;
}

$token = $headers['Authorization'];

$result = mysqli_query($conn, "SELECT * FROM users WHERE token='$token'");
$user = mysqli_fetch_assoc($result);

if (!$user) {
    echo json_encode(["status" => "error", "message" => "Your session is invalid or expired. Please log in again."]);
    exit;
}
?>
