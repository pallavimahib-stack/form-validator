const form = document.getElementById('form');
const email = document.getElementById('email');
const password = document.getElementById('password');
const phone = document.getElementById('phone');
const strengthBar = document.getElementById('strength-bar');

// Show input error message
function showError(input, message) {
    const formControl = input.parentElement;
    formControl.className = 'form-control error';
    const small = formControl.querySelector('small');
    small.innerText = message;
}

// Show success outline
function showSuccess(input) {
    const formControl = input.parentElement;
    formControl.className = 'form-control success';
}

// Check email is valid
function checkEmail(input) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    if (re.test(input.value.trim())) {
        showSuccess(input);
        return true;
    } else {
        showError(input, 'Email is not valid');
        return false;
    }
}

// Check password strength
function checkPasswordStrength(input) {
    const value = input.value;
    let strength = 0;

    if (value.length >= 8) strength++;
    if (value.match(/[a-z]/) && value.match(/[A-Z]/)) strength++;
    if (value.match(/\d/)) strength++;
    if (value.match(/[^a-zA-Z\d]/)) strength++;

    const width = (strength / 4) * 100;
    strengthBar.style.width = `${width}%`;

    if (strength <= 2) {
        strengthBar.style.backgroundColor = 'var(--error-color)';
        showError(input, 'Password is too weak');
        return false;
    } else if (strength === 3) {
        strengthBar.style.backgroundColor = 'orange';
    } else {
        strengthBar.style.backgroundColor = 'var(--secondary-color)';
    }

    if (strength >= 3) {
        showSuccess(input);
        return true;
    }
    return false;
}

// Check phone number
function checkPhone(input) {
    // Basic 10 digit validation, allowing separators
    const re = /^\(?\d{3}\)?[-. ]?\d{3}[-. ]?\d{4}$/;
    if (re.test(input.value.trim())) {
        showSuccess(input);
        return true;
    } else {
        showError(input, 'Phone number is not valid');
        return false;
    }
}

// Event Listeners
form.addEventListener('submit', function (e) {
    e.preventDefault();

    const isEmailValid = checkEmail(email);
    const isPasswordValid = checkPasswordStrength(password);
    const isPhoneValid = checkPhone(phone);

    if (isEmailValid && isPasswordValid && isPhoneValid) {
        document.getElementById('success-msg').textContent = 'Form Submitted Successfully!';
    }
});

// Real-time validation
email.addEventListener('input', () => checkEmail(email));
password.addEventListener('input', () => checkPasswordStrength(password));
phone.addEventListener('input', () => checkPhone(phone));
