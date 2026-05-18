<?php
header('Content-Type: application/json');
include "auth.php";
include "db.php";

if (mysqli_query($conn, "UPDATE users SET token=NULL WHERE id=".$user['id'].")") {
    echo json_encode(["status" => "success", "message" => "Logged out successfully."]);
} else {
    echo json_encode(["status" => "error", "message" => "Logout failed. Please try again."]);
}
?>
