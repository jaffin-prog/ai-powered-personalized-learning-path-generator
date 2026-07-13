// admin.js
document.addEventListener('DOMContentLoaded', () => {
    // Restrict access
    const user = getCurrentUser();
    if (!user || user.role !== 'admin') window.location.href = 'login.html';

    loadStats();
    loadStudentsTable();
    loadResourcesTable();
    initCharts();

    // Search Students
    document.getElementById('search-students').addEventListener('input', loadStudentsTable);

    function loadStats() {
        document.getElementById('total-students').innerText = getUsers().filter(u => u.role !== 'admin').length;
        document.getElementById('active-users').innerText = getUsers().filter(u => u.role !== 'admin').length; // Mock
        document.getElementById('total-resources').innerText = getResources().length;
        document.getElementById('assessments-done').innerText = 15; // Mock
    }

    function loadStudentsTable() {
        const search = document.getElementById('search-students').value.toLowerCase();
        let students = getUsers().filter(u => u.role !== 'admin' && u.name.toLowerCase().includes(search));
        document.getElementById('students-tbody').innerHTML = students.map(s => `
            <tr>
                <td>${s.name}</td><td>${s.email}</td><td>${s.role}</td>
                <td>
                    <button class="btn btn-sm btn-warning action-btn" onclick="openStudentModal('edit', ${s.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-sm btn-danger action-btn" onclick="deleteStudent(${s.id})"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `).join('');
    }

    function loadResourcesTable() {
        let resources = getResources();
        document.getElementById('resources-tbody').innerHTML = resources.map(r => `
            <tr>
                <td>${r.title}</td><td>${r.category}</td><td>${r.type}</td>
                <td>
                    <button class="btn btn-sm btn-warning action-btn" onclick="openResourceModal('edit', ${r.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-sm btn-danger action-btn" onclick="deleteResource(${r.id})"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `).join('');
    }

    function initCharts() {
        new Chart(document.getElementById('adminUserChart'), {
            type: 'line', data: { labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], datasets: [{label:'New Users', data:[2,5,3,8,4,1,6], borderColor:'#2563EB', tension:0.4}] },
            options: { responsive: true }
        });
        new Chart(document.getElementById('adminResChart'), {
            type: 'pie', data: { labels: ['Video','Article','Tutorial','PDF'], datasets: [{data:[4,2,1,1], backgroundColor:['#2563EB','#22C55E','#f59e0b','#ef4444']}] },
            options: { responsive: true }
        });
    }

    // Student CRUD Modals
    window.openStudentModal = (mode, id=null) => {
        document.getElementById('studentModalTitle').innerText = mode === 'add' ? 'Add Student' : 'Edit Student';
        document.getElementById('student-id').value = id;
        if (mode === 'edit') {
            let s = getItemById(DB_KEYS.USERS, id);
            document.getElementById('s-name').value = s.name;
            document.getElementById('s-email').value = s.email;
            document.getElementById('s-password').value = s.password;
        } else {
            document.getElementById('student-form').reset();
        }
        new bootstrap.Modal(document.getElementById('studentModal')).show();
    };

    window.saveStudent = () => {
        let id = document.getElementById('student-id').value;
        let data = {
            name: document.getElementById('s-name').value,
            email: document.getElementById('s-email').value,
            password: document.getElementById('s-password').value,
            role: 'student'
        };
        let users = getUsers();
        if (id) {
            let index = users.findIndex(u => u.id === parseInt(id));
            users[index] = { ...users[index], ...data };
        } else {
            data.id = Date.now();
            users.push(data);
        }
        saveItems(DB_KEYS.USERS, users);
        bootstrap.Modal.getInstance(document.getElementById('studentModal')).hide();
        loadStudentsTable(); loadStats();
    };

    window.deleteStudent = (id) => { if(confirm('Delete this student?')) { deleteItemById(DB_KEYS.USERS, id); loadStudentsTable(); loadStats(); } };

    // Resource CRUD Modals
    window.openResourceModal = (mode, id=null) => {
        document.getElementById('resourceModalTitle').innerText = mode === 'add' ? 'Add Resource' : 'Edit Resource';
        document.getElementById('resource-id').value = id;
        if (mode === 'edit') {
            let r = getItemById(DB_KEYS.RESOURCES, id);
            document.getElementById('r-title').value = r.title;
            document.getElementById('r-category').value = r.category;
            document.getElementById('r-type').value = r.type;
            document.getElementById('r-difficulty').value = r.difficulty;
        } else {
            document.getElementById('resource-form').reset();
        }
        new bootstrap.Modal(document.getElementById('resourceModal')).show();
    };

    window.saveResource = () => {
        let id = document.getElementById('resource-id').value;
        let data = {
            title: document.getElementById('r-title').value,
            category: document.getElementById('r-category').value,
            type: document.getElementById('r-type').value,
            difficulty: document.getElementById('r-difficulty').value,
            img: `https://picsum.photos/seed/${Math.random().toString(36).substr(2, 5)}/400/200.jpg`
        };
        let resources = getResources();
        if (id) {
            let index = resources.findIndex(r => r.id === parseInt(id));
            resources[index] = { ...resources[index], ...data };
        } else {
            data.id = Date.now();
            resources.push(data);
        }
        saveItems(DB_KEYS.RESOURCES, resources);
        bootstrap.Modal.getInstance(document.getElementById('resourceModal')).hide();
        loadResourcesTable(); loadStats();
    };

    window.deleteResource = (id) => { if(confirm('Delete this resource?')) { deleteItemById(DB_KEYS.RESOURCES, id); loadResourcesTable(); loadStats(); } };
});