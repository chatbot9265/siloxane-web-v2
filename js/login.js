// login.js

// Test users array
const users = [
  { username: "winni", password: "winni@123" },
  { username: "himanshu", password: "himanshu@123" },
  { username: "santosh", password: "santosh@123" },
  { username: "trith", password: "tirth@123" },
  { username: "dhavnit", password: "dhavnit@123"},
  { username: "urvish", password: "urvish@123" },
  { username: "admin", password: "admin@123"}
];

// Login function
function handleLogin(event) {
  event.preventDefault(); // stop form submit

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  // Check user
  const validUser = users.find(
    user => user.username === username && user.password === password
  );

  if (validUser) {
    // Redirect on success
    window.location.href = "dashboard.html";
  } else {
    alert("❌ Invalid username or password");
  }
}
