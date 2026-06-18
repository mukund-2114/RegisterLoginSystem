document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('register-form');
    const loginForm = document.getElementById('login-form');
    const messageBox = document.getElementById('message-box');

    const showMessage = (message, isSuccess) => {
        messageBox.textContent = message;
        messageBox.style.display = 'block';
        if (isSuccess) {
            messageBox.className = 'message-success';
        } else {
            messageBox.className = 'message-error';
        }
    };

    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = registerForm.username.value;
            const password = registerForm.password.value;

            try {
                const response = await fetch('/api/register', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ username, password })
                });

                const data = await response.json();
                
                if (data.success) {
                    showMessage(data.message, true);
                    registerForm.reset();
                } else {
                    showMessage(data.message, false);
                }
            } catch (error) {
                showMessage('An error occurred. Please try again.', false);
            }
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = loginForm.username.value;
            const password = loginForm.password.value;

            try {
                const response = await fetch('/api/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ username, password })
                });

                const data = await response.json();
                
                if (data.success) {
                    showMessage(data.message, true);
                    loginForm.reset();
                } else {
                    showMessage(data.message, false);
                }
            } catch (error) {
                showMessage('An error occurred. Please try again.', false);
            }
        });
    }
});
