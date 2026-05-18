<?php
header('Content-Type: application/json');
$conn = mysqli_connect("localhost", "root", "Melani@21", "task_app");

if (!$conn) {
    die(json_encode(["status" => "error", "message" => "DB connection failed"]));
}
?>
