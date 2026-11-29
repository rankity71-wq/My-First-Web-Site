const registerForm = document.querySelector("form");

if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const inputs = registerForm.querySelectorAll("input");
    const username = inputs[0].value.trim();
    const email = inputs[1].value.trim();
    const password = inputs[2].value;
    const repeatPassword = inputs[3].value;

    if (password !== repeatPassword) {
      alert("Password aur Repeat Password ek jaise hone chahiye!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("registeredUsers")) || [];
    const alreadyExists = users.some(
      (user) => user.email.toLowerCase() === email.toLowerCase()
    );

    if (alreadyExists) {
      alert("Is Email se pehle hi account bana hua hai. Kripya Log in karein.");
      window.location.href = "6.html";
      return;
    }

    users.push({
      username: username,
      email: email,
      password: password
    });

    localStorage.setItem("registeredUsers", JSON.stringify(users));

    alert("Registration successful! Ab aap Log in kar sakte hain.");
    window.location.href = "6.html";
  });
}