const form = document.getElementById("login-form");
const loginScreen = document.getElementById("login-screen");
const mainApp = document.getElementById("main-app");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username && password) {
    loginScreen.style.display = "none";
    mainApp.hidden = false;
  }
});
