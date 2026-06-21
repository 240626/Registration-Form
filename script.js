const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirm-password');

const usernameError = document.getElementById('username-error');
const passwordError = document.getElementById('password-error');
const confirmError = document.getElementById('confirm-error');
const strengthBar = document.getElementById('strength-bar');
const strengthInner = strengthBar.querySelector('div');

usernameInput.addEventListener('input', () => {
    if (usernameInput.value.length < 3 && usernameInput.value.length > 0) {
        usernameError.style.display = 'block';
    } else {
        usernameError.style.display = 'none';
    }
});

passwordInput.addEventListener('input', () => {
    const val = passwordInput.value;
    
    if (val.length === 0) {
        strengthBar.style.display = 'none';
        passwordError.style.display = 'none';
        return;
    }

    strengthBar.style.display = 'block';

    if (val.length < 6) {
        passwordError.style.display = 'block';
        strengthInner.style.width = '33%';
        strengthInner.style.backgroundColor = '#e74c3c';
    } else if (val.length >= 6 && val.length < 10) {
        passwordError.style.display = 'none';
        strengthInner.style.width = '66%';
        strengthInner.style.backgroundColor = '#f1c40f';
    } else {
        passwordError.style.display = 'none';
        strengthInner.style.width = '100%';
        strengthInner.style.backgroundColor = '#2ecc71';
    }
});

confirmInput.addEventListener('input', () => {
    if (confirmInput.value !== passwordInput.value && confirmInput.value.length > 0) {
        confirmError.style.display = 'block';
    } else {
        confirmError.style.display = 'none';
    }
});

document.getElementById('reg-form').addEventListener('submit', (e) => {
    if (usernameInput.value.length < 3 || passwordInput.value.length < 6 || confirmInput.value !== passwordInput.value) {
        e.preventDefault();
        alert('Please fix errors before submitting!');
    }
});