<?php
header('Content-Type: application/json');
include "auth.php";
include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['task']) || trim($data['task']) === '') {
    echo json_encode(["status" => "error", "message" => "Task cannot be empty."]);
    exit;
}

$task = mysqli_real_escape_string($conn, $data['task']);

if (mysqli_query($conn, "INSERT INTO tasks (user_id, task) VALUES (".$user['id'].", '$task')")) {
    echo json_encode(["status" => "success", "message" => "Task added successfully."]);
} else {
    echo json_encode(["status" => "error", "message" => "Failed to add task. Please try again."]);
}
?>
