// auth.js - Handles Login, Register, Session Guards, Logout
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const logoutBtns = document.querySelectorAll('#logout-btn, #logout-dropdown');

    // Login Logic
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const users = getUsers();
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                setCurrentUser(user);
                window.location.href = user.role === 'admin' ? 'admin.html' : 'dashboard.html';
            } else {
                showError('login-error', 'Invalid email or password.');
            }
        });
    }

    // Register Logic
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const fname = document.getElementById('first-name').value;
            const lname = document.getElementById('last-name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const cpassword = document.getElementById('confirm-password').value;
            const role = document.getElementById('role').value;

            if (password !== cpassword) return showError('register-error', 'Passwords do not match.');
            if (password.length < 8) return showError('register-error', 'Password must be at least 8 characters.');

            let users = getUsers();
            if (users.find(u => u.email === email)) return showError('register-error', 'Email already registered.');

            const newUser = { id: Date.now(), name: `${fname} ${lname}`, email, password, role, interests: [], goals: {} };
            users.push(newUser);
            saveItems(DB_KEYS.USERS, users);
            showSuccess('register-success', 'Registration successful! Redirecting to login...');
            setTimeout(() => window.location.href = 'login.html', 2000);
        });
    }

    // Logout
    logoutBtns.forEach(btn => btn.addEventListener('click', (e) => { e.preventDefault(); logoutUser(); }));

    // Password Toggle
    document.querySelectorAll('#toggle-password').forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.previousElementSibling;
            const icon = btn.querySelector('i');
            input.type = input.type === 'password' ? 'text' : 'password';
            icon.classList.toggle('fa-eye'); icon.classList.toggle('fa-eye-slash');
        });
    });

    // Auth Guard (Redirect if not logged in on protected pages)
    const protectedPages = ['dashboard.html', 'profile.html', 'assessment.html', 'learning-path.html', 'resources.html', 'progress.html', 'admin.html', 'settings.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if (protectedPages.includes(currentPage)) {
        const user = getCurrentUser();
        if (!user) {
            window.location.href = 'login.html';
        } else {
            // Populate UI with user data
            document.querySelectorAll('#user-name, #welcome-name').forEach(el => {
                if (el.id === 'welcome-name') el.textContent = user.name.split(' ')[0];
                else el.textContent = user.name;
            });
        }
    }
});

function showError(id, msg) { const el = document.getElementById(id); el.textContent = msg; el.classList.remove('d-none'); }
function showSuccess(id, msg) { const el = document.getElementById(id); el.textContent = msg; el.classList.remove('d-none'); }