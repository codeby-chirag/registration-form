const emailInput = document.querySelector("#email");
const emailBox = emailInput.parentElement;
const emailError = emailBox.nextElementSibling;

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z-]+\.[a-zA-Z]{2,}$/;

function changes (fieldBox, fieldMessage) {
    fieldBox.classList.add("error");
    fieldBox.classList.remove("success");
    fieldMessage.className = "error-message show";
}

function validateEmail() {

    const emailValue = emailInput.value.trim();

    if (emailValue == "") {
        changes(emailBox, emailError);
        emailError.textContent = "Enter your email address."
        return false;
    }
    else if (!emailRegex.test(emailValue)) {
        changes(emailBox, emailError);
        emailError.textContent = "Enter a valid email address."
        return false;
    }
    else {
        emailBox.classList.remove("error");
        emailBox.classList.add("success");
        emailError.classList.remove("show");
        return true;
    }
}
emailInput.addEventListener("blur", validateEmail);
emailInput.addEventListener("input", validateEmail);


// Password
const passwordInput = document.querySelector("#password");
const passwordBox = passwordInput.parentElement;
const passwordStrength = passwordBox.nextElementSibling;
const passwordMessage = passwordStrength.nextElementSibling;
const strengthBars = passwordStrength.querySelectorAll("span");

const reTypePasswordInput = document.querySelector("#confirm-password");
const reTypePasswordBox = reTypePasswordInput.parentElement;
const reTypePasswordMessage = reTypePasswordBox.nextElementSibling;

const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

// HELPER FUNCTIONS FOR STRENGTH BAR
function updateStrengthBars(activeBars) {
    strengthBars.forEach(function(bar, index) {
        if (index < activeBars) {
            bar.classList.add("active");
        } else {
            bar.classList.remove("active");
        }
    });
}


// Password VALIDATION FUNCTIONS
function validatePassword() {
    const passwordValue = passwordInput.value.trim();
    let score = 0;
    
    if (passwordValue.length >= 8) score++;
    if (/[A-Z]/.test(passwordValue)) score++;
    if (/[a-z]/.test(passwordValue)) score++;
    if (/[\d]/.test(passwordValue)) score++;
    if (/[!@#$%^&*]/.test(passwordValue)) score++;

    function passwordChanges () {
        passwordBox.classList.add("error");
        passwordBox.classList.remove("success");
        passwordMessage.className = "error-message show"; 
    }
    
    if (passwordValue === ""){
        passwordChanges();
        passwordMessage.textContent = "Enter your password.";
        passwordStrength.classList.remove("show");
        updateStrengthBars(0);
        return false;
    }   
    else if (!(passwordRegex.test(passwordValue))) {
        passwordChanges();
        passwordMessage.textContent = "Enter a valid Password.";
        passwordStrength.classList.add("show");

        if (score <= 2) {
            updateStrengthBars(1);
        } else if (score === 3) {
            updateStrengthBars(2);
        } else {
            updateStrengthBars(3);
        }
        return false;
    }
    else {
        passwordBox.classList.remove("error");
        passwordBox.classList.add("success");
        passwordMessage.className = "success-message show";
        passwordMessage.textContent = "Strong";
        passwordStrength.classList.add("show");
        updateStrengthBars(4);
        return true;
    }
}

// Re-type Password VAIDATION FUNCTION
function reCheckPassword() {
    const reTypePasswordValue = reTypePasswordInput.value.trim();
    const currentPasswordValue = passwordInput.value.trim(); 
    
    if (reTypePasswordValue === "") {

        changes(reTypePasswordBox, reTypePasswordMessage);
        reTypePasswordMessage.textContent = "Re-Type your password.";
        return false;
    }
    else if (reTypePasswordValue !== currentPasswordValue) {
    
        changes(reTypePasswordBox, reTypePasswordMessage);
        reTypePasswordMessage.textContent = "Password must same as above.";
        return false;
    }
    else {
        reTypePasswordBox.classList.remove("error");
        reTypePasswordBox.classList.add("success");
        reTypePasswordMessage.classList.remove("show");
        return true;
    }
}

// Call function with EVENT LISTENERS
passwordInput.addEventListener("blur", validatePassword);
passwordInput.addEventListener("input", validatePassword);

reTypePasswordInput.addEventListener("blur", reCheckPassword);
reTypePasswordInput.addEventListener("input", reCheckPassword);

// Real-time check: Re-verify confirm field if the user changes the main password
passwordInput.addEventListener("input", function () {
    if (reTypePasswordInput.value.trim() !== "") {
        reCheckPassword();
    }
});

// Eye Button
const eyeButton = document.querySelectorAll(".eye-btn");

eyeButton.forEach(function (button) {
    button.addEventListener("click", function() {
        const inputBox = button.parentElement;
        const input = inputBox.querySelector("input");
        const icon = button.querySelector("i");

        if (input.type === "password") {
            input.type = "text";

            icon.classList.remove("fa-eye");
            icon.classList.add("fa-eye-slash");
        }
        else{
            input.type = "password";

            icon.classList.remove("fa-eye-slash");
            icon.classList.add("fa-eye");
        }
    });
});

//------------------ Name Field -------------------
const nameRegex = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;

// Commom Function for validate First & Last Name
function genericValidateField(inputEl, messageEl, regex) {
    const value = inputEl.value.trim();

    if (value === "") {
        inputEl.classList.add("error");
        inputEl.classList.remove("success");
        messageEl.classList.add("show");
        messageEl.textContent = "Required";
        return false;
    } 
    else if (!regex.test(value)) {
        inputEl.classList.add("error");
        inputEl.classList.remove("success");
        messageEl.classList.add("show");
        messageEl.textContent = "Enter a valid Name.";
        return false;
    } 
    else {
        inputEl.classList.remove("error");
        inputEl.classList.add("success");
        messageEl.classList.remove("show");
        return true;
    }
}

// Call for First Name 
const firstNameInput = document.querySelector("#first-name");
const firstNameMessage = firstNameInput.nextElementSibling;
const validateFirstName = () => genericValidateField(firstNameInput, firstNameMessage, nameRegex);

firstNameInput.addEventListener("blur", validateFirstName);
firstNameInput.addEventListener("input", validateFirstName);

// Call for Last Name 
const lastNameInput = document.querySelector("#last-name");
const lastNameMessage = lastNameInput.nextElementSibling;
const validateLastName = () => genericValidateField(lastNameInput, lastNameMessage, nameRegex);

lastNameInput.addEventListener("blur", validateLastName);
lastNameInput.addEventListener("input", validateLastName);


// Country
const countryInput = document.querySelector("#country");
const countryInputBox = countryInput.parentElement;

countryInputBox.classList.add("success");


// Recheck then Submit
const myForm = document.querySelector("form");

myForm.addEventListener("submit", function(event) {
    const isEmailValid = validateEmail();
    const isMainPasswordValid = validatePassword();
    const isConfirmPasswordValid = reCheckPassword();
    const isFirstNameValid = validateFirstName();
    const isLastNameValid = validateLastName();

    if (
        !isEmailValid ||
        !isMainPasswordValid ||
        !isConfirmPasswordValid ||
        !isFirstNameValid ||
        !isLastNameValid
    ) {
        event.preventDefault();
    }
});




