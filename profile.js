// profile.js
document.addEventListener('DOMContentLoaded', () => {
    const user = getCurrentUser();
    if(!user) return;

    document.getElementById('profile-full-name').innerText = user.name;
    document.getElementById('profile-email').innerText = user.email;
    document.getElementById('first-name').value = user.name.split(' ')[0];
    document.getElementById('last-name').value = user.name.split(' ')[1] || '';
    document.getElementById('email').value = user.email;

    // Load Interests
    const interests = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python', 'UI/UX', 'Database'];
    const intGrid = document.getElementById('interests-grid');
    intGrid.innerHTML = interests.map(i => `
        <div class="col-md-3 col-6 mb-3">
            <div class="interest-card ${user.interests.includes(i) ? 'selected' : ''}" data-interest="${i}">
                <i class="fas fa-code mb-2"></i><p class="mb-0">${i}</p>
            </div>
        </div>
    `).join('');

    intGrid.querySelectorAll('.interest-card').forEach(card => {
        card.addEventListener('click', () => card.classList.toggle('selected'));
    });

    document.getElementById('save-interests').addEventListener('click', () => {
        let selected = [];
        intGrid.querySelectorAll('.interest-card.selected').forEach(c => selected.push(c.dataset.interest));
        let users = getUsers();
        let index = users.findIndex(u => u.id === user.id);
        users[index].interests = selected;
        saveItems(DB_KEYS.USERS, users);
        setCurrentUser(users[index]);
        alert('Interests saved!');
    });

    // Save Personal Info
    document.getElementById('personal-info-form').addEventListener('submit', (e) => {
        e.preventDefault();
        let users = getUsers();
        let index = users.findIndex(u => u.id === user.id);
        users[index].name = `${document.getElementById('first-name').value} ${document.getElementById('last-name').value}`;
        users[index].email = document.getElementById('email').value;
        saveItems(DB_KEYS.USERS, users);
        setCurrentUser(users[index]);
        alert('Profile updated!');
        location.reload();
    });
});