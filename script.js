// ==========================
// Part 1: Event Handling
// ==========================

document.getElementById("toggleMessageBtn").addEventListener("click", function () {
  const msg = document.getElementById("message");
  msg.classList.toggle("hidden"); // show/hide message
});

// ==========================
// Part 2: Interactive Features
// ==========================

// 1. Dark/Light Mode Toggle
document.getElementById("darkModeBtn").addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
});

// 2. Counter
let counter = 0;
document.getElementById("increaseBtn").addEventListener("click", function () {
  counter++;
  document.getElementById("counterValue").textContent = counter;
});

document.getElementById("resetBtn").addEventListener("click", function () {
  counter = 0;
  document.getElementById("counterValue").textContent = counter;
});

// ==========================
// Part 3: Form Validation
// ==========================

document.getElementById("signupForm").addEventListener("submit", function (event) {
  event.preventDefault(); // prevent form submission

  // Get field values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // Error elements
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const formSuccess = document.getElementById("formSuccess");

  // Clear old errors
  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  formSuccess.textContent = "";

  let isValid = true;

  // Validate Name
  if (name === "") {
    nameError.textContent = "Name is required.";
    isValid = false;
  }

  // Validate Email (regex for simple pattern)
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    emailError.textContent = "Enter a valid email.";
    isValid = false;
  }

  // Validate Password (min 6 chars)
  if (password.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters.";
    isValid = false;
  }

  // Show success if all fields valid
  if (isValid) {
    formSuccess.textContent = "✅ Form submitted successfully!";
    document.getElementById("signupForm").reset(); // clear form
  }
});
