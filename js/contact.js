// Contact form validation and character counter
const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const charCount = document.getElementById("charCount");
const successBox = document.getElementById("successBox");

// Live character counter
messageInput.addEventListener("input", function () {
  charCount.textContent = messageInput.value.length;
});

// Check the email with a regular expression
function isValidEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

// Show or clear an error message
function setError(input, errorId, message) {
  document.getElementById(errorId).textContent = message;
  if (message === "") {
    input.style.borderColor = "";
  } else {
    input.style.borderColor = "#c0392b";
  }
}

// Check the form when it is submitted
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let valid = true;

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  if (name.length < 2) {
    setError(nameInput, "nameError", "Please enter your name.");
    valid = false;
  } else {
    setError(nameInput, "nameError", "");
  }

  if (!isValidEmail(email)) {
    setError(emailInput, "emailError", "Please enter a valid email address.");
    valid = false;
  } else {
    setError(emailInput, "emailError", "");
  }

  if (message.length < 10) {
    setError(messageInput, "messageError", "Message must be at least 10 characters.");
    valid = false;
  } else {
    setError(messageInput, "messageError", "");
  }

  if (valid) {
    const topic = document.getElementById("topic").value;
    successBox.textContent =
      "Thank you, " + name + "! Your message about " + topic.toLowerCase() +
      " was received. (This is a class project, so no message is actually sent.)";
    successBox.style.display = "block";
    contactForm.reset();
    charCount.textContent = "0";
  } else {
    successBox.style.display = "none";
  }
});
