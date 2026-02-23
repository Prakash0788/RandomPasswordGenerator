const characters =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+{}[]<>?";

const passwordLength = 15;

const generateBtn = document.getElementById("generate-btn");
const password1El = document.getElementById("password1");
const password2El = document.getElementById("password2");

function generatePassword() {
  let password = "";
  for (let i = 0; i < passwordLength; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    password += characters[randomIndex];
  }
  return password;
}

function generatePasswords() {
  password1El.textContent = generatePassword();
  password2El.textContent = generatePassword();
}

function copyToClipboard(element) {
  if (!element.textContent) return;

  navigator.clipboard.writeText(element.textContent);

  element.textContent = "Copied!";
  setTimeout(() => {
    element.textContent = generatePassword();
  }, 800);
}

generateBtn.addEventListener("click", generatePasswords);

password1El.addEventListener("click", () => copyToClipboard(password1El));
password2El.addEventListener("click", () => copyToClipboard(password2El));