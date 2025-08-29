function generatePassword() {
  const length = document.getElementById("length").value;
  const uppercase = document.getElementById("uppercase").checked;
  const lowercase = document.getElementById("lowercase").checked;
  const numbers = document.getElementById("numbers").checked;
  const symbols = document.getElementById("symbols").checked;

  const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowerChars = "abcdefghijklmnopqrstuvwxyz";
  const numberChars = "0123456789";
  const symbolChars = "!@#$%^&*()_+{}[]<>?/";

  let allChars = "";
  if (uppercase) allChars += upperChars;
  if (lowercase) allChars += lowerChars;
  if (numbers) allChars += numberChars;
  if (symbols) allChars += symbolChars;

  if (allChars === "") {
    document.getElementById("password").innerText = "⚠️ Please select at least one option!";
    return;
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    password += allChars.charAt(Math.floor(Math.random() * allChars.length));
  }

  document.getElementById("password").innerText = password;
  checkStrength(password);
}

function copyPassword() {
  const password = document.getElementById("password").innerText;
  if (password && password !== "Your password will appear here") {
    navigator.clipboard.writeText(password);
    alert("✅ Password copied to clipboard!");
  }
}

function checkStrength(password) {
  const strengthBar = document.getElementById("strengthBar");
  const strengthText = document.getElementById("strengthText");
  let strength = 0;

  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  switch (strength) {
    case 0:
      strengthBar.style.width = "0%";
      strengthText.innerText = "";
      break;
    case 1:
      strengthBar.style.width = "25%";
      strengthBar.style.background = "red";
      strengthText.innerText = "Weak";
      break;
    case 2:
      strengthBar.style.width = "50%";
      strengthBar.style.background = "orange";
      strengthText.innerText = "Medium";
      break;
    case 3:
      strengthBar.style.width = "75%";
      strengthBar.style.background = "yellowgreen";
      strengthText.innerText = "Strong";
      break;
    case 4:
      strengthBar.style.width = "100%";
      strengthBar.style.background = "green";
      strengthText.innerText = "Very Strong";
      break;
  }
}

function toggleTheme() {
  document.body.classList.toggle("light");
}

// Auto-generate password on page load
window.onload = generatePassword;
