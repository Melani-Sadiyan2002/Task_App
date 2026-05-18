// API Configuration
const API_BASE_URL = '../backend';
let authToken = null;

// DOM Elements
const authSection = document.getElementById('authSection');
const dashboardSection = document.getElementById('dashboardSection');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const loginFormElement = document.getElementById('loginFormElement');
const registerFormElement = document.getElementById('registerFormElement');
const logoutBtn = document.getElementById('logoutBtn');
const addTaskForm = document.getElementById('addTaskForm');
const tasksList = document.getElementById('tasksList');
const tasksEmpty = document.getElementById('tasksEmpty');
const tasksLoader = document.getElementById('tasksLoader');
const loginMessage = document.getElementById('loginMessage');
const registerMessage = document.getElementById('registerMessage');
const registerUsername = document.getElementById('registerUsername');
const registerUsernameError = document.getElementById('registerUsernameError');
const addTaskMessage = document.getElementById('addTaskMessage');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loginFormElement.addEventListener('submit', handleLogin);
    registerFormElement.addEventListener('submit', handleRegister);
    logoutBtn.addEventListener('click', handleLogout);
    addTaskForm.addEventListener('submit', handleAddTask);
    registerUsername.addEventListener('input', handleRegisterUsernameInput);
    document.querySelectorAll('.password-toggle').forEach(button => {
        button.addEventListener('click', togglePasswordVisibility);
    });

    // Check if there's a stored token
    const storedToken = localStorage.getItem('authToken');
    if (storedToken) {
        authToken = storedToken;
        showDashboard();
        loadTasks();
    } else {
        showAuthSection();
    }
});

// Toggle between login and register forms
function toggleForms(event) {
    event.preventDefault();
    loginForm.classList.toggle('active');
    registerForm.classList.toggle('active');
    clearMessages();
}

// Clear all messages
function clearMessages() {
    loginMessage.classList.remove('show', 'success', 'error');
    registerMessage.classList.remove('show', 'success', 'error');
    addTaskMessage.classList.remove('show', 'success', 'error');
    clearRegisterUsernameError();
}

function clearRegisterUsernameError() {
    registerUsernameError.textContent = '';
    registerUsername.classList.remove('input-error');
    registerUsername.setCustomValidity('');
}

function handleRegisterUsernameInput() {
    const value = registerUsername.value;
    const validPattern = /^[A-Za-z]*$/;

    if (value === '') {
        clearRegisterUsernameError();
        return;
    }

    if (!validPattern.test(value)) {
        const invalidChars = value.replace(/[A-Za-z]/g, '');
        const message = `Username can only contain letters. Invalid character(s): ${invalidChars}`;
        registerUsernameError.textContent = message;
        registerUsername.classList.add('input-error');
        registerUsername.setCustomValidity(message);
        return;
    }

    clearRegisterUsernameError();
}

function togglePasswordVisibility(event) {
    const button = event.currentTarget;
    const targetId = button.getAttribute('data-target');
    const input = document.getElementById(targetId);

    if (!input) {
        return;
    }

    const isHidden = input.type === 'password';
    input.type = isHidden ? 'text' : 'password';
    button.classList.toggle('is-visible', isHidden);
    button.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
    button.setAttribute('aria-pressed', String(isHidden));
}

// Show message
function showMessage(element, message, type) {
    element.textContent = message;
    element.classList.add('show', type);
    setTimeout(() => {
        element.classList.remove('show', type);
    }, 4000);
}

// Handle Login
async function handleLogin(e) {
    e.preventDefault();
    clearMessages();

    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;

    if (!username || !password) {
        showMessage(loginMessage, 'Please fill in all fields', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/login.php`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const data = await response.json();

        if (data.status === 'success') {
            authToken = data.token;
            localStorage.setItem('authToken', authToken);
            showMessage(loginMessage, data.message || 'Login successful!', 'success');
            setTimeout(() => {
                loginFormElement.reset();
                showDashboard();
                loadTasks();
            }, 1500);
        } else {
            showMessage(loginMessage, data.message || 'Invalid username or password', 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        showMessage(loginMessage, 'An error occurred. Please try again.', 'error');
    }
}

// Handle Register
async function handleRegister(e) {
    e.preventDefault();
    clearMessages();

    const username = document.getElementById('registerUsername').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;

    if (!username || !password || !confirmPassword) {
        showMessage(registerMessage, 'Please fill in all fields', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showMessage(registerMessage, 'Passwords do not match', 'error');
        return;
    }

    if (password.length < 6) {
        showMessage(registerMessage, 'Password must be at least 6 characters', 'error');
        return;
    }

    if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
        showMessage(registerMessage, 'Password must include both letters and numbers.', 'error');
        return;
    }

    if (!/^[A-Za-z]+$/.test(username)) {
        handleRegisterUsernameInput();
        showMessage(registerMessage, 'Username can only contain letters.', 'error');
        return;
    }

    handleRegisterUsernameInput();
    if (!registerUsername.checkValidity()) {
        registerUsername.reportValidity();
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/register.php`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const data = await response.json();

        if (data.status === 'success') {
            showMessage(registerMessage, data.message || 'Registration successful! Please login.', 'success');
            setTimeout(() => {
                registerFormElement.reset();
                toggleForms({ preventDefault: () => {} });
            }, 1500);
        } else {
            showMessage(registerMessage, data.message || 'Registration failed. Please try again.', 'error');
        }
    } catch (error) {
        console.error('Register error:', error);
        showMessage(registerMessage, 'An error occurred. Please try again.', 'error');
    }
}

// Handle Add Task
async function handleAddTask(e) {
    e.preventDefault();
    clearMessages();

    const taskInput = document.getElementById('taskInput');
    const task = taskInput.value.trim();

    if (!task) {
        showMessage(addTaskMessage, 'Please enter a task', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/add_task.php`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': authToken
            },
            body: JSON.stringify({
                task: task
            })
        });

        const data = await response.json();

        if (data.status === 'task added' || data.status === 'success') {
            showMessage(addTaskMessage, data.message || 'Task added successfully!', 'success');
            taskInput.value = '';
            setTimeout(() => {
                loadTasks();
            }, 500);
        } else {
            showMessage(addTaskMessage, data.message || 'Failed to add task', 'error');
        }
    } catch (error) {
        console.error('Add task error:', error);
        showMessage(addTaskMessage, 'An error occurred. Please try again.', 'error');
    }
}

// Load Tasks
async function loadTasks() {
    if (!authToken) return;

    tasksLoader.style.display = 'block';
    tasksList.innerHTML = '';
    tasksEmpty.style.display = 'none';

    try {
        const response = await fetch(`${API_BASE_URL}/get_task.php`, {
            method: 'GET',
            headers: {
                'Authorization': authToken
            }
        });

        const data = await response.json();

        tasksLoader.style.display = 'none';

        // Handle both array response and object with tasks property
        const tasks = Array.isArray(data) ? data : (data.tasks || []);

        if (!Array.isArray(tasks) || tasks.length === 0) {
            tasksEmpty.style.display = 'block';
            return;
        }

        tasks.forEach((task, index) => {
            const taskItem = createTaskElement(task, index + 1);
            tasksList.appendChild(taskItem);
        });
    } catch (error) {
        console.error('Load tasks error:', error);
        tasksLoader.style.display = 'none';
        showMessage(addTaskMessage, 'Failed to load tasks', 'error');
    }
}

// Create Task Element
function createTaskElement(task, displayNumber) {
    const li = document.createElement('li');
    li.className = 'task-item';

    const taskContent = document.createElement('div');
    taskContent.className = 'task-content';

    const taskNumber = document.createElement('div');
    taskNumber.className = 'task-number';
    taskNumber.textContent = displayNumber;

    const taskText = document.createElement('div');
    taskText.className = 'task-text';
    taskText.textContent = task.task;

    taskContent.appendChild(taskNumber);
    taskContent.appendChild(taskText);
    li.appendChild(taskContent);

    return li;
}

// Handle Logout
async function handleLogout() {
    if (!authToken) {
        logout();
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/logout.php`, {
            method: 'POST',
            headers: {
                'Authorization': authToken
            }
        });

        const data = await response.json();

        if (data.status === 'success') {
            logout();
        }
    } catch (error) {
        console.error('Logout error:', error);
        logout();
    }
}

// Logout Function
function logout() {
    authToken = null;
    localStorage.removeItem('authToken');
    loginFormElement.reset();
    registerFormElement.reset();
    addTaskForm.reset();
    clearMessages();
    showAuthSection();
}

// Show Auth Section
function showAuthSection() {
    authSection.style.display = 'block';
    dashboardSection.style.display = 'none';
    loginForm.classList.add('active');
    registerForm.classList.remove('active');
}

// Show Dashboard
function showDashboard() {
    authSection.style.display = 'none';
    dashboardSection.style.display = 'block';
}

// Error handling for unauthorized access
document.addEventListener('fetch', (e) => {
    if (e.response && e.response.status === 401) {
        logout();
    }
});
