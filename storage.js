// storage.js - Handles all LocalStorage operations and Seed Data
const DB_KEYS = {
    USERS: 'lp_users',
    RESOURCES: 'lp_resources',
    ASSESSMENTS: 'lp_assessments',
    PATHS: 'lp_paths',
    CURRENT_USER: 'lp_current_user'
};

// Initialize DB with default data if empty
function initDB() {
    if (!localStorage.getItem(DB_KEYS.USERS)) {
        const defaultUsers = [
            { id: 1, name: 'Admin User', email: 'admin', password: 'admin123', role: 'admin', interests: [], goals: {} },
            { id: 2, name: 'John Doe', email: 'john@example.com', password: 'password123', role: 'student', interests: ['JavaScript', 'React'], goals: { primary: 'web-development' } }
        ];
        localStorage.setItem(DB_KEYS.USERS, JSON.stringify(defaultUsers));
    }
    if (!localStorage.getItem(DB_KEYS.RESOURCES)) {
        const defaultResources = [
            { id: 1, title: 'HTML Crash Course', category: 'HTML', type: 'Video', difficulty: 'Beginner', img: 'https://picsum.photos/seed/html/400/200.jpg' },
            { id: 2, title: 'CSS Flexbox Guide', category: 'CSS', type: 'Article', difficulty: 'Intermediate', img: 'https://picsum.photos/seed/css/400/200.jpg' },
            { id: 3, title: 'JS ES6 Features', category: 'JavaScript', type: 'Tutorial', difficulty: 'Intermediate', img: 'https://picsum.photos/seed/js/400/200.jpg' },
            { id: 4, title: 'React Hooks Deep Dive', category: 'React', type: 'Video', difficulty: 'Advanced', img: 'https://picsum.photos/seed/react/400/200.jpg' },
            { id: 5, title: 'Node.js REST API', category: 'Node.js', type: 'PDF', difficulty: 'Advanced', img: 'https://picsum.photos/seed/node/400/200.jpg' },
            { id: 6, title: 'Basic HTML Tags', category: 'HTML', type: 'Article', difficulty: 'Beginner', img: 'https://picsum.photos/seed/tags/400/200.jpg' },
            { id: 7, title: 'JavaScript DOM Manipulation', category: 'JavaScript', type: 'Video', difficulty: 'Beginner', img: 'https://picsum.photos/seed/dom/400/200.jpg' },
            { id: 8, title: 'Advanced CSS Grid', category: 'CSS', type: 'Tutorial', difficulty: 'Advanced', img: 'https://picsum.photos/seed/grid/400/200.jpg' }
        ];
        localStorage.setItem(DB_KEYS.RESOURCES, JSON.stringify(defaultResources));
    }
}

// Generic CRUD
function getItems(key) { return JSON.parse(localStorage.getItem(key)) || []; }
function saveItems(key, data) { localStorage.setItem(key, JSON.stringify(data)); }
function getItemById(key, id) { return getItems(key).find(item => item.id === parseInt(id)); }
function deleteItemById(key, id) { saveItems(key, getItems(key).filter(item => item.id !== parseInt(id))); }

// Specific Gets
function getUsers() { return getItems(DB_KEYS.USERS); }
function getResources() { return getItems(DB_KEYS.RESOURCES); }
function getCurrentUser() { const user = localStorage.getItem(DB_KEYS.CURRENT_USER); return user ? JSON.parse(user) : null; }
function setCurrentUser(user) { localStorage.setItem(DB_KEYS.CURRENT_USER, JSON.stringify(user)); }
function logoutUser() { localStorage.removeItem(DB_KEYS.CURRENT_USER); window.location.href = 'login.html'; }

// Init on load
initDB();