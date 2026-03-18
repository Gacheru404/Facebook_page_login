const images =
 [
    "/images/fbsocialpic.png",
    "/images/fbsocialpic2.png",
    "/images/fbsocialpic3.png"
 ];

const imageElement = document.getElementById("changeImage");
if (imageElement) {
   const randomIndex = Math.floor(Math.random() * images.length);
   const randomImage = images[randomIndex];
   imageElement.src = randomImage;
}

const copyrightFooter = document.getElementById("copyright-footer");
if (copyrightFooter) {
   const currentYear = new Date().getFullYear();
   copyrightFooter.innerHTML = `Meta \u00A9 ${currentYear} `;
}

const monthSelect = document.getElementById("dob-month");
const yearSelect = document.getElementById("dob-year");

if (monthSelect && yearSelect) {
   const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December"
   ];

   monthNames.forEach((monthName, index) => {
      const option = document.createElement("option");
      option.value = String(index + 1);
      option.textContent = monthName;
      monthSelect.appendChild(option);
   });

   const currentYear = new Date().getFullYear();
   const earliestYear = currentYear - 150;

   for (let year = currentYear; year >= earliestYear; year--) {
      const option = document.createElement("option");
      option.value = String(year);
      option.textContent = String(year);
      yearSelect.appendChild(option);
   }
}

const trackedSignupInputs = [
   document.getElementById("first-name"),
   document.getElementById("surname"),
   document.getElementById("contact-info"),
   document.getElementById("password-signup")
].filter(Boolean);

const firstNameInput = document.getElementById("first-name");
const surnameInput = document.getElementById("surname");
const nameWarning = document.getElementById("name-warning");

function isBlank(value) {
   return value.trim() === "";
}

function updateNameWarning() {
   if (!nameWarning || !firstNameInput || !surnameInput) {
      return;
   }

   const showWarning =
      firstNameInput.classList.contains("invalid-empty") ||
      surnameInput.classList.contains("invalid-empty");

   nameWarning.classList.toggle("show", showWarning);
}

function updateFieldValidation(input) {
   const touched = input.dataset.touched === "true";
   const blank = isBlank(input.value);
   input.classList.toggle("invalid-empty", touched && blank);
   updateNameWarning();
}

trackedSignupInputs.forEach((input) => {
   input.addEventListener("blur", () => {
      input.dataset.touched = "true";
      updateFieldValidation(input);
   });

   input.addEventListener("input", () => {
      updateFieldValidation(input);
   });
});

const loginPasswordInput = document.getElementById("password");
const loginEmailInput = document.getElementById("email");
const loginEmailError = document.getElementById("login-email-error");
const loginSubmitButton = document.querySelector(".login_container button.submit");
let loginSubmitAttempted = false;

const connectedLoginAccounts = [
   "demo@facebook.com",
   "0712345678"
];

function normalizeIdentity(value) {
   return value.trim().toLowerCase();
}

function updateLoginPasswordState() {
   if (!loginPasswordInput) {
      return;
   }

   // In login flow, keep the password field neutral when showing the email error.
   loginPasswordInput.classList.remove("invalid-empty");
}

function updateLoginEmailState() {
   if (!loginEmailInput || !loginEmailError) {
      return;
   }

   const value = normalizeIdentity(loginEmailInput.value);
   const emailBlank = value === "";
   const passwordBlank = loginPasswordInput ? isBlank(loginPasswordInput.value) : false;
   const missingRequiredOnSubmit = loginSubmitAttempted && (emailBlank || passwordBlank);
   const notConnected = loginSubmitAttempted && !emailBlank && !connectedLoginAccounts.includes(value);
   const showError = missingRequiredOnSubmit || notConnected;

   loginEmailInput.classList.toggle("invalid-login", showError);
   loginEmailError.classList.toggle("show", showError);
}

if (loginPasswordInput) {
   loginPasswordInput.addEventListener("input", () => {
      updateLoginPasswordState();
      updateLoginEmailState();
   });
}

if (loginEmailInput && loginEmailError) {
   loginEmailInput.addEventListener("input", () => {
      updateLoginEmailState();
   });
}

if (loginSubmitButton && loginPasswordInput) {
   loginSubmitButton.addEventListener("click", () => {
   loginSubmitAttempted = true;
      updateLoginPasswordState();

      if (loginEmailInput) {
         updateLoginEmailState();
      }
   });
}

