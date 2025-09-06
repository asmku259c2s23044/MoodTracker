<?php
include 'db_connection.php';

$username = $_POST['username'];
$mood = $_POST['mood'];
$note = $_POST['note'];

$user_result = $conn->query("SELECT id FROM users WHERE username='$username'");
$user = $user_result->fetch_assoc();
$user_id = $user['id'];

$sql = "INSERT INTO moods (user_id, mood, note) VALUES ('$user_id', '$mood', '$note')";

if ($conn->query($sql) === TRUE) {
    echo "Saved";
} else {
    echo "Error";
}

$conn->close();
?>