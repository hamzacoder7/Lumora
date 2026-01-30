document.addEventListener('DOMContentLoaded', function () {
    const loginBtn = document.querySelector('button[type="button"]');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');

    loginBtn.addEventListener('click', function (e) {
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        if (!username || !password) {
            alert('Please enter both username and password.');
            return;
        }

        // Example: Show a welcome message (replace with real authentication)
        alert('Welcome, ' + username + '!');       
    });
});