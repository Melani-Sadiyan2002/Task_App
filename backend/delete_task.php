<?php
header('Content-Type: application/json');
include "auth.php";
include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['id'])) {
    echo json_encode(["status" => "error", "message" => "Task ID is required."]);
    exit;
}

$taskId = $data['id'];

// Verify the task belongs to the user before deleting
$result = mysqli_query($conn, "SELECT id FROM tasks WHERE id='$taskId' AND user_id=".$user['id']);
if (mysqli_num_rows($result) == 0) {
    echo json_encode(["status" => "error", "message" => "Task not found."]);
    exit;
}

if (mysqli_query($conn, "DELETE FROM tasks WHERE id='$taskId' AND user_id=".$user['id'])) {
    echo json_encode(["status" => "success", "message" => "Task deleted successfully."]);
} else {
    echo json_encode(["status" => "error", "message" => "Failed to delete task."]);
}
?>
