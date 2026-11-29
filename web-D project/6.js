// const loginForm = document.getElementById("loginForm");
// const registerLink = document.getElementById("registerLink");

// loginForm.addEventListener("submit", function (event) {
//   event.preventDefault(); // पेज को रीलोड होने से रोकता है

//   const user = document.getElementById("username").value;
//   alert("Welcome, " + user + "! Login successful.");
// });

// // const registerLink = document.getElementById("registerLink");

// // const registerLink = document.getElementById("registerLink");

// if (registerLink) {
//   registerLink.addEventListener("click", function (event) {
//     event.preventDefault();
//     window.location.href = "ragister.html";
//   });
// }

const loginForm = document.getElementById("loginForm") || document.querySelector("form");

// फॉर्म के ऊपर या नीचे एरर दिखाने के लिए एक बॉक्स अपने आप बनाना (अगर HTML में पहले से नहीं है)
let errorBox = document.getElementById("loginError");
if (!errorBox && loginForm) {
  errorBox = document.createElement("p");
  errorBox.id = "loginError";
  errorBox.style.color = "#c92a2a";
  errorBox.style.backgroundColor = "#ffe3e3";
  errorBox.style.border = "1px solid #ffa8a8";
  errorBox.style.padding = "8px 10px";
  errorBox.style.borderRadius = "5px";
  errorBox.style.fontSize = "13px";
  errorBox.style.marginBottom = "12px";
  errorBox.style.display = "none";
  loginForm.prepend(errorBox);
}

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const userOrEmailInput = document.getElementById("loginUserOrEmail")
      ? document.getElementById("loginUserOrEmail").value.trim()
      : loginForm.querySelector('input[type="text"], input[type="email"]').value.trim();

    const passwordInput = document.getElementById("loginPassword")
      ? document.getElementById("loginPassword").value
      : loginForm.querySelector('input[type="password"]').value;

    const users = JSON.parse(localStorage.getItem("registeredUsers")) || [];

    // Email/Username और Password (हर एक अक्षर / case-sensitive) का सटीक मिलान
    const matchedUser = users.find(function (user) {
      const idMatches =
        user.email === userOrEmailInput || user.username === userOrEmailInput;
      const passwordMatches = user.password === passwordInput;
      return idMatches && passwordMatches;
    });

    if (matchedUser) {
      if (errorBox) errorBox.style.display = "none";
      localStorage.setItem("activeUser", JSON.stringify(matchedUser));
      window.location.href = "7.html";
    } else {
      if (errorBox) {
        errorBox.textContent =
          "Email/Username ya Password galat hai! Ek bhi akshar galat hone par login nahi hoga.";
        errorBox.style.display = "block";
      } else {
        alert("Email/Username ya Password galat hai!");
      }
    }
  });
}