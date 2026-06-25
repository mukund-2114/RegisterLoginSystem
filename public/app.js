document.addEventListener('DOMContentLoaded', () => {
    // --- Utils ---
    const showMessage = (msgBox, message, isSuccess) => {
        if (!msgBox) return;
        msgBox.textContent = message;
        msgBox.style.display = 'block';
        msgBox.className = isSuccess ? 'message-box message-success' : 'message-box message-error';
        setTimeout(() => msgBox.style.display = 'none', 5000);
    };

    const getAuthHeaders = () => ({
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
    });

    // --- Logout ---
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('token');
            localStorage.removeItem('role');
            window.location.href = 'index.html';
        });
    }

    // --- Register ---
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const payload = {
                username: registerForm.username.value,
                email: registerForm.email.value,
                fullName: registerForm.fullName.value,
                password: registerForm.password.value,
                role: registerForm.role ? registerForm.role.value : 'Normal'
            };

            try {
                const response = await fetch('/api/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                const data = await response.json();
                const msgBox = document.getElementById('message-box');
                if (data.success) {
                    showMessage(msgBox, data.message, true);
                    registerForm.reset();
                    setTimeout(() => window.location.href = 'login.html', 2000);
                } else {
                    showMessage(msgBox, data.message, false);
                }
            } catch (error) {
                showMessage(document.getElementById('message-box'), 'An error occurred.', false);
            }
        });
    }

    // --- Login ---
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const payload = {
                username: loginForm.username.value,
                password: loginForm.password.value
            };

            try {
                const response = await fetch('/api/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                const data = await response.json();
                const msgBox = document.getElementById('message-box');
                if (data.success) {
                    localStorage.setItem('token', data.token);
                    localStorage.setItem('role', data.role);
                    showMessage(msgBox, 'Login successful! Redirecting...', true);
                    
                    setTimeout(() => {
                        if (data.role === 'Manager') window.location.href = 'dashboard.html';
                        else window.location.href = 'profile.html';
                    }, 1000);
                } else {
                    showMessage(msgBox, data.message, false);
                }
            } catch (error) {
                showMessage(document.getElementById('message-box'), 'An error occurred.', false);
            }
        });
    }

    // --- Profile ---
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        // Load profile data
        fetch('/api/profile', { headers: getAuthHeaders() })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    document.getElementById('prof-username').value = data.user.username;
                    document.getElementById('prof-email').value = data.user.email;
                    document.getElementById('prof-fullName').value = data.user.fullName;
                    document.getElementById('prof-role').value = data.user.role;
                } else {
                    localStorage.removeItem('token');
                    window.location.href = 'login.html';
                }
            })
            .catch(err => console.error(err));

        // Update profile
        profileForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const payload = {
                email: profileForm.email.value,
                fullName: profileForm.fullName.value
            };
            if (profileForm.password.value) {
                payload.password = profileForm.password.value;
            }

            try {
                const response = await fetch('/api/profile', {
                    method: 'PUT',
                    headers: getAuthHeaders(),
                    body: JSON.stringify(payload)
                });
                const data = await response.json();
                const msgBox = document.getElementById('message-box');
                if (data.success) {
                    showMessage(msgBox, 'Profile updated successfully!', true);
                    profileForm.password.value = '';
                } else {
                    showMessage(msgBox, data.message, false);
                }
            } catch (error) {
                showMessage(document.getElementById('message-box'), 'An error occurred.', false);
            }
        });
    }

    // --- Dashboard logic handled mostly via global functions for ease of inline calls ---
    if (document.getElementById('users-tbody')) {
        // Form submit logic for Add/Edit User
        const modalForm = document.getElementById('modal-form');
        if(modalForm) {
            modalForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const userId = document.getElementById('modal-userId').value;
                const payload = {
                    email: document.getElementById('modal-email').value,
                    fullName: document.getElementById('modal-fullName').value,
                    role: document.getElementById('modal-role').value
                };
                
                let isEdit = !!userId;

                if (!isEdit) {
                    payload.username = document.getElementById('modal-username').value;
                    payload.password = document.getElementById('modal-password').value;
                } else {
                    if (document.getElementById('modal-password').value) {
                        payload.password = document.getElementById('modal-password').value;
                    }
                }

                const url = isEdit ? `/api/users/${userId}` : '/api/users';
                const method = isEdit ? 'PUT' : 'POST';

                try {
                    const response = await fetch(url, {
                        method: method,
                        headers: getAuthHeaders(),
                        body: JSON.stringify(payload)
                    });
                    const data = await response.json();
                    if (data.success) {
                        closeUserModal();
                        fetchUsers();
                        showMessage(document.getElementById('dash-message-box'), isEdit ? 'User updated!' : 'User added!', true);
                    } else {
                        alert(data.message);
                    }
                } catch (error) {
                    alert('Error saving user');
                }
            });
        }
    }
});

// --- Dashboard Global Functions ---
function getAuthHeadersGlobal() {
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
    };
}

async function fetchUsers() {
    try {
        const response = await fetch('/api/users', { headers: getAuthHeadersGlobal() });
        const data = await response.json();
        const tbody = document.getElementById('users-tbody');
        if (data.success) {
            tbody.innerHTML = '';
            // Store globally for edit
            window.allUsers = data.users;
            data.users.forEach(user => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${user.username}</td>
                    <td>${user.fullName}</td>
                    <td>${user.email}</td>
                    <td>${user.role}</td>
                    <td class="actions">
                        <button class="btn-secondary" onclick="editUser('${user._id}')">Edit</button>
                        <button class="btn-danger" onclick="deleteUser('${user._id}')">Delete</button>
                    </td>
                `;
                tbody.appendChild(tr);
            });
        } else {
            if(response.status === 401 || response.status === 403) {
                localStorage.removeItem('token');
                window.location.href = 'login.html';
            }
        }
    } catch (error) {
        console.error(error);
    }
}

function openAddUserModal() {
    document.getElementById('modal-title').textContent = 'Add New User';
    document.getElementById('modal-form').reset();
    document.getElementById('modal-userId').value = '';
    document.getElementById('modal-username').disabled = false;
    document.getElementById('modal-password').required = true;
    document.getElementById('user-modal').style.display = 'flex';
}

function closeUserModal() {
    document.getElementById('user-modal').style.display = 'none';
}

function editUser(id) {
    const user = window.allUsers.find(u => u._id === id);
    if (!user) return;
    
    document.getElementById('modal-title').textContent = 'Edit User';
    document.getElementById('modal-userId').value = user._id;
    document.getElementById('modal-username').value = user.username;
    document.getElementById('modal-username').disabled = true; // shouldn't edit username easily
    document.getElementById('modal-email').value = user.email;
    document.getElementById('modal-fullName').value = user.fullName;
    document.getElementById('modal-role').value = user.role;
    document.getElementById('modal-password').required = false;
    document.getElementById('modal-password').value = '';
    
    document.getElementById('user-modal').style.display = 'flex';
}

async function deleteUser(id) {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
        const response = await fetch(`/api/users/${id}`, {
            method: 'DELETE',
            headers: getAuthHeadersGlobal()
        });
        const data = await response.json();
        if (data.success) {
            fetchUsers();
            const msgBox = document.getElementById('dash-message-box');
            msgBox.textContent = 'User deleted successfully';
            msgBox.style.display = 'block';
            msgBox.className = 'message-box message-success';
            setTimeout(() => msgBox.style.display = 'none', 5000);
        } else {
            alert(data.message);
        }
    } catch (error) {
        alert('Error deleting user');
    }
}
