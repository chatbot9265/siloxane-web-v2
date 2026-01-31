<?php
session_start();

if (!isset($_SESSION['logged_in']) || $_SESSION['username'] !== 'dhruv') {
  header("Location: login.html");
  exit;
}
?>

<!DOCTYPE html>
<html>
<head>
  <title>Dashboard</title>
</head>
<body>

<h1>Welcome Dhruv 👋</h1>
<p>This is your private Siloxane dashboard.</p>

<a href="logout.php">Logout</a>

</body>
</html>
