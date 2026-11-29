const form = document.getElementById("registrationForm") || document.querySelector("form");
const submitBtn = document.querySelector('button[type="submit"], input[type="submit"]');

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    window.location.href = "8.html";
  });
} else if (submitBtn) {
  submitBtn.addEventListener("click", function (event) {
    event.preventDefault();
    window.location.href = "8.html";
  });
}