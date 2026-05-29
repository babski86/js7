const dialog = document.querySelector("#dialog");
const openDialogButton = document.querySelector("#popup");
const closeDialogButton = document.querySelectorAll("[data-close]");
const outsideClick = document.querySelector("#dialog");
const form = document.querySelector("#form");
const mobileNumberInput = document.querySelector("#mobile-number");
const idNumberInput = document.querySelector("#id-number");
const mobileNumberPattern = /^\d{9}$/;
const idNumberPattern = /^\d{11}$/;
const jobDescriptionInput = document.querySelector("#job-description");
function restrictToNumbers(e) {
  e.target.value = e.target.value.replace(/\D/g, "");
}

function showError(input, message) {
  const inputGroup = input.closest(".input-group");
  inputGroup.classList.add("error");
  inputGroup.classList.remove("success");
  inputGroup.querySelector(".emoji").textContent = "❌";
  inputGroup.querySelector(".message").textContent = message;
}
function showSuccess(input) {
  const inputGroup = input.closest(".input-group");
  inputGroup.classList.remove("error");
  inputGroup.classList.add("success");
  inputGroup.querySelector(".emoji").textContent = "✅";
  inputGroup.querySelector(".message").textContent = "კარგი ბიჭი ხარ ;)";
}
openDialogButton.addEventListener("click", () => {
  dialog.showModal();
});
closeDialogButton.forEach((button) => {
  button.addEventListener("click", () => {
    dialog.close();
  });
});
outsideClick.addEventListener("click", (event) => {
  const dialogDimensions = dialog.getBoundingClientRect();
  if (
    event.clientX < dialogDimensions.left ||
    event.clientX > dialogDimensions.right ||
    event.clientY < dialogDimensions.top ||
    event.clientY > dialogDimensions.bottom
  ) {
    dialog.close();
  }
});

mobileNumberInput.addEventListener("input", (e) => {
  restrictToNumbers(e);
  if (mobileNumberPattern.test(e.target.value)) {
    showSuccess(mobileNumberInput);
  } else {
    showError(mobileNumberInput, "ტელეფონის ნომერი უნდა შედგებოდეს 9 ციფრისგან");
  }
});
idNumberInput.addEventListener("input", (e) => {
  restrictToNumbers(e);
  if (idNumberPattern.test(e.target.value)) {
    showSuccess(idNumberInput);
  } else {
    showError(idNumberInput, "შეიყვანე 11 ციფრი პირადი ნომრისთვის");
  }
});

jobDescriptionInput.addEventListener("input", (e) => {
  const length = e.target.value.length;
  const charMsg = document.querySelector("#char-limit-msg");

  if (length > 0) {
    charMsg.textContent = "50 სიმბოლოს ვერ გაცდები";
    charMsg.style.color = "blue";
  } else {
    charMsg.textContent = "";
  }
});
function clearMessages() {
  const inputGroups = document.querySelectorAll(".input-group");
  inputGroups.forEach((inputGroup) => {
    inputGroup.classList.remove("error", "success");

    const emoji = inputGroup.querySelector(".emoji");
    const message = inputGroup.querySelector(".message");
    const charLimit = inputGroup.querySelector("#char-limit-msg");

    if (emoji) emoji.textContent = "";
    if (message) message.textContent = "";
    if (charLimit) charLimit.textContent = "";
  });
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  let isValid = true;
  const mobileNumberValue = mobileNumberInput.value.trim();
  const idNumberValue = idNumberInput.value.trim();
  const length = jobDescriptionInput.value.length;
  const jobDesc = jobDescriptionInput.closest(".input-group").querySelector("#char-limit-msg");
  if (mobileNumberValue.length !== 9) {
    isValid = false;
    showError(mobileNumberInput, "ტელეფონის ნომერი უნდა შედგებოდეს 9 ციფრისგან");
  } else {
    showSuccess(mobileNumberInput);
  }
  if (idNumberValue.length !== 11) {
    isValid = false;
    showError(idNumberInput, "პირადი ნომერი უნდა შედგებოდეს 11 ციფრისგან ხო გაგაფთხილე");
  } else {
    showSuccess(idNumberInput);
  }

  if (isValid) {
    form.reset();
    dialog.close();
    console.log("ფორმა წარმატებით გაიგზავნა!");
    clearMessages();
  }
});
function checkFormValidity() {
  const submitButton = document.querySelector("#submit");
  const isIdValid = idNumberPattern.test(idNumberInput.value.trim());
  const isMobileValid = mobileNumberPattern.test(mobileNumberInput.value.trim());
  submitButton.disabled = !(isIdValid && isMobileValid);
}
idNumberInput.addEventListener("input", checkFormValidity);
mobileNumberInput.addEventListener("input", checkFormValidity);
