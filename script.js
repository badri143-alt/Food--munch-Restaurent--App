function login(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    const storedUser = JSON.parse(localStorage.getItem(username));

    if (storedUser && storedUser.password === password) {
        window.location.href = 'https://duduhotel.ccbp.tech';
    } else {
        alert('Invalid username or password');
    }
}

function showCreateAccountForm() {
    document.getElementById('create-account-form').reset();
    document.querySelector('.login-container').style.display = 'none';
    document.getElementById('create-account-container').style.display = 'block';
}

function hideCreateAccountForm() {
    document.querySelector('.login-container').style.display = 'block';
    document.getElementById('create-account-container').style.display = 'none';
}

function createAccount(event) {
    event.preventDefault();
    const newUsername = document.getElementById('new-username').value;
    const newPassword = document.getElementById('new-password').value;
    const email = document.getElementById('email').value;

    const existingUser = localStorage.getItem(newUsername);

    if (existingUser) {
        alert('Username already exists. Please choose a different username.');
    } else {
        const userData = {
            username: newUsername,
            password: newPassword,
            email: email
        };
        localStorage.setItem(newUsername, JSON.stringify(userData));
        alert('Account created successfully! You can now log in.');
        hideCreateAccountForm();
    }
}

function showForgotPasswordForm() {
    document.getElementById('forgot-password-form').reset();
    document.querySelector('.login-container').style.display = 'none';
    document.getElementById('forgot-password-container').style.display = 'block';
}

function hideForgotPasswordForm() {
    document.querySelector('.login-container').style.display = 'block';
    document.getElementById('forgot-password-container').style.display = 'none';
}

function sendVerification(event) {
    event.preventDefault();
    const username = document.getElementById('forgot-username').value;
    const contact = document.getElementById('contact').value;

    const storedUser = JSON.parse(localStorage.getItem(username));

    if (storedUser && storedUser.email === contact) {
        alert('Verification sent! Please check your email to reset your password.');
        hideForgotPasswordForm();
    } else {
        alert('Username or contact information does not match.');
    }
}