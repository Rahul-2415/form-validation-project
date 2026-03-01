const email = document.getElementById("email");
const password = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const successMessage = document.getElementById("successMessage");
const submitBtn = document.getElementById("submitBtn");

let emailValid = false;
let passwordValid = false;

email.addEventListener("change", function () {
  const value = email.value;

  if (value.length > 3 && value.includes("@") && value.includes(".")) {
    emailError.textContent = "";
    emailValid = true;
  } else {
    emailError.textContent =
      "Make sure email is more than 3 characters and has @ and a .";
    emailValid = false;
  }

  checkSuccess();
});

password.addEventListener("change", function () {
  const value = password.value;

  if (value.length > 8) {
    passwordError.textContent = "";
    passwordValid = true;
  } else {
    passwordError.textContent =
      "Make sure password is more than 8 characters.";
    passwordValid = false;
  }

  checkSuccess();
});

function checkSuccess() {
  if (emailValid && passwordValid) {
    successMessage.textContent = "All good to go!";
    successMessage.className = "success";
  } else {
    successMessage.textContent = "";
  }
}

submitBtn.addEventListener("click", function () {
  if (emailValid && passwordValid) {
    const confirmSubmit = confirm("Do you want to submit?");

    if (confirmSubmit) {
      alert("Successful signup!");
    } else {
      email.value = "";
      password.value = "";
      emailError.textContent = "";
      passwordError.textContent = "";
      successMessage.textContent = "";
      emailValid = false;
      passwordValid = false;
    }
  }
});