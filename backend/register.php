<?php
header('Content-Type: application/json');
include "db.php";

if (!isset($_POST) && empty(file_get_contents("php://input"))) {
    $data = (array)json_decode(file_get_contents("php://input"), true);
} else {
    $data = json_decode(file_get_contents("php://input"), true);
}

if (!isset($data['username']) || !isset($data['password'])) {
    echo json_encode(["status" => "error", "message" => "Username and password are required."]);
    exit;
}

$username = $data['username'];
$password = $data['password'];

if (!preg_match('/^[a-zA-Z]+$/', $username)) {
    $invalidChars = preg_replace('/[a-zA-Z]/', '', $username);
    echo json_encode(["status" => "error", "message" => "Username can only contain letters. Invalid character(s): " . $invalidChars]);
    exit;
}

if (!preg_match('/^(?=.*[a-zA-Z])(?=.*[0-9]).+$/', $password)) {
    echo json_encode(["status" => "error", "message" => "Password must include both letters and numbers."]);
    exit;
}

$checkUser = mysqli_query($conn, "SELECT id FROM users WHERE username='$username'");
if (mysqli_num_rows($checkUser) > 0) {
    echo json_encode(["status" => "error", "message" => "This username is already taken."]);
    exit;
}

$password = password_hash($password, PASSWORD_DEFAULT);

$query = "INSERT INTO users (username, password) VALUES ('$username', '$password')";

if (mysqli_query($conn, $query)) {
    echo json_encode(["status" => "success", "message" => "Registration successful."]);
} else {
    echo json_encode(["status" => "error", "message" => "Registration failed. Please try again."]);
}
?>
