const loginForm = document.querySelector(".login-form");
const inputs = document.querySelectorAll(".login-form input");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const { email, password } = loginForm.elements;
  const emailValue = email.value.trim();
  const passwordValue = password.value.trim();

  if (emailValue === "" || passwordValue === "") {
    alert("All form fields must be filled in");
    return;
  }

  const inputsObj = {
    email: emailValue,
    password: passwordValue,
  };

  console.log(inputsObj);
  loginForm.reset();
  loginForm.querySelector("button").blur();
});

inputs.forEach((input) => {
  const typePlaceholder = input.type;
  input.addEventListener("focus", () => {
    input.placeholder = typePlaceholder;
  });
  input.addEventListener("blur", () => {
    input.placeholder = "";
  });
});
