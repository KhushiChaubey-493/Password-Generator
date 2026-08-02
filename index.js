const passRangeEl = document.getElementById("passRange");
const passRangeValueEl = document.getElementById("passRangeValue");
const genBtnEl = document.getElementById("genBtn");
const passwordEl = document.getElementById("password");
const copyBtnEl = document.getElementById("copyBtn");
const strengthTextEl = document.getElementById("strengthText");

const uppercaseEl = document.getElementById("uppercase");
const numbersEl = document.getElementById("numbers");
const symbolsEl = document.getElementById("symbols");

const lowerCaseLetters = "abcdefghijklmnopqrstuvwxyz";
const upperCaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

let passwordLength = Number(passRangeEl.value);

function getRandomCharacter(characters) {
  const randomIndex = crypto.getRandomValues(new Uint32Array(1))[0] % characters.length;
  return characters[randomIndex];
}

function calculateStrength(length, hasUppercase, hasNumbers, hasSymbols) {
  let score = 0;

  if (length >= 8) score++;
  if (length >= 12) score++;
  if (hasUppercase) score++;
  if (hasNumbers) score++;
  if (hasSymbols) score++;

  if (score <= 2) return "Weak";
  if (score <= 4) return "Medium";
  return "Strong";
}

function updateStrength() {
  const strength = calculateStrength(
    passwordLength,
    uppercaseEl.checked,
    numbersEl.checked,
    symbolsEl.checked
  );

  strengthTextEl.textContent = strength;

  if (strength === "Weak") {
    strengthTextEl.style.color = "#d62828";
  } else if (strength === "Medium") {
    strengthTextEl.style.color = "#b7791f";
  } else {
    strengthTextEl.style.color = "#1b7f3a";
  }
}

function generatePassword() {
  let availableCharacters = lowerCaseLetters;
  let requiredCharacters = [];

  if (uppercaseEl.checked) {
    availableCharacters += upperCaseLetters;
    requiredCharacters.push(getRandomCharacter(upperCaseLetters));
  }

  if (numbersEl.checked) {
    availableCharacters += numbers;
    requiredCharacters.push(getRandomCharacter(numbers));
  }

  if (symbolsEl.checked) {
    availableCharacters += symbols;
    requiredCharacters.push(getRandomCharacter(symbols));
  }

  let password = [...requiredCharacters];

  while (password.length < passwordLength) {
    password.push(getRandomCharacter(availableCharacters));
  }

  password = password.sort(() => Math.random() - 0.5).join("");

  passwordEl.textContent = password;
  updateStrength();
}

passRangeEl.addEventListener("input", () => {
  passwordLength = Number(passRangeEl.value);
  passRangeValueEl.textContent = passwordLength;
  updateStrength();
});

uppercaseEl.addEventListener("change", updateStrength);
numbersEl.addEventListener("change", updateStrength);
symbolsEl.addEventListener("change", updateStrength);

genBtnEl.addEventListener("click", generatePassword);

copyBtnEl.addEventListener("click", async () => {
  const password = passwordEl.textContent;

  if (!password || password === "Click generate") {
    alert("Generate a password first");
    return;
  }

  try {
    await navigator.clipboard.writeText(password);
    copyBtnEl.innerHTML = '<i class="fa fa-check"></i>';

    setTimeout(() => {
      copyBtnEl.innerHTML = '<i class="fa fa-copy"></i>';
    }, 1200);
  } catch {
    alert("Could not copy password");
  }
});

updateStrength();