document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const username = this.username.value;
    const password = this.password.value;
    const errorMessage = document.getElementById('error-message');

    if (username === 'admin' && password === 'admin') {
        localStorage.setItem('loggedIn', 'true');
        window.location.href = 'scholorshipproject.html';
    } else {
        errorMessage.textContent = 'Invalid username or password';
    }
});