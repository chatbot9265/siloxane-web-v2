<?php
// Show errors (for debugging)
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

session_start();

// Database connection (InfinityFree)
$conn = new mysqli(
  "sql306.infinityfree.com",
  "if0_41016438",
  "08FZMjPZzE8RI",
  "if0_41016438_siloxane_db"
);

if ($conn->connect_error) {
  die("Database connection failed: " . $conn->connect_error);
}

// Get form data safely
$username = $_POST['username'] ?? '';
$password = $_POST['password'] ?? '';

// Fetch ONLY dhruv
$sql = "SELECT password FROM login_user WHERE username='dhruv' LIMIT 1";
$result = $conn->query($sql);

if ($result && $result->num_rows === 1) {
  $row = $result->fetch_assoc();

  if ($username === 'dhruv' && password_verify($password, $row['password'])) {
    $_SESSION['logged_in'] = true;
    $_SESSION['username'] = 'dhruv';
    header("Location: dashboard.php");
    exit;
  }
}

// If login fails
echo "Invalid username or password";
